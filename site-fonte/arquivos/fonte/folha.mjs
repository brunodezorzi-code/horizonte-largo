// folha de contato: node arquivos/fonte/folha.mjs saida.jpg arquivo1 arquivo2...
import sharp from 'sharp';
const [saida, ...fs] = process.argv.slice(2);
const W = 480, H = +process.env.ALT || 400, C = 4;
const comp = await Promise.all(fs.map(async (f, i) => ({ input: await sharp(f).resize(W, H, { fit: 'contain', background: '#777' }).flatten({ background: '#777' }).toBuffer(), left: (i % C) * W, top: Math.floor(i / C) * H })));
await sharp({ create: { width: W * C, height: H * Math.ceil(fs.length / C), channels: 3, background: '#777' } }).composite(comp).jpeg({ quality: 80 }).toFile(saida);
