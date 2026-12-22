// Aula visual (clone de teste, 22/12/2026): um passo por tela, workflow visual,
// card branco, texto só legenda humana. Usado na ilha 1 do JARVIS e no método OmniRoute.
import { esc, ic } from '../ui.js?v=202612220140';
import * as C from '../conta.js?v=202612220140';

const A = '../assets/midia/aula-visual/';
const logo = (f, alt, cls = '') => `<img class="av-logo ${cls}" src="${A}${f}" alt="${esc(alt)}" loading="lazy">`;
const onda = `<span class="av-onda" aria-hidden="true">${'<i></i>'.repeat(9)}</span>`;
const icone = (n, cls = '') => `<img class="av-icone ${cls}" src="${A}icones/${n}.svg" alt="" aria-hidden="true">`;
const seta = icone('arrow-right', 'seta');
const mic = `<span class="av-mic">${icone('mic')}</span>`;

export const ROTAS = {
  celular: { nome: 'Só tenho celular', ferramenta: 'Muse ou Gemini app', linha: 'Você conversa por voz no celular. Ele não controla um computador, e isso fica dito antes.' },
  pc_gratis: { nome: 'Tenho computador e não quero gastar', ferramenta: 'Antigravity', linha: 'Agente trabalhando no seu computador, de graça, com a sua conta Google.' },
  pc_investindo: { nome: 'Tenho computador e topo investir', ferramenta: 'Claude Code', linha: 'O caminho pago, para quando o grátis ficar pequeno para o seu uso.' },
};
export function rotaDoPerfil() {
  const q = C.E.perfil?.quiz_v3 || {};
  const local = C.lembrado('rota-aula');
  if (local && ROTAS[local]) return local;
  if (q.p6 === 'celular') return 'celular';
  if (q.p6 === 'pc') return q.p7 === 'investir' ? 'pc_investindo' : 'pc_gratis';
  return 'pc_gratis';
}

const CSS = `<style>
.av{--av-ink:#17102b;--av-mut:#5c5570;--av-lima:#c6f542;--av-roxo:#5b3df0;display:grid;gap:14px}
.av-barra{height:6px;border-radius:99px;background:rgba(127,120,160,.28);overflow:hidden}
.av-barra i{display:block;height:100%;border-radius:99px;background:var(--av-lima);transition:width .35s ease}
.av-abas{display:flex;gap:6px;flex-wrap:wrap}
.av-abas button{border:1px solid rgba(127,120,160,.35);background:transparent;color:inherit;border-radius:99px;padding:7px 13px;font:inherit;font-size:.85rem;cursor:pointer}
.av-abas button[aria-selected="true"]{background:var(--av-lima);color:#17102b;border-color:transparent;font-weight:700}
.av-cena{background:#fff;color:var(--av-ink);border-radius:22px;padding:22px 18px;display:grid;gap:16px;box-shadow:0 18px 40px rgba(10,4,40,.28)}
.av-cena h2{color:var(--av-ink);margin:0;font-size:1.55rem;line-height:1.12;letter-spacing:-.02em}
.av-legenda{margin:0;color:var(--av-mut);font-size:1rem;line-height:1.45}
.av-fluxo{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:8px 0}
.av-logo{width:64px;height:64px;object-fit:contain}
.av-logo.grande{width:92px;height:92px}
.av-icone{display:inline-block;width:22px;height:22px;flex:none;vertical-align:-4px}.av-icone.seta{width:30px;height:30px}.av-icone.grande{width:56px;height:56px}.av-dica .av-icone,.av-alerta .av-icone{width:20px;height:20px;margin-right:2px}.av-logo-inline{display:inline-block;width:24px;height:30px;object-fit:contain;vertical-align:-8px;margin-right:6px}
.av-onda{display:inline-flex;gap:3px;align-items:center;height:44px}
.av-onda i{width:5px;border-radius:99px;background:var(--av-roxo);animation:avOnda 1.1s ease-in-out infinite}
.av-onda i:nth-child(odd){height:18px}.av-onda i:nth-child(even){height:34px}.av-onda i:nth-child(5){height:44px}
@keyframes avOnda{50%{transform:scaleY(.45)}}
@media(prefers-reduced-motion:reduce){.av-onda i{animation:none}}
.av-mic{width:58px;height:58px;border-radius:50%;background:#17102b;display:grid;place-items:center}.av-mic .av-icone{width:28px;height:28px;filter:invert(1)}
.av-pasta{display:grid;place-items:center}
.av-pagina{border:2px solid #17102b;border-radius:14px;padding:14px;display:grid;gap:7px;min-width:150px;background:#fff}
.av-pagina b{font-size:1.05rem}.av-pagina>span:not(.preco):not(.botao){height:8px;border-radius:99px;background:#e6e2f2}
.av-pagina .preco{font-size:1.5rem;font-weight:900;color:#2e7d12}
.av-pagina .botao{background:var(--av-lima);border-radius:99px;text-align:center;font-weight:800;padding:7px}
.av-dica{justify-self:end;background:#fff8d6;border:1.5px dashed #d9a400;color:#5c4300;border-radius:12px;padding:9px 12px;font-size:.88rem;max-width:88%}
.av-opcoes{display:grid;gap:10px}
.av-opcao{display:flex;gap:13px;align-items:center;text-align:left;width:100%;background:#fff;color:var(--av-ink);border:2px solid #e2def0;border-radius:18px;padding:14px;font:inherit;cursor:pointer}
.av-opcao[aria-pressed="true"]{border-color:#2e7d12;box-shadow:0 0 0 3px rgba(198,245,66,.55)}
.av-opcao .av-logo{width:52px;height:52px;flex:none}
.av-opcao b{display:block;font-size:1.02rem}.av-opcao small{color:var(--av-mut);line-height:1.35;display:block;margin-top:2px}
.av-selo{margin-left:auto;flex:none;background:#eef7d8;color:#2e7d12;font-weight:900;border-radius:99px;padding:5px 10px;font-size:.85rem}
.av-terminal{background:#14101f;color:#e8f5c8;border-radius:16px;padding:16px;font-family:ui-monospace,Menlo,monospace;font-size:.92rem;line-height:1.65;overflow-x:auto;white-space:pre-wrap;word-break:break-word}
.av-terminal .dim{color:#9a93b8}
.av-alerta{display:flex;gap:11px;align-items:flex-start;background:#fff1f1;border:1.5px solid #e5484d;color:#6b1113;border-radius:14px;padding:12px 14px;font-size:.95rem;line-height:1.4}
.av-alerta .tri{display:grid;place-items:center;padding-top:1px}.av-alerta .tri .av-icone{width:26px;height:26px}
.av-numero{font-size:3.4rem;font-weight:950;letter-spacing:-.04em;line-height:.95}
.av-barras{display:grid;gap:9px}
.av-linha-barra{display:grid;grid-template-columns:104px 1fr 74px;gap:9px;align-items:center;font-size:.88rem}
.av-trilho{height:14px;border-radius:99px;background:#eeeaf8;overflow:hidden}
.av-trilho i{display:block;height:100%;background:var(--av-roxo);border-radius:99px}
.av-nav{display:flex;justify-content:space-between;gap:10px;align-items:center}
.av-conta{font-size:.85rem;opacity:.75}
.av-materiais{display:grid;gap:10px}
.av-materiais .av-cena{padding:16px}
.av-copiar{align-self:start}
@media(max-width:480px){.av-numero{font-size:2.7rem}.av-logo.grande{width:74px;height:74px}.av-linha-barra{grid-template-columns:88px 1fr 64px}}
</style>`;

function fluxoIlha1(rota) {
  const r = ROTAS[rota];
  const instala = rota === 'celular'
    ? `<div class="av-fluxo">${mic}${onda}${logo('gemini-icon.png', 'Gemini', 'grande')}</div>
       <div class="av-terminal">Abra o Gemini app → Live → fale.
<span class="dim">Sem instalar nada no computador, porque não tem computador nesta rota.</span></div>
       <p class="av-legenda">Você conversa por voz no celular. O limite honesto: ele não mexe nos arquivos de um computador.</p>`
    : rota === 'pc_investindo'
    ? `<div class="av-fluxo">${mic}${onda}${logo('claude-icon-rounded.svg', 'Claude Code', 'grande')}</div>
       <div class="av-terminal">Instale o Claude Code e entre com a sua conta.
<span class="dim">Plano pago: é informação, não venda. A Drive não vende a ferramenta.</span></div>
       <p class="av-legenda">Você pede falando e ele trabalha na sua pasta. Se o plano pesar, a rota grátis continua aberta.</p>`
    : `<div class="av-fluxo">${mic}${onda}${logo('antigravity-icon.svg', 'Antigravity', 'grande')}</div>
       <div class="av-terminal">$ agy
<span class="dim">entre com a sua conta Google pessoal</span>
&gt; /voice live
<span class="dim">“Organiza esta pasta e monta a página da oferta.”</span></div>
       <div class="av-alerta"><span class="tri">${icone('triangle-alert')}</span><span><b>Antes de começar:</b> o grátis tem teto semanal. Quando bater, ele pausa e volta na semana seguinte. Confira com <b>/usage</b>.</span></div>`;
  return [
    { titulo: 'Você pede falando. Ele entrega pronto.', corpo: `
      <div class="av-fluxo">${mic}${onda}${logo('antigravity-icon.svg', 'Antigravity')}${seta}<span class="av-pasta">${icone('folder-open','grande')}</span>${seta}
        <span class="av-pagina"><b>Página da oferta</b><span></span><span></span><span class="preco">R$ 97</span><span class="botao">Quero entrar</span></span></div>
      <p class="av-legenda">Uma pasta bagunçada vira uma página pronta para vender. Sem você abrir editor nenhum.</p>
      <p class="av-dica">${icone('lightbulb')} Dica de dentro: peça uma tarefa real sua, não um teste. É aí que você sente o ganho.</p>` },
    { titulo: 'Como você vai fazer?', corpo: `
      <p class="av-legenda">Escolha pela sua situação de hoje. Dá para trocar depois, sem refazer a ilha.</p>
      <div class="av-opcoes" role="group" aria-label="Escolha a sua situação">
        <button type="button" class="av-opcao" data-rota="celular" aria-pressed="${rota === 'celular'}">${logo('gemini-icon.png', 'Gemini')}<span><b>Só tenho celular</b><small>Muse ou Gemini app, por voz. Não controla computador.</small></span><span class="av-selo">R$ 0</span></button>
        <button type="button" class="av-opcao" data-rota="pc_gratis" aria-pressed="${rota === 'pc_gratis'}">${logo('antigravity-icon.svg', 'Antigravity')}<span><b>Tenho computador e não quero gastar</b><small>Antigravity com a sua conta Google, agente trabalhando na pasta.</small></span><span class="av-selo">R$ 0</span></button>
        <button type="button" class="av-opcao" data-rota="pc_investindo" aria-pressed="${rota === 'pc_investindo'}">${logo('claude-icon-rounded.svg', 'Claude Code')}<span><b>Tenho computador e topo investir</b><small>Claude Code, plano pago da Anthropic. Informação, não venda.</small></span><span class="av-selo">pago</span></button>
      </div>` },
    { titulo: rota === 'celular' ? 'Abra e fale.' : 'Instala e já fala.', corpo: instala },
    { titulo: 'Pronto. O trabalho saiu.', corpo: `
      <div class="av-fluxo"><span class="av-pagina"><b>Página da oferta</b><span></span><span></span><span class="preco">R$ 97</span><span class="botao">Quero entrar</span></span>${seta}<span class="av-numero">R$ 0</span></div>
      <p class="av-legenda">${esc(r.linha)} Confira o que ele fez e ajuste falando, até ficar do seu jeito.</p>
      <p class="av-dica">${icone('lightbulb')} Próxima vantagem: <a href="#/omniroute">30 milhões de tokens de graça com o OmniRoute</a>.</p>` },
  ];
}

function fluxoOmni() {
  const barra = (nome, pct, valor) => `<div class="av-linha-barra"><span>${nome}</span><span class="av-trilho"><i style="width:${pct}%"></i></span><b>${valor}</b></div>`;
  return [
    { titulo: '30 milhões de tokens. De graça.', corpo: `
      <div class="av-fluxo"><span class="av-numero">30M</span>${seta}${logo('omniroute-logo.png', 'OmniRoute', 'grande')}${seta}<span class="av-pasta">${icone('wrench','grande')}</span></div>
      <p class="av-legenda">Você junta a cota grátis de vários provedores num lugar só. Quando um acaba, ele troca sozinho para o próximo.</p>
      <p class="av-dica">${icone('lightbulb')} Dica de dentro: o OmniRoute não cria token. Ele empilha o grátis que você já tem direito.</p>` },
    { titulo: 'A conta, aberta.', corpo: `
      <div class="av-barras">
        ${barra('Gemini', 41, '1,04M/dia')}${barra('Cloudflare', 29, '732 mil/dia')}${barra('Groq', 24, '600 mil/dia')}${barra('OpenRouter', 4, '100 mil/dia')}${barra('SambaNova', 3, '80 mil/dia')}
      </div>
      <p class="av-legenda">Teto de uns <b>76 milhões por mês</b>, uma conta legítima por provedor. Usando metade, ainda passa de 30 milhões.</p>
      <p class="av-dica">${icone('triangle-alert')} Pedido médio de 2 mil tokens. Contexto gigante gasta a cota em pedido, não em token.</p>` },
    { titulo: 'Monta em quatro passos.', corpo: `
      <div class="av-terminal">$ npm install -g omniroute
$ omniroute
<span class="dim">painel: http://localhost:20128</span>
Providers → cole a chave grátis de cada provedor
Sua ferramenta → http://localhost:20128/v1 · modelo: auto</div>
      <p class="av-legenda">As chaves ficam no seu computador. A sua ferramenta passa a gastar a cota empilhada, sem você trocar de conta na mão.</p>
      <p class="av-dica">${icone('lock')} Prenda em 127.0.0.1 e exija chave. Porta aberta na rede é terceiro gastando a sua cota.</p>` },
    { titulo: 'Confira o que sobrou hoje.', corpo: `
      <div class="av-fluxo">${logo('omniroute-logo.png', 'OmniRoute', 'grande')}<span class="av-numero">76M</span></div>
      <p class="av-legenda">No painel, a página <b>Free tiers</b> mostra o que sobrou de cada provedor. É ali que você sabe, sem chute, quanto ainda tem.</p>
      <div class="av-alerta"><span class="tri">${icone('triangle-alert')}</span><span><b>Dado de cliente fica fora da rota grátis.</b> No tier grátis, o provedor pode ler o que você manda.</span></div>` },
  ];
}

const MATERIAIS = {
  ilha1: `<div class="av-materiais">
    <section class="av-cena"><h2>Para copiar</h2><div class="av-terminal">Organiza esta pasta e monta a página da oferta com o que tem aqui. Antes de apagar qualquer arquivo, me pergunta.</div>
    <button type="button" class="btn pequeno av-copiar" data-copiar="Organiza esta pasta e monta a página da oferta com o que tem aqui. Antes de apagar qualquer arquivo, me pergunta.">Copiar o pedido</button></section>
    <section class="av-cena"><h2>Se travar</h2><p class="av-legenda">Confira a cota com <b>/usage</b>. Se o teto semanal bateu, o plano B grátis é o <img class="av-logo-inline" src="${A}opencode-logo.svg" alt="OpenCode">OpenCode, ou você volta na semana seguinte sem perder nada.</p></section></div>`,
  omni: `<div class="av-materiais">
    <section class="av-cena"><h2>Para copiar</h2><div class="av-terminal">npm install -g omniroute
omniroute</div>
    <button type="button" class="btn pequeno av-copiar" data-copiar="npm install -g omniroute">Copiar a instalação</button></section>
    <section class="av-cena"><h2>Onde pegar cada chave grátis</h2><p class="av-legenda">Gemini no Google AI Studio, Groq, Cloudflare Workers AI, OpenRouter e SambaNova. Uma conta legítima por provedor, sem farm de conta.</p></section></div>`,
};

export function fluxoHTML(tipo) {
  return `${CSS}<section class="av" data-av="${tipo}" aria-label="${tipo === 'omni' ? 'Método OmniRoute' : 'Ilha 1 refeita'}">
    <div class="av-barra" role="progressbar" aria-valuemin="0" aria-valuemax="4" aria-valuenow="1" aria-label="Progresso da etapa"><i data-av-barra style="width:25%"></i></div>
    <div class="av-abas" role="tablist" aria-label="Partes da etapa">
      <button type="button" role="tab" aria-selected="true" data-av-aba="passos">Passo a passo</button>
      <button type="button" role="tab" aria-selected="false" data-av-aba="materiais">Materiais</button>
      <button type="button" role="tab" aria-selected="false" data-av-aba="anotacoes">Anotações</button>
    </div>
    <div data-av-corpo></div>
    <nav class="av-nav"><button type="button" class="btn fantasma" data-av-voltar>Voltar</button>
      <span class="av-conta" data-av-conta></span>
      <button type="button" class="btn acao" data-av-avancar>Avançar</button></nav>
  </section>`;
}

export function montarFluxo(raiz, tipo, sinal) {
  const el = raiz.querySelector(`[data-av="${tipo}"]`);
  if (!el) return;
  let rota = rotaDoPerfil();
  let i = 0; let aba = 'passos';
  const corpo = el.querySelector('[data-av-corpo]');
  const telas = () => (tipo === 'omni' ? fluxoOmni() : fluxoIlha1(rota));
  function desenhar() {
    const ts = telas();
    el.querySelector('[data-av-barra]').style.width = `${(i + 1) / ts.length * 100}%`;
    el.querySelector('.av-barra').setAttribute('aria-valuenow', String(i + 1));
    el.querySelector('[data-av-conta]').textContent = aba === 'passos' ? `${i + 1} de ${ts.length}` : '';
    el.querySelector('[data-av-voltar]').disabled = aba !== 'passos' || i === 0;
    el.querySelector('[data-av-avancar]').textContent = aba !== 'passos' ? 'Voltar ao passo a passo' : i === ts.length - 1 ? 'Concluir a etapa' : 'Avançar';
    el.querySelectorAll('[data-av-aba]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.avAba === aba)));
    if (aba === 'materiais') corpo.innerHTML = MATERIAIS[tipo === 'omni' ? 'omni' : 'ilha1'];
    else if (aba === 'anotacoes') {
      const salvo = C.lembrado(`anotacao-${tipo}`) || '';
      corpo.innerHTML = `<section class="av-cena"><h2>Suas anotações</h2>
        <p class="av-legenda">Fica salvo neste aparelho, só para você.</p>
        <textarea data-av-nota rows="5" style="width:100%;border:2px solid #e2def0;border-radius:14px;padding:12px;font:inherit" placeholder="O que você quer lembrar desta etapa?">${esc(salvo)}</textarea></section>`;
      corpo.querySelector('[data-av-nota]').addEventListener('input', (e) => C.lembrar(`anotacao-${tipo}`, e.target.value));
    } else {
      corpo.innerHTML = `<article class="av-cena"><h2>${esc(ts[i].titulo)}</h2>${ts[i].corpo}</article>`;
    }
  }
  el.addEventListener('click', (e) => {
    const abaBtn = e.target.closest('[data-av-aba]');
    if (abaBtn) { aba = abaBtn.dataset.avAba; desenhar(); return; }
    const op = e.target.closest('[data-rota]');
    if (op) { rota = op.dataset.rota; C.lembrar('rota-aula', rota); desenhar(); return; }
    if (e.target.closest('[data-av-voltar]')) { if (i > 0) i -= 1; desenhar(); return; }
    if (e.target.closest('[data-av-avancar]')) {
      if (aba !== 'passos') { aba = 'passos'; desenhar(); return; }
      const ts = telas();
      if (i < ts.length - 1) { i += 1; desenhar(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      else {
        C.lembrar(`aula-visual-${tipo}-feita`, true);
        corpo.innerHTML = `<article class="av-cena"><h2>Etapa concluída. ${icone('party-popper')}</h2>
          <p class="av-legenda">${tipo === 'omni' ? 'Você sabe montar a cota empilhada e conferir o que sobrou, sem chute.' : 'Você tem um agente trabalhando por você, na rota da sua situação.'}</p>
          ${tipo === 'ilha1' ? `<p class="av-dica">${icone('lightbulb')} <a href="#/omniroute">Agora pega os 30 milhões de tokens de graça</a>.</p>` : `<p class="av-dica">${icone('lightbulb')} <a href="#/jornada/jarvis/2">Segue para a próxima etapa do JARVIS</a>.</p>`}</article>`;
        el.querySelector('[data-av-barra]').style.width = '100%';
        el.querySelector('[data-av-conta]').textContent = `${ts.length} de ${ts.length}`;
      }
    }
  }, { signal: sinal });
  desenhar();
}

export async function telaOmni() {
  return {
    titulo: '30 milhões de tokens de graça · OmniRoute',
    html: `<div class="pagina"><div class="pagina-corpo">
      <p><a href="#/1-minuto">← Aprenda em 1 min</a></p>
      <h1>30 milhões de tokens de graça</h1>
      <p class="mudo">O método do OmniRoute, com a conta aberta e o risco dito na cara.</p>
      ${fluxoHTML('omni')}
    </div></div>`,
    montar: (el, sinal) => montarFluxo(el, 'omni', sinal),
  };
}
