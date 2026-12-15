'use strict';

const ROMAN_NUMERALS = new Map([['ii', '2'], ['iii', '3'], ['iv', '4'], ['v', '5'], ['vi', '6'], ['vii', '7'], ['viii', '8'], ['ix', '9'], ['x', '10']]);
const AMBIGUOUS_GAME_QUERY_CONTEXT = new Map([
  ['deadlock', 'Valve'], ['control', 'Remedy'], ['prey', 'Arkane'], ['rust', 'Facepunch'],
  ['the finals', 'Embark Studios'], ['inside', 'Playdead'], ['limbo', 'Playdead'],
  ['it takes two', 'Hazelight'], ['the quarry', 'Supermassive Games'],
]);
const EXPLICIT_GAME_CONTEXT_TERMS = [
  'video game', 'video games', 'videogame', 'videogames', 'gaming', 'gameplay', 'steam', 'valve',
  'playstation', 'xbox', 'nintendo', 'epic games', 'gog', 'dlc', 'expansion', 'patch',
  'early access', 'multiplayer', 'esports', 'roguelike', 'speedrun', 'modding', 'game engine',
];
const WEAK_GAME_CONTEXT_TERMS = [
  'review', 'reviews', 'preview', 'previews', 'trailer', 'trailers', 'release date', 'launches',
  'announces', 'announced', 'reveals', 'revealed', 'update', 'updates', 'players', 'developer',
  'developers', 'studio', 'season', 'map', 'quest', 'raid', 'character', 'boss',
];
const GAME_PUBLICATION_NAMES = [
  'pc gamer', 'gamespot', 'eurogamer', 'polygon', 'kotaku', 'vg247', 'game informer',
  'gamesradar', 'rock paper shotgun', 'destructoid', 'gematsu', 'siliconera', 'push square',
  'nintendo life', 'the gamer', 'techraptor', 'ign', 'pcgamesn', 'game rant', 'gameindustry.biz',
  'gamesindustry.biz', 'video games chronicle', 'vgc', 'nintendo everything', 'insider gaming',
  'dexerto', 'playstation lifestyle', 'trueachievements', 'truetrophies', 'pure xbox', 'xboxera',
  'pc invasion', 'game developer', 'massively overpowered', 'the verge', 'engadget',
  'digital trends', 'windows central', 'playstation blog', 'xbox wire', 'nintendo', 'steam',
];
const PRICE_SALE_TERMS = /\b(?:on\s+sale|(?:steam|summer|winter|spring|autumn|fall|holiday|black\s+friday|seasonal|publisher)\s+sales?|sales?\s+(?:event|starts?|begins?|ends?|live|now|this\s+week|this\s+weekend)|discount(?:ed|s|ing)?|price\s+(?:drop|cut|slash(?:ed)?|reduction)|(?:save\s+(?:up\s+to\s+)?)?\d{1,3}\s*%\s*(?:\([^)]{0,40}\)\s*)?off|\d{1,3}%\s+discount|reduced\s+to\s+\$?\d|now\s+just\s+\$?\d|costs?\s+(?:just\s+)?\$?\d|drops?\s+to\s+\$?\d|free\s+(?:weekend|to\s+keep|on\s+steam|to\s+download)|cheap(?:er|est)?|(?:new\s+|all.time\s+)?low(?:est)?\s+price|price\s+deal|(?:game|video\s+game)\s+deals?|deals?\s+(?:on|for)\b|bundle\s+deal|under\s+\$\d+)\b/i;
const SALE_HEADLINE_RE = /\b(?:sale|sales|discount|discounted|discounts|price\s+(?:drop|cut|slash|reduction)|(?:save\s+(?:up\s+to\s+)?)?\d{1,3}\s*%\s*(?:\([^)]{0,40}\)\s*)?off|free\s+(?:weekend|to\s+keep)|(?:new\s+|all.time\s+)?low(?:est)?\s+price|(?:game|video\s+game)\s+deals?|deals?\s+(?:on|for)|bundle\s+deal)\b/i;

function normalizeNewsText(value) {
  return String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

function gameTitleTokens(value) {
  const all = normalizeNewsText(value).split(' ').filter(Boolean)
    .map((token) => ROMAN_NUMERALS.get(token) || token);
  return all;
}

function normalizedGamePhrase(value) {
  return gameTitleTokens(value).join(' ');
}

function googleNewsCoreName(value) {
  // Keep subtitles and colon-separated franchise names: dropping everything
  // after a colon made games such as "Call of Duty: Black Ops 6" query as only
  // "Call of Duty", which produced both missed stories and franchise noise.
  return String(value || '').replace(/[™®]/g, '').replace(/\s+/g, ' ').trim();
}

function buildGoogleNewsGameQuery(gameName) {
  const phrase = googleNewsCoreName(gameName).replace(/["“”]/g, '').replace(/\s+/g, ' ').slice(0, 180);
  if (!phrase) return '';
  const context = AMBIGUOUS_GAME_QUERY_CONTEXT.get(normalizedGamePhrase(phrase));
  return `"${phrase}"${context ? ` ${context}` : ''} game when:180d`;
}

function isGameSaleNews(article) {
  const title = String(article?.title || '');
  const summary = String(article?.summary || '');
  const text = `${title} ${summary}`;
  return PRICE_SALE_TERMS.test(text) || SALE_HEADLINE_RE.test(title);
}

function isRelevantGameArticle(gameName, article) {
  const rawName = String(gameName || '').trim();
  const coreName = googleNewsCoreName(rawName);
  const gamePhrase = normalizedGamePhrase(coreName);
  if (!gamePhrase || isGameSaleNews(article)) return false;
  const rawTitle = String(article?.title || '');
  const title = normalizeNewsText(rawTitle).replace(/\b(?:ii|iii|iv|v|vi|vii|viii|ix|x)\b/g, (roman) => ROMAN_NUMERALS.get(roman) || roman);
  const titleContainsGame = ` ${title} `.includes(` ${gamePhrase} `);
  if (!titleContainsGame) return false;

  // Acronym-style titles such as PEAK and GTA are often ordinary words in
  // unrelated headlines. Keep the spelling the player sees as a signal.
  const acronymTitle = /^[A-Z0-9]{2,8}$/.test(rawName);
  if (acronymTitle && !rawTitle.includes(rawName)) return false;

  const summary = normalizeNewsText(article?.summary || '');
  const hasContext = (text, terms) => terms.some((term) => (` ${text} `).includes(` ${normalizeNewsText(term)} `));
  const strongGameContext = hasContext(title, EXPLICIT_GAME_CONTEXT_TERMS) || hasContext(summary, EXPLICIT_GAME_CONTEXT_TERMS);
  const weakGameContext = hasContext(title, WEAK_GAME_CONTEXT_TERMS) || hasContext(summary, WEAK_GAME_CONTEXT_TERMS);
  const source = normalizeNewsText(article?.source || '');
  const recognizedGamingPublication = GAME_PUBLICATION_NAMES.some((name) => (` ${source} `).includes(` ${normalizeNewsText(name)} `));
  // For short, ambiguous names (Deadlock, Control, Prey, PEAK), the outlet
  // alone is not enough. Require gaming language in the headline or excerpt.
  const oneWordTitle = gamePhrase.split(' ').length === 1;
  if (oneWordTitle && !strongGameContext && !(recognizedGamingPublication && weakGameContext)) return false;
  if (!strongGameContext && !(recognizedGamingPublication && weakGameContext)) return false;

  // “Steam peak” commonly describes a player-count statistic. Do not attach
  // that phrase to the game PEAK unless the headline names PEAK explicitly.
  if (normalizedGamePhrase(coreName) === 'peak' && /\bsteam\s+peak\b/i.test(rawTitle) && !rawTitle.includes(rawName)) return false;
  return strongGameContext || (recognizedGamingPublication && weakGameContext);
}

module.exports = { buildGoogleNewsGameQuery, googleNewsCoreName, gameTitleTokens, isGameSaleNews, isRelevantGameArticle };
