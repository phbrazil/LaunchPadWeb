// Quais pads e áudios usar em cada idioma (LANG vem de lib/i18n.js).
// As edições do lápis são separadas: os pads de um idioma não mexem nos do outro.
const SOUNDS = LANG === 'en'
  ? { pads: 'pads.en.json', audios: 'audios.en.json', folder: 'audios/english/', edits: 'edits.en' }
  : { pads: 'pads.json', audios: 'audios.json', folder: 'audios/', edits: 'edits' };
