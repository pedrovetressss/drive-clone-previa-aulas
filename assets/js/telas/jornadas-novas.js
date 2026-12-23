// Jornadas refeitas no flow alinhado: cena visual integrada, legenda curta,
// essencial na tela (problema, ganho, como faz, custo, limite). Sem status interno.
import { esc } from '../ui.js?v=202612222110';
import * as C from '../conta.js?v=202612222110';
import * as D from '../dados.js?v=202612222110';
const A = '../assets/midia/aula-visual/';
let cache = null;
export async function carregarJornadasNovas() {
  if (!cache) {
    const d = await D.json('jornadas-novas');
    cache = new Map();
    for (const j of d.jornadas) for (const i of j.ilhas) for (const m of i.missoes) cache.set(m.id, m);
  }
  return cache;
}
export const ehJornadaNova = (id) => id !== 'claude-do-zero';
const logoNome = (f) => ({ 'claude-icon-rounded.svg':'Claude','gemini-icon.png':'Gemini','meta.svg':'Meta','googlemaps.svg':'Google Maps','supabase.svg':'Supabase','cloudflare.svg':'Cloudflare','github.png':'GitHub','opencode-logo.svg':'OpenCode','higgsfield.png':'Higgsfield','google.svg':'Google','omniroute-logo.svg':'OmniRoute','obsidian.svg':'Obsidian','telegram.svg':'Telegram','expo.png':'Expo','openbot.png':'OpenBot','antigravity-icon.svg':'Antigravity','remotion.png':'Remotion','stripe.svg':'Stripe' }[f] || '');
const no = (e, k) => `<figure class="jn-no" style="--d:${k * 130}ms">${e.logo ? `<img class="jn-logo" src="${A}${esc(e.logo)}" alt="${esc(logoNome(e.logo))}" loading="lazy">` : `<img class="jn-ic" src="${A}icones/${esc(e.icone || 'sparkles')}.svg" alt="" aria-hidden="true">`}<figcaption>${esc(e.rotulo)}${e.logo && logoNome(e.logo) && !e.rotulo.toLowerCase().includes(logoNome(e.logo).toLowerCase()) ? `<small>${esc(logoNome(e.logo))}</small>` : ''}</figcaption></figure>`;
const cena = (m) => {
  const els = m.cena.elementos || [];
  const setas = ['fluxo','chat','automacao','video','loja','funil'].includes(m.cena.tipo);
  const corpo = els.map((e, k) => `${k && setas ? '<span class="jn-seta" aria-hidden="true">→</span>' : ''}${no(e, k)}`).join('');
  return `<div class="jn-cena jn-${esc(m.cena.tipo)}" aria-label="Cena da etapa"><div class="jn-nos">${corpo}</div>
    <div class="jn-resultado"><img src="${A}icones/badge-check.svg" alt="" aria-hidden="true"><span><small>Resultado</small><b>${esc(m.cena.resultadoVisual)}</b></span></div></div>`;
};
const fato = (r, t) => `<div class="jn-fato"><b>${esc(r)}</b><span>${esc(t)}</span></div>`;
const copiar = (t) => `<button type="button" class="jn-copiar" data-copiar="${esc(t)}">Copiar</button>`;
const CSS = `<style>
.jn{--ink:#17102b;--mut:#5c5570;--lima:#c6f542;--roxo:#5b3df0;display:grid;gap:14px}
.jn-barra{height:6px;border-radius:99px;background:rgba(127,120,160,.28);overflow:hidden}.jn-barra i{display:block;height:100%;background:var(--lima);border-radius:99px;transition:width .35s ease}
.jn-abas{display:flex;gap:6px;flex-wrap:wrap}.jn-abas button{border:1px solid rgba(127,120,160,.35);background:transparent;color:inherit;border-radius:99px;padding:7px 13px;font:inherit;font-size:.85rem;cursor:pointer}
.jn-abas button[aria-selected="true"]{background:var(--lima);color:#17102b;border-color:transparent;font-weight:700}
.jn-card{background:#fff;color:var(--ink);border-radius:22px;padding:18px 16px;display:grid;gap:13px;box-shadow:0 18px 40px rgba(10,4,40,.28)}
.jn-card h2{color:var(--ink);margin:0;font-size:1.42rem;line-height:1.12;letter-spacing:-.02em;max-width:20ch}
.jn-legenda{margin:0;color:var(--mut);line-height:1.45;max-width:58ch}
.jn-cena{position:relative;overflow:hidden;border-radius:22px;padding:16px 14px;background:radial-gradient(120% 90% at 88% -10%,rgba(198,245,66,.38),transparent 55%),linear-gradient(160deg,#fdfcff,#f1edff);border:1px solid #e6e1f8;display:grid;gap:14px}
.jn-nos{display:flex;flex-wrap:wrap;align-items:stretch;justify-content:center;gap:10px}
.jn-grade .jn-nos,.jn-calendario .jn-nos{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr))}
.jn-antes-depois .jn-nos{display:grid;grid-template-columns:1fr 1fr}
.jn-antes-depois .jn-no:first-child{opacity:.62;filter:saturate(.4)}
.jn-antes-depois .jn-no:last-child{border-color:#2e7d12;background:#f2f9e2}
.jn-numero .jn-no:first-child{background:#17102b;color:#fff}.jn-numero .jn-no:first-child figcaption{color:#fff}.jn-numero .jn-ic{filter:none}
.jn-mapa .jn-nos{background-image:linear-gradient(90deg,rgba(91,61,240,.12) 1px,transparent 1px),linear-gradient(rgba(91,61,240,.12) 1px,transparent 1px);background-size:34px 34px;border-radius:16px;padding:14px}
.jn-funil .jn-no{flex:1 1 100px}.jn-funil .jn-no:last-child{background:#f2f9e2;border-color:#2e7d12}
.jn-no{margin:0;flex:1 1 104px;max-width:190px;background:#fff;border:2px solid #17102b;border-radius:18px;padding:13px 10px;display:grid;justify-items:center;align-content:center;gap:8px;text-align:center;box-shadow:0 12px 26px rgba(23,16,43,.12);animation:jn-rise .65s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--d,0ms)}
.jn-no figcaption{font-weight:850;font-size:.86rem;line-height:1.3;display:grid;gap:2px;overflow-wrap:anywhere;min-width:0}.jn-no small{color:var(--mut);font-weight:700}
.jn-logo{height:52px;max-width:82px;object-fit:contain}.jn-ic{width:40px;height:40px}
.jn-seta{align-self:center;font-weight:950;font-size:1.2rem;color:var(--roxo);animation:jn-nudge 1.6s ease-in-out infinite}
.jn-resultado{display:flex;gap:11px;align-items:flex-start;background:#f2f9e2;border:1.5px solid #b9d97a;border-radius:16px;padding:12px 14px;animation:jn-rise .65s .45s cubic-bezier(.22,1,.36,1) both}
.jn-resultado img{width:26px;height:26px;flex:none}.jn-resultado span{display:grid;gap:2px}.jn-resultado small{text-transform:uppercase;letter-spacing:.06em;font-weight:900;color:#2e7d12;font-size:.68rem}.jn-resultado b{line-height:1.4}
@keyframes jn-rise{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}
@keyframes jn-nudge{50%{transform:translateX(4px)}}
.jn-fatos{display:grid;border:1.5px solid #e2def0;border-radius:16px;overflow:hidden}
.jn-fato{display:grid;grid-template-columns:104px 1fr;gap:10px;padding:10px 12px;background:#fbfaff}.jn-fato+.jn-fato{border-top:1px solid #e9e5f6}
.jn-fato span{color:var(--mut);line-height:1.45}
.jn-dica{background:#fff8d6;border:1.5px dashed #d9a400;color:#5c4300;border-radius:12px;padding:10px 12px;line-height:1.45;margin:0}
.jn-passos{display:grid;gap:14px;margin:0;padding:0;list-style:none;counter-reset:jnp}
.jn-passo{display:grid;grid-template-columns:34px 1fr;gap:12px}.jn-passo::before{counter-increment:jnp;content:counter(jnp);width:34px;height:34px;border-radius:50%;background:#17102b;color:var(--lima);font-weight:900;display:grid;place-items:center}
.jn-passo>div{display:grid;gap:8px;min-width:0}.jn-passo h3{margin:5px 0 0;color:var(--ink)}
.jn-terminal{background:#14101f;color:#e8f5c8;border-radius:16px;padding:14px 16px;font-family:ui-monospace,Menlo,monospace;font-size:.88rem;line-height:1.6;overflow-x:auto;white-space:pre-wrap;word-break:break-word}
.jn-copiar{justify-self:start;background:#17102b;color:#c6f542;border:2px solid #17102b;font-weight:800;border-radius:99px;padding:9px 16px;cursor:pointer}
.jn-alerta{display:flex;gap:11px;background:#fff1f1;border:1.5px solid #e5484d;color:#6b1113;border-radius:14px;padding:12px 14px;line-height:1.45}
.jn-alerta img{width:24px;height:24px;flex:none}
.jn-check{background:#f2f9e2;border:1.5px solid #b9d97a;border-radius:14px;padding:13px 15px}.jn-check ul{margin:0;padding-left:20px;line-height:1.5}
.jn-nav{display:flex;justify-content:space-between;gap:10px;align-items:center}.jn-conta{font-size:.85rem;opacity:.75;text-align:center}
.jn-links{display:grid;gap:8px;margin:0;padding-left:20px;line-height:1.5}.jn-links a{color:var(--roxo);font-weight:700}
.jn-nota{width:100%;border:2px solid #e2def0;border-radius:14px;padding:12px;font:inherit;box-sizing:border-box}
@media(max-width:480px){.jn-fato{grid-template-columns:88px 1fr}.jn-no{flex-basis:92px;min-width:0}.jn-seta{display:none}}
@media(prefers-reduced-motion:reduce){.jn *{animation:none!important;transition:none!important}}
</style>`;
function telas(m) {
  return [
    { rotulo: 'Entender e decidir', titulo: m.titulo, corpo: `${cena(m)}<p class="jn-legenda">${esc(m.legenda)}</p>
      <div class="jn-fatos">${fato('Problema', m.problema)}${fato('Você ganha', m.ganho)}${fato('Quanto custa', m.custo)}${fato('O limite', m.limite)}</div>
      <p class="jn-dica"><b>Dica de dentro:</b> ${esc(m.dica)}</p>` },
    { rotulo: 'Executar e conferir', titulo: `Agora é fazer: ${m.titulo}`, corpo: `<p class="jn-legenda">Na ordem. Copie, cole, confira.</p>
      <ol class="jn-passos">${m.passos.map((p) => `<li class="jn-passo"><div><h3>${esc(p.titulo)}</h3><p class="jn-legenda">${esc(p.texto)}</p>${p.copiar ? `<div class="jn-terminal">${esc(p.copiar)}</div>${copiar(p.copiar)}` : ''}</div></li>`).join('')}</ol>
      <div class="jn-alerta"><img src="${A}icones/triangle-alert.svg" alt="" aria-hidden="true"><span>${esc(m.erro)}</span></div>
      <div class="jn-check"><b>Deu certo quando:</b><ul>${m.check.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` },
  ];
}
function materiais(m) {
  const links = (m.materiais || []).filter((x) => x.url);
  const textos = (m.materiais || []).filter((x) => x.texto);
  const copiaveis = m.passos.map((p) => p.copiar).filter(Boolean);
  return `<div style="display:grid;gap:10px">
    ${links.length ? `<section class="jn-card"><h2>Links desta etapa</h2><ul class="jn-links">${links.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.titulo)}</a></li>`).join('')}</ul></section>` : ''}
    ${textos.map((x) => `<section class="jn-card"><h2>${esc(x.titulo)}</h2><p class="jn-legenda">${esc(x.texto)}</p></section>`).join('')}
    ${copiaveis.length ? `<section class="jn-card"><h2>Para copiar e colar</h2>${copiaveis.map((t) => `<div class="jn-terminal">${esc(t)}</div>${copiar(t)}`).join('')}</section>` : ''}
  </div>`;
}
export function fluxoJornadaNovaHTML(j, m) {
  return `${CSS}<section class="jn" data-jn="${esc(m.id)}" aria-label="${esc(m.titulo)}">
    <div class="jn-barra" role="progressbar" aria-valuemin="0" aria-valuemax="2" aria-valuenow="1" aria-label="Progresso da etapa"><i data-jn-barra style="width:50%"></i></div>
    <div class="jn-abas" role="tablist" aria-label="Partes da etapa">
      <button type="button" role="tab" aria-selected="true" data-jn-aba="passos">Passo a passo</button>
      <button type="button" role="tab" aria-selected="false" data-jn-aba="materiais">Materiais</button>
      <button type="button" role="tab" aria-selected="false" data-jn-aba="anotacoes">Anotações</button></div>
    <div data-jn-corpo></div>
    <nav class="jn-nav"><button type="button" class="btn fantasma" data-jn-voltar>Voltar</button><span class="jn-conta" data-jn-conta></span>
    <button type="button" class="btn acao" data-jn-avancar>Ir para a execução</button></nav></section>`;
}
export function montarJornadaNova(raiz, j, m, spec, sinal) {
  const el = raiz.querySelector(`[data-jn="${m.id}"]`); if (!el || !spec) return;
  let i = 0; let aba = 'passos';
  const corpo = el.querySelector('[data-jn-corpo]');
  function desenhar() {
    const ts = telas(spec);
    el.querySelector('[data-jn-barra]').style.width = `${(i + 1) / ts.length * 100}%`;
    el.dataset.pagina = aba === 'passos' ? String(i + 1) : 'aba';
    el.querySelector('.jn-barra').setAttribute('aria-valuenow', String(i + 1));
    el.querySelector('[data-jn-conta]').textContent = aba === 'passos' ? `Página ${i + 1} de ${ts.length} · ${ts[i].rotulo}` : '';
    el.querySelector('[data-jn-voltar]').disabled = aba !== 'passos' || i === 0;
    const avancar = el.querySelector('[data-jn-avancar]');
    avancar.style.display = aba === 'passos' && i === ts.length - 1 ? 'none' : '';
    avancar.textContent = aba !== 'passos' ? 'Voltar ao passo a passo' : 'Ir para a execução';
    el.querySelectorAll('[data-jn-aba]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.jnAba === aba)));
    if (aba === 'materiais') corpo.innerHTML = materiais(spec);
    else if (aba === 'anotacoes') {
      corpo.innerHTML = `<section class="jn-card"><h2>Suas anotações</h2><p class="jn-legenda">Anote custo, link ou onde parou. Fica salvo neste aparelho, só para você.</p><textarea class="jn-nota" data-jn-nota rows="5">${esc(C.lembrado(`anotacao-${m.id}`) || '')}</textarea></section>`;
      corpo.querySelector('[data-jn-nota]').addEventListener('input', (e) => C.lembrar(`anotacao-${m.id}`, e.target.value));
    } else corpo.innerHTML = `<article class="jn-card"><h2>${esc(ts[i].titulo)}</h2>${ts[i].corpo}</article>`;
  }
  el.addEventListener('click', async (e) => {
    const cp = e.target.closest('[data-copiar]');
    if (cp) { try { await navigator.clipboard.writeText(cp.dataset.copiar); cp.textContent = 'Copiado'; } catch { cp.textContent = 'Selecione e copie'; } return; }
    const abaBtn = e.target.closest('[data-jn-aba]'); if (abaBtn) { aba = abaBtn.dataset.jnAba; desenhar(); return; }
    if (e.target.closest('[data-jn-voltar]')) { if (i > 0) i -= 1; desenhar(); return; }
    if (e.target.closest('[data-jn-avancar]')) {
      if (aba !== 'passos') { aba = 'passos'; desenhar(); return; }
      if (i < 1) { i += 1; desenhar(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
  }, { signal: sinal });
  desenhar();
}
