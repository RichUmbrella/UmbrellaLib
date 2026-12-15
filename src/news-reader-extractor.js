(function attachNewsReaderExtractor(root, factory) {
  const api = factory();
  root.umbrellalibNewsReaderExtractor = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(globalThis, function createNewsReaderExtractor() {
  'use strict';

  const CANDIDATE_TAGS = new Set(['ARTICLE', 'MAIN', 'SECTION', 'DIV']);
  const POSITIVE_IDENTIFIERS = ['article', 'content', 'post', 'story', 'main', 'entry'];
  const NEGATIVE_IDENTIFIERS = [
    'comment', 'sidebar', 'nav', 'menu', 'footer', 'header', 'ad', 'ads', 'advert', 'promo',
    'related', 'share', 'social', 'popup', 'modal', 'newsletter', 'cookie', 'recommend',
    'outbrain', 'taboola', 'breadcrumb', 'toolbar', 'masthead', 'sponsor', 'subscribe',
    'youtube', 'recirculation', 'deal-widget', 'author-mini-bio', 'affiliate-link',
  ];
  const REMOVE_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'NAV', 'HEADER', 'FOOTER', 'ASIDE', 'FORM', 'IFRAME',
    'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'DIALOG', 'SVG', 'CANVAS', 'TEMPLATE',
  ]);
  const MAX_PAGES = 6;
  const MAX_CONTENT_CHARS = 80000;
  const MAX_IMAGES = 24;

  function normalizedText(value) {
    let output = '';
    let pendingSpace = false;
    for (const char of String(value || '')) {
      if (/\s/u.test(char) || char === '\u00a0') {
        pendingSpace = output.length > 0;
      } else {
        if (pendingSpace) output += ' ';
        output += char;
        pendingSpace = false;
      }
    }
    return output.trim();
  }

  function identifierTokens(value) {
    const tokens = [];
    let token = '';
    let previousWasLower = false;
    for (const char of String(value || '')) {
      const isUpper = char >= 'A' && char <= 'Z';
      const isLower = char >= 'a' && char <= 'z';
      const isDigit = char >= '0' && char <= '9';
      if (isUpper || isLower || isDigit) {
        if (isUpper && previousWasLower && token) { tokens.push(token); token = ''; }
        token += char.toLowerCase();
        previousWasLower = isLower;
      } else {
        if (token) tokens.push(token);
        token = '';
        previousWasLower = false;
      }
    }
    if (token) tokens.push(token);
    return tokens;
  }

  function elementIdentity(element) {
    return [
      element.getAttribute('id'), element.getAttribute('class'), element.getAttribute('role'),
      element.getAttribute('aria-label'), element.getAttribute('data-testid'),
    ].filter(Boolean).join(' ');
  }

  function hasNegativeIdentity(element) {
    const identity = elementIdentity(element).toLowerCase();
    const tokens = new Set(identifierTokens(identity));
    return NEGATIVE_IDENTIFIERS.some((term) => term === 'ad' || term === 'ads'
      ? tokens.has(term)
      : identity.includes(term) || tokens.has(term));
  }

  function isHidden(element) {
    if (element.hasAttribute('hidden') || element.getAttribute('aria-hidden') === 'true') return true;
    const style = (element.getAttribute('style') || '').toLowerCase().replaceAll(' ', '');
    return style.includes('display:none') || style.includes('visibility:hidden');
  }

  function stripNoise(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    for (const element of [...root.querySelectorAll('*')]) {
      if (REMOVE_TAGS.has(element.tagName) || hasNegativeIdentity(element) || isHidden(element)) element.remove();
    }
    if (root.nodeType === 1 && (REMOVE_TAGS.has(root.tagName) || hasNegativeIdentity(root) || isHidden(root))) root.remove();
  }

  function textLength(element) {
    return normalizedText(element?.textContent || '').length;
  }

  function anchorTextLength(element) {
    let length = 0;
    for (const anchor of element.querySelectorAll('a')) length += textLength(anchor);
    return length;
  }

  function positiveSignalCount(element) {
    const tokens = new Set(identifierTokens(elementIdentity(element).toLowerCase()));
    let count = 0;
    for (const term of POSITIVE_IDENTIFIERS) if (tokens.has(term)) count++;
    return count;
  }

  function candidateScore(element) {
    if (!CANDIDATE_TAGS.has(element.tagName) || hasNegativeIdentity(element) || isHidden(element)) return null;
    const clone = element.cloneNode(true);
    stripNoise(clone);
    const textSize = textLength(clone);
    const paragraphs = [...clone.querySelectorAll('p')].filter((paragraph) => textLength(paragraph) >= 24).length;
    if (!paragraphs || textSize < 150) return null;
    const linkDensity = Math.min(1, anchorTextLength(clone) / Math.max(1, textSize));
    const identityTokens = new Set(identifierTokens(elementIdentity(element).toLowerCase()));
    const positive = positiveSignalCount(element);
    const explicitArticleBody = identityTokens.has('body')
      && ['article', 'story', 'post', 'entry'].some((term) => identityTokens.has(term));
    const tagWeight = element.tagName === 'ARTICLE' ? 360 : element.tagName === 'MAIN' ? 260 : element.tagName === 'SECTION' ? 75 : 0;
    const score = paragraphs * 100 + Math.min(textSize, 24000) * 0.18 + positive * 145 + tagWeight
      + (explicitArticleBody ? 900 : 0) - linkDensity * 900;
    return { element, score, textSize, paragraphs, linkDensity };
  }

  function collectCandidates(document) {
    const candidates = [];
    for (const element of document.querySelectorAll('article, main, section, div')) {
      const score = candidateScore(element);
      if (score) candidates.push(score);
    }
    return candidates;
  }

  function sameOriginUrl(value, baseUrl) {
    try {
      const base = new URL(baseUrl);
      const target = new URL(value, base);
      return target.protocol === 'https:' && target.origin === base.origin ? target : null;
    } catch { return null; }
  }

  function nextArticleUrl(document, containers, pageUrl) {
    const inArticle = containers.flatMap((container) => [...container.querySelectorAll('a[rel], a[aria-label], a[title], a[class], a[id]')]);
    const candidates = [
      ...document.querySelectorAll('link[rel]'),
      ...inArticle,
    ];
    for (const element of candidates) {
      const relTokens = identifierTokens(element.getAttribute('rel') || '');
      const nameTokens = identifierTokens(`${element.getAttribute('class') || ''} ${element.getAttribute('id') || ''} ${element.getAttribute('aria-label') || ''} ${element.getAttribute('title') || ''}`);
      const linkText = normalizedText(element.textContent || '').toLowerCase();
      const isNext = relTokens.includes('next') || nameTokens.includes('paginationnext') || nameTokens.includes('nextpage') || nameTokens.includes('next')
        || linkText === 'next' || linkText === 'next page' || linkText === 'continue to next page';
      if (!isNext) continue;
      const href = element.getAttribute('href');
      const target = href && sameOriginUrl(href, pageUrl);
      if (target && target.href !== pageUrl) return target.href;
    }
    return null;
  }

  function pageTitle(document, fallbackTitle) {
    const openGraph = document.querySelector('meta[property="og:title"]')?.getAttribute('content');
    const title = document.querySelector('title')?.textContent;
    const h1 = document.querySelector('h1')?.textContent;
    return normalizedText(openGraph || title || h1 || fallbackTitle);
  }

  function pageAuthor(document) {
    const metaAuthor = normalizedText(document.querySelector('meta[name="author"], meta[property="article:author"]')?.getAttribute('content'));
    if (isAuthorName(metaAuthor)) return metaAuthor;
    for (const selector of ['a[rel~="author"]', 'a[itemprop="author"]', 'a[href*="/author/"]', 'a[href*="/profile/"]']) {
      for (const link of document.querySelectorAll(selector)) {
        const href = (link.getAttribute('href') || '').toLowerCase();
        if (href.includes('/profile/editorial')) continue;
        const name = normalizedText(link.textContent);
        if (isAuthorName(name)) return name;
      }
    }
    const bylines = [...document.querySelectorAll('[class*="byline"], [id*="byline"], [itemprop="author"]')]
      .filter((element) => !['STYLE', 'SCRIPT'].includes(element.tagName));
    for (const byline of bylines) {
      const authorLink = byline.querySelector('a[rel~="author"], a[href*="/author/"], [itemprop="name"]');
      const author = normalizedText(authorLink?.textContent);
      if (isAuthorName(author)) return author;
    }
    return '';
  }

  function isAuthorName(value) {
    const name = normalizedText(value);
    if (!name || name.length > 100 || name.includes('://')) return false;
    try {
      const url = new URL(name);
      if (url.protocol === 'http:' || url.protocol === 'https:') return false;
    } catch {}
    return true;
  }

  function pageDate(document) {
    const metaDate = normalizedText(document.querySelector('meta[property="article:published_time"], meta[name="datePublished"]')?.getAttribute('content'));
    if (metaDate) return metaDate;
    const time = document.querySelector('article time[datetime], main time[datetime]') || document.querySelector('time[datetime]');
    return normalizedText(time?.getAttribute('datetime'));
  }

  function imageSource(image, pageUrl) {
    const raw = image.getAttribute('src') || image.getAttribute('data-src') || image.getAttribute('data-original') || image.getAttribute('data-lazy-src')
      || image.getAttribute('data-image') || image.closest('picture')?.querySelector('source[srcset]')?.getAttribute('srcset')?.split(',')[0]?.trim()?.split(' ')[0];
    if (!raw || raw.startsWith('data:') || raw.startsWith('blob:')) return '';
    try {
      const url = new URL(raw, pageUrl);
      return url.protocol === 'https:' ? url.href : '';
    } catch { return ''; }
  }

  function imageBlock(element, pageUrl) {
    const image = element.tagName === 'IMG' ? element : element.querySelector('img');
    if (!image) return null;
    for (let ancestor = image; ancestor; ancestor = ancestor.parentElement) {
      if (hasNegativeIdentity(ancestor)) return null;
    }
    const alt = normalizedText(image.getAttribute('alt'));
    const imageName = `${elementIdentity(image)} ${alt}`.toLowerCase();
    const tokens = new Set(identifierTokens(imageName));
    if (['logo', 'avatar', 'icon', 'advert', 'advertisement', 'sponsor'].some((term) => imageName.includes(term) || tokens.has(term))) return null;
    const width = Number(image.getAttribute('width')) || 0;
    const height = Number(image.getAttribute('height')) || 0;
    if ((width && width < 140) || (height && height < 80)) return null;
    const src = imageSource(image, pageUrl);
    if (!src) return null;
    const captionNode = element.tagName === 'FIGURE' ? element.querySelector('figcaption') : image.closest('figure')?.querySelector('figcaption');
    const caption = normalizedText(captionNode?.textContent || alt);
    return { type: 'image', src, alt, caption };
  }

  function extractContainerBlocks(container, pageUrl) {
    const clone = container.cloneNode(true);
    stripNoise(clone);
    const blocks = [];
    const images = new Set();
    for (const element of clone.querySelectorAll('p, h2, h3, h4, figure, img')) {
      if (element.tagName === 'FIGURE') {
        const block = imageBlock(element, pageUrl);
        if (block && images.size < MAX_IMAGES && !images.has(block.src)) { images.add(block.src); blocks.push(block); }
      } else if (element.tagName === 'IMG') {
        if (element.closest('figure')) continue;
        const block = imageBlock(element, pageUrl);
        if (block && images.size < MAX_IMAGES && !images.has(block.src)) { images.add(block.src); blocks.push(block); }
      } else {
        const text = normalizedText(element.textContent);
        if (!text) continue;
        const type = element.tagName === 'P' ? 'paragraph' : 'heading';
        if (type === 'paragraph' && text.length < 3) continue;
        if (type === 'paragraph' && text.length < 260
          && anchorTextLength(element) / Math.max(1, text.length) > 0.7) continue;
        blocks.push(type === 'heading'
          ? { type, level: Number(element.tagName.slice(1)), text }
          : { type, text });
      }
      // The image cap used to `break` the whole element loop once 24 images
      // were collected, so every paragraph after them was dropped and an
      // image-heavy article reported "No article content found." The cap
      // now only skips further images; text keeps flowing.
    }
    return blocks;
  }

  function extractReadableArticle(document, pageUrl, fallbackTitle = '') {
    if (!document || typeof document.querySelectorAll !== 'function') throw new TypeError('A parsed HTML document is required.');
    const metadata = { title: pageTitle(document, fallbackTitle), author: pageAuthor(document), date: pageDate(document) };
    const candidates = collectCandidates(document);
    candidates.sort((a, b) => b.score - a.score);
    const best = candidates[0];
    if (!best) {
      return { ...metadata, content: [], images: [], nextUrl: null, available: false, error: 'No article content found.' };
    }
    const selected = new Set([best.element]);
    const parent = best.element.parentElement;
    if (parent) {
      for (const sibling of parent.children) {
        if (sibling === best.element || !CANDIDATE_TAGS.has(sibling.tagName)) continue;
        const scored = candidateScore(sibling);
        if (scored && scored.score >= Math.max(150, best.score * 0.36)) selected.add(sibling);
      }
    }
    const orderedContainers = parent ? [...parent.children].filter((element) => selected.has(element)) : [best.element];
    const content = [];
    const seenBlocks = new Set();
    for (const container of orderedContainers) {
      for (const block of extractContainerBlocks(container, pageUrl)) {
        const key = `${block.type}|${block.type === 'image' ? block.src : block.text.toLowerCase()}`;
        if (seenBlocks.has(key)) continue;
        seenBlocks.add(key);
        content.push(block);
      }
    }
    let remaining = MAX_CONTENT_CHARS;
    const limited = [];
    for (const block of content) {
      if (block.type === 'image') { limited.push(block); continue; }
      if (remaining <= 0) break;
      const text = block.text.slice(0, remaining);
      if (text) limited.push({ ...block, text });
      remaining -= text.length;
    }
    const bodyChars = limited.reduce((sum, block) => sum + (block.type === 'image' ? 0 : block.text.length), 0);
    const images = limited.filter((block) => block.type === 'image');
    return {
      ...metadata,
      content: limited,
      images,
      nextUrl: nextArticleUrl(document, orderedContainers, pageUrl),
      available: bodyChars >= 120,
      error: bodyChars >= 120 ? '' : 'No article content found.',
    };
  }

  function parseArticleHtml(html, pageUrl, fallbackTitle = '', DOMParserImpl = globalThis.DOMParser) {
    if (typeof DOMParserImpl !== 'function') throw new Error('This app does not have a DOM parser available.');
    const document = new DOMParserImpl().parseFromString(String(html || ''), 'text/html');
    return extractReadableArticle(document, pageUrl, fallbackTitle);
  }

  function readGoogleNewsLinkData(html, googleUrl, DOMParserImpl = globalThis.DOMParser) {
    if (typeof DOMParserImpl !== 'function') throw new Error('This app does not have a DOM parser available.');
    const url = new URL(googleUrl);
    if (url.protocol !== 'https:' || url.hostname.toLowerCase() !== 'news.google.com') {
      throw new Error('This is not a Google News article link.');
    }
    const document = new DOMParserImpl().parseFromString(String(html || ''), 'text/html');
    const element = document.querySelector('[data-n-a-id][data-n-a-ts][data-n-a-sg]');
    const id = normalizedText(element?.getAttribute('data-n-a-id'));
    const signature = normalizedText(element?.getAttribute('data-n-a-sg'));
    const timestamp = Number(element?.getAttribute('data-n-a-ts'));
    const pathId = url.pathname.split('/').filter(Boolean).at(-1) || '';
    if (!id || id !== pathId || !signature || !Number.isSafeInteger(timestamp) || timestamp <= 0) {
      throw new Error('Google News did not provide publisher link data for this article.');
    }
    return { id, timestamp, signature };
  }

  async function collectArticlePages(firstPage, fetchNextPage, fallbackTitle = '', DOMParserImpl = globalThis.DOMParser) {
    const firstOrigin = new URL(firstPage.publisherUrl).origin;
    const visited = new Set();
    const allBlocks = [];
    let page = firstPage;
    let metadata = null;
    let pagesRead = 0;
    while (page && pagesRead < MAX_PAGES) {
      const pageUrl = new URL(page.publisherUrl);
      if (pageUrl.origin !== firstOrigin || visited.has(pageUrl.href)) break;
      visited.add(pageUrl.href);
      const parsed = parseArticleHtml(page.html, page.publisherUrl, fallbackTitle, DOMParserImpl);
      metadata ||= parsed;
      allBlocks.push(...parsed.content);
      pagesRead++;
      if (!parsed.nextUrl || pagesRead >= MAX_PAGES) break;
      const next = sameOriginUrl(parsed.nextUrl, page.publisherUrl);
      if (!next || visited.has(next.href)) break;
      try { page = await fetchNextPage(next.href, pageUrl.hostname); }
      catch { break; }
      if (!page?.html || !page.publisherUrl) break;
    }
    const content = [];
    const seen = new Set();
    for (const block of allBlocks) {
      const key = `${block.type}|${block.type === 'image' ? block.src : block.text.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      content.push(block);
    }
    const images = content.filter((block) => block.type === 'image');
    const bodyChars = content.reduce((sum, block) => sum + (block.type === 'image' ? 0 : block.text.length), 0);
    return {
      title: metadata?.title || fallbackTitle,
      author: metadata?.author || '',
      date: metadata?.date || '',
      content,
      images,
      pagesRead,
      available: bodyChars >= 120,
      error: bodyChars >= 120 ? '' : 'No article content found.',
    };
  }

  return { extractReadableArticle, parseArticleHtml, readGoogleNewsLinkData, collectArticlePages };
});
