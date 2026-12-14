'use strict';
// Locale scripts contain text only; all UI and music logic is shared.
const atlasLocale = document.documentElement.lang === 'en' ? 'en' : 'ru';
const atlasText = key => {
  const value = globalThis.ATLAS_MESSAGES[key];
  if (typeof value !== 'string') throw new Error('Missing translation: ' + key);
  return value;
};
const $ = id => document.getElementById(id);
