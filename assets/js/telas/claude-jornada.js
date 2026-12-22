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

/* Cenas próprias da jornada Claude do zero */
.cz-cena{display:grid;gap:12px;background:#f7f5ff;border:1.5px solid #e6e1f8;border-radius:18px;padding:16px}
.cz-chat{display:grid;gap:8px}
.cz-msg{max-width:88%;padding:10px 13px;border-radius:16px;font-size:.93rem;line-height:1.45}
.cz-msg.voce{justify-self:end;background:#17102b;color:#fff;border-bottom-right-radius:4px}
.cz-msg.claude{justify-self:start;background:#fff;border:1.5px solid #e2def0;border-bottom-left-radius:4px}
.cz-msg small{display:block;font-weight:900;font-size:.72rem;letter-spacing:.04em;text-transform:uppercase;opacity:.65;margin-bottom:3px}
.cz-msg .risco{text-decoration:line-through;opacity:.55}
.cz-ok{display:inline-block;background:#eef7d8;color:#2e7d12;font-weight:900;border-radius:99px;padding:2px 9px;font-size:.8rem}
.cz-nao{display:inline-block;background:#fff1f1;color:#b4232a;font-weight:900;border-radius:99px;padding:2px 9px;font-size:.8rem}
.cz-term{background:#14101f;color:#e8f5c8;border-radius:14px;padding:13px 15px;font-family:ui-monospace,Menlo,monospace;font-size:.86rem;line-height:1.65;overflow-x:auto;white-space:pre-wrap;word-break:break-word}
.cz-term .dim{color:#9a93b8}.cz-term .vermelho{color:#ff9a9e;font-weight:700}.cz-term .verde{color:#c6f542;font-weight:700}.cz-term .amarelo{color:#ffd97a}
.cz-arquivo{background:#fff;border:2px solid #17102b;border-radius:14px;padding:13px 15px;display:block}
.cz-arquivo b{font-family:ui-monospace,Menlo,monospace;font-size:.95rem}
.cz-arquivo span{display:block;color:#5c5570;font-size:.9rem;line-height:1.45;margin-top:3px}.cz-arquivo .cz-secao{margin-top:11px}
.cz-arquivo .cz-secao{font-family:ui-monospace,Menlo,monospace;font-size:.82rem;color:#5b3df0;font-weight:700}
.cz-doc{background:#fff;border:1.5px solid #d9d3ee;border-radius:6px 14px 14px 6px;padding:14px 16px;display:grid;gap:7px;box-shadow:4px 4px 0 #e6e1f8}
.cz-doc b{font-size:.95rem}
.cz-doc p{margin:0;color:#5c5570;font-size:.92rem;line-height:1.55}
.cz-doc mark{background:#fff3b0;color:#17102b;padding:1px 4px;border-radius:4px;font-weight:700}
.cz-split{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cz-lado{min-width:0;border:2px solid #17102b;border-radius:14px;padding:12px;display:grid;gap:7px;align-content:start;background:#fff}
.cz-lado small{font-weight:900;font-size:.72rem;letter-spacing:.05em;text-transform:uppercase;color:#5c5570}
.cz-lado p{margin:0;font-size:.9rem;line-height:1.45;color:#5c5570}
.cz-lado.antes{opacity:.75}.cz-lado.depois{border-color:#2e7d12;background:#f7fdee}
.cz-lado .titulo-pagina{overflow-wrap:anywhere;font-weight:950;font-size:1.05rem;color:#17102b;line-height:1.2}
.cz-lado .botao{background:#17102b;color:#c6f542;border-radius:99px;text-align:center;font-weight:800;padding:6px;font-size:.85rem}
.cz-lado .botao.generico{background:#8b85a3;color:#fff}
.cz-chips{display:flex;gap:7px;flex-wrap:wrap}
.cz-chip{display:inline-block;border:1.5px solid #17102b;border-radius:99px;padding:6px 12px;font-weight:800;font-size:.85rem;background:#fff}
.cz-chip.lima{background:#c6f542}.cz-chip.escuro{background:#17102b;color:#c6f542}.cz-chip.roxo{background:#efeaff;border-color:#5b3df0;color:#3d28a8}
.cz-fluxo{display:flex;align-items:stretch;gap:7px;flex-wrap:nowrap}
.cz-seta{align-self:center;font-weight:950;color:#5b3df0;font-size:1.15rem;flex:none}
.cz-papel{flex:1;min-width:0;background:#fff;border:2px solid #17102b;border-radius:14px;padding:10px 11px;display:grid;gap:2px;align-content:start}
.cz-papel b{font-size:.92rem;overflow-wrap:anywhere}.cz-papel small{color:#5c5570;font-size:.8rem;line-height:1.35}
.cz-papel.revisor{border-color:#b4232a;background:#fff7f7}
.cz-barras{display:grid;gap:9px}
.cz-barra-linha{display:grid;grid-template-columns:118px 1fr;gap:10px;align-items:center;font-size:.88rem}
.cz-trilho{height:16px;border-radius:99px;background:#e9e5f6;overflow:hidden}
.cz-trilho i{display:block;height:100%;border-radius:99px;background:#b4232a}
.cz-trilho i.menor{background:#2e7d12}
.cz-legenda-cena{margin:0;font-size:.88rem;color:#5c5570;line-height:1.5}
.cz-legenda-cena b{color:#17102b}
.cz-topo{display:flex;align-items:center;gap:12px}
.cz-topo .av-logo{width:52px;height:52px}
.cz-topo b{font-size:1.02rem;display:block}
.cz-topo small{color:#5c5570;line-height:1.4;display:block}
@media(max-width:480px){.cz-split{grid-template-columns:1fr 1fr}.cz-barra-linha{grid-template-columns:96px 1fr}}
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
  t: 'Sua primeira resposta útil sai de uma tarefa real desta semana.',
  intro: 'Nada de testar a IA com curiosidade. Você pega um e-mail para responder, um texto para revisar ou uma proposta para escrever e pede do jeito que a Anthropic ensina: <b>como quem briefa um funcionário novo e muito capaz</b>, que ainda não conhece o seu trabalho. No fim do dia, a resposta já foi usada de verdade.',
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p><div class="cz-chat">
    <div class="cz-msg voce"><small>Pedido vago</small><span class="risco">“Escreve um e-mail aí para o cliente.”</span></div>
    <div class="cz-msg voce"><small>Pedido que funciona</small>“Sou dono de loja de peças. O cliente pediu desconto. Responda em até 5 linhas, educado e firme, sem prometer prazo. Se faltar informação, pergunte antes de escrever.”</div>
    <div class="cz-msg claude"><small>Claude</small>“Oi, Marcos. Consigo manter o preço desta compra e te passo a condição de parceiro na próxima. Pode ser?” <span class="cz-ok">pronto para você revisar e enviar</span></div>
  </div><p class="cz-legenda-cena">Quatro informações mudam tudo: <b>quem você é, a tarefa, para que serve e como fica bom</b>. O pedido pronto da página 2 já vem com esses campos.</p></div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-topo">${logo('claude-icon-rounded.svg', 'Claude Code')}<span><b>meu-projeto/</b><small>o agente trabalha dentro desta pasta, e só nela</small></span></div>
    <div class="cz-term">$ claude
<span class="dim">“Quais são as 3 dúvidas que você mais recebe?”</span>
<span class="verde">✓ respostas-prontas.md criado</span></div>
    <div class="cz-arquivo"><b>respostas-prontas.md</b><span>1. Prazo de entrega · 2. Forma de pagamento · 3. Troca e garantia — cada uma com a resposta curta, no seu tom, pronta para colar.</span></div>
  </div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-arquivo"><b>CLAUDE.md</b>
      <span class="cz-secao"># Projeto</span><span>Loja de peças. Quem lê é cliente que nunca comprou.</span>
      <span class="cz-secao"># Como responder</span><span>Português direto, curto, sem promessa de prazo.</span>
      <span class="cz-secao"># Nunca faça</span><span>Não apague arquivo sem me mostrar antes.</span></div>
    <div class="cz-chat"><div class="cz-msg voce"><small>Conversa nova, depois do /clear</small>“Sem eu explicar nada: para que serve este projeto?”</div>
    <div class="cz-msg claude"><small>Claude</small>“Loja de peças, resposta curta e direta, sem prometer prazo.” <span class="cz-ok">sem você repetir</span></div></div>
  </div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p><div class="cz-split">
    <div class="cz-lado antes"><small>Antes, sem exemplo</small><p>“Prezado cliente, agradecemos o contato. Segue nossa proposta comercial com condições especiais…”</p><span class="cz-nao">serve para qualquer empresa</span></div>
    <div class="cz-lado depois"><small>Depois, com 3 exemplos seus</small><p>“Oi, Marcos. Separei as peças do seu pedido. Pagando no Pix, sai hoje ainda. Quer que eu reserve?”</p><span class="cz-ok">parece você falando</span></div>
  </div><div class="cz-chips"><span class="cz-chip">&lt;exemplo&gt; 1</span><span class="cz-chip">&lt;exemplo&gt; 2</span><span class="cz-chip">&lt;exemplo&gt; 3</span><span class="cz-chip lima">tom · tamanho · estrutura</span></div>
  <p class="cz-legenda-cena">As tags <b>&lt;exemplo&gt;</b> separam o exemplo da instrução, para ele aprender o padrão sem copiar o conteúdo.</p></div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-doc"><b>Contrato de prestação de serviço</b>
      <p>Cláusula 4ª. <mark>O prazo de entrega é de 15 dias úteis, contados da aprovação da arte.</mark> Cláusula 5ª. O pagamento é feito em duas parcelas iguais.</p></div>
    <div class="cz-chat">
      <div class="cz-msg voce"><small>Você pergunta</small>“Qual é o prazo de entrega?”</div>
      <div class="cz-msg claude"><small>Claude, citando</small>“15 dias úteis, contados da aprovação da arte <b>[1]</b>.” <span class="cz-ok">frase exata do documento</span></div>
      <div class="cz-msg voce"><small>Você testa a armadilha</small>“E a multa por atraso?”</div>
      <div class="cz-msg claude"><small>Claude</small>“Não tenho informação suficiente para responder isso com segurança.” <span class="cz-nao">o documento não diz — e ele cala</span></div>
    </div>
  </div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-chat"><div class="cz-msg claude"><small>Claude entrevistando você</small>“A página vende para quem já conhece você ou para quem chega do anúncio?”<br><span class="cz-chip">A · já me conhece</span> <span class="cz-chip lima">B · vem do anúncio</span></div></div>
    <div class="cz-arquivo"><b>SPEC.md</b>
      <span class="cz-secao">Escopo</span><span>Página de uma tela, preço e botão de WhatsApp.</span>
      <span class="cz-secao">Fora do escopo</span><span>Sem área de membros, sem pagamento online.</span>
      <span class="cz-secao">Critério de aceite</span><span>☐ Abre no celular em menos de 3 segundos — testar no 4G.</span></div>
  </div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-split">
      <div class="cz-lado"><small>Global · vale sempre</small><p class="titulo-pagina">CLAUDE.md global</p><p>Português direto. Resposta curta. Antes de apagar, publicar ou pagar, pergunte.</p></div>
      <div class="cz-lado"><small>Do projeto · só na pasta</small><p class="titulo-pagina">meu-projeto/CLAUDE.md</p><p>Preço em reais. Quem lê é cliente novo. Botão sempre de WhatsApp.</p></div>
    </div>
    <div class="cz-chat"><div class="cz-msg voce"><small>Pasta nova, sem explicar nada</small>“Avisa o cliente que o prazo atrasa 2 dias.”</div>
    <div class="cz-msg claude"><small>Claude</small>“Oi, Ana. O prazo atrasa 2 dias e te entrego na quinta, sem custo extra.” <span class="cz-ok">no seu tom, sem você pedir</span></div></div>
  </div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-topo">${logo('claude-icon-rounded.svg', 'Claude Code')}<span><b>frontend-design</b><small>plugin oficial da Anthropic · /plugin install frontend-design@claude-plugins-official</small></span></div>
    <div class="cz-split">
      <div class="cz-lado antes" style="font-family:Georgia,serif;background:#f4f1ea"><small>antes.html</small><p class="titulo-pagina">Bem-vindo à nossa empresa</p><p>Soluções inovadoras para o seu negócio crescer.</p><span class="botao generico">Saiba mais</span></div>
      <div class="cz-lado depois" style="background:#17102b;color:#fff"><small style="color:#c6f542">depois.html</small><p class="titulo-pagina" style="color:#fff;font-size:1.35rem">Peça hoje.<br>Receba amanhã.</p><p style="color:#d8d2f2">Estoque real, preço na tela, sem cadastro.</p><span class="botao">Pedir no WhatsApp</span></div>
    </div>
    <p class="cz-legenda-cena">Mesmo pedido, mesma página. A diferença é a <b>direção visual escolhida antes do código</b> — e você vê com os próprios olhos.</p>
  </div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-term"><span class="dim">Você pede:</span> “Crie a pasta temp. Depois apague a pasta temp.”
<span class="vermelho">⛔ Bloqueado: não apague arquivos. Mova para a pasta ./lixeira e me avise.</span>
<span class="dim">Claude:</span> “Movi para ./lixeira em vez de apagar.” <span class="verde">✓ nada foi perdido</span></div>
    <div class="cz-chips"><span class="cz-chip escuro">PreToolUse</span><span class="cz-chip">rm · del · rmdir</span><span class="cz-chip lima">alternativa: ./lixeira</span></div>
    <p class="cz-legenda-cena">A mensagem de bloqueio já diz o que fazer no lugar. Com caminho alternativo, a IA muda de estratégia em vez de tentar um jeito parecido de apagar.</p>
  </div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-term"><span class="dim">Claude:</span> “Terminei a tarefa.”
<span class="amarelo">⚠ Verificador rodou: 2 testes falharam.</span>
<span class="dim">Claude corrige e roda de novo…</span>
<span class="verde">✓ Verificador passou. Agora sim, terminei — prova na tela.</span></div>
  </div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-split">
      <div class="cz-lado"><small>Sua conversa principal</small><p>Limpa, só com a decisão. Nada do caminho inteiro para reler.</p><span class="cz-ok">contexto preservado</span></div>
      <div class="cz-lado depois"><small>Ajudante: revisor-de-texto</small><p>Leu o post inteiro, apontou 3 problemas com trecho e versão melhor.</p><span class="cz-chip">Read · Grep · Glob</span> <span class="cz-chip lima">só leitura</span></div>
    </div>
    <div class="cz-chat"><div class="cz-msg claude"><small>Volta para você</small>“Resumo: 1 promessa exagerada, 2 frases confusas. Sugestões prontas.”</div></div>
  </div>`,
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
  intro: 'Você mede antes com o <b>/usage</b>, muda três hábitos — conversa limpa a cada assunto, modelo e esforço do tamanho da tarefa, plano aprovado antes de executar — e refaz a mesma tarefa medindo de novo. Economia provada na sua tela, não sensação.',
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-barras">
      <div class="cz-barra-linha"><span>1ª vez: anote o /usage</span><span class="cz-trilho"><i style="width:100%"></i></span></div>
      <div class="cz-barra-linha"><span>2ª vez: compare o seu número</span><span class="cz-trilho"><i class="menor" style="width:100%"></i></span></div>
    </div>
    <div class="cz-chips"><span class="cz-chip escuro">/clear</span><span class="cz-chip">/model sonnet</span><span class="cz-chip">/effort low</span><span class="cz-chip roxo">Shift+Tab · plan mode</span></div>
    <p class="cz-legenda-cena">Sem número inventado aqui: a medição é sua, no <b>/usage</b> da sua conta, antes e depois da mesma tarefa. Se a segunda não gastar menos, os hábitos não pegaram.</p>
  </div>`,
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
  cena: `<div class="cz-cena"><p class="cz-legenda-cena"><span class="cz-chip roxo">exemplo encenado, com o método real</span></p>
    <div class="cz-fluxo">
      <span class="cz-papel"><b>spec</b><small>plano com critério testável</small></span><span class="cz-seta">→</span>
      <span class="cz-papel"><b>dev</b><small>só o que está no plano</small></span><span class="cz-seta">→</span>
      <span class="cz-papel"><b>qa</b><small>testa e registra</small></span>
    </div>
    <div class="cz-fluxo">
      <span class="cz-papel revisor"><b>revisor-código</b><small>lê o diff, não altera</small></span>
      <span class="cz-papel revisor"><b>revisor-segurança</b><small>senha no código? BLOQUEIA</small></span>
    </div>
    <div class="cz-term"><span class="dim">Teste do revisor:</span> SENHA = "teste123"
<span class="vermelho">⛔ BLOQUEIA — senha escrita no código, arquivo e linha apontados.</span></div>
  </div>`,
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

export const ehClaudeJornada = (jornadaId, missaoId) => jornadaId === 'claude-do-zero' && !!ETAPAS[missaoId];

function telas(j, m, rota) {
  const g = ETAPAS[m.id];
  const c = m.conteudo || {};
  const CHAT = ['claude-do-zero-1-1', 'claude-do-zero-2-1', 'claude-do-zero-2-2'];
  const SO_CODE = ['claude-do-zero-3-2', 'claude-do-zero-3-3', 'claude-do-zero-3-4', 'claude-do-zero-4-1', 'claude-do-zero-4-3'];
  let listaPassos = (c.passos || []).map((p, k) => [p, k]);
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
    avisoRota = `<div class="av-alerta"><span class="tri">${icone('triangle-alert')}</span><span><b>Na sua rota, grátis com o agy:</b> este recurso é do Claude Code e o agy não tem o mesmo botão. Os passos abaixo são o método original, para você entender e executar se um dia assinar; a alternativa grátis de hoje está dita na página 1, na sua opção de rota. Nada aqui é fingido como se o agy fizesse igual.</span></div>`;
  } else if (rota === 'pc_gratis' && !CHAT.includes(m.id)) {
    avisoRota = `<p class="av-dica">${icone('lightbulb')} <b>Na sua rota:</b> onde o passo diz <b>claude</b>, você usa <b>agy</b>. O resto do passo é igual, na mesma pasta.</p>`;
  } else if (rota === 'celular') {
    avisoRota = `<p class="av-dica">${icone('lightbulb')} <b>Na sua rota:</b> tudo abaixo roda no Claude do celular, sem computador.</p>`;
  }
  const passos = listaPassos.map(([p, k]) => `<li class="av-passo"><div>
      <h3>${esc(g.passos[k] || `Passo ${k + 1}`)}</h3><p class="av-legenda">${md(p.texto)}</p>
      ${p.comando ? `<div class="av-terminal">${esc(p.comando)}</div>${copiar(p.comando, 'o comando')}` : ''}
      ${p.prompt ? `<div class="av-terminal">${esc(p.prompt)}</div>${copiar(p.prompt, 'o pedido')}` : ''}
      ${p.como_saber ? `<p class="av-legenda"><b>Deu certo quando:</b> ${md(p.como_saber)}</p>` : ''}
    </div></li>`).join('');
  return [
    { rotulo: 'Entender e decidir', titulo: g.t, corpo: `
      ${g.cena}
      <p class="av-legenda">${g.intro}</p>
      <h3>Esta etapa: ${esc(m.titulo)}</h3>
      <p class="av-legenda">No fim, você tem <b>${esc(m.resultado || '')}</b>.</p>
      <h3>Primeiro, escolha como você vai fazer</h3>
      <p class="av-legenda">A escolha é pela sua situação de hoje. O limite de cada rota está dito na opção, antes de você começar.</p>
      <div class="av-opcoes" role="group" aria-label="Escolha a sua situação">
        ${Object.keys(ROTA_NOME).map((r) => `<button type="button" class="av-opcao" data-rota="${r}" aria-pressed="${rota === r}">${logo(ROTA_LOGO[r][0], ROTA_LOGO[r][1])}<span><b>${ROTA_NOME[r]}</b><small>${esc(g.rotas[r])}</small></span><span class="av-selo">${ROTA_SELO[r]}</span></button>`).join('')}
      </div>
      <div class="av-fatos" aria-label="Ganho, custo e limite">
        ${fato('Você ganha', g.ganho)}${fato('Quanto custa', g.custo)}${fato('O limite', g.limite)}
      </div>
      <p class="av-dica">${icone('lightbulb')} <b>Dica de dentro:</b> ${g.dica}</p>` },
    { rotulo: 'Executar e conferir', titulo: `Agora é fazer: ${m.titulo}`, corpo: `
      <p class="av-legenda">Siga os passos na ordem, na rota que você escolheu. Cada comando e pedido tem botão de copiar, e cada passo diz como saber que deu certo.</p>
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
