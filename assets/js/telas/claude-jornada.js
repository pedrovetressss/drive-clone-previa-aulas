// Jornada "Aprenda a usar o Claude, do zero ao avançado" refeita no padrão
// alinhado com o Pedro (22/12/2026): cena visual específica de cada método,
// logo real oficial, workflow próprio, dica de dentro por etapa, escolha pela
// situação, custo/limite na cara, 2 páginas, Materiais e Anotações.
// Substitui só esta jornada; o resto do grupo 5 não muda. Passos executáveis
// vêm de jornadas.json (fonte da etapa), com título próprio por passo.
import { esc } from '../ui.js?v=202612221445';
import * as C from '../conta.js?v=202612221445';
import { rotaDoPerfil } from './aula-visual.js?v=202612221445';

const A = '../assets/midia/aula-visual/';
const logo = (f, alt, cls = '') => `<img class="av-logo ${cls}" src="${A}${f}" alt="${esc(alt)}" loading="lazy">`;
const icone = (n, cls = '') => `<img class="av-icone ${cls}" src="${A}icones/${n}.svg" alt="" aria-hidden="true">`;
const copiar = (t, r) => `<button type="button" class="av-copiar" data-copiar="${esc(t)}">Copiar ${esc(r)}</button>`;
const md = (s) => esc(String(s || '')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<b>$1</b>');
const fato = (r, t) => `<div class="av-fato"><b>${esc(r)}</b><span>${t}</span></div>`;

const CSS = `<style>
.av{--av-ink:#17102b;--av-mut:#5c5570;--av-lima:#c6f542;--av-roxo:#5b3df0;display:grid;gap:14px}
.av-barra{height:6px;border-radius:99px;background:rgba(127,120,160,.28);overflow:hidden}
.av-barra i{display:block;height:100%;border-radius:99px;background:var(--av-lima);transition:width .35s ease}
.av-abas{display:flex;gap:6px;flex-wrap:wrap}
.av-abas button{border:1px solid rgba(127,120,160,.35);background:transparent;color:inherit;border-radius:99px;padding:7px 13px;font:inherit;font-size:.85rem;cursor:pointer}
.av-abas button[aria-selected="true"]{background:var(--av-lima);color:#17102b;border-color:transparent;font-weight:700}
.av-cena{background:#fff;color:var(--av-ink);border-radius:22px;padding:22px 18px;display:grid;gap:16px;box-shadow:0 18px 40px rgba(10,4,40,.28)}
.av-cena h2{color:var(--av-ink);margin:0;font-size:1.55rem;line-height:1.12;letter-spacing:-.02em}
.av-cena h3{color:var(--av-ink);margin:4px 0 0;font-size:1.08rem;line-height:1.25}
.av-legenda{margin:0;color:var(--av-mut);font-size:1rem;line-height:1.5}
.av-legenda b{color:var(--av-ink)}
.av-logo{width:64px;height:64px;object-fit:contain}
.av-icone{display:inline-block;width:22px;height:22px;flex:none;vertical-align:-4px}
.av-dica{background:#fff8d6;border:1.5px dashed #d9a400;color:#5c4300;border-radius:12px;padding:10px 13px;font-size:.92rem;line-height:1.45;margin:0}
.av-dica .av-icone{width:20px;height:20px;margin-right:2px}
.av-opcoes{display:grid;gap:10px}
.av-opcao{display:flex;gap:13px;align-items:center;text-align:left;width:100%;background:#fff;color:var(--av-ink);border:2px solid #e2def0;border-radius:18px;padding:14px;font:inherit;cursor:pointer}
.av-opcao[aria-pressed="true"]{border-color:#2e7d12;box-shadow:0 0 0 3px rgba(198,245,66,.55)}
.av-opcao .av-logo{width:52px;height:52px;flex:none}
.av-opcao b{display:block;font-size:1.02rem}.av-opcao small{color:var(--av-mut);line-height:1.4;display:block;margin-top:2px}
.av-selo{margin-left:auto;flex:none;background:#eef7d8;color:#2e7d12;font-weight:900;border-radius:99px;padding:5px 10px;font-size:.85rem}
.av-fatos{display:grid;gap:0;border:1.5px solid #e2def0;border-radius:16px;overflow:hidden}
.av-fato{display:grid;grid-template-columns:118px 1fr;gap:12px;padding:12px 14px;background:#fbfaff}
.av-fato+.av-fato{border-top:1px solid #e9e5f6}
.av-fato b{color:var(--av-ink);font-size:.92rem}
.av-fato span{color:var(--av-mut);line-height:1.45;font-size:.95rem}
.av-passos{display:grid;gap:14px;margin:0;padding:0;list-style:none;counter-reset:avp}
.av-passo{display:grid;grid-template-columns:34px 1fr;gap:12px;align-items:start}
.av-passo::before{counter-increment:avp;content:counter(avp);width:34px;height:34px;border-radius:50%;background:#17102b;color:var(--av-lima);font-weight:900;display:grid;place-items:center;font-size:1rem}
.av-passo>div{display:grid;gap:8px;min-width:0}
.av-passo h3{margin:5px 0 0}
.av-terminal{background:#14101f;color:#e8f5c8;border-radius:16px;padding:14px 16px;font-family:ui-monospace,Menlo,monospace;font-size:.9rem;line-height:1.6;overflow-x:auto;white-space:pre-wrap;word-break:break-word}
.av-alerta{display:flex;gap:11px;align-items:flex-start;background:#fff1f1;border:1.5px solid #e5484d;color:#6b1113;border-radius:14px;padding:12px 14px;font-size:.95rem;line-height:1.45}
.av-alerta .tri{display:grid;place-items:center;padding-top:1px}.av-alerta .tri .av-icone{width:26px;height:26px}
.av-check{display:grid;gap:8px;background:#f2f9e2;border:1.5px solid #b9d97a;border-radius:14px;padding:13px 15px}
.av-check b{color:#2e5c0e}
.av-check ul{margin:0;padding-left:20px;color:#33510f;line-height:1.5}
.av-nav{display:flex;justify-content:space-between;gap:10px;align-items:center}
.av-conta{font-size:.85rem;opacity:.75;text-align:center}
.av-materiais{display:grid;gap:10px}
.av-materiais .av-cena{padding:16px}
.av-copiar{align-self:start;background:#17102b;color:#c6f542;border:2px solid #17102b;font-weight:800;border-radius:99px;padding:9px 16px;cursor:pointer}
.av-links{display:grid;gap:8px;margin:0;padding-left:20px;line-height:1.5;color:var(--av-mut)}
.av-links a{color:var(--av-roxo);font-weight:700}
@media(max-width:480px){.av-fato{grid-template-columns:96px 1fr}}

/* ===== Sistema de cena high-end (flow aprovado 22/12) =====
   Tokens + componentes reutilizáveis; composição própria por etapa.
   Motion só transform/opacity; reduced-motion desliga tudo. */
.cz-stage{--ink:#17102b;--mut:#5c5570;--lima:#c6f542;--roxo:#5b3df0;--laranja:#d97757;--linha:#e6e1f8;
 position:relative;overflow:hidden;border-radius:24px;padding:20px 18px;display:grid;gap:14px;color:var(--ink);
 background:radial-gradient(120% 90% at 85% -10%,rgba(198,245,66,.35),transparent 55%),
  radial-gradient(110% 90% at -10% 110%,rgba(91,61,240,.22),transparent 55%),
  linear-gradient(160deg,#fdfcff,#f3f0ff 70%)}
.cz-stage::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(23,16,43,.10) 1px,transparent 1.4px);background-size:18px 18px;mask-image:linear-gradient(180deg,transparent,#000 30%,#000 75%,transparent);pointer-events:none}
.cz-stage>*{position:relative}
.cz-in{animation:cz-rise .7s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--d,0ms)}
@keyframes cz-rise{from{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:none}}
.cz-tag{justify-self:start;display:inline-flex;gap:6px;align-items:center;background:var(--ink);color:#fff;border-radius:99px;padding:5px 12px;font-size:.72rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.cz-tag i{width:7px;height:7px;border-radius:50%;background:var(--lima);animation:cz-pulse 2s ease-in-out infinite}
@keyframes cz-pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.5);opacity:.55}}
.cz-card{background:rgba(255,255,255,.92);border:1px solid var(--linha);border-radius:18px;padding:15px 16px;box-shadow:0 14px 30px rgba(23,16,43,.10)}
.cz-card b.t{display:block;font-size:1rem;letter-spacing:-.01em}
.cz-card p{margin:4px 0 0;color:var(--mut);font-size:.92rem;line-height:1.5}
.cz-bubble{max-width:90%;padding:12px 15px;border-radius:18px;font-size:.94rem;line-height:1.5;box-shadow:0 10px 24px rgba(23,16,43,.10)}
.cz-bubble small{display:block;font-weight:900;font-size:.68rem;letter-spacing:.07em;text-transform:uppercase;opacity:.6;margin-bottom:4px}
.cz-bubble.me{justify-self:end;background:var(--ink);color:#fff;border-bottom-right-radius:6px}
.cz-bubble.ai{justify-self:start;background:#fff;border:1px solid var(--linha);border-bottom-left-radius:6px}
.cz-bubble .risco{text-decoration:line-through;opacity:.5}
.cz-ok{display:inline-flex;align-items:center;gap:5px;background:#eef7d8;color:#2e7d12;font-weight:900;border-radius:99px;padding:3px 10px;font-size:.78rem}
.cz-no{display:inline-flex;align-items:center;gap:5px;background:#ffe9e4;color:#b23a1e;font-weight:900;border-radius:99px;padding:3px 10px;font-size:.78rem}
.cz-chips{display:flex;gap:7px;flex-wrap:wrap}
.cz-chip{display:inline-flex;align-items:center;gap:6px;border:1.5px solid var(--ink);border-radius:99px;padding:6px 12px;font-weight:800;font-size:.83rem;background:#fff}
.cz-chip.lima{background:var(--lima)} .cz-chip.ink{background:var(--ink);color:var(--lima)}
.cz-chip.roxo{background:#efeaff;border-color:var(--roxo);color:#3d28a8}
.cz-chip small{font-weight:700;opacity:.65}
.cz-flow{display:flex;align-items:stretch;gap:8px}
.cz-node{flex:1;min-width:0;background:#fff;border:1.5px solid var(--ink);border-radius:16px;padding:12px;display:grid;gap:3px;align-content:start;box-shadow:0 10px 22px rgba(23,16,43,.08)}
.cz-node b{font-size:.95rem}.cz-node small{color:var(--mut);font-size:.79rem;line-height:1.35}
.cz-node.rev{border-color:#b23a1e;background:#fff8f5}
.cz-arrow{align-self:center;flex:none;color:var(--roxo);font-weight:950;font-size:1.2rem;animation:cz-nudge 1.6s ease-in-out infinite}
@keyframes cz-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}
.cz-split{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cz-side{min-width:0;border-radius:18px;padding:14px;display:grid;gap:8px;align-content:start;background:#fff;border:1.5px solid var(--linha)}
.cz-side small{font-weight:900;font-size:.68rem;letter-spacing:.07em;text-transform:uppercase;color:var(--mut)}
.cz-side p{margin:0;font-size:.9rem;line-height:1.5;color:var(--mut)}
.cz-side.antes{opacity:.72;filter:saturate(.4)}
.cz-side.depois{border-color:var(--ink);box-shadow:0 16px 32px rgba(23,16,43,.14)}
.cz-file{display:flex;gap:13px;align-items:center;background:#fff;border:1.5px solid var(--ink);border-radius:18px;padding:14px 16px;box-shadow:0 16px 32px rgba(23,16,43,.12)}
.cz-file .ic{flex:none;width:46px;height:46px;border-radius:14px;background:var(--ink);display:grid;place-items:center}
.cz-file .ic img{width:24px;height:24px;filter:invert(1)}
.cz-file b{font-family:ui-monospace,Menlo,monospace;font-size:.95rem;display:block}
.cz-file span{color:var(--mut);font-size:.88rem;line-height:1.45;display:block;margin-top:2px}
.cz-doc{background:#fff;border:1px solid var(--linha);border-radius:8px 20px 20px 8px;padding:16px 18px;display:grid;gap:8px;box-shadow:6px 6px 0 #e6e1f8}
.cz-doc b{font-size:.96rem}.cz-doc p{margin:0;color:var(--mut);font-size:.93rem;line-height:1.6}
.cz-doc mark{background:linear-gradient(90deg,#fff3b0,#ffe97a);color:var(--ink);padding:1px 5px;border-radius:5px;font-weight:700;background-size:200% 100%;animation:cz-sweep 2.4s ease both}
@keyframes cz-sweep{from{background-position:100% 0}to{background-position:0 0}}
.cz-cite{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--roxo);color:#fff;font-size:.72rem;font-weight:900;vertical-align:-5px;animation:cz-pop .5s cubic-bezier(.22,1.4,.36,1) both;animation-delay:var(--d,600ms)}
@keyframes cz-pop{from{transform:scale(0)}to{transform:scale(1)}}
.cz-head{display:flex;align-items:center;gap:13px}
.cz-head .av-logo{width:54px;height:54px;flex:none}
.cz-head b{font-size:1.03rem;display:block}.cz-head small{color:var(--mut);line-height:1.4;display:block}
.cz-brand{display:flex;align-items:center;gap:10px}.cz-brand .av-logo{width:34px;height:34px}.cz-brand b{font-size:.92rem}.cz-brand span{color:var(--av-mut);font-size:.88rem}
.cz-note{margin:0;font-size:.9rem;color:var(--mut);line-height:1.55}.cz-note b{color:var(--ink)}
.cz-browser{border-radius:16px;overflow:hidden;border:1.5px solid var(--ink);background:#fff;box-shadow:0 16px 32px rgba(23,16,43,.14)}
.cz-browser .bar{display:flex;gap:5px;padding:9px 12px;background:#f1eefb;border-bottom:1px solid var(--linha)}
.cz-browser .bar i{width:9px;height:9px;border-radius:50%;background:#cfc7ea}
.cz-browser .bar i:first-child{background:var(--laranja)}
.cz-browser .page{padding:16px;display:grid;gap:7px}
.cz-browser .page b{font-size:1.25rem;line-height:1.12;letter-spacing:-.02em}
.cz-browser .page p{margin:0;color:var(--mut);font-size:.87rem;line-height:1.45}
.cz-cta{justify-self:start;background:var(--lima);color:var(--ink);border-radius:99px;padding:8px 16px;font-weight:900;font-size:.86rem}
.cz-cta.grey{background:#d9d3ee;color:var(--mut)}
.cz-shield{display:grid;place-items:center;width:76px;height:76px;margin:0 auto;border-radius:26px;background:var(--ink);box-shadow:0 18px 36px rgba(23,16,43,.25);animation:cz-float 5s ease-in-out infinite}
.cz-shield img{width:38px;height:38px;filter:invert(1)}
@keyframes cz-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.cz-block{display:flex;gap:11px;align-items:flex-start;background:#fff4f0;border:1.5px solid #f0b49e;color:#7a2c12;border-radius:16px;padding:13px 15px;font-size:.93rem;line-height:1.5}
.cz-ring{width:86px;height:86px;margin:0 auto;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--lima) 0 100%,#e6e1f8 0);animation:cz-pop .7s cubic-bezier(.22,1.4,.36,1) both}
.cz-ring i{width:66px;height:66px;border-radius:50%;background:#fff;display:grid;place-items:center;font-style:normal;font-size:1.7rem;font-weight:950;color:#2e7d12}
.cz-bars{display:grid;gap:11px}
.cz-bar-row{display:grid;grid-template-columns:118px 1fr;gap:11px;align-items:center;font-size:.87rem;font-weight:700}
.cz-track{height:18px;border-radius:99px;background:#e9e5f6;overflow:hidden}
.cz-track i{display:block;height:100%;border-radius:99px;transform-origin:left;animation:cz-grow 1.1s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--d,200ms)}
@keyframes cz-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.cz-track .full{background:linear-gradient(90deg,var(--laranja),#e5484d)}
.cz-track .less{background:linear-gradient(90deg,#8fd41e,var(--lima))}
.cz-checklist{display:grid;gap:8px;margin:0;padding:0;list-style:none}
.cz-checklist li{display:flex;gap:10px;align-items:flex-start;font-size:.92rem;line-height:1.45;color:var(--mut)}
.cz-checklist li b{color:var(--ink)}
.cz-tick{flex:none;width:22px;height:22px;border-radius:7px;background:var(--lima);display:grid;place-items:center;font-weight:950;font-size:.8rem;color:var(--ink);animation:cz-pop .5s cubic-bezier(.22,1.4,.36,1) both;animation-delay:var(--d,0ms)}
.cz-layers{display:grid}
.cz-layer{border-radius:18px;padding:15px 16px;border:1.5px solid var(--ink);background:#fff;box-shadow:0 14px 28px rgba(23,16,43,.12)}
.cz-layer.global{background:var(--ink);color:#fff;transform:rotate(-1.2deg)}
.cz-layer.global small{color:var(--lima)} .cz-layer.global p{color:#d8d2f2}
.cz-layer.proj{margin:-8px 0 0 22px;transform:rotate(.8deg)}
.cz-layer small{font-weight:900;font-size:.68rem;letter-spacing:.07em;text-transform:uppercase;color:var(--mut)}
.cz-layer b{display:block;font-size:1rem;margin-top:2px}
.cz-layer p{margin:4px 0 0;color:var(--mut);font-size:.9rem;line-height:1.5}
.cz-typing{display:inline-flex;gap:4px;vertical-align:middle}
.cz-typing i{width:6px;height:6px;border-radius:50%;background:var(--roxo);animation:cz-type 1.2s ease-in-out infinite}
.cz-typing i:nth-child(2){animation-delay:.15s}.cz-typing i:nth-child(3){animation-delay:.3s}
@keyframes cz-type{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-4px);opacity:1}}
.cz-file{flex-wrap:wrap}.cz-file b{white-space:nowrap;font-size:.9rem}
.cz-test{display:flex;justify-content:space-between;gap:10px;align-items:center;background:#fff;border:1px solid var(--linha);border-radius:14px;padding:11px 14px;font-size:.9rem}
.cz-test small{display:block;color:var(--mut);font-size:.8rem}
.cz-timeline{display:grid;gap:0}
.cz-step{display:flex;gap:12px;align-items:flex-start;padding:11px 2px}
.cz-step+.cz-step{border-top:1px dashed #cfc7ea}
.cz-step .dot{flex:none;width:34px;height:34px;border-radius:50%;background:var(--ink);color:var(--lima);display:grid;place-items:center;font-weight:950;font-size:.82rem}
.cz-step b{display:block}.cz-step small{color:var(--mut);line-height:1.4;display:block}
.cz-track.empty{background:repeating-linear-gradient(45deg,#efeaff 0 8px,#fff 8px 16px);border:1.5px dashed #b9aef0;display:grid;place-items:center}
.cz-track.empty span{font-size:.72rem;font-weight:800;color:var(--roxo);letter-spacing:.05em;text-transform:uppercase}
@media(max-width:480px){.cz-bar-row{grid-template-columns:96px 1fr}.cz-stage{padding:18px 15px}}
@media(prefers-reduced-motion:reduce){.cz-stage *,.cz-stage *::before{animation:none!important;transition:none!important}}

/* ===== Prova etapa 1: cena montada na gramática do card aprovado =====
   Direto no card branco, sem caixa de palco. A cena conta: pedido sem
   informação volta qualquer coisa; com os 4 campos, a resposta sai pronta. */
.pv-cena{display:grid;gap:14px;padding:4px 0 2px}
.pv-fraco{justify-self:start;display:grid;gap:6px;animation:pv-entra .6s cubic-bezier(.22,1,.36,1) both,pv-apaga .8s ease 2.6s both}
.pv-fraco .balao{background:#f1eefb;color:#5c5570;border-radius:16px;border-bottom-left-radius:5px;padding:10px 14px;font-size:.95rem}
.pv-fraco .balao s{text-decoration-thickness:2px;text-decoration-color:#e5484d}
.pv-fraco small{font-weight:800;color:#b4232a;font-size:.8rem}
@keyframes pv-apaga{to{opacity:.45;filter:saturate(.3)}}
.pv-campos{display:flex;flex-wrap:wrap;gap:7px}
.pv-campo{display:inline-flex;align-items:center;gap:6px;border:2px solid #17102b;border-radius:99px;padding:7px 13px;font-weight:800;font-size:.88rem;background:#fff;animation:pv-pop .55s cubic-bezier(.22,1.4,.36,1) both;animation-delay:var(--d)}
.pv-campo i{font-style:normal;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#c6f542;font-size:.7rem;font-weight:950}
.pv-campo.lima{background:#c6f542}.pv-campo.lima i{background:#17102b;color:#c6f542}
@keyframes pv-pop{from{opacity:0;transform:translateY(10px) scale(.85)}to{opacity:1;transform:none}}
@keyframes pv-entra{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.pv-fluxo{display:flex;align-items:center;justify-content:center;gap:12px}
.pv-claude{position:relative;display:grid;place-items:center;width:76px;height:76px;animation:pv-entra .6s cubic-bezier(.22,1,.36,1) both;animation-delay:1.15s}
.pv-claude img{width:64px;height:64px;object-fit:contain}
.pv-claude::after{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid #c6f542;animation:pv-anel 2.2s ease-out infinite;animation-delay:1.5s}
@keyframes pv-anel{0%{transform:scale(.82);opacity:.9}70%,100%{transform:scale(1.18);opacity:0}}
.pv-seta{font-size:1.5rem;font-weight:950;color:#17102b;animation:pv-empurra 1.6s ease-in-out infinite;animation-delay:1.4s}
@keyframes pv-empurra{0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}}
.pv-resposta{border:2px solid #17102b;border-radius:18px;padding:15px 16px;display:grid;gap:9px;background:#fff;box-shadow:0 18px 36px rgba(23,16,43,.14);animation:pv-entra .7s cubic-bezier(.22,1,.36,1) both;animation-delay:1.55s}
.pv-resposta small{font-weight:900;font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:#5c5570}
.pv-resposta p{margin:0;font-size:1.02rem;line-height:1.5;color:#17102b}
.pv-resposta .linha{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.pv-enviar{background:#c6f542;color:#17102b;border-radius:99px;padding:9px 20px;font-weight:900;font-size:.92rem;animation:pv-respira 2.2s ease-in-out infinite;animation-delay:2.2s}
@keyframes pv-respira{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.pv-pronto{font-weight:900;color:#2e7d12;font-size:.86rem}
.pv-legenda{margin:0;font-size:.82rem;color:#8b85a3}
@media(prefers-reduced-motion:reduce){.pv-cena *{animation:none!important}}
</style>`;

const ROTA_NOME = { celular: 'Só tenho celular', pc_gratis: 'Tenho computador e não quero gastar', pc_investindo: 'Tenho computador e topo investir' };
const ROTA_LOGO = { celular: ['claude-icon-rounded.svg', 'Claude'], pc_gratis: ['antigravity-icon.svg', 'Antigravity'], pc_investindo: ['claude-icon-rounded.svg', 'Claude Code'] };
const ROTA_SELO = { celular: 'R$ 0', pc_gratis: 'R$ 0', pc_investindo: 'pago' };
const CEL_CHAT = 'Funciona inteira no celular: o Claude no aplicativo ou no navegador resolve, sem computador.';
const CEL_PC = 'No celular você prepara o pedido e lê o resultado. O limite é claro: esta etapa mexe em arquivo e roda no computador.';
const PC_GRATIS_AGY = 'Antigravity (agy), grátis com cota semanal, trabalhando na pasta do projeto. Onde o passo diz claude, você usa agy.';
const PC_PAGO = 'Claude Code no plano Pro da Anthropic: US$ 20/mês no mensal, ou US$ 17/mês no anual (checkout no Brasil mostra em reais). Sessão maior, sem parar no teto do grátis.';
const PC_CHAT_GRATIS = 'No computador é o mesmo Claude grátis, no navegador. Nada para instalar.';
const PC_CHAT_PAGO = 'Seu plano pago entra aqui só pelo volume: conversa maior e mais uso por dia, sem mudar o método.';

const LINKS = {
  prompting: [['https://claude.ai/', 'Claude — conta grátis'], ['https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview', 'Anthropic — guia oficial de como pedir']],
  exemplos: [['https://claude.ai/', 'Claude — conta grátis'], ['https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/multishot-prompting', 'Anthropic — ensinar com exemplos']],
  alucinacao: [['https://claude.ai/', 'Claude — conta grátis'], ['https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations', 'Anthropic — reduzir resposta inventada']],
  code: [['https://code.claude.com/docs/en/setup', 'Claude Code — instalação oficial'], ['https://antigravity.google/', 'Antigravity — agente grátis com cota semanal'], ['https://claude.ai/', 'Claude — conta e plano']],
  memoria: [['https://code.claude.com/docs/en/memory', 'Claude Code — memória e CLAUDE.md'], ['https://code.claude.com/docs/en/best-practices', 'Claude Code — boas práticas oficiais']],
  plugins: [['https://code.claude.com/docs/en/discover-plugins', 'Claude Code — descobrir plugins oficiais']],
  hooks: [['https://code.claude.com/docs/en/hooks-guide', 'Claude Code — guia de hooks (travas)']],
  subagentes: [['https://code.claude.com/docs/en/sub-agents', 'Claude Code — subagentes']],
  custos: [['https://code.claude.com/docs/en/costs', 'Claude Code — controlar o gasto do plano']],
};

const ETAPAS = {
'claude-do-zero-1-1': {
  t: 'Cliente pediu desconto. Você responde na hora, sem baixar o preço.',
  intro: 'Você conta <b>quem você é, o que precisa, para quem é e como fica bom</b>. O Claude escreve a resposta no seu tom. Você só confere e envia.',
  cena: `<div class="pv-cena" aria-label="Exemplo encenado com o método real">
    <div class="pv-fraco"><span class="balao"><s>“Faz um texto aí pro cliente.”</s></span><small>sem informação, volta qualquer coisa</small></div>
    <div class="pv-campos">
      <span class="pv-campo" style="--d:.35s"><i>✓</i>quem sou: loja de peças</span>
      <span class="pv-campo" style="--d:.6s"><i>✓</i>o que preciso: responder o desconto</span>
      <span class="pv-campo" style="--d:.85s"><i>✓</i>para quem: o Marcos, cliente</span>
      <span class="pv-campo lima" style="--d:1.1s"><i>✓</i>como fica bom: firme, sem baixar o preço</span>
    </div>
    <div class="pv-fluxo"><span class="pv-claude">${logo('claude-icon-rounded.svg', 'Claude')}</span><span class="pv-seta" aria-hidden="true">↓</span></div>
    <div class="pv-resposta"><small>Resposta pronta para o Marcos</small>
      <p>“Oi, Marcos. Consigo manter o preço desta compra e te passo a condição de parceiro na próxima. Pode ser?”</p>
      <span class="linha"><span class="pv-enviar">Enviar</span><span class="pv-pronto">✓ no seu tom, sem prometer o que não dá</span></span></div>
    <p class="pv-legenda">Exemplo encenado, com o método real. O pedido pronto para copiar está na página 2.</p></div>`,
  ganho: 'Tempo devolvido já na primeira conversa — e o jeito de pedir que melhora todas as próximas, em qualquer IA.',
  custo: '<b>R$ 0</b> na conta grátis do Claude. Plano pago é para volume e para o Claude Code, não para começar.',
  limite: 'Ele não conhece o seu trabalho até você contar. E resposta pronta não é resposta conferida: nome, número e prazo você revisa antes de enviar.',
  dica: 'se um colega que não sabe nada da tarefa lesse o seu pedido e ficasse confuso, o Claude também fica. Esse é o teste oficial da Anthropic antes de apertar enviar.',
  erro: '<b>Erro comum:</b> pedir sem dizer para quem é e onde o resultado vai ser usado. A resposta volta genérica, você conclui que “IA não serve” e perde a ferramenta. Diga o uso e o critério, e ela acerta o tom de primeira.',
  check: ['Você usou a resposta no trabalho de verdade: enviou, entregou ou decidiu com ela.', 'Você conferiu nome, número e prazo antes de usar.', 'Você sabe os 4 campos do pedido que funciona, sem olhar a cola.'],
  rotas: { celular: CEL_CHAT, pc_gratis: PC_CHAT_GRATIS, pc_investindo: PC_CHAT_PAGO },
  passos: ['Escolha uma tarefa real desta semana', 'Cole o pedido e troque os colchetes', 'Faça o teste do colega novo', 'Resposta genérica se corrige com o motivo'],
  links: 'prompting',
},
'claude-do-zero-1-2': {
  t: 'Copiar e colar do chat é o gargalo. Arquivo na sua pasta é o salto.',
  intro: 'Aqui o agente sai da conversa e entra no seu computador: ele pergunta, escreve e <b>salva o arquivo direto na pasta do projeto</b>, sem você transportar texto de um lado para o outro. O primeiro arquivo são as respostas das 3 dúvidas que você mais recebe no trabalho, prontas para colar.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-head cz-in" style="--d:80ms">${logo('claude-icon-rounded.svg', 'Claude Code')}<span><b>meu-projeto/</b><small>o agente trabalha dentro desta pasta, e só nela</small></span></div>
    <div class="cz-bubble ai cz-in" style="--d:220ms"><small>Ele pergunta antes de escrever</small>“Quais são as 3 dúvidas que você mais recebe?” <span class="cz-typing"><i></i><i></i><i></i></span></div>
    <div class="cz-card cz-in" style="--d:420ms"><b class="t" style="font-family:ui-monospace,Menlo,monospace">respostas-prontas.md</b>
      <p>1. Prazo de entrega · 2. Pagamento · 3. Troca e garantia — cada uma com a resposta curta, no seu tom, pronta para colar.</p>
      <span class="cz-ok" style="margin-top:10px">✓ criado direto na sua pasta</span></div>
    <p class="cz-note cz-in" style="--d:560ms">Sem copiar e colar do chat: <b>o arquivo nasce onde você trabalha.</b></p></div>`,
  ganho: 'O agente vira mão de obra no seu computador, não só conversa: arquivo entregue onde você trabalha, e as respostas repetidas param de sair da sua cabeça toda vez.',
  custo: 'Claude Code pede <b>plano pago</b> do Claude (Pro: US$ 20/mês, ou US$ 17/mês no anual; no Brasil o checkout mostra em reais). Sem ele, o <b>Antigravity (agy) é grátis</b> com cota semanal e faz o mesmo nesta etapa.',
  limite: 'Precisa de computador. E agente com acesso à pasta mexe em arquivo de verdade: comece numa pasta de projeto separada, nunca na pasta inteira da empresa.',
  dica: 'ele mostra o texto antes de salvar porque o pedido manda mostrar. “Me mostre antes de salvar” no fim do pedido é a frase que mantém você no comando em qualquer etapa.',
  erro: '<b>Erro comum:</b> abrir o agente na pasta errada e ele “não achar” nada. Pasta do projeto primeiro, agente dentro dela, sempre. Se o comando não for reconhecido depois de instalar, feche o terminal e abra de novo.',
  check: ['O arquivo com as 3 respostas está na sua pasta e abre normal.', 'As respostas estão no seu tom e você colaria qualquer uma hoje.', 'Você sabe abrir o agente dentro da pasta certa, sem ajuda.'],
  rotas: { celular: CEL_PC, pc_gratis: PC_GRATIS_AGY, pc_investindo: PC_PAGO },
  passos: ['Instale no Windows, com plano pago', 'Instale no Mac e confira a versão', 'Sem plano pago, instale o agy grátis', 'Crie a pasta e abra o agente dentro dela', 'Cole o pedido e responda às perguntas'],
  links: 'code',
},
'claude-do-zero-1-3': {
  t: 'Explicar tudo de novo a cada conversa é imposto que você não precisa pagar.',
  intro: 'Um arquivo na pasta guarda o que o agente não tem como descobrir sozinho: para que serve o projeto, como você quer a resposta e o que ele nunca deve fazer. O <b>/init</b> cria a base lendo os arquivos; a entrevista com você coloca o que vale ouro. Conversa nova já nasce sabendo.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-card cz-in" style="--d:80ms"><b class="t">CLAUDE.md</b>
      <p><b># Projeto</b> — Loja de peças. Quem lê é cliente que nunca comprou.</p>
      <p><b># Como responder</b> — Português direto, curto, sem promessa de prazo.</p>
      <p><b># Nunca faça</b> — Não apague arquivo sem me mostrar antes.</p></div>
    <div class="cz-bubble me cz-in" style="--d:300ms"><small>Conversa nova, depois do /clear</small>“Sem eu explicar nada: para que serve este projeto?”</div>
    <div class="cz-bubble ai cz-in" style="--d:460ms"><small>Claude</small>“Loja de peças, resposta curta e direta, sem prometer prazo.”<br><span class="cz-ok" style="margin-top:8px">✓ sem você repetir</span></div></div>`,
  ganho: 'Cada conversa nova começa do seu nível, não do zero: menos repetição, resposta no seu formato desde a primeira — e menos limite do plano gasto reexplicando.',
  custo: '<b>R$ 0</b> além da sua rota: é um arquivo de texto de no máximo 40 linhas na pasta do projeto.',
  limite: 'Regra velha no arquivo manda errado para sempre. Quando uma decisão mudar, atualize o arquivo no mesmo dia. No agy o arquivo se chama AGENTS.md, e o Claude Code também lê esse nome.',
  dica: 'o que o /init acha nos arquivos é o óbvio. O ouro é o que ele não descobre: suas decisões e as correções que você já teve que repetir duas vezes. É isso que a entrevista arranca de você.',
  erro: '<b>Erro comum:</b> deixar só o que o /init gerou e achar que está pronto. Sem a entrevista, o arquivo descreve a pasta, mas não sabe nada do seu jeito de trabalhar.',
  check: ['Numa conversa nova, ele diz para que serve o projeto e como te responder, sem você explicar.', 'O arquivo tem no máximo 40 linhas e as 3 seções: Projeto, Como responder, Nunca faça.', 'Você sabe onde editar quando uma decisão mudar.'],
  rotas: { celular: CEL_PC, pc_gratis: PC_GRATIS_AGY, pc_investindo: PC_PAGO },
  passos: ['Rode o /init na pasta do projeto', 'Complete com a entrevista do que ele não descobre', 'No agy, o mesmo arquivo se chama AGENTS.md', 'Teste numa conversa limpa, sem explicar nada'],
  links: 'memoria',
},
'claude-do-zero-2-1': {
  t: 'Resposta genérica se cura com exemplo, não com adjetivo.',
  intro: 'Você guarda a resposta genérica de um pedido antigo e manda o mesmo pedido de novo, agora com contexto e <b>3 exemplos reais</b> do resultado que você quer. A Anthropic recomenda de 3 a 5, parecidos com o caso e diferentes entre si. As duas respostas lado a lado mostram a técnica funcionando na sua frente.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-split">
      <div class="cz-side antes cz-in" style="--d:80ms"><small>Antes · sem exemplo</small><p>“Prezado cliente, agradecemos o contato. Segue nossa proposta comercial…”</p><span class="cz-no">serve para qualquer empresa</span></div>
      <div class="cz-side depois cz-in" style="--d:240ms"><small>Depois · com 3 exemplos seus</small><p>“Oi, Marcos. Separei as peças do seu pedido. Pagando no Pix, sai hoje ainda. Quer que eu reserve?”</p><span class="cz-ok">✓ parece você falando</span></div>
    </div>
    <div class="cz-chips cz-in" style="--d:420ms"><span class="cz-chip">&lt;exemplo&gt; 1</span><span class="cz-chip">&lt;exemplo&gt; 2</span><span class="cz-chip">&lt;exemplo&gt; 3</span><span class="cz-chip lima">tom · tamanho · estrutura</span></div>
    <p class="cz-note cz-in" style="--d:540ms">As tags <b>&lt;exemplo&gt;</b> separam exemplo de instrução: ele aprende o padrão sem copiar o conteúdo.</p></div>`,
  ganho: 'Você aprende a técnica que mais muda a qualidade de qualquer resposta — texto, post, proposta, atendimento — e fica com a prova visual do antes e depois.',
  custo: '<b>R$ 0</b> na conta grátis. Exemplo bom você já tem: texto seu que funcionou ou de quem você admira.',
  limite: 'Exemplo de outra pessoa ensina padrão, não conteúdo: copiar o texto alheio como seu continua sendo problema seu, não da IA.',
  dica: 'exemplo bom é parecido com o caso e diferente dos outros dois. Três exemplos quase iguais ensinam cópia; três diferentes ensinam o jeito.',
  erro: '<b>Erro comum:</b> mandar um exemplo só e ele copiar aquele. Ou pedir “seja mais criativo, mais profissional” — adjetivo não ensina nada. Exemplo ensina.',
  check: ['Você tem as duas respostas lado a lado e aponta o que melhorou: tom, tamanho ou formato.', 'A resposta nova saiu no padrão dos seus exemplos, sem copiar o conteúdo deles.', 'Você guardou os 3 exemplos para reusar no próximo pedido parecido.'],
  rotas: { celular: CEL_CHAT, pc_gratis: PC_CHAT_GRATIS, pc_investindo: PC_CHAT_PAGO },
  passos: ['Guarde a resposta genérica de um pedido seu', 'Separe 3 exemplos reais do resultado que você quer', 'Mande o mesmo pedido com contexto e exemplos', 'Compare lado a lado e peça a avaliação dos exemplos'],
  links: 'exemplos',
},
'claude-do-zero-2-2': {
  t: 'IA que inventa com confiança custa caro. Faça ela citar ou calar.',
  intro: 'Você entrega um documento seu — contrato, tabela de preços, regulamento — e manda o Claude responder <b>só com frases exatas dele, numeradas</b>. Pergunta que o documento não responde, ele diz que não sabe. São as três técnicas oficiais da Anthropic contra resposta inventada, e você testa a armadilha de propósito.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-doc cz-in" style="--d:80ms"><b>Contrato de prestação de serviço</b>
      <p>Cláusula 4ª. <mark>O prazo de entrega é de 15 dias úteis, contados da aprovação da arte.</mark> Cláusula 5ª. O pagamento é feito em duas parcelas iguais.</p></div>
    <div class="cz-bubble ai cz-in" style="--d:340ms"><small>Você pergunta o prazo · ele cita</small>“15 dias úteis, contados da aprovação da arte <span class="cz-cite">1</span>”<br><span class="cz-ok" style="margin-top:8px">✓ frase exata do documento</span></div>
    <div class="cz-bubble ai cz-in" style="--d:520ms"><small>Você testa a armadilha: e a multa?</small>“Não tenho informação suficiente para responder isso com segurança.”<br><span class="cz-no" style="margin-top:8px">o documento não diz — e ele cala</span></div></div>`,
  ganho: 'Resposta que você pode defender na frente de cliente, chefe ou juiz: cada afirmação com a frase do documento do lado, e silêncio honesto no resto. É o que separa IA de brinquedo de IA que entra em contrato e preço.',
  custo: '<b>R$ 0</b> na conta grátis, com o documento colado na conversa.',
  limite: 'A técnica reduz a invenção, não elimina: citação existe para você conferir com Ctrl+F no original. E documento sensível continua sendo dado que sai da sua máquina — pense antes de colar.',
  dica: 'o teste que vale é a pergunta sem resposta. Se ele inventar ali, não serve para o resto. Se calar ali, você pode confiar no que ele citar.',
  erro: '<b>Erro comum:</b> confiar porque “parece certo” e pular a conferência. Copie um trecho citado e procure no documento original: tem que existir palavra por palavra.',
  check: ['Cada afirmação da resposta tem uma citação numerada que existe no documento.', 'Na pergunta que o documento não responde, ele disse que não tinha a informação.', 'Você conferiu uma citação no original, palavra por palavra.'],
  rotas: { celular: CEL_CHAT, pc_gratis: PC_CHAT_GRATIS, pc_investindo: PC_CHAT_PAGO },
  passos: ['Escolha um documento seu que importa', 'Cole o pedido com as 3 técnicas da Anthropic', 'Teste de propósito com pergunta sem resposta', 'Confira uma citação no documento original'],
  links: 'alucinacao',
},
'claude-do-zero-2-3': {
  t: 'Pedir tudo de uma vez vira loop. Plano antes vira construção.',
  intro: 'Antes de construir qualquer coisa — página, planilha, app pequeno, automação — o Claude entrevista você com perguntas de múltipla escolha e escreve o <b>SPEC.md</b>: contexto, escopo, o que fica fora, critérios de aceite testáveis e riscos. Depois, conversa limpa constrói um critério por vez, mostrando como testou.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-bubble ai cz-in" style="--d:80ms"><small>Ele entrevista você antes de construir</small>“A página vende para quem já conhece você ou para quem chega do anúncio?”<br><span class="cz-chip" style="margin-top:8px">A · já me conhece</span> <span class="cz-chip lima" style="margin-top:8px">B · vem do anúncio</span></div>
    <div class="cz-card cz-in" style="--d:320ms"><b class="t">SPEC.md</b>
      <ul class="cz-checklist" style="margin-top:10px">
        <li><span class="cz-tick" style="--d:450ms">✓</span><span><b>Escopo:</b> página de uma tela, preço e botão de WhatsApp.</span></li>
        <li><span class="cz-tick" style="--d:580ms">✓</span><span><b>Fora do escopo:</b> sem área de membros, sem pagamento online.</span></li>
        <li><span class="cz-tick" style="--d:710ms">✓</span><span><b>Critério:</b> abre no celular em menos de 3s — testar no 4G.</span></li>
      </ul></div></div>`,
  ganho: 'Você para de pagar loop de retrabalho: o que é “pronto” fica escrito antes, e cada entrega se confere contra o critério, não contra a sua memória.',
  custo: '<b>R$ 0</b> além da sua rota. Sem agente no computador, o mesmo pedido no claude.ai gera o plano para você salvar como SPEC.md.',
  limite: 'Plano não é garantia: critério mal escrito aprova entrega errada. Leia e corrija o SPEC.md antes de mandar construir — essa leitura é o seu trabalho, não dele.',
  dica: 'a seção que mais economiza dinheiro é “fora do escopo”. É ela que impede o agente de construir bonito o que você nunca pediu.',
  erro: '<b>Erro comum:</b> pular a entrevista e pedir o produto inteiro de uma vez. É exatamente o loop que esta etapa existe para matar: ele constrói, você corrige, ele reconstrói, o limite do plano vai embora.',
  check: ['O SPEC.md está na pasta, com escopo, fora do escopo e critérios testáveis.', 'Você leu e corrigiu o plano antes de mandar construir.', 'A construção começou numa conversa limpa, um critério por vez, com o teste mostrado.'],
  rotas: { celular: 'No celular funciona: o Claude no aplicativo entrevista você e escreve o plano. Você salva o SPEC.md e constrói quando estiver no computador.', pc_gratis: PC_GRATIS_AGY, pc_investindo: PC_PAGO },
  passos: ['Escolha uma ideia ainda sem todos os detalhes', 'Peça a entrevista que vira o SPEC.md', 'Sem agente, gere o plano no claude.ai e salve', 'Leia, corrija e construa em conversa limpa'],
  links: 'memoria',
},

'claude-do-zero-3-1': {
  t: 'Seu jeito ensinado uma vez, valendo em todo projeto.',
  intro: 'O CLAUDE.md da pasta vale só para aquele projeto. O <b>global</b>, em ~/.claude/CLAUDE.md, vale para tudo que você abrir: idioma, tom, tamanho da resposta e as ações em que ele sempre pergunta antes — apagar, publicar, enviar, pagar. Pasta nova, conversa nova, e ele já responde do seu jeito.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-layers">
      <div class="cz-layer global cz-in" style="--d:80ms"><small>Global · vale sempre</small><b>CLAUDE.md global</b><p>Português direto. Resposta curta. Antes de apagar, publicar ou pagar, pergunte.</p></div>
      <div class="cz-layer proj cz-in" style="--d:260ms"><small>Do projeto · só na pasta</small><b>meu-projeto/CLAUDE.md</b><p>Preço em reais. Quem lê é cliente novo. Botão sempre de WhatsApp.</p></div>
    </div>
    <div class="cz-bubble ai cz-in" style="--d:480ms"><small>Pasta nova, sem explicar nada</small>“Oi, Ana. O prazo atrasa 2 dias e te entrego na quinta, sem custo extra.”<br><span class="cz-ok" style="margin-top:8px">✓ no seu tom, sem você pedir</span></div></div>`,
  ganho: 'Fim da repetição em cada projeto novo: o padrão é seu, uma vez, para sempre — até você mudar de ideia e editar uma linha.',
  custo: '<b>R$ 0</b> além da sua rota: é configuração na sua máquina, no máximo 40 linhas.',
  limite: 'Regra global errada contamina todos os projetos. Global é só o que vale sempre; regra de um cliente só fica no arquivo do projeto dele.',
  dica: 'rode /context all numa pasta qualquer para ver quais arquivos ele realmente carregou. Se o global não estiver na lista, ele não está valendo — não importa o que você escreveu.',
  erro: '<b>Erro comum:</b> jogar tudo no global, inclusive regra de um projeto só. E o contrário também: regra que ele ignora mesmo em maiúsculas não é falta de ênfase, é sinal de que ela precisa virar trava — a etapa de impedir apagar arquivos.',
  check: ['Numa pasta nova, a resposta veio no seu idioma, tom e tamanho, sem você pedir.', 'O /context all lista o CLAUDE.md global carregado.', 'Regra de projeto ficou no projeto; no global só o que vale sempre.'],
  rotas: { celular: CEL_PC, pc_gratis: PC_GRATIS_AGY, pc_investindo: PC_PAGO },
  passos: ['Crie o global com a entrevista de preferências', 'Separe o que é global do que é do projeto', 'Confira o carregamento com /context all', 'Teste um pedido sem explicar nada sobre você'],
  links: 'memoria',
},
'claude-do-zero-3-2': {
  t: 'Reinventar o que já existe é o jeito mais caro de trabalhar.',
  intro: 'O marketplace oficial da Anthropic tem plugin pronto para tarefa comum. Você prova com o <b>Frontend Design</b>: faz a página do seu negócio sem plugin, instala, faz de novo e compara. Ele obriga o Claude a escolher uma direção visual antes de desenhar, em vez da cara genérica de IA que todo mundo reconhece.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-head cz-in" style="--d:80ms">${logo('claude-icon-rounded.svg', 'Claude Code')}<span><b>frontend-design</b><small>plugin oficial da Anthropic, grátis</small></span></div>
    <div class="cz-split">
      <div class="cz-browser cz-in" style="--d:240ms;opacity:.85"><div class="bar"><i></i><i></i><i></i></div><div class="page"><small style="font-weight:900;color:var(--mut)">ANTES.HTML</small><b style="font-family:Georgia,serif;font-weight:500">Bem-vindo à nossa empresa</b><p>Soluções inovadoras para o seu negócio crescer.</p><span class="cz-cta grey">Saiba mais</span></div></div>
      <div class="cz-browser cz-in" style="--d:400ms"><div class="bar"><i></i><i></i><i></i></div><div class="page" style="background:var(--ink);color:#fff"><small style="font-weight:900;color:var(--lima)">DEPOIS.HTML</small><b>Peça hoje.<br>Receba amanhã.</b><p style="color:#d8d2f2">Estoque real, preço na tela, sem cadastro.</p><span class="cz-cta">Pedir no WhatsApp</span></div></div>
    </div>
    <p class="cz-note cz-in" style="--d:560ms">Mesmo pedido. A diferença é a <b>direção visual escolhida antes do código.</b></p></div>`,
  ganho: 'Horas economizadas usando o que a Anthropic já mantém — e o critério que vale para tudo: só constrói do zero o que nenhum plugin oficial resolve.',
  custo: 'Plugin oficial é <b>grátis</b>; o custo é a sua rota do Claude Code. Cada plugin ocupa espaço na conversa, então um por vez.',
  limite: 'Plugin é código de terceiro rodando na sua máquina. Prefira o marketplace oficial e leia em “Will install” o que ele adiciona antes de confirmar.',
  dica: 'o antes e depois é o método, não enfeite: sem o antes.html guardado, você nunca sabe se o plugin melhorou ou se você só achou bonito.',
  erro: '<b>Erro comum:</b> instalar plugin da moda sem tarefa. Comece pela tarefa que dói; plugin sem dor vira enfeite ocupando a conversa.',
  check: ['Você abriu antes.html e depois.html e viu a diferença de fonte, cor e composição.', 'Ele disse a direção visual em 3 linhas antes de escrever o código.', 'Você sabe achar o próximo plugin na aba Discover do /plugin.'],
  rotas: { celular: CEL_PC, pc_gratis: 'O agy não usa o marketplace do Claude Code. Nesta etapa, a rota grátis é assistir ao método e aplicar o antes e depois com o que você tem; o plugin em si pede Claude Code.', pc_investindo: PC_PAGO },
  passos: ['Faça a página sem plugin e guarde o antes', 'Instale o Frontend Design oficial', 'Mande o mesmo pedido e guarde o depois', 'Abra as duas e compare com os olhos', 'Ache o próximo plugin na aba Discover'],
  links: 'plugins',
},
'claude-do-zero-3-3': {
  t: 'Medo de a IA apagar arquivo se resolve com trava, não com torcida.',
  intro: 'O CLAUDE.md é um pedido: ele lê, pesa e pode pular lá pelo passo 40. Um <b>hook</b> é um comando que o próprio Claude Code roda toda vez, fora do modelo, e <b>bloqueia a ação antes de acontecer</b>. Regra de bolso: se quebrar a regra é chato, fica no arquivo; se custa dinheiro, cliente ou dado, vira trava.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-bubble me cz-in" style="--d:80ms"><small>Você pede</small>“Crie a pasta temp. Depois apague a pasta temp.”</div>
    <div class="cz-block cz-in" style="--d:260ms"><span><b>Bloqueado pela trava (PreToolUse).</b> Não apague arquivos. Mova para <b>./lixeira</b> e me avise.</span></div>
    <div class="cz-card cz-in" style="--d:460ms"><b class="t">Claude muda de estratégia</b><p>“Movi para ./lixeira em vez de apagar.”</p><span class="cz-ok" style="margin-top:9px">✓ nada foi perdido</span></div>
    <div class="cz-chips cz-in" style="--d:600ms"><span class="cz-chip">rm · del · rmdir</span><span class="cz-chip lima">alternativa: ./lixeira</span></div></div>`,
  ganho: 'Você delega sem ficar olhando cada comando: o perigoso está bloqueado por regra executada pela máquina, não pela boa vontade do modelo naquele dia.',
  custo: '<b>R$ 0</b> além da sua rota: hook é configuração do próprio Claude Code. O desta etapa usa Node.js, grátis.',
  limite: 'A trava cobre o que você proibiu; o resto continua livre. E trava não ressuscita arquivo: cópia de segurança continua obrigatória.',
  dica: 'trava boa sempre diz a alternativa na mensagem de bloqueio. “Não pode” sozinho faz o agente procurar outro caminho para o mesmo estrago; “mova para ./lixeira” resolve.',
  erro: '<b>Erro comum:</b> confiar sem testar. Peça para ele fazer o proibido num arquivo descartável e veja a trava segurar com os seus olhos, antes de valer para o trabalho real.',
  check: ['O /hooks mostra a trava em PreToolUse.', 'O pedido de apagar foi bloqueado e ele sugeriu mover para ./lixeira.', 'Um arquivo que ele nunca pode editar, como o .env, também está protegido e testado.'],
  rotas: { celular: CEL_PC, pc_gratis: 'Hook é recurso do Claude Code; no agy, a proteção é a permissão que ele pede antes de mexer. Leia cada pedido de permissão como se fosse a trava.', pc_investindo: PC_PAGO },
  passos: ['Entenda a diferença: pedido no arquivo, trava no hook', 'Confira o Node.js, que o hook usa', 'Cole o pedido que cria e registra a trava', 'Confira no /hooks e teste apagando de propósito', 'Proteja também o arquivo que ele nunca edita'],
  links: 'hooks',
},
'claude-do-zero-3-4': {
  t: '“Terminei” sem teste é opinião. Com trava, é prova.',
  intro: 'O Claude para quando o trabalho <b>parece</b> pronto. Nesta etapa, uma trava no evento <b>Stop</b> roda o verificador do seu projeto antes de ele encerrar: teste falhou, ele recebe o erro e continua trabalhando. Você recebe resultado conferido, não promessa — e ainda pode ser avisado no celular quando ele precisar de você.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-bubble ai cz-in" style="--d:80ms"><small>Claude</small>“Terminei a tarefa.”</div>
    <p class="cz-note cz-in" style="--d:200ms"><b>A trava do Stop roda o verificador antes de ele parar:</b></p>
    <div class="cz-test cz-in" style="--d:320ms"><span><b>preço no Pix</b><small>esperado R$ 90, saiu R$ 100</small></span><span class="cz-no">falhou</span></div>
    <div class="cz-test cz-in" style="--d:440ms"><span><b>botão de WhatsApp</b><small>link sem o número da loja</small></span><span class="cz-no">falhou</span></div>
    <div class="cz-test cz-in" style="--d:640ms"><span><b>Ele corrige e roda de novo</b><small>preço no Pix ✓ · botão de WhatsApp ✓</small></span><span class="cz-ok">✓ 2 de 2 passaram</span></div>
    <p class="cz-note cz-in" style="--d:780ms">Agora sim, terminei — <b>com a prova na tela</b>, não só a palavra dele.</p></div>`,
  ganho: 'Fim do “pronto” que quebra na sua mão ou na do cliente: a entrega só fecha com o teste verde mostrado para você.',
  custo: '<b>R$ 0</b> além da sua rota: a checagem usa o teste do seu próprio projeto. O aviso no celular usa o ntfy, grátis.',
  limite: 'Teste fraco aprova entrega fraca. A trava vale o que o seu verificador cobre — é o critério de aceite do SPEC.md que manda no que testar.',
  dica: 'a checagem de stop_hook_active no código da trava é o que evita a sessão presa em loop infinito. Sem ela, teste que nunca passa vira conta de limite queimando sozinha.',
  erro: '<b>Erro comum:</b> aceitar o resumo sem ver a prova. Quem testou, mostra: peça o comando do verificador e a saída dele, sempre.',
  check: ['O /hooks lista a trava no evento Stop.', 'Na mudança que quebra de propósito, ele corrigiu antes de parar.', 'Você viu o comando do verificador e a saída passando.'],
  rotas: { celular: 'No celular você recebe o aviso do ntfy quando ele termina ou precisa de você. A trava em si roda no computador.', pc_gratis: 'Hook é recurso do Claude Code; no agy, peça a prova do teste em todo pedido e confira a saída antes de aceitar.', pc_investindo: PC_PAGO },
  passos: ['Descubra ou crie o verificador do projeto', 'Cole o pedido que cria a trava do Stop', 'Confira no /hooks', 'Teste quebrando de propósito', 'Extra: aviso no celular com o ntfy'],
  links: 'hooks',
},
'claude-do-zero-4-1': {
  t: 'Uma conversa fazendo tudo se perde. Ajudante focado, não.',
  intro: 'Um <b>subagente</b> é um ajudante com instruções próprias e conversa separada: ele faz a tarefa repetitiva que gera muito texto — revisar, conferir link, resumir pasta — e devolve <b>só o resumo</b> para a sua conversa principal. Só leitura garantida pela ferramenta, e modelo Haiku quando a tarefa é simples.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-card cz-in" style="--d:80ms"><b class="t">Ajudante revisor-de-texto <span class="cz-chip lima" style="margin-left:4px">só leitura · Haiku</span></b>
      <p>“<mark style="background:#ffe9e4;border-radius:4px;padding:0 3px">Resultado garantido em 7 dias</mark> para todo mundo que entrar…”</p>
      <p><b>3 problemas marcados:</b> promessa exagerada, 2 frases confusas — cada um com trecho e versão melhor.</p></div>
    <div class="cz-bubble ai cz-in" style="--d:420ms"><small>Volta para a conversa principal, só o resumo</small>“1 promessa exagerada, 2 frases confusas. Sugestões prontas.”<br><span class="cz-ok" style="margin-top:8px">✓ sua conversa continua limpa</span></div></div>`,
  ganho: 'Você multiplica mão de obra sem multiplicar bagunça: cada ajudante no seu ofício, conversa principal limpa e limite do plano gasto onde importa.',
  custo: '<b>R$ 0</b> além da sua rota. Ajudante em modelo Haiku gasta bem menos do plano em tarefa simples.',
  limite: 'Ajudante mal briefado devolve resumo bonito de tarefa errada. Tarefa, critério e formato do resumo vão escritos no pedido de criação.',
  dica: 'a descrição do ajudante é o que faz ele ser chamado na hora certa. Uma frase dizendo quando usar vale mais que dez linhas de instrução genérica.',
  erro: '<b>Erro comum:</b> criar ajudante genérico “para ajudar em tudo”. Um ajudante, uma tarefa, um critério de pronto — e permissão só do que a tarefa precisa.',
  check: ['O arquivo do ajudante tem nome, descrição, ferramentas só de leitura e modelo.', 'Ele fez uma tarefa real e devolveu só o resumo.', 'Sua conversa principal continuou limpa, sem o texto inteiro da tarefa.'],
  rotas: { celular: CEL_PC, pc_gratis: 'Subagente é recurso do Claude Code; no agy, abra uma conversa separada para a tarefa pesada e traga só o resumo para a principal.', pc_investindo: PC_PAGO },
  passos: ['Escolha a tarefa repetitiva que gera muito texto', 'Peça a criação do ajudante, só leitura', 'Confira o cabeçalho do arquivo criado', 'Use numa tarefa real e receba só o resumo'],
  links: 'subagentes',
},
'claude-do-zero-4-2': {
  t: 'Mesmo trabalho gastando menos plano é margem direta.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-split">
      <div class="cz-side antes cz-in" style="--d:80ms"><small>1ª vez · do seu jeito</small><p>Conversa de 3 assuntos, modelo caro, corrigindo pela 3ª vez.</p><b style="font-size:1.3rem">/usage: ___</b><span class="cz-no">anote o total</span></div>
      <div class="cz-side depois cz-in" style="--d:260ms"><small>2ª vez · hábitos novos</small><p>Conversa limpa, Sonnet, esforço baixo, plano aprovado.</p><b style="font-size:1.3rem">/usage: ___</b><span class="cz-ok">✓ tem que cair</span></div>
    </div>
    <div class="cz-chips cz-in" style="--d:440ms"><span class="cz-chip ink">/clear</span><span class="cz-chip">/model sonnet</span><span class="cz-chip">/effort low</span><span class="cz-chip roxo">plan mode</span></div>
    <p class="cz-note cz-in" style="--d:560ms">A mesma tarefa real, medida duas vezes. <b>Sem número inventado: a prova é a sua tela.</b></p></div>`,
  ganho: 'Seu plano dura mais e rende mais: a mesma entrega gastando menos limite, medido por você na mesma tarefa.',
  custo: 'Economizar é o ponto: <b>R$ 0</b> de custo novo, só mudando o jeito de pedir.',
  limite: 'Economizar demais em tarefa difícil sai caro em retrabalho. Barato é o modelo certo para a tarefa, não sempre o menor.',
  dica: 'toda mensagem reenvia a conversa inteira. Sessão com três tarefas antigas paga por elas de novo a cada mensagem da quarta — por isso o /clear é o hábito que mais economiza.',
  erro: '<b>Erro comum:</b> arrastar conversa gigante por horas e corrigir pela terceira vez. Assunto mudou, conversa limpa. Corrigiu duas vezes e continua errado, /clear e pedido novo com o que você aprendeu.',
  check: ['Você anotou o total do /usage antes e depois da mesma tarefa.', 'A segunda vez gastou menos para o mesmo resultado.', 'Você sabe quando usar Sonnet, esforço baixo e plan mode.'],
  rotas: { celular: CEL_PC, pc_gratis: 'No agy a mesma lógica vale para a cota semanal: conversa nova a cada assunto e /usage para conferir quanto sobrou.', pc_investindo: PC_PAGO },
  passos: ['Meça antes com o /usage', 'Conversa limpa a cada assunto novo', 'Modelo e esforço do tamanho da tarefa', 'Plano aprovado antes de executar', 'Refaça a mesma tarefa e meça de novo'],
  links: 'custos',
},
'claude-do-zero-4-3': {
  t: 'Time que planeja, testa e revisa entrega o que um só não entrega.',
  intro: 'Cada fase ganha um dono: o <b>Especificador</b> escreve o plano, o <b>Desenvolvedor</b> faz só o que está nele, o <b>QA</b> testa contra os critérios e dois <b>revisores</b> — código e segurança — leem sem alterar nada. Você aprova o plano antes, e o erro é pego por quem revisa, não pelo seu cliente.',
  cena: `<div class="cz-stage"><span class="cz-tag cz-in"><i></i>exemplo encenado · método real</span>
    <div class="cz-card cz-in" style="--d:80ms"><div class="cz-timeline">
      <div class="cz-step"><span class="dot">1</span><span><b>Plano — aprovado por você</b><small>critério testável, fora do escopo dito</small></span></div>
      <div class="cz-step"><span class="dot">2</span><span><b>Quem faz — só o que está no plano</b><small>nada de construir o que ninguém pediu</small></span></div>
      <div class="cz-step"><span class="dot">3</span><span><b>Quem testa — confere cada critério</b><small>cada critério conferido, com evidência</small></span></div>
    </div></div>
    <div class="cz-chips cz-in" style="--d:460ms"><span class="cz-chip">revisor de código · lê, não altera</span><span class="cz-chip">revisor de segurança · lê, não altera</span></div>
    <div class="cz-block cz-in" style="--d:600ms"><span><b>Teste do revisor:</b> senha escrita no código — <b>BLOQUEIA</b>, com arquivo e linha apontados.</span></div>
    <div class="cz-card cz-in" style="--d:740ms"><b class="t">Entrega</b><p>Página pronta, teste do QA registrado e as duas revisões anexadas.</p><span class="cz-ok" style="margin-top:9px">✓ revisado duas vezes</span></div></div>`,
  ganho: 'Qualidade de equipe na sua máquina: entrega testada e revisada duas vezes, com o plano aprovado por você antes de qualquer código.',
  custo: '<b>R$ 0</b> além da sua rota, mas time gasta mais limite que um agente só. Use onde a entrega vale, não em tudo.',
  limite: 'Time sem plano aprovado multiplica o erro com confiança. A sua aprovação do plano é a trava que não se delega, e o limite de 3 voltas entre dev e QA evita loop.',
  dica: 'revisor que pode alterar o código perde a isenção. QA e revisores só leem e testam: quem corrige é o dev, com a evidência na mão.',
  erro: '<b>Erro comum:</b> montar time para tarefa de cinco minutos. Time é para entrega que importa; o resto, um ajudante resolve.',
  check: ['A pasta .claude/agents tem os 5 papéis criados.', 'A tarefa saiu com plano aprovado por você, teste do QA e as duas revisões.', 'O revisor de segurança bloqueou a senha falsa, com arquivo e linha.'],
  rotas: { celular: CEL_PC, pc_gratis: 'Time de subagentes é recurso do Claude Code; no agy, faça as fases em conversas separadas, na mesma ordem: plano, execução, teste, revisão.', pc_investindo: PC_PAGO },
  passos: ['Prepare a base que todos os papéis leem', 'Crie o Especificador e o Desenvolvedor', 'Crie o QA e os dois revisores', 'Rode o time numa tarefa pequena e real', 'Teste o revisor de segurança com senha falsa', 'Extra: o time rodando no GitHub'],
  links: 'subagentes',
},
};


// ===== Flow corrigido (auditoria da jornada inteira) =====
// Página 1: cena conta, legenda curta. Detalhe fica página 2/Materiais.
const LEGENDA = {
'claude-do-zero-1-1':'Pegue uma tarefa real de hoje. Quem você é, o que precisa, para que serve e como fica bom. Só isso já muda a resposta.',
'claude-do-zero-1-2':'Ele pergunta as 3 dúvidas que mais chegam no seu WhatsApp e salva as respostas prontas na sua pasta. Sem copiar e colar.',
'claude-do-zero-1-3':'Um arquivo curto guarda o que ele não adivinha: seu negócio, seu tom e o que nunca fazer. Conversa nova já nasce sabendo.',
'claude-do-zero-2-1':'Adjetivo não ensina. Três textos seus que funcionaram ensinam o tom, o tamanho e o formato de uma vez.',
'claude-do-zero-2-2':'Contrato, preço, regra: ele responde só com frase do seu documento. Não achou, ele cala. Você confere com Ctrl+F.',
'claude-do-zero-2-3':'Antes de construir, ele entrevista você e escreve o plano. Fora do escopo dito é dinheiro que você não gasta à toa.',
'claude-do-zero-3-1':'Seu tom e suas travas valem em toda pasta nova. Regra de um cliente só continua no projeto dele.',
'claude-do-zero-3-2':'Mesma página, antes e depois do plugin oficial. Você vê a diferença e aprende a não construir o que já existe.',
'claude-do-zero-3-3':'Pedido no arquivo ele pode pular. Trava não: apagar é bloqueado e ele move para a lixeira.',
'claude-do-zero-3-4':'Ele só diz “terminei” depois que o teste passa. Falhou, ele corrige sozinho e mostra a prova.',
'claude-do-zero-4-1':'A tarefa chata e longa vai para um ajudante só-leitura. Volta só o resumo, sua conversa fica limpa.',
'claude-do-zero-4-2':'Conversa nova a cada assunto, modelo do tamanho da tarefa. Você mede antes e depois na mesma tarefa.',
'claude-do-zero-4-3':'Plano, execução, teste e duas revisões, cada um com dono. Só para entrega que vale o gasto extra.',
};
const ROTA_CURTA = {
 celular:'Claude no app. Etapa de computador: aqui você prepara, executa depois.',
 pc_gratis:'Antigravity (agy) grátis, cota semanal, na pasta do projeto.',
 pc_investindo:'Claude Code no Pro: US$ 20/mês, US$ 17 no anual.',
};
const PASSO_TEXTO = {
'claude-do-zero-1-1':['Um e-mail chato, uma proposta, um texto travado. Coisa de hoje, não teste.','Troque os colchetes pelos seus dados. Mantenha o “pergunte se faltar”.','Um colega novo entenderia o pedido? Se não, complete antes de enviar.','Diga o que errou e por quê: “cliente antigo, tom mais próximo”.'],
'claude-do-zero-1-2':['Windows, PowerShell. Plano grátis não inclui Claude Code.','Mac, Terminal. Confira a versão no fim.','Sem plano pago, o agy faz o mesmo nesta etapa.','Pasta separada do projeto. Nunca a pasta inteira da empresa.','Responda às perguntas. Ele mostra antes de salvar.'],
'claude-do-zero-1-3':['Ele lê a pasta e cria a base. Só o óbvio, por enquanto.','Aqui entra o ouro: suas decisões e correções repetidas.','No agy o arquivo é AGENTS.md. O Claude Code lê os dois.','Conversa limpa, sem explicar nada. Ele tem que saber.'],
'claude-do-zero-2-1':['Aquele post ou resposta que voltou com cara de robô. Guarde.','Seus, que funcionaram. Parecidos com o caso, diferentes entre si.','Mesmo pedido, agora com contexto e os 3 exemplos.','Tom, tamanho, formato: aponte o que melhorou.'],
'claude-do-zero-2-2':['Contrato, tabela de preço, regulamento. Um que importa.','As 3 técnicas oficiais já estão no pedido pronto.','Pergunte o que o documento não diz. Ele tem que calar.','Ctrl+F no original. Palavra por palavra.'],
'claude-do-zero-2-3':['Página, planilha, automação. Aquela ideia pela metade.','Ele pergunta, você escolhe. Só escreve no fim.','Sem agente? O plano nasce no claude.ai e você salva.','Leia e corrija o plano. Depois, conversa limpa para construir.'],
'claude-do-zero-3-1':['Idioma, tom, tamanho e quando sempre perguntar antes.','Global é só o que vale sempre. Cliente específico fica no projeto.','Confira se o global carregou de verdade.','Pasta nova, pedido qualquer, sem explicar você.'],
'claude-do-zero-3-2':['Página do seu negócio, do jeito genérico. Guarde o antes.','Plugin oficial, grátis. Leia o que ele instala.','Mesmo pedido, arquivo novo.','Fonte, cor e composição lado a lado.','Próximo plugin só com tarefa que dói.'],
'claude-do-zero-3-3':['Arquivo é pedido. Hook é trava executada pela máquina.','O hook usa Node.js. Confira se você tem.','Ele cria a trava e registra. Mensagem já diz a alternativa.','Peça para apagar a pasta temp. Tem que bloquear.','O .env e a planilha de clientes entram na proteção.'],
'claude-do-zero-3-4':['Teste, build ou checagem que responde passou ou falhou.','Falhou, ele recebe o erro e continua. Não encerra.','A trava tem que aparecer no evento Stop.','Quebre de propósito. Ele corrige antes de parar.'],
'claude-do-zero-4-1':['Revisar texto, conferir link, resumir pasta. A que enche a conversa.','Só leitura garantida. Simples vai de Haiku, gasta menos.','Nome, descrição, ferramentas e modelo no cabeçalho.','Tarefa real. Volta só o resumo.'],
'claude-do-zero-4-2':['Tarefa normal, do seu jeito. Anote o total do /usage.','Assunto mudou, conversa limpa. Histórico velho cobra de novo.','Sonnet no rotina, esforço baixo no vai-e-vem.','Tarefa grande: plano aprovado antes de executar.','Mesma tarefa, hábitos novos. Compare o total.'],
'claude-do-zero-4-3':['O CLAUDE.md que todos os papéis leem primeiro.','Um escreve o plano, o outro só executa o plano.','QA e revisores só leem. Quem corrige é o dev.','Formulário, cálculo ou página pequena e real.','Senha falsa no código. O revisor tem que bloquear.'],
};

// Rota curta ESPECÍFICA por etapa (revisão independente): custo e limite certos.
const ROTA_ETAPA = {
'claude-do-zero-1-1':{celular:'Claude no app, grátis. Resolve inteira no celular.',pc_gratis:'Claude grátis no navegador. Nada para instalar.',pc_investindo:'Mesmo método; pago só pelo volume de uso.'},
'claude-do-zero-1-2':{celular:'Você prepara as dúvidas; o arquivo nasce no computador.',pc_gratis:'agy grátis, cota semanal, salvando na pasta.',pc_investindo:'Claude Code no Pro: US$ 20/mês, US$ 17 no anual.'},
'claude-do-zero-1-3':{celular:'Você escreve as regras no celular; o arquivo vai no computador.',pc_gratis:'agy grátis; arquivo dele é o AGENTS.md.',pc_investindo:'Claude Code no Pro, com /init e entrevista.'},
'claude-do-zero-2-1':{celular:'Claude no app, grátis, com seus 3 exemplos.',pc_gratis:'Claude grátis no navegador, com seus 3 exemplos.',pc_investindo:'Mesmo método; pago só pelo volume de uso.'},
'claude-do-zero-2-2':{celular:'Claude no app, grátis, documento colado na conversa.',pc_gratis:'Claude grátis no navegador, documento colado.',pc_investindo:'Mesmo método; pago só pelo volume de uso.'},
'claude-do-zero-2-3':{celular:'Ele entrevista você no app; você salva o plano.',pc_gratis:'agy grátis escreve o SPEC.md na pasta.',pc_investindo:'Claude Code no Pro, plano e construção na pasta.'},
'claude-do-zero-3-1':{celular:'Você lista seu tom e travas; aplica no computador.',pc_gratis:'agy grátis; preferências no arquivo global dele.',pc_investindo:'Claude Code no Pro, global em ~/.claude.'},
'claude-do-zero-3-2':{celular:'Você vê o antes/depois; plugin roda no computador.',pc_gratis:'Plugin é do Claude Code; agy não tem o mesmo botão.',pc_investindo:'Claude Code no Pro + plugin oficial grátis.'},
'claude-do-zero-3-3':{celular:'Você lista o que proteger; a trava instala no computador.',pc_gratis:'Trava é do Claude Code; no agy, confira cada permissão.',pc_investindo:'Claude Code no Pro, trava PreToolUse ativa.'},
'claude-do-zero-3-4':{celular:'Você recebe o aviso; a trava roda no computador.',pc_gratis:'Trava é do Claude Code; no agy, exija a prova do teste.',pc_investindo:'Claude Code no Pro, trava no Stop ativa.'},
'claude-do-zero-4-1':{celular:'Você escolhe a tarefa chata; ajudante roda no computador.',pc_gratis:'Ajudante é do Claude Code; no agy, conversa separada.',pc_investindo:'Claude Code no Pro, ajudante só-leitura em Haiku.'},
'claude-do-zero-4-2':{celular:'Hábitos valem no app; medição completa é no computador.',pc_gratis:'agy grátis: conversa nova poupa sua cota semanal.',pc_investindo:'Claude Code no Pro, medindo no /usage.'},
'claude-do-zero-4-3':{celular:'Você aprova o plano; o time roda no computador.',pc_gratis:'Time é do Claude Code; no agy, fases em conversas separadas.',pc_investindo:'Claude Code no Pro. Time gasta mais: só entrega que vale.'},
};
const FATO_CURTO = {
'claude-do-zero-1-1':['Resposta usada hoje, e o jeito de pedir que serve para tudo.','<b>R$ 0</b> na conta grátis.','Ele não conhece seu trabalho até você contar. Confira nome e número.'],
'claude-do-zero-1-2':['Respostas prontas na pasta, sem transportar texto do chat.','Pro US$ 20/17, ou <b>agy grátis</b> com cota semanal.','Precisa de computador. Pasta separada, nunca a da empresa inteira.'],
'claude-do-zero-1-3':['Conversa nova já no seu formato, sem reexplicar.','<b>R$ 0</b> além da rota. Arquivo de até 40 linhas.','Regra velha manda errado. Mudou a decisão, edite no dia.'],
'claude-do-zero-2-1':['A técnica que mais muda qualidade, com antes/depois seu.','<b>R$ 0</b>. Exemplo bom você já tem.','Padrão se aprende, conteúdo alheio não se copia.'],
'claude-do-zero-2-2':['Resposta defensável: citação do lado, silêncio no resto.','<b>R$ 0</b> na conta grátis.','Reduz invenção, não elimina. Confira a citação.'],
'claude-do-zero-2-3':['“Pronto” escrito antes. Fim do loop de retrabalho.','<b>R$ 0</b> além da rota.','Critério mal escrito aprova entrega errada. Leia o plano.'],
'claude-do-zero-3-1':['Seu padrão uma vez, em todo projeto novo.','<b>R$ 0</b> além da rota. Até 40 linhas.','Global errado contamina tudo. Só o que vale sempre.'],
'claude-do-zero-3-2':['Horas usando o que já existe, com prova antes/depois.','Plugin oficial <b>grátis</b>; custo é sua rota.','Plugin é código de terceiro. Prefira o oficial.'],
'claude-do-zero-3-3':['Delegar sem vigiar cada comando.','<b>R$ 0</b> além da rota. Usa Node.js grátis.','Cobre só o proibido. Backup continua obrigatório.'],
'claude-do-zero-3-4':['Entrega só fecha com teste verde mostrado.','<b>R$ 0</b> além da rota.','Teste fraco aprova entrega fraca.'],
'claude-do-zero-4-1':['Mão de obra extra sem bagunçar sua conversa.','<b>R$ 0</b> além da rota. Haiku gasta menos.','Ajudante mal briefado resume a tarefa errada.'],
'claude-do-zero-4-2':['Mesma entrega, menos limite, medido por você.','<b>R$ 0</b> novo. Só mudar o hábito.','Barato demais em tarefa difícil vira retrabalho.'],
'claude-do-zero-4-3':['Entrega testada e revisada duas vezes.','<b>R$ 0</b> além da rota, mas time gasta mais limite.','Sem plano aprovado por você, time multiplica o erro.'],
};

// Extras fora do fluxo principal (ficam em Materiais): ntfy e GitHub.
const PASSO_EXTRA = { 'claude-do-zero-3-4':[4], 'claude-do-zero-4-3':[5] };

export const ehClaudeJornada = (jornadaId, missaoId) => jornadaId === 'claude-do-zero' && !!ETAPAS[missaoId];

function telas(j, m, rota) {
  const g = ETAPAS[m.id];
  const c = m.conteudo || {};
  const CHAT = ['claude-do-zero-1-1', 'claude-do-zero-2-1', 'claude-do-zero-2-2'];
  const SO_CODE = ['claude-do-zero-3-2', 'claude-do-zero-3-3', 'claude-do-zero-3-4', 'claude-do-zero-4-1', 'claude-do-zero-4-3'];
  let listaPassos = (c.passos || []).map((p, k) => [p, k]).filter(([, k]) => !(PASSO_EXTRA[m.id] || []).includes(k));
  let avisoRota = '';
  if (m.id === 'claude-do-zero-1-2') {
    listaPassos = rota === 'pc_gratis' ? listaPassos.filter(([, k]) => [2, 3, 4].includes(k))
      : rota === 'pc_investindo' ? listaPassos.filter(([, k]) => [0, 1, 3, 4].includes(k)) : listaPassos;
  }
  if (rota === 'celular' && !CHAT.includes(m.id)) {
    avisoRota = `<div class="av-alerta"><span class="tri">${icone('triangle-alert')}</span><span><b>Na sua rota, só celular:</b> esta etapa executa no computador, então aqui você não roda comando nenhum. Faça a preparação abaixo no Claude do celular e execute os passos completos quando estiver num computador — eles ficam guardados nesta etapa.</span></div>
      <ol class="av-passos">
        <li class="av-passo"><div><h3>Prepare o pedido no celular</h3><p class="av-legenda">Abra o Claude no aplicativo e monte, com as suas palavras, o que você vai pedir nesta etapa: <b>${esc(m.titulo)}</b>. Guarde o texto nas Anotações desta etapa.</p></div></li>
        <li class="av-passo"><div><h3>Separe o material</h3><p class="av-legenda">Junte fotos, textos e números que a etapa usa numa pasta ou nota do celular, para não caçar nada na hora de executar.</p></div></li>
        <li class="av-passo"><div><h3>Execute no computador, sem refazer</h3><p class="av-legenda">Quando estiver num computador, volte nesta etapa, troque a rota na página 1 e siga os passos completos. O que você preparou entra direto.</p></div></li>
      </ol>`;
    listaPassos = [];
  } else if (rota === 'pc_gratis' && SO_CODE.includes(m.id)) {
    avisoRota = `<div class="av-alerta"><span class="tri">${icone('triangle-alert')}</span><span><b>Na sua rota grátis:</b> este recurso é do Claude Code. A alternativa de hoje está na sua opção da página 1; abaixo, o método original, sem fingir que o agy faz igual.</span></div>`;
  } else if (rota === 'pc_gratis' && !CHAT.includes(m.id)) {
    avisoRota = `<p class="av-dica">${icone('lightbulb')} <b>Na sua rota:</b> onde o passo diz <b>claude</b>, você usa <b>agy</b>. O resto do passo é igual, na mesma pasta.</p>`;
  } else if (rota === 'celular') {
    avisoRota = `<p class="av-dica">${icone('lightbulb')} <b>Na sua rota:</b> tudo abaixo roda no Claude do celular, sem computador.</p>`;
  }
  const passos = listaPassos.map(([p, k]) => `<li class="av-passo"><div>
      <h3>${esc(g.passos[k] || `Passo ${k + 1}`)}</h3><p class="av-legenda">${esc((PASSO_TEXTO[m.id] || [])[k] || '')}</p>
      ${p.comando ? `<div class="av-terminal">${esc(p.comando)}</div>${copiar(p.comando, 'o comando')}` : ''}
      ${p.prompt ? `<div class="av-terminal">${esc(p.prompt)}</div>${copiar(p.prompt, 'o pedido')}` : ''}
    </div></li>`).join('');
  return [
    { rotulo: 'Entender e decidir', titulo: g.t, corpo: `
      ${g.cena}
      <p class="av-legenda">${esc(LEGENDA[m.id] || '')}</p>
      <h3>Como você vai fazer?</h3>
      <div class="av-opcoes" role="group" aria-label="Escolha a sua situação">
        ${Object.keys(ROTA_NOME).map((r) => `<button type="button" class="av-opcao" data-rota="${r}" aria-pressed="${rota === r}">${logo(ROTA_LOGO[r][0], ROTA_LOGO[r][1])}<span><b>${ROTA_NOME[r]}</b><small>${esc((ROTA_ETAPA[m.id] || ROTA_CURTA)[r])}</small></span><span class="av-selo">${ROTA_SELO[r]}</span></button>`).join('')}
      </div>
      <div class="av-fatos" aria-label="Ganho, custo e limite">
        ${fato('Você ganha', (FATO_CURTO[m.id] || [g.ganho])[0])}${fato('Quanto custa', (FATO_CURTO[m.id] || ['', g.custo])[1])}${fato('O limite', (FATO_CURTO[m.id] || ['', '', g.limite])[2])}
      </div>
      <p class="av-dica">${icone('lightbulb')} <b>Dica de dentro:</b> ${g.dica}</p>` },
    { rotulo: 'Executar e conferir', titulo: `Agora é fazer: ${m.titulo}`, corpo: `
      <p class="av-legenda">Na ordem, na sua rota. Copie, cole, confira.</p>
      ${avisoRota}
      ${passos ? `<ol class="av-passos">${passos}</ol>` : ''}
      <div class="av-alerta"><span class="tri">${icone('triangle-alert')}</span><span>${g.erro}</span></div>
      <div class="av-check"><b>Deu certo quando:</b><ul>${g.check.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` },
  ];
}

function materiais(j, m) {
  const g = ETAPAS[m.id];
  const c = m.conteudo || {};
  const copiaveis = (c.passos || []).flatMap((p) => [p.comando, p.prompt].filter(Boolean));
  return `<div class="av-materiais">
    <section class="av-cena"><h2>Links oficiais desta etapa</h2>
      <ul class="av-links">${(LINKS[g.links] || LINKS.prompting).map(([href, t]) => `<li><a href="${href}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>
      ${m.fonte ? `<p class="av-legenda"><b>Fonte desta etapa:</b> ${esc(m.fonte.replace(/;?\s*insight #\d+/i, ''))}</p>` : ''}</section>
    ${copiaveis.length ? `<section class="av-cena"><h2>Para copiar e colar</h2>${copiaveis.map((t) => `<div class="av-terminal">${esc(t)}</div>${copiar(t, 'isto')}`).join('')}</section>` : ''}
    <section class="av-cena"><h2>Detalhe completo</h2><p class="av-legenda">${esc(LEGENDA[m.id] || '')}</p>${(c.passos || []).map((p, k) => `<p class="av-legenda"><b>${esc(g.passos[k] || `Passo ${k + 1}`)}.</b> ${md(p.texto)}${p.como_saber ? ` <b>Deu certo quando:</b> ${md(p.como_saber)}` : ''}</p>`).join('')}</section>
    <section class="av-cena"><h2>Se travar</h2><p class="av-legenda">${g.erro} Volte à página 1, confira custo e rota, e só avance com o passo anterior conferido.</p></section></div>`;
}

export function fluxoClaudeHTML(j, m) {
  return `${CSS}<section class="av" data-cz="${esc(m.id)}" aria-label="${esc(m.titulo)}">
    <div class="av-barra" role="progressbar" aria-valuemin="0" aria-valuemax="2" aria-valuenow="1" aria-label="Progresso da etapa"><i data-av-barra style="width:50%"></i></div>
    <div class="av-abas" role="tablist" aria-label="Partes da etapa">
      <button type="button" role="tab" aria-selected="true" data-av-aba="passos">Passo a passo</button>
      <button type="button" role="tab" aria-selected="false" data-av-aba="materiais">Materiais</button>
      <button type="button" role="tab" aria-selected="false" data-av-aba="anotacoes">Anotações</button>
    </div>
    <div data-av-corpo></div>
    <nav class="av-nav"><button type="button" class="btn fantasma" data-av-voltar>Voltar</button>
      <span class="av-conta" data-av-conta></span>
      <button type="button" class="btn acao" data-av-avancar>Ir para a execução</button></nav>
  </section>`;
}

export function montarClaude(raiz, j, m, sinal) {
  const el = raiz.querySelector(`[data-cz="${m.id}"]`);
  if (!el) return;
  let rota = rotaDoPerfil(); let i = 0; let aba = 'passos';
  const corpo = el.querySelector('[data-av-corpo]');
  function desenhar() {
    const ts = telas(j, m, rota);
    el.querySelector('[data-av-barra]').style.width = `${(i + 1) / ts.length * 100}%`;
    el.dataset.pagina = aba === 'passos' ? String(i + 1) : 'aba';
    el.querySelector('.av-barra').setAttribute('aria-valuenow', String(i + 1));
    el.querySelector('[data-av-conta]').textContent = aba === 'passos' ? `Página ${i + 1} de ${ts.length} · ${ts[i].rotulo}` : '';
    el.querySelector('[data-av-voltar]').disabled = aba !== 'passos' || i === 0;
    const avancar = el.querySelector('[data-av-avancar]');
    avancar.style.display = aba === 'passos' && i === ts.length - 1 ? 'none' : '';
    avancar.textContent = aba !== 'passos' ? 'Voltar ao passo a passo' : 'Ir para a execução';
    el.querySelectorAll('[data-av-aba]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.avAba === aba)));
    if (aba === 'materiais') corpo.innerHTML = materiais(j, m);
    else if (aba === 'anotacoes') {
      const salvo = C.lembrado(`anotacao-${m.id}`) || '';
      corpo.innerHTML = `<section class="av-cena"><h2>Suas anotações</h2>
        <p class="av-legenda">Anote pasta, comando, custo ou onde você parou. Fica salvo neste aparelho, só para você.</p>
        <textarea data-av-nota rows="5" style="width:100%;border:2px solid #e2def0;border-radius:14px;padding:12px;font:inherit" placeholder="O que você quer lembrar desta etapa?">${esc(salvo)}</textarea></section>`;
      corpo.querySelector('[data-av-nota]').addEventListener('input', (e) => C.lembrar(`anotacao-${m.id}`, e.target.value));
    } else corpo.innerHTML = `<article class="av-cena"><h2>${esc(ts[i].titulo)}</h2>${ts[i].corpo}</article>`;
  }
  el.addEventListener('click', async (e) => {
    const cp = e.target.closest('[data-copiar]');
    if (cp) { try { await navigator.clipboard.writeText(cp.dataset.copiar); cp.textContent = 'Copiado'; } catch { cp.textContent = 'Selecione e copie'; } return; }
    const abaBtn = e.target.closest('[data-av-aba]');
    if (abaBtn) { aba = abaBtn.dataset.avAba; desenhar(); return; }
    const op = e.target.closest('[data-rota]');
    if (op) { rota = op.dataset.rota; C.lembrar('rota-aula', rota); desenhar(); return; }
    if (e.target.closest('[data-av-voltar]')) { if (i > 0) i -= 1; desenhar(); return; }
    if (e.target.closest('[data-av-avancar]')) {
      if (aba !== 'passos') { aba = 'passos'; desenhar(); return; }
      if (i < 1) { i += 1; desenhar(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
  }, { signal: sinal });
  desenhar();
}
