'use strict';

const net = require('node:net');

const MAX_HTML_BYTES = 5 * 1024 * 1024;
const MAX_REDIRECTS = 5;

function safePublicHttpsUrl(value, base) {
  try {
    const url = new URL(String(value || ''), base);
    const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
    if (url.protocol !== 'https:' || url.username || url.password || url.href.length > 2000) return null;
    if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || net.isIP(host)) return null;
    return url;
  } catch { return null; }
}

function safeInitialUrl(value) {
  try {
    const url = new URL(String(value || ''));
    if (url.protocol !== 'https:' || url.hostname.toLowerCase() !== 'news.google.com' || url.username || url.password || url.href.length > 1000) return null;
    return url;
  } catch { return null; }
}

function safePublisherPageUrl(value, publisherHost) {
  const url = safePublicHttpsUrl(value);
  const expected = String(publisherHost || '').toLowerCase().replace(/\.$/, '');
  if (!url || !expected || url.hostname.toLowerCase().replace(/\.$/, '') !== expected) return null;
  return url;
}

async function resolveGoogleNewsPublisherUrl(articleId, timestamp, signature, fetchImpl = globalThis.fetch) {
  const id = String(articleId || '');
  const stamp = Number(timestamp);
  const signed = String(signature || '');
  if (!/^[A-Za-z0-9_-]{1,512}$/.test(id) || !Number.isSafeInteger(stamp) || stamp <= 0
    || !signed || signed.length > 2048 || /[\u0000-\u001f\u007f]/.test(signed)) {
    throw new Error('Google News did not provide valid publisher link data for this article.');
  }
  if (typeof fetchImpl !== 'function') throw new Error('The in-app reader needs an internet connection.');
  const inner = JSON.stringify([
    'garturlreq',
    [['X', 'X', ['X', 'X'], null, null, 1, 1, 'CA:en', null, 1, null, null, null, null, null, 0, 1], 'X', 'X', 1, [1, 1, 1], 1, 1, null, 0, 0, null, 0],
    id,
    stamp,
    signed,
  ]);
  const requestBody = new URLSearchParams({ 'f.req': JSON.stringify([[['Fbv4je', inner]]]) });
  const endpoint = 'https://news.google.com/_/DotsSplashUi/data/batchexecute?rpcids=Fbv4je';
  const response = await fetchImpl(endpoint, {
    method: 'POST',
    redirect: 'manual',
    headers: {
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 UmbrellaLibReader/2.0',
      accept: '*/*',
      'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
      origin: 'https://news.google.com',
      referer: 'https://news.google.com/',
      'x-same-domain': '1',
    },
    body: requestBody,
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Google News link resolution returned HTTP ${response.status}.`);
  const raw = await response.text();
  if (Buffer.byteLength(raw) > 1024 * 1024) throw new Error('Google News returned an oversized link response.');
  let separator = raw.indexOf('\n\n');
  let offset = 2;
  if (separator < 0) { separator = raw.indexOf('\r\n\r\n'); offset = 4; }
  if (separator < 0) throw new Error('Google News returned an unreadable link response.');
  let frames;
  try { frames = JSON.parse(raw.slice(separator + offset)); }
  catch { throw new Error('Google News returned an unreadable link response.'); }
  const frame = Array.isArray(frames) ? frames.find((item) => Array.isArray(item) && item[0] === 'wrb.fr' && item[1] === 'Fbv4je') : null;
  if (!frame || typeof frame[2] !== 'string') throw new Error('Google News could not resolve the publisher link.');
  let result;
  try { result = JSON.parse(frame[2]); }
  catch { throw new Error('Google News returned an unreadable publisher link.'); }
  const publisherUrl = Array.isArray(result) && result[0] === 'garturlres' && typeof result[1] === 'string'
    ? safePublicHttpsUrl(result[1]) : null;
  if (!publisherUrl || ['news.google.com', 'google.com'].includes(publisherUrl.hostname.toLowerCase())
    || publisherUrl.hostname.toLowerCase().endsWith('.google.com')) {
    throw new Error('Google News did not resolve this story to a publisher URL.');
  }
  return publisherUrl.href;
}

async function readLimitedBody(response) {
  const length = Number(response.headers?.get?.('content-length') || 0);
  if (length > MAX_HTML_BYTES) throw new Error('The article page is too large to read in app.');
  if (!response.body?.getReader) {
    const text = await response.text();
    if (Buffer.byteLength(text) > MAX_HTML_BYTES) throw new Error('The article page is too large to read in app.');
    return text;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_HTML_BYTES) { await reader.cancel().catch(() => {}); throw new Error('The article page is too large to read in app.'); }
    text += decoder.decode(value, { stream: true });
  }
  return text + decoder.decode();
}

async function fetchPage(value, fetchImpl, expectedHost = '') {
  let url = expectedHost ? safePublisherPageUrl(value, expectedHost) : safeInitialUrl(value);
  if (!url) throw new Error(expectedHost ? 'The next article page is outside the publisher site.' : 'This is not a valid Google News article link.');
  if (typeof fetchImpl !== 'function') throw new Error('The in-app reader needs an internet connection.');
  for (let redirects = 0; redirects <= MAX_REDIRECTS; redirects++) {
    const response = await fetchImpl(url.href, {
      redirect: 'manual',
      headers: {
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 UmbrellaLibReader/2.0',
        accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(15000),
    });
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location');
      const next = location && safePublicHttpsUrl(location, url);
      if (!next) throw new Error('The publisher link could not be followed securely.');
      if (expectedHost && next.hostname.toLowerCase() !== expectedHost.toLowerCase()) throw new Error('The next article page redirected outside the publisher site.');
      url = next;
      continue;
    }
    if (!response.ok) throw new Error(`The publisher returned HTTP ${response.status}.`);
    const contentType = response.headers.get('content-type') || '';
    if (contentType && !/(?:text\/html|application\/xhtml\+xml)/i.test(contentType)) throw new Error('The publisher did not return an HTML article page.');
    return { html: await readLimitedBody(response), publisherUrl: url.href };
  }
  throw new Error('The publisher redirected too many times.');
}

function fetchNewsArticlePage(value, publisherHost, fetchImpl = globalThis.fetch) {
  return fetchPage(value, fetchImpl, publisherHost);
}

function fetchNewsArticle(value, fetchImpl = globalThis.fetch) {
  return fetchPage(value, fetchImpl);
}

module.exports = { fetchNewsArticle, fetchNewsArticlePage, resolveGoogleNewsPublisherUrl, safeInitialUrl, safePublisherPageUrl, safePublicHttpsUrl };
