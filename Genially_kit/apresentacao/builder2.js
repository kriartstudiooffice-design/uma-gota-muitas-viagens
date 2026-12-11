// Versão linear da apresentação: 4 páginas de aula com capturas (sem botões) e 1 página «Genially dos alunos».
// Monta o lote em window.__X3 (a importação é feita à parte). Modelos: páginas «Objetivos» e «O projeto».
(async () => {
const U = 'https://kriartstudiooffice-design.github.io/uma-gota-muitas-viagens/';
const K = U + 'Genially_kit/apresentacao/', C = K + 'capturas/';
const BLUE = 'rgb(11, 59, 102)', TEAL = 'rgb(13, 115, 107)';
const api = geniallyAPI, S = api.getSlides();
const TID = {}; for (const [k, n] of [['cards', 'Objetivos'], ['txt', 'O projeto']]) { const s = S.find(x => x.name === n); if (!s) throw new Error('falta ' + n); TID[k] = s.id; }
const X = JSON.parse(JSON.stringify(await api.exportSlides(Object.values(TID))));
const IA = {};
const TPL = {}; for (const [k, id] of Object.entries(TID)) TPL[k] = X.importData.slides.find(s => s.Id === id);
const CAPA_ID = S[0].id;
const px = v => Math.round(parseFloat(v));
const at = (it, x, y) => it.Position && Math.abs(px(it.Position.PositionLeft) - x) <= 2 && Math.abs(px(it.Position.PositionTop) - y) <= 2;
const KINDS = ['images', 'texts', 'richContents', 'baseWidgets', 'svgs'];
const uid = () => crypto.randomUUID();
const rid = () => Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
const act = a => { const k = rid(); IA[k] = Object.assign({ refId: rid() }, a); return k; };
let Z = 300;
const clone = (src, name) => { const s = JSON.parse(JSON.stringify(src)); s.Id = uid(); s.Name = name; s.baseWidgets = [];
  for (const k of KINDS) for (const it of (s[k] || [])) { it.Id = uid(); it.IdSlide = s.Id; it.interactivities = {}; } return s; };
const txt = (s, x, y) => { const t = (s.texts || []).find(it => at(it, x, y)); if (!t) throw new Error('sem texto ' + s.Name + ' ' + x + ',' + y); return t; };
const img = (s, x, y) => { const t = (s.images || []).find(it => at(it, x, y)); if (!t) throw new Error('sem imagem ' + s.Name + ' ' + x + ',' + y); return t; };
const del = (s, x, y) => { for (const k of ['images', 'texts']) s[k] = (s[k] || []).filter(it => !at(it, x, y)); };
const geo = (it, x, y, w, h) => { it.Position = { PositionLeft: x + 'px', PositionTop: y + 'px' }; if (w != null) it.Size = { Width: w + 'px', Height: h + 'px' }; return it; };
const add = (s, kind, src, x, y, w, h) => { const c = JSON.parse(JSON.stringify(src)); c.Id = uid(); c.IdSlide = s.Id; c.interactivities = {}; c.IdGroup = null; geo(c, x, y, w, h);
  Z++; c.ZIndex = (typeof src.ZIndex === 'number') ? Z : String(Z); c.BigZIndex = Z; (s[kind] = s[kind] || []).push(c); return c; };
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const setText = (it, text, o = {}) => {
  const p0 = it.Content && it.Content.content && it.Content.content[0]; const n0 = p0 && p0.content && p0.content[0]; const m0 = (n0 && n0.marks) || [];
  const c0 = (m0.find(m => m.type === 'textColor') || { attrs: { color: BLUE } }).attrs.color;
  const color = o.color || c0, bold0 = o.bold != null ? o.bold : m0.some(m => m.type === 'bold');
  const attrs = Object.assign({ nodeIndent: 0, nodeTextAlignment: '', nodeLineHeight: null, style: '', nodeInterParagraph: null, dir: 'ltr', ignoreBidiAutoUpdate: null }, (p0 && p0.attrs) || {});
  const doc = { type: 'doc', content: [] }; let html = '';
  for (const line of text.split('\n')) {
    const runs = []; let b = bold0; line.split('**').forEach((seg, i) => { if (i > 0) b = !b; if (seg) runs.push([seg, b]); });
    const para = { type: 'paragraph', attrs: Object.assign({}, attrs) };
    if (runs.length) para.content = runs.map(([t, bb]) => ({ type: 'text', marks: (bb ? [{ type: 'bold' }] : []).concat([{ type: 'textColor', attrs: { color } }]), text: t }));
    doc.content.push(para);
    html += '<p dir="ltr" style="">' + (runs.map(([t, bb]) => { const sp = '<span data-text-color-mark="' + color + '" style="color: ' + color + ';">' + esc(t) + '</span>'; return bb ? '<strong>' + sp + '</strong>' : sp; }).join('') || '<br>') + '</p>';
  }
  it.Content = doc; it.TextMessage = html; if (o.size) it.FontSize = o.size + 'px'; if (o.lh) it.LineHeight = String(o.lh); return it;
};
const semBarra = s => { for (const x of [864, 960, 1056]) del(s, x, 9); };
const setas = s => { for (const x of [1032, 1136]) txt(s, x, 672).interactivities = { click: act({ type: 'goToSlide', target: { slideId: CAPA_ID } }) }; };
const mapaImg = img(TPL.txt, 790, 140);
const cardImg = img(TPL.cards, 45, 152), tTit = txt(TPL.cards, 61, 165), tBody = txt(TPL.cards, 61, 197);

const aula = (n, titulo, questao, cols, tambem) => {
  const s = clone(TPL.cards, 'Aula ' + n);
  semBarra(s); setas(s);
  setText(txt(s, 264, 11), 'Apresentação · Aula ' + n);
  setText(txt(s, 45, 62), titulo);
  setText(txt(s, 46, 107), questao);
  for (const cx of [45, 445, 845]) for (const cy of [152, 368]) { del(s, cx, cy); del(s, cx + 16, cy + 13); del(s, cx + 16, cy + 45); }
  cols.forEach(([foto, nome, desc, ferr], i) => {
    const x = 45 + i * 405;
    const c = add(s, 'images', cardImg, x - 5, 140, 390, 392); c.Source = K + 'cartao_produto.png';
    const f = add(s, 'images', mapaImg, x + 2, 146, 376, 212); f.Source = C + foto + '.jpg';
    setText(add(s, 'texts', tTit, x + 10, 368, 360, 26), nome, { size: 17.5, bold: true, color: BLUE });
    setText(add(s, 'texts', tBody, x + 10, 398, 360, 82), desc, { size: 14.5, lh: 1.25, bold: false, color: BLUE });
    setText(add(s, 'texts', tBody, x + 10, 488, 360, 36), 'Ferramentas: ' + ferr, { size: 13.5, lh: 1.2, bold: true, color: TEAL });
  });
  const foot = txt(s, 46, 586); geo(foot, 46, 552, 1180, 60); setText(foot, tambem, { size: 16, lh: 1.3, bold: false, color: BLUE });
  return s;
};
const A = [
 aula(1, 'Aula 1 — O início da aventura', 'Questão-problema: como consegue uma gota de água viajar do oceano até às nuvens e regressar à superfície terrestre?', [
  ['a1_video', 'Vídeo «O início da aventura»', 'Animação 3D de 2 min 10 s, com narração, legendas e transcrição. Termina com a questão-problema.', 'Blender · Piper · FFmpeg'],
  ['a1_paisagem', 'Paisagem interativa', 'Pontos numerados com explicação em áudio e um desafio final para ordenar os processos.', 'Blender · aplicação Web própria'],
  ['a1_jogo', 'Jogo «A missão das três gotas»', 'Nove desafios com pontuação e explicação de cada resposta.', 'aplicação Web própria']],
  '**Também nesta aula:** ficha digital com verificação (e versão em papel), cartões «Três palavras-chave» para a revisão e planificação em Word/PDF.'),
 aula(2, 'Aula 2 — As transformações da gota', 'Questão-problema: o que acontece à água quando uma poça seca?', [
  ['a2_video', 'Vídeo «As transformações da gota»', 'Animação de cerca de 46 s, com narração e legendas, seguida de uma votação da turma.', 'Blender · Piper · FFmpeg'],
  ['a2_paisagem', 'Paisagem do ciclo da água', 'Cinco pontos: Sol, evaporação, transpiração, condensação e precipitação; os nomes podem ser ocultados.', 'Blender · aplicação Web própria'],
  ['a2_ajuda', '«Ajuda a gota a encontrar o processo»', 'Três rondas e 15 situações do dia a dia, com feedback imediato e explicação.', 'aplicação Web própria']],
  '**Também nesta aula:** experiência da condensação (protocolo ilustrado e página de registo), bilhete de saída com três questões e planificação.'),
 aula(3, 'Aula 3 — Os caminhos da gota', 'Questão-problema: porque é que a água da chuva se acumula em alguns locais e noutros se infiltra no solo?', [
  ['a3_video', 'Animação «Dois caminhos para a chuva»', 'Jardim e rua asfaltada lado a lado, em cerca de 29 s, para lançar a questão.', 'Blender · Piper · FFmpeg'],
  ['a3_hipoteses', 'Hipóteses da turma', 'Nuvem de palavras e duas votações no Mentimeter; uma página equivalente funciona sem Internet.', 'Mentimeter · aplicação Web própria'],
  ['a3_corte', 'Corte do solo interativo', 'Seis pontos; compara o solo natural com o urbanizado, com percentagens de referência.', 'aplicação Web própria']],
  '**Também nesta aula:** experiência da permeabilidade com gráfico de barras automático, jogo «Que caminho seguirá a gota?», classificação de situações no LearningApps e planificação.'),
 aula(4, 'Aula 4 — A missão final da gota', 'Missão: reconstruir um percurso possível da água no ciclo da água (revisão, consolidação e avaliação).', [
  ['a4_mapa', 'Mapa de conceitos interativo', 'Dez espaços por completar, com verificação e explicação; também em papel.', 'aplicação Web própria'],
  ['a4_escape', 'Escape room «Missão H₂O»', 'Cinco salas com pistas graduais, código final e certificado.', 'aplicação Web própria'],
  ['a4_quiz', 'Questionário «Missão final»', 'Dez perguntas com correção automática, explicação de cada resposta e resultados por pergunta.', 'Google Forms']],
  '**Também nesta aula:** vídeo de abertura, autoavaliação no Google Forms (oito afirmações e três perguntas abertas), certificado em PDF e planificação.')];
// Genially dos alunos
const g = clone(TPL.txt, 'Genially dos alunos');
semBarra(g); setas(g);
setText(txt(g, 264, 11), 'Apresentação · Genially dos alunos');
setText(txt(g, 45, 62), 'Tudo junto: o Genially dos alunos');
setText(txt(g, 66, 156),
  '• **Um só ponto de entrada:** os alunos abrem o mapa e escolhem a etapa (Etapa 1 = Aula 1).\n' +
  '• **Sempre as mesmas sete secções:** introdução, motivação, exploração, atividade prática, desafio interativo, revisão e conclusão.\n' +
  '• **Tudo incorporado:** vídeos, atividades, Mentimeter, LearningApps e formulários abrem dentro do Genially ou numa janela nova.\n' +
  '• **Só para alunos:** sem soluções nem documentos do professor, que estão numa página à parte.\n' +
  '• **Partilhável:** os colegas podem usar a ligação ou reutilizá-lo como modelo.', { size: 19, lh: 1.35, bold: false, color: BLUE });
const gm = img(g, 790, 140); gm.Source = C + 'genially_mapa.jpg';
setText(txt(g, 790, 398), 'Mapa da viagem: cada número abre uma aula, com as suas sete secções.', { size: 17, lh: 1.3, bold: false, color: TEAL });
const slides = [...A, g];
slides.forEach((s, i) => { s.Order = 100 + i; s.BigOrder = 100 + i; });
X.importData.interactivityActions = IA; X.importData.slides = slides; X.slideIds = slides.map(s => s.Id);
window.__X3 = X;
return { n: slides.length, names: slides.map(s => s.Name), actions: Object.keys(IA).length };
})()
