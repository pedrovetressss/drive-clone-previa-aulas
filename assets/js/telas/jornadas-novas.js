// Jornadas refeitas no flow alinhado: cena visual integrada, legenda curta,
// essencial na tela (problema, ganho, como faz, custo, limite). Sem status interno.
import { esc } from '../ui.js?v=202612230300';
import * as C from '../conta.js?v=202612230300';
import * as D from '../dados.js?v=202612230300';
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

// Cor da cena = cor do elemento integrado nela (logo oficial/objeto/resultado).
// Drive (lima/roxo) fica so na estrutura: barra, aba ativa, numero do passo.
const COR_LOGO = {
  'claude-icon-rounded.svg':['#c15f3c','#faf0eb','#8a3b22'],       // Claude: argila Anthropic
  'gemini-icon.png':['#1a73e8','#e8f0fe','#174ea6'],                // Gemini: azul Google
  'antigravity-icon.svg':['#4285f4','#e8f0fe','#1a56c4'],           // Antigravity: azul Google
  'meta.svg':['#0082fb','#e5f2ff','#0057b8'],                       // Meta: azul
  'googlemaps.svg':['#ea4335','#fce8e6','#a50e0e'],                 // Maps: vermelho do pin
  'supabase.svg':['#1f9d63','#e6f7ef','#116b42'],                   // Supabase: verde da marca
  'cloudflare.svg':['#f6821f','#fef0e0','#9a4a00'],                 // Cloudflare: laranja
  'github.png':['#24292f','#eef0f2','#24292f'],                     // GitHub: preto
  'opencode-logo.svg':['#111111','#f0f0f0','#111111'],              // OpenCode: preto/branco
  'higgsfield.png':['#86b800','#f7ffe0','#4a6600'],                 // Higgsfield: lima proprio dele
  'google.svg':['#4285f4','#e8f0fe','#1a56c4'],
  'omniroute-logo.svg':['#20211c','#f0f0ea','#20211c'],             // OmniRoute: preto do icone
  'obsidian.svg':['#7c3aed','#f1eafd','#5b21b6'],                   // Obsidian: roxo da marca
  'telegram.svg':['#229ed9','#e5f4fb','#14719e'],                   // Telegram: azul
  'expo.png':['#000014','#ececf1','#000014'],                       // Expo: preto azulado
  'openbot.png':['#9333ea','#f6efff','#6b21a8'],                    // OpenBot: lilas do icone
  'remotion.png':['#0b84f3','#e6f2fe','#075ea8'],                   // Remotion: azul
  'stripe.svg':['#635bff','#efeeff','#4338ca'],                     // Stripe: roxo da marca
};
const COR_TEMA = [ // objeto/resultado da cena, quando nao ha logo mandando
  [/whatsapp/i,['#128c4a','#e6f7ee','#075e54']],
  [/\bpix\b/i,['#0e9f8a','#e4f6f2','#0b6e5f']],
  [/an[uú]ncio|meta|criativo/i,['#0082fb','#e5f2ff','#0057b8']],
  [/maps|local|bairro|rua/i,['#ea4335','#fce8e6','#a50e0e']],
  [/v[ií]deo|filme|motion|reels|take/i,['#e11d48','#fff0f3','#9f1239']],
  [/jogo|game/i,['#ea580c','#fff3e8','#9a3412']],
  [/crm|lead|cliente/i,['#2563eb','#e8effe','#1e40af']],
  [/comiss[aã]o|dinheiro|pre[cç]o|venda|cobr|fatura|receita/i,['#1e7a34','#eaf6ec','#14532d']],
  [/scraping|pesquisa|lista|garimpo/i,['#0891b2','#e6f6fa','#155e75']],
  [/contrato|documento|proposta/i,['#b45309','#fdf3e3','#92400e']],
  [/agenda|calend[aá]rio|hor[aá]rio/i,['#dc2626','#fdecec','#991b1b']],
  [/loja|produto|oferta|grupo/i,['#ea580c','#fff3e8','#9a3412']],
  [/automa|rotina|plant[aã]o/i,['#d97706','#fdf4e0','#92400e']],
  [/site|p[aá]gina|landing/i,['#0369a1','#e6f3fa','#075985']],
  [/app|celular/i,['#111827','#eef0f3','#111827']],
];
const COR_TIPO = {fluxo:['#0369a1','#e6f3fa','#075985'],chat:['#0284c7','#e8f6fc','#075985'],automacao:['#d97706','#fdf4e0','#92400e'],video:['#e11d48','#fff0f3','#9f1239'],loja:['#ea580c','#fff3e8','#9a3412'],funil:['#ea580c','#fff3e8','#9a3412'],grade:['#475569','#eef1f5','#334155'],'antes-depois':['#0f766e','#e6f5f2','#115e59'],numero:['#b45309','#fdf3e3','#92400e'],mapa:['#ea4335','#fce8e6','#a50e0e'],documento:['#b45309','#fdf3e3','#92400e'],calendario:['#dc2626','#fdecec','#991b1b']};

const COR_JORNADA = [ // contexto da jornada quando a cena nao tem logo mandando
  [/^atendimento-whatsapp/,['#128c4a','#e6f7ee','#075e54']],
  [/^anuncios-com-ia/,['#0082fb','#e5f2ff','#0057b8']],
  [/^video-e-motion/,['#e11d48','#fff0f3','#9f1239']],
  [/^carrosseis/,['#e1306c','#fdeef4','#9d174d']],       // Instagram
  [/^venda-sites-locais/,['#ea4335','#fce8e6','#a50e0e']], // Maps/local
  [/^grupo-de-ofertas/,['#ea580c','#fff3e8','#9a3412']],
  [/^crie-seu-jogo/,['#ea580c','#fff3e8','#9a3412']],
  [/^pagina-de-vendas/,['#0369a1','#e6f3fa','#075985']],
  [/^engenharia-de-ia/,['#334155','#eef1f5','#1e293b']],
];
function corCena(m) {
  const els = m.cena.elementos || [];
  const logos = els.map((e) => e.logo).filter(Boolean);
  const principal = logos.find((l) => l !== 'claude-icon-rounded.svg');
  if (principal && COR_LOGO[principal]) return COR_LOGO[principal];
  for (const [re, cor] of COR_JORNADA) if (re.test(m.id || '')) return cor;
  if (logos[0] && COR_LOGO[logos[0]]) return COR_LOGO[logos[0]];
  const texto = `${m.titulo} ${els.map((e) => e.rotulo).join(' ')} ${m.cena.resultadoVisual || ''}`;
  for (const [re, cor] of COR_TEMA) if (re.test(texto)) return cor;
  return COR_TIPO[m.cena.tipo] || COR_TIPO.fluxo;
}
const no = (e, k) => `<figure class="jn-no" style="--d:${k * 130}ms">${e.logo ? `<img class="jn-logo" src="${A}${esc(e.logo)}" alt="${esc(logoNome(e.logo))}" loading="lazy">` : `<img class="jn-ic" src="${A}icones/${esc(e.icone || 'sparkles')}.svg" alt="" aria-hidden="true">`}<figcaption>${esc(e.rotulo)}${e.logo && logoNome(e.logo) && !e.rotulo.toLowerCase().includes(logoNome(e.logo).toLowerCase()) ? `<small>${esc(logoNome(e.logo))}</small>` : ''}</figcaption></figure>`;
const cena = (m) => {
  const els = m.cena.elementos || [];
  const setas = ['fluxo','chat','automacao','video','loja','funil'].includes(m.cena.tipo);
  const corpo = els.map((e, k) => `${k && setas ? '<span class="jn-seta" aria-hidden="true">→</span>' : ''}${no(e, k)}`).join('');
  const [cena, tint, ink] = corCena(m);
  return `<div class="jn-cena jn-${esc(m.cena.tipo)}" style="--cena:${cena};--cena-tint:${tint};--cena-ink:${ink}" aria-label="Cena da etapa"><div class="jn-nos">${corpo}</div>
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
.jn-cena{position:relative;overflow:hidden;border-radius:22px;padding:16px 14px;background:var(--cena-tint);background:radial-gradient(120% 90% at 88% -10%,color-mix(in srgb,var(--cena) 18%,transparent),transparent 55%),linear-gradient(160deg,#fff,var(--cena-tint));border:1px solid color-mix(in srgb,var(--cena) 28%,#fff);display:grid;gap:14px}
.jn-nos{display:flex;flex-wrap:wrap;align-items:stretch;justify-content:center;gap:10px}
.jn-grade .jn-nos,.jn-calendario .jn-nos{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr))}
.jn-antes-depois .jn-nos{display:grid;grid-template-columns:1fr 1fr}
.jn-antes-depois .jn-no:first-child{opacity:.62;filter:saturate(.4)}
.jn-antes-depois .jn-no:last-child{border-color:var(--cena);background:var(--cena-tint)}
.jn-numero .jn-no:first-child{background:#17102b;color:#fff}.jn-numero .jn-no:first-child figcaption{color:#fff}.jn-numero .jn-ic{filter:none}
.jn-mapa .jn-nos{background-image:linear-gradient(90deg,color-mix(in srgb,var(--cena) 16%,transparent) 1px,transparent 1px),linear-gradient(color-mix(in srgb,var(--cena) 16%,transparent) 1px,transparent 1px);background-size:34px 34px;border-radius:16px;padding:14px}
.jn-funil .jn-no{flex:1 1 100px}.jn-funil .jn-no:last-child{background:var(--cena-tint);border-color:var(--cena)}
.jn-no{margin:0;flex:1 1 104px;max-width:190px;background:#fff;border:2px solid #17102b;border-radius:18px;padding:13px 10px;display:grid;justify-items:center;align-content:center;gap:8px;text-align:center;box-shadow:0 12px 26px rgba(23,16,43,.12);animation:jn-rise .65s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--d,0ms)}
.jn-no figcaption{font-weight:850;font-size:.86rem;line-height:1.3;display:grid;gap:2px;overflow-wrap:break-word;min-width:0}.jn-no small{color:var(--mut);font-weight:700}
.jn-logo{height:52px;max-width:82px;object-fit:contain}.jn-ic{width:40px;height:40px}
.jn-seta{align-self:center;font-weight:950;font-size:1.2rem;color:var(--cena);animation:jn-nudge 1.6s ease-in-out infinite}
.jn-resultado{display:flex;gap:11px;align-items:flex-start;background:#fff;border:1.5px solid color-mix(in srgb,var(--cena) 45%,#fff);border-radius:16px;padding:12px 14px;animation:jn-rise .65s .45s cubic-bezier(.22,1,.36,1) both}
.jn-resultado img{width:26px;height:26px;flex:none}.jn-resultado span{display:grid;gap:2px}.jn-resultado small{text-transform:uppercase;letter-spacing:.06em;font-weight:900;color:var(--cena-ink);font-size:.68rem}.jn-resultado b{line-height:1.4}
@keyframes jn-rise{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}
@keyframes jn-nudge{50%{transform:translateX(4px)}}
.jn-fatos{display:grid;border:1.5px solid #e5e5e5;border-radius:16px;overflow:hidden}
.jn-fato{display:grid;grid-template-columns:104px 1fr;gap:10px;padding:10px 12px;background:#fafafa}.jn-fato+.jn-fato{border-top:1px solid #ececec}
.jn-fato span{color:var(--mut);line-height:1.45}
.jn-dica{background:#fff8d6;border:1.5px dashed #d9a400;color:#5c4300;border-radius:12px;padding:10px 12px;line-height:1.45;margin:0}
.jn-passos{display:grid;gap:14px;margin:0;padding:0;list-style:none;counter-reset:jnp}
.jn-passo{display:grid;grid-template-columns:34px 1fr;gap:12px}.jn-passo::before{counter-increment:jnp;content:counter(jnp);width:34px;height:34px;border-radius:50%;background:#17102b;color:var(--lima);font-weight:900;display:grid;place-items:center}
.jn-passo>div{display:grid;gap:8px;min-width:0}.jn-passo h3{margin:5px 0 0;color:var(--ink)}
.jn-terminal{background:#14101f;color:#f5f5f4;border-radius:16px;padding:14px 16px;font-family:ui-monospace,Menlo,monospace;font-size:.88rem;line-height:1.6;overflow-x:auto;white-space:pre-wrap;word-break:break-word}
.jn-copiar{justify-self:start;background:#17102b;color:#c6f542;border:2px solid #17102b;font-weight:800;border-radius:99px;padding:9px 16px;cursor:pointer}
.jn-alerta{display:flex;gap:11px;background:#fff1f1;border:1.5px solid #e5484d;color:#6b1113;border-radius:14px;padding:12px 14px;line-height:1.45}
.jn-alerta img{width:24px;height:24px;flex:none}
.jn-check{background:#f2f9e2;border:1.5px solid #b9d97a;border-radius:14px;padding:13px 15px}.jn-check ul{margin:0;padding-left:20px;line-height:1.5}
.jn-nav{display:flex;justify-content:space-between;gap:10px;align-items:center}.jn-conta{font-size:.85rem;opacity:.75;text-align:center}
.jn-links{display:grid;gap:8px;margin:0;padding-left:20px;line-height:1.5}.jn-links a{color:var(--ink);font-weight:700;text-decoration-color:var(--lima);text-underline-offset:3px}
.jn-nota{width:100%;border:2px solid #e5e5e5;border-radius:14px;padding:12px;font:inherit;box-sizing:border-box}
@media(max-width:480px){.jn-fato{grid-template-columns:88px 1fr}.jn-no{flex-basis:92px;min-width:0}.jn-seta{display:none}}
@media(prefers-reduced-motion:reduce){.jn *{animation:none!important;transition:none!important}}

/* Tipografia padrao unica (Pedro 22/12): Bricolage 800 so titulo/resultado;
   DM Sans 400/500/700 no resto. Sem peso sintetizado grosso. */
.jn{font-family:var(--drive-font-body)}
.jn-card h2{font-family:var(--drive-font-display);font-weight:800;font-size:1.375rem;line-height:1.15}
.jn-legenda{font-size:.97rem;line-height:1.5;font-weight:400}.jn-legenda b{font-weight:700}
.jn-no figcaption{font-weight:500;font-size:.86rem}.jn-no small{font-weight:500;font-size:.75rem}
.jn-resultado small{font-weight:700}.jn-resultado b{font-weight:500}
.jn-fato b{font-weight:700;font-size:.88rem}.jn-fato span{font-size:.94rem}
.jn-dica{font-size:.92rem}.jn-dica b{font-weight:700}
.jn-passo h3{font-family:var(--drive-font-body);font-weight:700;font-size:1.0625rem}
.jn-passo::before{font-weight:700}.jn-copiar{font-weight:700}.jn-links a{font-weight:500}
.jn-abas button[aria-selected="true"]{font-weight:700}
.jn-seta{font-weight:700}.jn-check b{font-weight:700}.jn-alerta b{font-weight:700}
/* Sem molde de cards: cena e respiro de cor, elemento solto com rotulo,
   resultado e fatos em linhas. Card so onde ele e o elemento (grade,
   antes/depois, documento, video). */
.jn-cena{border:0;border-radius:20px;padding:18px 12px 14px}
.jn-no{background:transparent;border:0;box-shadow:none;border-radius:0;padding:6px 4px}
.jn-no .jn-ic{width:44px;height:44px;padding:11px;box-sizing:border-box;background:#fff;border-radius:50%;box-shadow:0 6px 16px rgba(23,16,43,.10)}
.jn-logo{height:48px}
.jn-resultado{background:transparent;border:0;border-top:1px solid color-mix(in srgb,var(--cena) 35%,#fff);border-radius:0;padding:12px 4px 2px}
.jn-fatos{border:0;border-radius:0;overflow:visible}
.jn-fato{background:transparent;padding:9px 2px}.jn-fato+.jn-fato{border-top:1px solid #ececec}
.jn-grade .jn-no,.jn-calendario .jn-no{background:#fff;border:1px solid color-mix(in srgb,var(--cena) 22%,#fff);border-radius:14px;padding:12px 8px}
.jn-grade .jn-no .jn-ic,.jn-calendario .jn-no .jn-ic{background:var(--cena-tint);box-shadow:none}
.jn-antes-depois .jn-no{background:#fff;border:1px solid #e5e5e5;border-radius:16px;padding:14px 10px}
.jn-antes-depois .jn-no:last-child{border-color:var(--cena)}
.jn-documento .jn-no{background:#fff;border:0;border-top:3px solid var(--cena);border-radius:6px 14px 14px 6px;box-shadow:4px 4px 0 color-mix(in srgb,var(--cena) 18%,#fff);padding:14px 10px}
.jn-video .jn-no{background:linear-gradient(160deg,#2a1b52,#17102b);border-radius:16px;padding:16px 10px;color:#fff}
.jn-video .jn-no .jn-ic{background:transparent;box-shadow:none;filter:invert(1)}
.jn-video .jn-no small{color:#cfc9e8}
.jn-numero .jn-no:first-child{background:transparent;color:var(--ink)}
.jn-numero .jn-no:first-child figcaption{font-family:var(--drive-font-display);font-weight:800;font-size:1.05rem;color:var(--cena-ink)}
.jn-mapa .jn-no{background:#fff;border:1px solid color-mix(in srgb,var(--cena) 30%,#fff);border-radius:99px;padding:8px 12px;flex:none}
.jn-mapa .jn-no .jn-ic{width:30px;height:30px;padding:6px;box-shadow:none;background:var(--cena-tint)}
.jn-funil .jn-nos{display:grid;justify-items:center;gap:6px}
.jn-funil .jn-no{width:min(100%,320px);max-width:none;grid-template-columns:auto 1fr;justify-items:start;align-items:center;text-align:left;background:color-mix(in srgb,var(--cena) 14%,#fff);border-radius:12px;padding:8px 14px}
.jn-funil .jn-no .jn-ic{width:36px;height:36px;padding:8px}
.jn-funil .jn-no:nth-child(2){width:min(88%,282px);background:color-mix(in srgb,var(--cena) 24%,#fff)}
.jn-funil .jn-no:nth-child(3){width:min(76%,244px);background:color-mix(in srgb,var(--cena) 36%,#fff)}
.jn-funil .jn-no:nth-child(4){width:min(64%,206px);background:color-mix(in srgb,var(--cena) 48%,#fff)}
.jn-loja .jn-nos{display:grid}
.jn-loja .jn-no{max-width:none;grid-template-columns:auto 1fr;justify-items:start;align-items:center;text-align:left;border-bottom:1px dashed color-mix(in srgb,var(--cena) 35%,#fff);padding:10px 6px}
.jn-chat .jn-nos{justify-content:space-between}
.jn-chat .jn-no{flex:1 1 92px}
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
