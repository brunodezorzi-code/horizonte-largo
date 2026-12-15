// Recorta as fotos da fazenda (arquivos/fotos-fazenda/) nos formatos do site e grava em public/img/.
// Da raiz do projeto: node arquivos/fonte/fotos-fazenda.mjs
// nome no site: [foto, proporção, larguras, x, y]  (x e y: o centro do recorte, de 0 a 1)
import sharp from 'sharp';
import { resolve } from 'node:path';
const raiz = resolve(import.meta.dirname, '../..');
const foto = (n) => resolve(raiz, 'arquivos/fotos-fazenda', `${n}.jpg`);
const saida = (n, l) => resolve(raiz, 'public/img', `${n}-${l}.webp`);
const GRANDE = [960, 1920]; // telas grandes: ampliar aqui, com nitidez, sai melhor que no navegador
const FOTOS = {
  'pomar-verao': ['pomar-verao', 3 / 2, GRANDE, 0.5, 0.5], // abertura: as quatro estações se trocam no mesmo lugar, o recorte tem de ser igual
  'pomar-outono': ['pomar-outono', 3 / 2, GRANDE, 0.5, 0.5],
  'pomar-inverno': ['pomar-inverno', 3 / 2, GRANDE, 0.5, 0.5],
  'pomar-primavera': ['pomar-primavera', 3 / 2, GRANDE, 0.5, 0.5],
  'mata-nativa': ['mata', 16 / 10, GRANDE, 0.5, 0.4],
  'arquitetura-v': ['historia-mata', 2 / 3, [1024], 0.5, 0.5], // celular: a foto inteira, em pé
  cta: ['ano-verao', 16 / 9, GRANDE, 0.5, 0.5],
  'razoes-1': ['leite-vacas', 3 / 2, [600, 1500], 0.4, 0.5],
  'razoes-2': ['historia-mudas', 3 / 2, [600, 1500], 0.5, 0.45],
  tigela: ['produto-noz-peca', 3 / 4, [600, 1000], 0.5, 0.5],
  embalagens: ['embalagens', 3 / 2, [800, 1536], 0.5, 0.5],
  'tipo-2': ['produto-queijo', 3 / 4, [600, 800], 0.5, 0.5],
  'tipo-3': ['produto-leite', 3 / 4, [600, 800], 0.5, 0.5],
};
for (const [nome, [src, prop, larguras, x, y]] of Object.entries(FOTOS)) {
  const { width: W, height: H } = await sharp(foto(src)).metadata();
  const w = Math.round(Math.min(W, H * prop)), h = Math.round(Math.min(H, W / prop));
  const left = Math.round(Math.min(W - w, Math.max(0, x * W - w / 2))), top = Math.round(Math.min(H - h, Math.max(0, y * H - h / 2)));
  for (const l of larguras) await sharp(foto(src)).extract({ left, top, width: w, height: h }).resize(l, Math.round(l / prop)).sharpen(l > w && !nome.startsWith('pomar') ? { sigma: 1.1, m1: 0.6, m2: 1.6 } : { sigma: 0.5 }).webp({ quality: 84, effort: 6 }).toFile(saida(nome, l));
}
