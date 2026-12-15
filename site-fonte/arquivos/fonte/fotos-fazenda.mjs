// Recorta as fotos da fazenda (arquivos/fotos-fazenda/) nos formatos do site e grava em public/img/.
// Da raiz do projeto: node arquivos/fonte/fotos-fazenda.mjs
// nome no site: [foto, proporção, larguras, x, y]  (x e y: o centro do recorte, de 0 a 1)
import sharp from 'sharp';
import { resolve } from 'node:path';
const raiz = resolve(import.meta.dirname, '../..');
const foto = (n) => resolve(raiz, 'arquivos/fotos-fazenda', `${n}.jpg`);
const saida = (n, l) => resolve(raiz, 'public/img', `${n}-${l}.webp`);
const CHEIA = [960, 1440];
const GRANDE = [960, 1920]; // telas grandes: ampliar aqui, com nitidez, sai melhor que no navegador
const FOTOS = {
  arquitetura: ['historia-mata', 16 / 10, GRANDE, 0.5, 0.3],
  'arquitetura-v': ['historia-mata', 2 / 3, [1024], 0.5, 0.5], // celular: a foto inteira, em pé
  cta: ['ano-verao', 16 / 9, GRANDE, 0.5, 0.5],
  'razoes-1': ['leite-vacas', 3 / 2, [600, 1500], 0.4, 0.5],
  'razoes-2': ['historia-mudas', 3 / 2, [600, 1500], 0.5, 0.45],
  'tipo-1': ['pacote-aberto', 3 / 4, [600, 1000], 0.5, 0.52],
  embalagens: ['embalagens', 3 / 2, [800, 1536], 0.5, 0.5],
  'tipo-2': ['produto-queijo', 3 / 4, [600, 800], 0.5, 0.5],
  'tipo-3': ['produto-leite', 3 / 4, [600, 800], 0.5, 0.5],
};
for (const [nome, [src, prop, larguras, x, y]] of Object.entries(FOTOS)) {
  const { width: W, height: H } = await sharp(foto(src)).metadata();
  const w = Math.round(Math.min(W, H * prop)), h = Math.round(Math.min(H, W / prop));
  const left = Math.round(Math.min(W - w, Math.max(0, x * W - w / 2))), top = Math.round(Math.min(H - h, Math.max(0, y * H - h / 2)));
  for (const l of larguras) await sharp(foto(src)).extract({ left, top, width: w, height: h }).resize(l, Math.round(l / prop)).sharpen(l > w ? { sigma: 1.1, m1: 0.6, m2: 1.6 } : { sigma: 0.5 }).webp({ quality: 84, effort: 6 }).toFile(saida(nome, l));
}

// Abertura: o nome precisa de céu limpo nos 45% de cima, e as fotos têm menos. O céu cresce para cima a partir das
// primeiras linhas da própria foto, borradas, com uma emenda suave.
const L = 1440, A = 1296, AF = 960, CEU = A - AF;
for (const [nome, src, EMENDA] of [['hero-dia', 'hero-primavera', 26], ['hero-noite', 'hero-inverno', 120]]) {
  const base = await sharp(foto(src)).resize(L, AF).removeAlpha().toBuffer();
  const faixa = await sharp(base).extract({ left: 0, top: 0, width: L, height: 12 }).resize(3, 1, { fit: 'fill' }).toBuffer();
  const ceu = await sharp(await sharp(faixa).resize(L, CEU + EMENDA, { fit: 'fill' }).toBuffer()).blur(45)
    .composite([{ input: Buffer.from(`<svg width="${L}" height="${CEU + EMENDA}"><linearGradient id="a" x2="0" y2="1"><stop stop-color="#1d3f78" stop-opacity=".34"/><stop offset="1" stop-color="#1d3f78" stop-opacity="0"/></linearGradient><rect width="100%" height="100%" fill="url(#a)"/></svg>`) }]).toBuffer();
  const { data } = await sharp(base).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let yy = 0; yy < EMENDA; yy++) for (let xx = 0; xx < L; xx++) data[(yy * L + xx) * 4 + 3] = Math.round((255 * yy) / EMENDA);
  const inteira = await sharp({ create: { width: L, height: A, channels: 3, background: '#000' } })
    .composite([{ input: ceu, top: 0, left: 0 }, { input: data, raw: { width: L, height: AF, channels: 4 }, top: CEU, left: 0 }]).png().toBuffer();
  for (const l of CHEIA) await sharp(inteira).resize(l).webp({ quality: 76, effort: 6 }).toFile(saida(nome, l));
}
