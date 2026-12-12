// Página «Próximos passos»: projeto interdisciplinar (Português e Educação Visual) — planeado.
// Modelo: página «Na pele do aluno». Lote em window.__X8 (importar a seguir a «Pontos fortes e fracos 3»).
(async () => {
const api = geniallyAPI, S = api.getSlides();
const base = S.find(x => x.name === 'Na pele do aluno'); if (!base) throw new Error('falta Na pele do aluno');
const X = JSON.parse(JSON.stringify(await api.exportSlides([base.id])));
const T = X.importData.slides[0];
const px = v => Math.round(parseFloat(v));
const at = (it, x, y) => it.Position && Math.abs(px(it.Position.PositionLeft) - x) <= 2 && Math.abs(px(it.Position.PositionTop) - y) <= 2;
const KINDS = ['images', 'texts', 'richContents', 'baseWidgets', 'svgs'];
const uid = () => crypto.randomUUID();
const rid = () => Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const setText = (it, text, o = {}) => {
  const p0 = it.Content.content[0], n0 = p0.content && p0.content[0], m0 = (n0 && n0.marks) || [];
  const c = (m0.find(m => m.type === 'textColor') || { attrs: { color: 'rgb(11, 59, 102)' } }).attrs.color;
  const b = o.bold != null ? o.bold : m0.some(m => m.type === 'bold');
  const marks = (b ? [{ type: 'bold' }] : []).concat([{ type: 'textColor', attrs: { color: c } }]);
  it.Content = { type: 'doc', content: [{ type: 'paragraph', attrs: p0.attrs, content: [{ type: 'text', marks, text }] }] };
  const sp = '<span data-text-color-mark="' + c + '" style="color: ' + c + ';">' + esc(text) + '</span>';
  it.TextMessage = '<p dir="ltr" style="">' + (b ? '<strong>' + sp + '</strong>' : sp) + '</p>';
};
const s = T; s.Id = uid(); s.Name = 'Próximos passos';
for (const k of KINDS) for (const it of (s[k] || [])) { it.Id = uid(); it.IdSlide = s.Id; it.interactivities = {}; }
const txt = (x, y) => { const t = s.texts.find(it => at(it, x, y)); if (!t) throw new Error('sem texto ' + x + ',' + y); return t; };
const IA = {};
for (const x of [1032, 1136]) { const k = rid(); IA[k] = { refId: rid(), type: 'goToSlide', target: { slideId: S[0].id } }; txt(x, 672).interactivities = { click: k }; }
setText(txt(264, 11), 'Próximos passos');
setText(txt(45, 62), 'Próximos passos: a canção da nossa gota');
setText(txt(46, 107), 'Planeado, com Português e Educação Visual: os alunos passam a autores — escrevem, cantam, ilustram e sensibilizam a comunidade.');
const C = [
 ['1. Grupos', 'Pequenos grupos de 3 ou 4 alunos. Cada grupo escolhe uma parte da viagem do Pingo.'],
 ['2. Português: o poema', 'Cada grupo escreve a letra da sua canção, com versos, refrão, rima e vocabulário científico correto.'],
 ['3. Suno: a canção', 'O professor transforma cada letra numa canção no Suno: cada grupo fica com a sua música.'],
 ['4. Português: frases', 'A partir do poema, criam frases de sensibilização sobre a importância da água e como protegê-la.'],
 ['5. Educação Visual', 'Ilustram as frases em cartazes, com o Pingo ou com personagens criadas por eles.'],
 ['6. Partilha', 'Exposição na escola e galeria digital com os cartazes e um QR code para ouvir cada canção.']];
C.forEach(([t, d], i) => { const x = [61, 461, 861][i % 3], y = [165, 381][Math.floor(i / 3)]; setText(txt(x, y), t); setText(txt(x, y + 32), d, { bold: false }); });
setText(txt(46, 586), 'Intenção: dar voz e autoria aos alunos, ligar a ciência à escrita e às artes, e envolver as famílias.');
s.Order = 600; s.BigOrder = 600;
X.importData.slides = [s]; X.importData.interactivityActions = IA; X.slideIds = [s.Id];
window.__X8 = X;
return { ok: true };
})()
