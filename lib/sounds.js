// Conjuntos de pads e áudios. O inglês tem o seu; português e espanhol usam o outro.
// As edições do lápis são separadas: os pads de um conjunto não mexem nos do outro.
const SOUND_SETS = {
  pt: { pads: 'pads.json', audios: 'audios.json', folder: 'audios/', edits: 'edits' },
  en: { pads: 'pads.en.json', audios: 'audios.en.json', folder: 'audios/english/', edits: 'edits.en' },
};
// O conjunto desta página (LANG vem de lib/i18n.js). O celular avisa o PC qual é o dele.
const MY_SET = LANG === 'en' ? 'en' : 'pt';
