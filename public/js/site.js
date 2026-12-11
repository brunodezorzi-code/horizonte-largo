// Fazenda Horizonte Largo: topo que fica sólido ao rolar, entradas por seção, estações do pomar, produtos, "agora" no
// ano do pomar e o pedido pelo WhatsApp. Sem script, tudo continua visível e o formulário só não envia.
document.documentElement.classList.add('js');
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

// número do WhatsApp da fazenda, só dígitos com DDI e DDD (ex.: 5554999999999)
const WHATSAPP = '5554991593246'; // Lucas de Zorzi Benato

// topo: transparente no alto da página, verde sólido assim que a página rola
const topo = document.querySelector('[data-topo]');
const solido = () => topo.classList.toggle('is-solido', scrollY > 24);
addEventListener('scroll', solido, { passive: true });
solido();

// abertura: a árvore e a vaca riscadas a lápis, uma vez, ao abrir. Cada contorno do logo vira um traço que se desenha
// (o chão e o tronco primeiro, a copa subindo, a vaca por último); depois o preenchimento entra e o risco some.
// Sem script, ou num navegador sem animação, o logo já aparece pronto.
const desenho = document.querySelector('[data-desenho]');
if (desenho && desenho.animate) {
  const NS = 'http://www.w3.org/2000/svg';
  const g = desenho.querySelector('g');
  const cheios = [...g.querySelectorAll('path')];
  const traco = document.createElementNS(NS, 'g');
  traco.setAttribute('class', 'hero__traco');
  // o logo é preenchido com furos (evenodd); para riscar, cada contorno vira um caminho próprio
  cheios.forEach(p => p.getAttribute('d').split(/(?=M)/).forEach(d => {
    const q = document.createElementNS(NS, 'path');
    q.setAttribute('d', d);
    traco.append(q);
  }));
  g.append(traco);
  const VACA = 1700; // no desenho do logo, tudo à direita disso é a vaca e o chão dela
  const DESENHA = 1200; // ms até o último traço começar
  let fim = 0;
  [...traco.children].forEach(q => {
    const len = q.getTotalLength(), b = q.getBBox(), cx = b.x + b.width / 2;
    const ordem = cx > VACA ? .62 + .38 * (cx - VACA) / 950 : .6 * Math.max(0, 1720 - b.y - b.height) / 1680;
    const delay = 150 + ordem * DESENHA, duration = Math.min(900, 340 + len / 10);
    q.style.strokeDasharray = len;
    q.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration, delay, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'backwards' });
    fim = Math.max(fim, delay + duration);
  });
  cheios.forEach(p => p.animate([{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 700, delay: fim - 250, easing: 'ease-out', fill: 'backwards' }));
  traco.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: fim + 100, fill: 'forwards' }).finished.then(() => traco.remove());
}

// entradas: as partes de cada bloco sobem em cascata quando ele chega na tela
const blocos = document.querySelectorAll('.hero, .estacoes__texto, .produtos__texto, .ano__topo, .ano__linha, .etapas__lista, .capitulo__texto, .cupom__fala, .cupom__campos, .rodape__colunas');
blocos.forEach(b => b.classList.add('revela'));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -10% 0px' });
blocos.forEach(b => io.observe(b));

// o pomar em estações, trocando devagar
const fotos = [...document.querySelectorAll('[data-estacoes] img')];
const legenda = document.querySelector('.estacoes [data-legenda]');
if (fotos.length > 1 && !calmo) {
  let i = 0, timer;
  const troca = () => {
    fotos[i].classList.remove('is-ativa');
    i = (i + 1) % fotos.length;
    fotos[i].classList.add('is-ativa');
    legenda.textContent = fotos[i].dataset.legenda;
  };
  const liga = () => { clearInterval(timer); timer = setInterval(troca, 6500); };
  liga();
  document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : liga());
}

// produtos: escolher um nome troca a foto e o texto
const produtos = document.querySelector('.produtos');
if (produtos) {
  const abas = [...produtos.querySelectorAll('[role="tab"]')];
  const fato = produtos.querySelector('[data-fato]');
  const escolhe = aba => {
    abas.forEach(a => { a.setAttribute('aria-selected', a === aba); a.tabIndex = a === aba ? 0 : -1; });
    produtos.querySelectorAll('.produtos__foto img').forEach(o => o.classList.toggle('is-ativa', o.dataset.objeto === aba.dataset.item));
    produtos.dataset.ativo = aba.dataset.item;
    fato.textContent = aba.dataset.fato;
  };
  abas.forEach((a, k) => {
    a.tabIndex = k ? -1 : 0;
    a.addEventListener('click', () => escolhe(a));
    a.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = abas[(k + d + abas.length) % abas.length];
      n.focus(); escolhe(n);
    });
  });
}

// o ano no pomar: começa na fase de hoje; escolher outra troca a foto de fundo, a barra e o texto
const ano = document.querySelector('[data-ano]');
if (ano) {
  const fases = [...ano.querySelectorAll('[role="tab"]')];
  const texto = ano.querySelector('[data-texto]');
  const mes = new Date().getMonth() + 1;
  // a linha começa em setembro: setembro é a coluna 1, agosto a 12
  ano.querySelector('[data-hoje]').style.gridColumn = ((mes - 9 + 12) % 12) + 1;
  const escolhe = (f, primeira) => {
    fases.forEach(b => { b.setAttribute('aria-selected', b === f); b.tabIndex = b === f ? 0 : -1; });
    const els = ano.querySelectorAll('.ano__fotos img, .ano__seg');
    // na primeira vez a fase de hoje aparece direto, sem animação (a transição ficava presa fora da tela)
    if (primeira) els.forEach(el => { el.style.transition = 'none'; });
    els.forEach(el => el.classList.toggle('is-ativa', el.dataset.fase === f.dataset.fase));
    if (primeira) {
      ano.offsetWidth;
      els.forEach(el => { el.style.transition = ''; });
      texto.textContent = f.dataset.texto;
      return;
    }
    texto.classList.add('is-trocando');
    setTimeout(() => { texto.textContent = f.dataset.texto; texto.classList.remove('is-trocando'); }, calmo ? 0 : 250);
  };
  fases.forEach((f, k) => {
    f.addEventListener('click', () => escolhe(f));
    f.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = fases[(k + d + fases.length) % fases.length];
      n.focus(); escolhe(n);
    });
  });
  const agora = fases.find(f => f.dataset.meses.split(',').map(Number).includes(mes));
  agora.classList.add('is-agora');
  escolhe(agora, true);
}

// pedido: monta a mensagem e abre o WhatsApp
export function mensagem({ nome, produto, quantidade, cidade }) {
  return `Olá! Sou ${nome.trim()}${cidade.trim() ? `, de ${cidade.trim()}` : ''}. Quero ${quantidade || 1} × ${produto}. Pode me passar o valor e como entregar?`;
}
const form = document.querySelector('[data-pedido]');
form?.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const texto = mensagem(Object.fromEntries(new FormData(form)));
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
});
console.assert(mensagem({ nome: 'Ana ', produto: 'Queijo da fazenda', quantidade: '2', cidade: 'Caxias do Sul' }) === 'Olá! Sou Ana, de Caxias do Sul. Quero 2 × Queijo da fazenda. Pode me passar o valor e como entregar?', 'mensagem do pedido');
