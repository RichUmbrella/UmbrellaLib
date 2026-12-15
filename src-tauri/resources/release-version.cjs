'use strict';

function parseReleaseVersion(value) {
  // Trim so a padded current version (" 1.8.0 ") does not make the update
  // check throw instead of reporting up-to-date / available.
  let normalized = String(value || '').trim().replace(/^v/i, '').trim();
  // GitHub releases for this app have also used V2.1-style tags. Treat a
  // two-component stable tag as the matching .0 patch release.
  normalized = normalized.replace(/^((?:0|[1-9]\d*)\.(?:0|[1-9]\d*))(?=$|[-+])/, '$1.0');
  const match = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/.exec(normalized);
  if (!match) return null;
  const prerelease = match[4] ? match[4].split('.') : [];
  if (prerelease.some((part) => /^\d+$/.test(part) && part.length > 1 && part.startsWith('0'))) return null;
  return { major: match[1], minor: match[2], patch: match[3], prerelease };
}

function compareReleaseVersions(left, right) {
  const a = parseReleaseVersion(left), b = parseReleaseVersion(right);
  if (!a || !b) throw Error('A release version is not valid semantic version syntax.');
  for (const key of ['major', 'minor', 'patch']) {
    const x = BigInt(a[key]), y = BigInt(b[key]);
    if (x !== y) return x > y ? 1 : -1;
  }
  if (!a.prerelease.length && !b.prerelease.length) return 0;
  if (!a.prerelease.length) return 1;
  if (!b.prerelease.length) return -1;
  for (let i = 0; i < Math.max(a.prerelease.length, b.prerelease.length); i++) {
    const x = a.prerelease[i], y = b.prerelease[i];
    if (x == null) return -1;
    if (y == null) return 1;
    if (x === y) continue;
    const xn = /^\d+$/.test(x), yn = /^\d+$/.test(y);
    if (xn && yn) { const xNumber = BigInt(x), yNumber = BigInt(y); return xNumber > yNumber ? 1 : -1; }
    if (xn !== yn) return xn ? -1 : 1;
    return x > y ? 1 : -1;
  }
  return 0;
}

module.exports = { parseReleaseVersion, compareReleaseVersions };
