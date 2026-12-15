// A árvore e a vaca do logo riscadas a lápis, uma vez. Cada contorno vira um traço que se desenha (o chão e o tronco
// primeiro, a copa subindo; depois o contorno da vaca e só então os detalhes dela); depois o preenchimento entra e o risco some.
const NS = 'http://www.w3.org/2000/svg';
// no desenho do logo: à direita de 1700 é vaca; o focinho e os olhos ficam entre 1540 e 1700, abaixo da copa
const ehVaca = (b) => b.x + b.width / 2 > 1700 || (b.x > 1540 && b.y > 1200);
const DESENHA = 1500; // ms até o último traço começar

export function desenha(svg) {
  if (!svg) return;
  svg.style.visibility = 'visible';
  if (!svg.animate) return;
  const g = svg.querySelector('g');
  const cheios = [...g.querySelectorAll('path')];
  const traco = document.createElementNS(NS, 'g');
  traco.setAttribute('class', 'abertura__traco');
  // o logo é preenchido com furos (evenodd); para riscar, cada contorno vira um caminho próprio
  cheios.forEach((p) => p.getAttribute('d').split(/(?=M)/).forEach((d) => {
    const q = document.createElementNS(NS, 'path');
    q.setAttribute('d', d);
    traco.append(q);
  }));
  g.append(traco);
  let fim = 0;
  [...traco.children].forEach((q) => {
    const len = q.getTotalLength();
    const b = q.getBBox();
    let ordem = (0.6 * Math.max(0, 1720 - b.y - b.height)) / 1680;
    if (ehVaca(b)) ordem = b.width > 500 ? 0.62 : 1.1 + (0.2 * (b.x - 1540)) / 1000;
    const delay = 150 + ordem * DESENHA;
    const duration = Math.min(1000, 380 + len / 9);
    q.style.strokeDasharray = len;
    q.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration, delay, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'backwards' });
    fim = Math.max(fim, delay + duration);
  });
  cheios.forEach((p) => p.animate([{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 700, delay: fim - 250, easing: 'ease-out', fill: 'backwards' }));
  traco.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: fim + 100, fill: 'forwards' }).finished.then(() => traco.remove());
}
