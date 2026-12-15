// Fazenda Horizonte Largo: monta a rolagem, as cenas presas e as interações; a abertura solta as entradas de texto no
// momento do mergulho (como a página que nasce de dentro do círculo).
import { ScrollTrigger } from './motion/ease.js';
import { criarRolagem } from './motion/rolagem.js';
import { abertura } from './motion/abertura.js';
import { revelacoes } from './motion/revela.js';
import { hero } from './motion/hero.js';
import { interacoes } from './motion/interacoes.js';
import { tema } from './motion/tema.js';
import { paralaxe } from './motion/paralaxe.js';
import { arquitetura } from './motion/arquitetura.js';
import { fecho } from './motion/fecho.js';
import { modal, menuCelular } from './motion/modal.js';
import { ancoras } from './motion/ancoras.js';
import { precarga } from './motion/precarga.js';
import { cabe } from './motion/texto.js';
import './motion/rolando.js';

const html = document.documentElement;

// fora da primeira tela, o topo ganha fundo: o menu nunca fica solto em cima de uma foto (limpo.css)
const topo = () => html.classList.toggle('rolou', scrollY > innerHeight * 0.5);
addEventListener('scroll', topo, { passive: true });
topo();

// --vh: a altura da janela em px. No toque, fixa enquanto a barra do navegador sobe e desce; no computador, acompanha
// qualquer mudança (a barra de favoritos sumia e sobrava uma faixa verde embaixo da foto)
const toque = matchMedia('(hover: none)').matches;
let altura = 0;
let largura = 0;
const medeTela = () => {
  const mudouLargura = innerWidth !== largura;
  if (toque && !mudouLargura && Math.abs(innerHeight - altura) < 120 && altura) return;
  altura = innerHeight;
  largura = innerWidth;
  html.style.setProperty('--vh', `${altura}px`);
};
medeTela();
addEventListener('resize', () => {
  medeTela();
  clearTimeout(medeTela.t);
  medeTela.t = setTimeout(() => ScrollTrigger.refresh(true), 60);
});

// sem transição no primeiro quadro (a trava sai depois de dois quadros)
requestAnimationFrame(() => requestAnimationFrame(() => html.classList.add('assentou')));

const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const fotoHero = document.querySelector('.hero__foto');

// a página inteira começa a baixar já: a abertura é o pré-carregamento (a linha vertical mostra o progresso)
const carga = precarga();

async function iniciar() {
  const lenis = criarRolagem();
  // as letras só se partem com a fonte certa na tela; a abertura só sobe com a foto decodificada
  await Promise.race([Promise.all([document.fonts.ready, fotoHero?.decode?.().catch(() => {})]), espera(2500)]);

  // títulos que não quebram sozinhos encolhem se o nome não couber (com a fonte certa já na tela)
  const nome = document.querySelector('#hero-titulo');
  cabe(nome, nome?.closest('.cont'));
  cabe(document.querySelector('.abertura__logo .h3'), document.querySelector('.abertura__logo'));

  // as cenas que mexem na altura da página vêm antes (trilho, hero), as entradas depois (contam com elas)
  hero();
  arquitetura();
  fecho();
  paralaxe();
  interacoes();
  tema();
  modal();
  menuCelular();
  ancoras();

  abertura({
    carga,
    aoMergulhar: () => revelacoes(),
    aoTerminar: () => ScrollTrigger.refresh(),
  });
}

iniciar();
