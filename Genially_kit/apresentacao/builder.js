// Construtor da apresentação de 15 minutos (Genially original 6b140e60...). Corre no editor do Genially:
// exporta 6 páginas-modelo, monta em JSON as 12 páginas novas e deixa o lote em window.__X2 (a importação é feita à parte).
(async () => {
const U = 'https://kriartstudiooffice-design.github.io/uma-gota-muitas-viagens/';
const K = U + 'Genially_kit/apresentacao/';
const GEN_AL = 'https://view.genially.com/6b15548455972177a95341de';
const F_QUIZ = 'https://docs.google.com/forms/d/e/1FAIpQLSeddEUEnJqfIMKkr8KqMyIfGNKEdWdwZzdjnk1Ap8LmIVBiXg/viewform';
const F_AUTO = 'https://docs.google.com/forms/d/e/1FAIpQLSdnPxBMtqS9ydq94mACWGUKFdrt22pcpG1-862A3CJoSWAl1w/viewform';
const F_QUIZ_ED = 'https://docs.google.com/forms/d/1Nqachxv91YDQvCI71byiPQdy6Vfudqlcx_Pd5TegKqA/edit';
const F_AUTO_ED = 'https://docs.google.com/forms/d/1n2GzoUnhCsIIYXauIFStXbu_zjLDneI-aBbO2Fvi830/edit';
const MENTI_ED = 'https://www.mentimeter.com/app/presentation/alfv63858behggbeq719bjhfgqe6ugst/edit';
const MENTI = 'https://www.menti.com/alk512n68mzj';
const LAPPS = 'https://learningapps.org/watch?v=p1fkx6ext26';
const GLOS = U + 'Diferenciacao/Glossario_ilustrado.pdf';
const BLUE = 'rgb(11, 59, 102)', GREEN = 'rgb(47, 138, 68)', RED = 'rgb(184, 50, 39)', TEAL = 'rgb(13, 115, 107)';

const api = geniallyAPI, S = api.getSlides();
const T = { capa: 'Capa', idx: 'Percurso A — Índice', txt: 'Público-alvo', cards: 'Objetivos gerais', rows: 'Ferramentas digitais utilizadas', mapa: 'Percurso B — Mapa da viagem' };
const TID = {};
for (const [k, n] of Object.entries(T)) { const s = S.find(x => x.name === n); if (!s) throw new Error('falta a página ' + n); TID[k] = s.id; }
const X = JSON.parse(JSON.stringify(await api.exportSlides(Object.values(TID))));
const IA = X.importData.interactivityActions;
const TPL = {}; for (const [k, id] of Object.entries(TID)) TPL[k] = X.importData.slides.find(s => s.Id === id) || X.importData.slides.find(s => s.Name.replace(/ Copiar$/, '') === T[k]);
for (const k in TPL) if (!TPL[k]) throw new Error('modelo em falta ' + k);
const CAPA_ID = TID.capa;

const px = v => Math.round(parseFloat(v));
const at = (it, x, y) => it.Position && Math.abs(px(it.Position.PositionLeft) - x) <= 2 && Math.abs(px(it.Position.PositionTop) - y) <= 2;
const KINDS = ['images', 'texts', 'richContents', 'baseWidgets', 'svgs'];
const uid = () => crypto.randomUUID();
const rid = () => Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
const act = a => { const k = rid(); IA[k] = Object.assign({ refId: rid() }, a); return k; };
const SL = {}, LINKS = [];
let Z = 100;
const clone = (src, key, name) => {
  const s = JSON.parse(JSON.stringify(src)); s.Id = uid(); s.Name = name; s.baseWidgets = [];
  for (const k of KINDS) for (const it of (s[k] || [])) { it.Id = uid(); it.IdSlide = s.Id; it.interactivities = {}; }
  SL[key] = s; return s;
};
const txt = (s, x, y) => { const t = (s.texts || []).find(it => at(it, x, y)); if (!t) throw new Error('sem texto ' + s.Name + ' ' + x + ',' + y); return t; };
const img = (s, x, y) => { const t = (s.images || []).find(it => at(it, x, y)); if (!t) throw new Error('sem imagem ' + s.Name + ' ' + x + ',' + y); return t; };
const del = (s, x, y) => { for (const k of ['images', 'texts']) s[k] = (s[k] || []).filter(it => !at(it, x, y)); };
const geo = (it, x, y, w, h) => { it.Position = { PositionLeft: x + 'px', PositionTop: y + 'px' }; if (w != null) it.Size = { Width: w + 'px', Height: h + 'px' }; return it; };
const add = (s, kind, src, x, y, w, h) => {
  const c = JSON.parse(JSON.stringify(src)); c.Id = uid(); c.IdSlide = s.Id; c.interactivities = {}; c.IdGroup = null; geo(c, x, y, w, h);
  Z++; c.ZIndex = (typeof src.ZIndex === 'number') ? Z : String(Z); c.BigZIndex = Z; (s[kind] = s[kind] || []).push(c); return c;
};
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const setText = (it, text, o = {}) => {
  const p0 = it.Content && it.Content.content && it.Content.content[0];
  const n0 = p0 && p0.content && p0.content[0];
  const m0 = (n0 && n0.marks) || [];
  const c0 = (m0.find(m => m.type === 'textColor') || { attrs: { color: BLUE } }).attrs.color;
  const color = o.color || c0, bold0 = o.bold != null ? o.bold : m0.some(m => m.type === 'bold');
  const attrs = Object.assign({ nodeIndent: 0, nodeTextAlignment: '', nodeLineHeight: null, style: '', nodeInterParagraph: null, dir: 'ltr', ignoreBidiAutoUpdate: null }, (p0 && p0.attrs) || {});
  if (o.align) attrs.nodeTextAlignment = o.align;
  const doc = { type: 'doc', content: [] }; let html = '';
  for (const line of text.split('\n')) {
    const runs = []; let b = bold0;
    line.split('**').forEach((seg, i) => { if (i > 0) b = !b; if (seg) runs.push([seg, b]); });
    const para = { type: 'paragraph', attrs: Object.assign({}, attrs) };
    if (runs.length) para.content = runs.map(([t, bb]) => ({ type: 'text', marks: (bb ? [{ type: 'bold' }] : []).concat([{ type: 'textColor', attrs: { color } }]), text: t }));
    doc.content.push(para);
    html += '<p dir="ltr" style="">' + (runs.map(([t, bb]) => { const sp = '<span data-text-color-mark="' + color + '" style="color: ' + color + ';">' + esc(t) + '</span>'; return bb ? '<strong>' + sp + '</strong>' : sp; }).join('') || '<br>') + '</p>';
  }
  it.Content = doc; it.TextMessage = html;
  if (o.size) it.FontSize = o.size + 'px';
  if (o.lh) it.LineHeight = String(o.lh);
  if (o.align) it.Classes = ['text-align-' + o.align, ''];
  return it;
};
const go = (it, key) => LINKS.push([it, key]);
const url = (it, u) => { it.interactivities = { click: act({ type: 'openLink', link: u, linkTarget: '_blank' }) }; };
const BTN0 = TPL.idx.baseWidgets[0];
const button = (s, text, x, y, w, h, target, st = {}) => {
  const b = JSON.parse(JSON.stringify(BTN0)); b.Id = uid(); b.IdSlide = s.Id; geo(b, x, y, w, h); Z++; b.ZIndex = Z; b.BigZIndex = Z; b.interactivities = {};
  const c = b.script.config;
  Object.assign(c, { text, shape: 'pill', bold: true, showBorder: !!st.border, defaultColor: st.bg || '#0F9E93', hoverColor: st.hover || '#0B6E66', textColor: st.fg || '#FFFFFF' });
  if (st.border) c.borderColor = st.border;
  if (/^https?:/.test(target)) url(b, target); else go(b, target);
  (s.baseWidgets = s.baseWidgets || []).push(b); return b;
};
const ORDER = ['proj', 'obj', 'prod', 'a1', 'a2', 'a3', 'a4', 'ferr', 'ff1', 'ff2', 'ff3', 'fim'];
const chrome = (s, key, crumb, title) => {
  setText(txt(s, 264, 11), 'Apresentação › ' + crumb);
  const top = [[864, 'Início', 'capa'], [960, 'Produtos', 'prod'], [1056, 'Ferramentas', 'ferr']];
  for (const [x, t, k] of top) { const it = txt(s, x, 9); setText(it, t); go(it, k); }
  setText(txt(s, 45, 62), title);
  const i = ORDER.indexOf(key);
  go(txt(s, 1032, 672), i ? ORDER[i - 1] : 'capa');
  go(txt(s, 1136, 672), i < ORDER.length - 1 ? ORDER[i + 1] : 'capa');
};

// ---------- 1. O projeto ----------
{
  const s = clone(TPL.txt, 'proj', 'O projeto');
  chrome(s, 'proj', 'O projeto', 'O projeto num minuto');
  del(s, 45, 608);
  const box = img(s, 45, 136); geo(box, 45, 136, 725, 448); box.Source = K + 'caixa_texto.png';
  const body = txt(s, 64, 152); geo(body, 66, 156, 686, 412);
  setText(body,
    '• **Ciências Naturais, 5.º ano** · quatro aulas de 50 minutos · tema: o ciclo da água.\n' +
    '• **Uma história contínua:** o Pingo, uma gota de água, viaja pelo ciclo. Cada aula é uma etapa e termina com uma pergunta que abre a seguinte.\n' +
    '• **Sempre a mesma estrutura:** introdução, motivação, exploração, atividade prática, desafio interativo, revisão e conclusão.\n' +
    '• **Os alunos fazem:** observam, experimentam (condensação e permeabilidade), jogam, respondem e autoavaliam-se.\n' +
    '• **Para todos:** tudo abre num navegador, sem conta para os alunos, com versão em papel e versão adaptada (PLNM e ritmos diferentes).',
    { size: 17, lh: 1.35, bold: false, color: BLUE });
  const mapa = TPL.mapa.images.find(it => at(it, 0, 0) && px(it.Size.Height) > 700);
  add(s, 'images', mapa, 790, 140, 445, 250);
  const cap = add(s, 'texts', body, 790, 398, 445, 64);
  setText(cap, 'O mapa da viagem é a porta de entrada dos alunos: cada número abre uma aula.', { size: 15, lh: 1.3, bold: false, color: TEAL });
  const pingo = add(s, 'images', box, 1068, 468, 166, 161); pingo.Source = K + 'pingo_feliz_apontar.png';
}
// ---------- 2. Objetivos ----------
{
  const s = clone(TPL.cards, 'obj', 'Objetivos');
  chrome(s, 'obj', 'Objetivos', 'Objetivos de aprendizagem');
  const sub = txt(s, 46, 107);
  const foot = add(s, 'texts', sub, 46, 586, 1180, 60);
  setText(foot, 'Alinhados com as Aprendizagens Essenciais de Ciências Naturais (5.º ano) e com o Perfil dos Alunos. ' +
    'Objetivo do projeto, para a formação: mostrar como recursos digitais simples põem os alunos a observar, experimentar, jogar e autoavaliar-se.', { size: 15, lh: 1.3 });
}
// ---------- 3. Produtos finais ----------
{
  const s = clone(TPL.cards, 'prod', 'Produtos finais');
  chrome(s, 'prod', 'Produtos finais', 'Produtos finais');
  setText(txt(s, 46, 107), 'Tudo está publicado e abre num navegador; os alunos não precisam de conta.');
  const C = [
    ['Genially dos alunos', 'Mapa da viagem com quatro etapas; cada etapa tem sete secções com os recursos incorporados. Sem soluções nem área do professor.', 'Abrir ↗', GEN_AL],
    ['Quatro vídeos de animação 3D', 'Um por aula, com personagens e cenários originais, narração em português europeu e legendas. Lançam a questão-problema.', 'Ver um vídeo ↗', U + 'Aula_01/01_Motivacao/index.html'],
    ['Atividades Web interativas', 'Paisagens 3D, corte do solo, ficha digital, jogos, mapa de conceitos, gráfico automático e escape room, com feedback explicativo.', 'Portefólio web ↗', U],
    ['Participação e avaliação online', 'Mentimeter (hipóteses), LearningApps (classificação) e Google Forms: questionário com correção automática e autoavaliação.', 'Questionário ↗', F_QUIZ],
    ['Documentos para o professor', 'Planificações das quatro aulas, protocolos, fichas, correções, análise dos recursos e certificado, em Word e PDF.', 'Área do professor ↗', U + 'Professor/index.html'],
    ['Diferenciação pedagógica', 'Versões adaptadas para alunos de PLNM e ritmos diferentes, glossário ilustrado e desafios de aprofundamento.', 'Glossário ↗', GLOS]];
  C.forEach(([t, d, bl, u], i) => {
    const cx = [45, 445, 845][i % 3], cy = [152, 368][Math.floor(i / 3)];
    setText(txt(s, cx + 16, cy + 13), t, { size: 17 });
    const b = txt(s, cx + 16, cy + 45); geo(b, cx + 16, cy + 45, 352, 100); setText(b, d, { size: 15, lh: 1.25, bold: false });
    button(s, bl, cx + 16, cy + 147, 190, 36, u);
  });
}
// ---------- 4–7. Aulas ----------
const IMGY = [144, 205, 266, 326, 387, 448, 509, 570], TXY = [150, 211, 272, 333, 394, 454, 515, 576];
const aula = (key, n, title, sub, rows, foot) => {
  const s = clone(TPL.rows, key, 'Aula ' + n + ' — produtos');
  chrome(s, key, 'Aula ' + n, title);
  setText(txt(s, 46, 107), sub);
  rows.forEach(([name, desc, btns], i) => {
    setText(txt(s, 61, TXY[i]), name, { size: 15 });
    const nb = btns.length, x0 = 1225 - nb * 150 - (nb - 1) * 8;
    const r = txt(s, 400, TXY[i]); geo(r, 400, TXY[i] - 2, x0 - 412, 46); setText(r, desc, { size: 14, lh: 1.2, bold: false });
    btns.forEach(([l, u], j) => button(s, l, x0 + j * 158, IMGY[i] + 8, 150, 36, u));
  });
  for (let i = rows.length; i < 8; i++) { del(s, 45, IMGY[i]); del(s, 61, TXY[i]); del(s, 400, TXY[i]); }
  const f = txt(s, 61, 622); geo(f, 61, rows.length < 8 ? 590 : 628, 1150, 40); setText(f, foot, { size: 14 });
};
const A1 = U + 'Aula_01/', A2 = U + 'Aula_02/', A3 = U + 'Aula_03/', A4 = U + 'Aula_04/', PR = U + 'Professor/';
aula('a1', 1, 'Aula 1 — O início da aventura', 'Questão-problema: como consegue uma gota de água viajar do oceano até às nuvens e regressar à superfície terrestre?', [
  ['Vídeo «O início da aventura»', 'Animação 3D de 2 min 10 s com narração, legendas e transcrição; termina com a questão-problema.', [['Abrir ↗', A1 + '01_Motivacao/index.html']]],
  ['Paisagem interativa', 'Pontos numerados (evaporação, condensação, precipitação) com explicação em áudio e desafio final de ordenação.', [['Abrir ↗', A1 + '02_Desenvolvimento/index.html']]],
  ['Ficha digital', 'Sete exercícios com verificação e nova tentativa; imprimível; os dados ficam no dispositivo.', [['Abrir ↗', A1 + '03_Assimilacao/index.html']]],
  ['Jogo «A missão das três gotas»', 'Nove desafios com pontuação e explicação de cada resposta.', [['Abrir ↗', A1 + '04_Revisao/index.html']]],
  ['Três palavras-chave', 'Cartões que se viram e ordenação da primeira viagem do Pingo.', [['Abrir ↗', A1 + '00_Percurso/revisao.html']]],
  ['Planificação da Aula 1', 'Documento Word/PDF no modelo da formação.', [['PDF ↗', PR + 'Planificacao_Aula_01.pdf']]]],
  'Ferramentas desta aula: Blender · Piper · FFmpeg (vídeo) · aplicações Web próprias no GitHub Pages · Word/PDF · tudo reunido no Genially dos alunos.');
aula('a2', 2, 'Aula 2 — As transformações da gota', 'Questão-problema: o que acontece à água quando uma poça seca?', [
  ['Vídeo «As transformações da gota»', 'Animação de cerca de 46 s com narração e legendas; segue-se uma votação sobre a questão-problema.', [['Vídeo ↗', A2 + '01_Motivacao/index.html'], ['Votação ↗', A2 + '01_Motivacao/questao.html']]],
  ['Paisagem do ciclo da água', 'Cinco pontos (Sol, evaporação, transpiração, condensação, precipitação); os nomes podem ser ocultados.', [['Abrir ↗', A2 + '02_Desenvolvimento/index.html']]],
  ['Experiência da condensação', 'Protocolo ilustrado «Conseguimos formar gotas de água?» e página de apoio com registo.', [['Página ↗', A2 + '00_Percurso/pratica.html'], ['Protocolo ↗', A2 + '03_Experiencia/Protocolo_condensacao_aluno.pdf']]],
  ['«Ajuda a gota a encontrar o processo correto»', 'Três rondas, 15 situações do dia a dia, feedback imediato e explicação.', [['Abrir ↗', A2 + '04_Assimilacao/index.html']]],
  ['Bilhete de saída', 'Três questões com explicação; o Pingo chega às nuvens e lança a aula seguinte.', [['Abrir ↗', A2 + '05_Revisao/index.html']]],
  ['Planificação da Aula 2', 'Documento Word/PDF no modelo da formação.', [['PDF ↗', PR + 'Planificacao_Aula_02.pdf']]]],
  'Ferramentas desta aula: Blender · Piper · FFmpeg · aplicações Web próprias (GitHub Pages) · Word/PDF.');
aula('a3', 3, 'Aula 3 — Os caminhos da gota', 'Questão-problema: porque é que a água da chuva se acumula em alguns locais e noutros se infiltra no solo?', [
  ['Imagens e animação «Dois caminhos para a chuva»', 'Jardim e rua asfaltada lado a lado e animação de cerca de 29 s.', [['Abrir ↗', A3 + '01_Motivacao/index.html']]],
  ['Hipóteses da turma', 'Mentimeter: nuvem de palavras e duas votações; página alternativa sem Internet.', [['Mentimeter ↗', MENTI_ED], ['Sem Internet ↗', A3 + '02_Hipoteses/index.html']]],
  ['Corte do solo interativo', 'Seis pontos; solo natural e urbanizado com percentagens de referência (FISRWG, 1998).', [['Abrir ↗', A3 + '03_Desenvolvimento/index.html']]],
  ['Experiência da permeabilidade', 'Brita, areia e terra argilosa: protocolo, registo e gráfico de barras com os dados da turma.', [['Gráfico ↗', A3 + '04_Experiencia/grafico.html'], ['Protocolo ↗', A3 + '04_Experiencia/Protocolo_permeabilidade_aluno.pdf']]],
  ['Jogo «Que caminho seguirá a gota?»', 'Seis desafios com percursos alternativos e explicação científica.', [['Abrir ↗', A3 + '05_Jogo/index.html']]],
  ['LearningApps', 'Agrupar situações: infiltração, escoamento superficial ou circulação subterrânea.', [['Abrir ↗', LAPPS]]],
  ['Planificação da Aula 3', 'Documento Word/PDF no modelo da formação.', [['PDF ↗', PR + 'Planificacao_Aula_03.pdf']]]],
  'Ferramentas desta aula: Blender · Piper · FFmpeg · Mentimeter · LearningApps · aplicações Web próprias · Word/PDF.');
aula('a4', 4, 'Aula 4 — A missão final da gota', 'Missão: reconstruir um percurso possível da água no ciclo da água (revisão, consolidação e avaliação).', [
  ['Vídeo «A missão final da gota»', 'Animação de cerca de 40 s: as páginas do diário do Pingo voam e começa a missão.', [['Abrir ↗', A4 + '01_Motivacao/index.html']]],
  ['Mapa de conceitos interativo', 'Dez espaços por completar, com verificação e explicação; versão em papel.', [['Abrir ↗', A4 + '02_Mapa_conceitos/index.html']]],
  ['Escape room «Missão H₂O»', 'Cinco salas, pistas graduais, código final de cinco algarismos e certificado.', [['Abrir ↗', A4 + '03_Escape_room/index.html']]],
  ['Questionário «Missão final»', 'Google Forms: dez perguntas com correção automática e explicação de cada resposta.', [['Aluno ↗', F_QUIZ], ['Editor ↗', F_QUIZ_ED]]],
  ['Autoavaliação', 'Google Forms: oito afirmações com quatro níveis e três perguntas abertas.', [['Aluno ↗', F_AUTO], ['Editor ↗', F_AUTO_ED]]],
  ['Certificado «Explorador do Ciclo da Água»', 'PDF editável para imprimir no fim do projeto.', [['PDF ↗', A4 + '06_Certificado/Certificado_Explorador_do_Ciclo_da_Agua.pdf']]],
  ['Planificação da Aula 4', 'Documento Word/PDF no modelo da formação.', [['PDF ↗', PR + 'Planificacao_Aula_04.pdf']]]],
  'Ferramentas desta aula: Blender · Piper · FFmpeg · aplicações Web próprias · Google Forms · Word/PDF.');
// ---------- 8. Ferramentas ----------
{
  const s = clone(TPL.rows, 'ferr', 'Ferramentas utilizadas');
  chrome(s, 'ferr', 'Ferramentas', 'Ferramentas utilizadas');
  setText(txt(s, 46, 107), 'Que ferramenta foi usada em cada produto');
  const R = [
    ['Personagens, cenários e animações 3D', 'Blender (modelação, animação e renderização)'],
    ['Vídeos das quatro aulas', 'Blender · Piper (narração em português europeu) · FFmpeg (montagem, música e legendas)'],
    ['Paisagens, corte do solo, jogos, escape room', 'Aplicações Web próprias (HTML, CSS, JavaScript), alojadas no GitHub Pages'],
    ['Hipóteses da turma (Aula 3)', 'Mentimeter (nuvem de palavras e votações) · alternativa sem Internet'],
    ['Classificação de situações (Aula 3)', 'LearningApps (agrupamento)'],
    ['Questionário e autoavaliação (Aula 4)', 'Google Forms (teste com correção automática e feedback)'],
    ['Planificações, protocolos, fichas, certificado', 'Word e PDF, no modelo da formação'],
    ['Percurso dos alunos e esta apresentação', 'Genially']];
  R.forEach(([a, b], i) => { setText(txt(s, 61, TXY[i]), a, { size: 15 }); setText(txt(s, 400, TXY[i]), b, { size: 15 }); });
  const f = txt(s, 61, 622); geo(f, 61, 628, 1150, 40);
  setText(f, 'Critério: ferramentas gratuitas, que abrem no navegador, sem conta para os alunos e com alternativa em papel. Apoio de um assistente de IA na programação e na produção de textos.', { size: 14 });
}
// ---------- 9–11. Pontos fortes e fracos ----------
const FF = {
  Blender: ['personagens, cenários e animações 3D',
    ['Personagens e cenários originais, sem problemas de direitos de autor.', 'Mesma identidade visual em todos os recursos.', 'Gratuito e de código aberto.'],
    ['Aprendizagem muito exigente.', 'Renderizar animações demora horas.', 'Ficheiros pesados: é preciso comprimir para a Web.']],
  Piper: ['narração em português europeu',
    ['Vozes em português europeu, gratuitas e sem Internet.', 'Narração em vídeos e atividades: apoio à leitura e a alunos de PLNM.', 'Refazer um áudio quando o texto muda é rápido.'],
    ['Voz sintética, pouco expressiva.', 'Poucas vozes em português europeu.', 'Usa-se pela linha de comandos.']],
  FFmpeg: ['montagem dos vídeos e legendas',
    ['Junta imagem, narração, música e legendas incorporadas.', 'Comprime os vídeos para abrirem bem na Web.', 'Gratuito e automatizável: refazer um vídeo é rápido.'],
    ['Sem interface gráfica: só linha de comandos.', 'Mensagens de erro difíceis para quem começa.', 'Não substitui um editor visual para ajustes finos.']],
  Genially: ['percurso dos alunos e apresentação',
    ['Junta tudo num só lugar, com navegação por etapas.', 'Incorpora vídeos, páginas Web e formulários.', 'Partilha por ligação; os alunos não precisam de conta.'],
    ['Plano gratuito: marca da plataforma e funções limitadas.', 'Editar muitas páginas é lento.', 'Precisa de Internet; incorporações ficam pequenas em ecrãs pequenos.']],
  'Aplicações Web': ['próprias (HTML, CSS, JavaScript), no GitHub Pages',
    ['Feitas à medida da história e das Aprendizagens Essenciais.', 'Feedback explicativo, sem contas nem recolha de dados.', 'Alojamento gratuito; também funcionam a partir de uma cópia local.'],
    ['Exigem programação.', 'Não guardam resultados para o professor.', 'Correções e manutenção dependem do autor.']],
  Mentimeter: ['hipóteses da turma (Aula 3)',
    ['Toda a turma participa ao mesmo tempo, de forma anónima.', 'Resultados ao vivo: nuvem de palavras e votações.', 'Os alunos entram só com um código.'],
    ['Exige Internet e dispositivos.', 'O plano gratuito limita o número de perguntas.', 'O anonimato pode trazer respostas pouco sérias.']],
  LearningApps: ['classificação de situações (Aula 3)',
    ['Gratuito, com modelos prontos a usar.', 'Verificação imediata; os alunos não precisam de conta.', 'Fácil de incorporar no Genially.'],
    ['Interface antiga, com partes noutras línguas.', 'Feedback pouco explicativo.', 'Depende de uma plataforma externa.']],
  'Google Forms': ['questionário e autoavaliação (Aula 4)',
    ['Correção automática e explicação para cada resposta.', 'Resultados por pergunta para orientar o reforço.', 'Gratuito e familiar para professores e alunos.'],
    ['A escolha múltipla não avalia explicações por palavras.', 'Recolhe dados pessoais (nome): atenção ao RGPD.', 'Exige conta Google do professor e Internet.']],
  'Word e PDF': ['planificações, protocolos, fichas e certificado',
    ['Documentos no modelo da formação, prontos a imprimir.', 'Versões adaptadas e em papel: funcionam sem tecnologia.', 'Fáceis de editar pelo professor.'],
    ['Estáticos: sem feedback imediato.', 'Manter várias versões alinhadas dá trabalho.', 'Exigem impressão.']],
  'Assistente de IA': ['apoio à programação e à produção de textos',
    ['Acelera a programação e a produção de materiais.', 'Ajuda a criar versões adaptadas e alternativas.', 'Útil para verificar a coerência entre documentos.'],
    ['Tudo tem de ser revisto: pode errar factos e fontes.', 'O texto pode afastar-se da voz do professor.', 'Exige transparência: o uso deve ser declarado.']]};
const ffPage = (key, n, sub, tools, sintese) => {
  const s = clone(TPL.cards, key, 'Pontos fortes e fracos ' + n);
  chrome(s, key, 'Pontos fortes e fracos', 'Pontos fortes e fracos (' + n + '/3)');
  setText(txt(s, 46, 107), sub);
  const cardImg = img(s, 45, 152), tTit = txt(s, 61, 165), tBody = txt(s, 61, 197);
  for (const cx of [45, 445, 845]) for (const cy of [152, 368]) { del(s, cx, cy); del(s, cx + 16, cy + 13); del(s, cx + 16, cy + 45); }
  tools.forEach((name, i) => {
    const x = 45 + i * 302, [role, F, W] = FF[name];
    const im = add(s, 'images', cardImg, x, 144, 284, 516); im.Source = K + 'cartao_ferramenta.png';
    setText(add(s, 'texts', tTit, x + 16, 154, 252, 30), name, { size: 20, bold: true, color: BLUE });
    setText(add(s, 'texts', tBody, x + 16, 186, 252, 38), role, { size: 13.5, lh: 1.15, bold: false, color: TEAL });
    setText(add(s, 'texts', tTit, x + 16, 228, 252, 24), '✔ Pontos fortes', { size: 15, bold: true, color: GREEN });
    setText(add(s, 'texts', tBody, x + 16, 254, 252, 164), F.map(t => '• ' + t).join('\n'), { size: 14, lh: 1.22, bold: false, color: BLUE });
    setText(add(s, 'texts', tTit, x + 16, 424, 252, 24), '✖ Pontos fracos', { size: 15, bold: true, color: RED });
    setText(add(s, 'texts', tBody, x + 16, 450, 252, 190), W.map(t => '• ' + t).join('\n'), { size: 14, lh: 1.22, bold: false, color: BLUE });
  });
  if (sintese) {
    const x = 45 + tools.length * 302, w = 1235 - x;
    const im = add(s, 'images', cardImg, x, 144, w, 516); im.Source = K + 'cartao_sintese.png';
    setText(add(s, 'texts', tTit, x + 22, 160, w - 44, 30), 'Em síntese', { size: 21, bold: true, color: BLUE });
    setText(add(s, 'texts', tBody, x + 22, 202, w - 44, 430), sintese, { size: 16, lh: 1.32, bold: false, color: BLUE });
  }
};
ffPage('ff1', 1, 'Produção multimédia e integração', ['Blender', 'Piper', 'FFmpeg', 'Genially']);
ffPage('ff2', 2, 'Interatividade, participação e avaliação', ['Aplicações Web', 'Mentimeter', 'LearningApps', 'Google Forms']);
ffPage('ff3', 3, 'Documentos e apoio à produção', ['Word e PDF', 'Assistente de IA'],
  '• Nenhuma ferramenta faz tudo: o Genially junta as peças e cada atividade usa a ferramenta mais simples que cumpre o objetivo.\n' +
  '• Ferramentas de autor (Blender, aplicações Web próprias) dão materiais originais e à medida, mas custam muito tempo de produção.\n' +
  '• Plataformas prontas (Mentimeter, LearningApps, Google Forms) montam-se depressa, mas dependem de Internet, de contas e dos limites dos planos gratuitos.\n' +
  '• Por isso, todas as atividades têm alternativa em papel ou sem Internet.');
// ---------- 12. Balanço ----------
{
  const s = clone(TPL.txt, 'fim', 'Balanço e ligações');
  chrome(s, 'fim', 'Balanço', 'Balanço e ligações');
  del(s, 45, 608);
  const box = img(s, 45, 136); geo(box, 45, 136, 725, 448); box.Source = K + 'caixa_texto.png';
  const body = txt(s, 64, 152); geo(body, 66, 154, 686, 416);
  setText(body,
    '**O que resultou**\n' +
    '• Uma história contínua dá sentido às quatro aulas e liga cada aula à seguinte.\n' +
    '• Recursos curtos, com feedback imediato e explicativo.\n' +
    '• Tudo abre num navegador e tem alternativa em papel e versão adaptada.\n' +
    '**O que falta ou mudaria**\n' +
    '• Aplicar com uma turma e ajustar os tempos: ainda não foi testado com alunos.\n' +
    '• Guardar para o professor os resultados das atividades Web.\n' +
    '• Gravar vozes reais (professor ou alunos) em vez de vozes sintéticas.',
    { size: 17, lh: 1.35, bold: false, color: BLUE });
  const pingo = add(s, 'images', box, 942, 120, 160, 176); pingo.Source = K + 'pingo_entusiasmado_acenar.png';
  const ob = add(s, 'texts', txt(s, 45, 62), 800, 304, 435, 52); setText(ob, 'Obrigado! Perguntas?', { size: 34, bold: true, color: BLUE, align: 'center' });
  button(s, 'Genially dos alunos ↗', 820, 376, 395, 44, GEN_AL);
  button(s, 'Portefólio web (todos os recursos) ↗', 820, 430, 395, 44, U);
  button(s, 'Área do professor ↗', 820, 484, 395, 44, U + 'Professor/index.html');
}
// ---------- ligações internas e lote ----------
for (const [it, k] of LINKS) it.interactivities = { click: act({ type: 'goToSlide', target: { slideId: k === 'capa' ? CAPA_ID : SL[k].Id } }) };
const slides = ORDER.map(k => SL[k]);
slides.forEach((s, i) => { s.Order = i + 2; s.BigOrder = i + 2; });
const used = new Set();
for (const s of slides) for (const k of KINDS) for (const it of (s[k] || [])) for (const v of Object.values(it.interactivities || {})) used.add(v);
const IA2 = {}; for (const k of used) { if (!IA[k]) throw new Error('ação em falta ' + k); IA2[k] = IA[k]; }
X.importData.interactivityActions = IA2;
X.importData.slides = slides;
X.slideIds = slides.map(s => s.Id);
window.__X2 = X; window.__ORDER2 = ORDER.map(k => SL[k].Name); window.__CAPA = CAPA_ID;
return { slides: slides.length, actions: Object.keys(IA2).length, names: window.__ORDER2 };
})()
