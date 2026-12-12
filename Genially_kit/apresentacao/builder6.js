// Duas páginas novas: «Na pele do aluno» (reações que se procuram) e «Intenção pedagógica de cada ferramenta».
// Modelos: «Objetivos» (cartões) e «Ferramentas utilizadas» (linhas). Lotes em window.__X7 = { aluno, intencao }.
(async () => {
const api = geniallyAPI, S = api.getSlides();
const get = n => { const s = S.find(x => x.name === n); if (!s) throw new Error('falta ' + n); return s.id; };
const X0 = JSON.parse(JSON.stringify(await api.exportSlides([get('Objetivos'), get('Ferramentas utilizadas')])));
const byId = id => X0.importData.slides.find(s => s.Id === id);
const TC = byId(get('Objetivos')), TR = byId(get('Ferramentas utilizadas'));
const px = v => Math.round(parseFloat(v));
const at = (it, x, y) => it.Position && Math.abs(px(it.Position.PositionLeft) - x) <= 2 && Math.abs(px(it.Position.PositionTop) - y) <= 2;
const KINDS = ['images', 'texts', 'richContents', 'baseWidgets', 'svgs'];
const uid = () => crypto.randomUUID();
const rid = () => Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const setText = (it, text, o = {}) => {
  const p0 = it.Content.content[0], n0 = p0.content && p0.content[0], m0 = (n0 && n0.marks) || [];
  const c = o.color || (m0.find(m => m.type === 'textColor') || { attrs: { color: 'rgb(11, 59, 102)' } }).attrs.color;
  const b0 = o.bold != null ? o.bold : m0.some(m => m.type === 'bold');
  const doc = { type: 'doc', content: [] }; let html = '';
  for (const line of text.split('\n')) {
    const runs = []; let b = b0; line.split('**').forEach((seg, i) => { if (i > 0) b = !b; if (seg) runs.push([seg, b]); });
    const para = { type: 'paragraph', attrs: Object.assign({}, p0.attrs) };
    if (runs.length) para.content = runs.map(([t, bb]) => ({ type: 'text', marks: (bb ? [{ type: 'bold' }] : []).concat([{ type: 'textColor', attrs: { color: c } }]), text: t }));
    doc.content.push(para);
    html += '<p dir="ltr" style="">' + (runs.map(([t, bb]) => { const sp = '<span data-text-color-mark="' + c + '" style="color: ' + c + ';">' + esc(t) + '</span>'; return bb ? '<strong>' + sp + '</strong>' : sp; }).join('') || '<br>') + '</p>';
  }
  it.Content = doc; it.TextMessage = html; if (o.size) it.FontSize = o.size + 'px'; if (o.lh) it.LineHeight = String(o.lh);
};
const clone = (src, name) => { const s = JSON.parse(JSON.stringify(src)); s.Id = uid(); s.Name = name;
  for (const k of KINDS) for (const it of (s[k] || [])) { it.Id = uid(); it.IdSlide = s.Id; it.interactivities = {}; } return s; };
const txt = (s, x, y) => { const t = s.texts.find(it => at(it, x, y)); if (!t) throw new Error('sem texto ' + x + ',' + y); return t; };
const arrows = (s, IA) => { for (const x of [1032, 1136]) { const k = rid(); IA[k] = { refId: rid(), type: 'goToSlide', target: { slideId: S[0].id } }; txt(s, x, 672).interactivities = { click: k }; } };
// 1) Na pele do aluno
const IA1 = {}; const A = clone(TC, 'Na pele do aluno'); arrows(A, IA1);
setText(txt(A, 264, 11), 'Na pele do aluno');
setText(txt(A, 45, 62), 'Na pele do aluno: o que quero que sintam e façam');
setText(txt(A, 46, 107), 'A intenção é que os alunos fiquem entusiasmados, motivados e participativos, e que aprendam a fazer, não só a ouvir.');
const C = [
 ['Curiosidade', '«O que vai acontecer ao Pingo?» Cada aula abre com um vídeo e uma pergunta que deixa os alunos a querer saber mais.'],
 ['Entusiasmo', 'Personagens próprias, cores, sons e jogos: a aula parece uma aventura, não uma ficha.'],
 ['Participação', 'Todos respondem ao mesmo tempo no Mentimeter, votam e dão hipóteses: ninguém fica de fora, nem os mais tímidos.'],
 ['Descoberta', 'Experimentam com as mãos (condensação, permeabilidade) e confirmam ou corrigem as suas próprias hipóteses.'],
 ['Confiança', 'O feedback é imediato e explica o erro: errar faz parte e pode tentar-se outra vez.'],
 ['Conquista', 'O escape room e o certificado fecham a viagem: «Conseguimos! Somos exploradores do ciclo da água!»']];
C.forEach(([t, d], i) => { const x = [61, 461, 861][i % 3], y = [165, 381][Math.floor(i / 3)];
  setText(txt(A, x, y), t, { size: 18 }); setText(txt(A, x, y + 32), d, { size: 16, lh: 1.3, bold: false }); });
setText(txt(A, 46, 586), 'Com versões em papel e adaptadas, todos podem participar: também quem tem mais dificuldades ou não domina o português.', { size: 16 });
// 2) Intenção pedagógica de cada ferramenta
const IA2 = {}; const B = clone(TR, 'Intenção pedagógica'); arrows(B, IA2);
setText(txt(B, 264, 11), 'Intenção pedagógica');
setText(txt(B, 45, 62), 'Para quê? A intenção pedagógica de cada ferramenta');
setText(txt(B, 46, 107), 'Cada ferramenta foi escolhida pelo que faz o aluno sentir e fazer, e não por ser digital.');
const R = [
 ['Vídeos do Pingo (motivação)', 'Criar curiosidade e uma pergunta para investigar → «Quero saber o que acontece à gota!»'],
 ['Paisagens e corte do solo (exploração)', 'Explorar ao seu ritmo: tocar, ouvir e descobrir → «Deixa-me tocar no próximo número!»'],
 ['Mentimeter (hipóteses)', 'Dar voz a todos e mostrar as ideias da turma sem medo de errar → «A minha palavra apareceu no quadro!»'],
 ['Experiências e gráfico (prática)', 'Aprender fazendo e comparar com as hipóteses → «Afinal a areia deixa passar mais água!»'],
 ['Jogos e LearningApps (desafio)', 'Praticar com feedback imediato e explicação → «Errei, mas já percebi porquê.»'],
 ['Escape room e certificado (missão final)', 'Usar tudo o que aprenderam, em equipa e com um objetivo → «Conseguimos!»'],
 ['Questionário e autoavaliação (Forms)', 'Verificar e refletir sobre o que aprenderam → «Já sei isto; aquilo tenho de rever.»'],
 ['Genially (mapa da viagem)', 'Dar autonomia e sentido de percurso → «Já vou na etapa 3 da viagem!»']];
const TXY = [150, 211, 272, 333, 394, 454, 515, 576];
R.forEach(([a, b], i) => { setText(txt(B, 61, TXY[i]), a, { size: 16 }); setText(txt(B, 400, TXY[i]), b, { size: 15.5, bold: false }); });
setText(txt(B, 61, 628), 'Entre aspas: a reação que procuro nos alunos.', { size: 14 });
const pack = (s, IA, order) => { const X = JSON.parse(JSON.stringify(X0)); s.Order = order; s.BigOrder = order; X.importData.slides = [s]; X.importData.interactivityActions = IA; X.slideIds = [s.Id]; return X; };
window.__X7 = { aluno: pack(A, IA1, 500), intencao: pack(B, IA2, 501) };
return { ok: true };
})()
