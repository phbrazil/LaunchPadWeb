// Único arquivo que sabe onde pads e áudios ficam guardados.
// Para usar banco com base64, reescreva estas 4 funções mantendo o que retornam;
// getAudio passaria a devolver Buffer.from(linha.base64, 'base64').
const fs = require('fs').promises;
const path = require('path');

const AUDIO_DIR = process.env.AUDIO_DIR || 'C:\\Users\\paulo\\Music\\LaunchPad';
const PADS_FILE = path.join(__dirname, 'pads.json');
const MIME = {
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg',
  '.m4a': 'audio/mp4', '.flac': 'audio/flac',
};

async function listPads() {
  return JSON.parse(await fs.readFile(PADS_FILE, 'utf8'));
}

async function listAudios() {
  const files = await fs.readdir(AUDIO_DIR);
  return files.filter((f) => MIME[path.extname(f).toLowerCase()]).sort();
}

// Síncrono de propósito entre ler e gravar: duas edições simultâneas não se sobrescrevem.
async function updatePad(id, changes) {
  const { readFileSync, writeFileSync, renameSync } = require('fs');
  const pads = JSON.parse(readFileSync(PADS_FILE, 'utf8'));
  const pad = pads.find((p) => p.id === id);
  if (!pad) return null;
  Object.assign(pad, changes);
  writeFileSync(PADS_FILE + '.tmp', JSON.stringify(pads, null, 2) + '\n');
  renameSync(PADS_FILE + '.tmp', PADS_FILE);
  return pad;
}

async function getAudio(id) {
  const pad = (await listPads()).find((p) => p.id === id);
  if (!pad) return null;
  const file = path.basename(pad.file);
  try {
    return {
      mime: MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      data: await fs.readFile(path.join(AUDIO_DIR, file)),
    };
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
}

module.exports = { listPads, listAudios, updatePad, getAudio };
