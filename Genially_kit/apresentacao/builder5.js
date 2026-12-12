// Página «ao vivo» do Mentimeter (Aula 3): QR code + ligação à esquerda e a apresentação do Mentimeter incorporada,
// com resultados em direto, à direita. Substitui a página «Aula 3 ao vivo 2» (versão sem Internet). Lote em window.__X6.
(async () => {
const MENTI_EMBED = 'https://www.mentimeter.com/app/presentation/alfv63858behggbeq719bjhfgqe6ugst/embed';
const QR = 'https://kriartstudiooffice-design.github.io/uma-gota-muitas-viagens/Genially_kit/apresentacao/qr_mentimeter.png';
const api = geniallyAPI, S = api.getSlides();
const base = S.find(x => x.name === 'Aula 1'); if (!base) throw new Error('falta Aula 1');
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
  const c = o.color || (m0.find(m => m.type === 'textColor') || { attrs: { color: 'rgb(11, 59, 102)' } }).attrs.color;
  const b = o.bold != null ? o.bold : m0.some(m => m.type === 'bold');
  const marks = (b ? [{ type: 'bold' }] : []).concat([{ type: 'textColor', attrs: { color: c } }]);
  const lines = text.split('\n');
  it.Content = { type: 'doc', content: lines.map(l => ({ type: 'paragraph', attrs: Object.assign({}, p0.attrs, o.align ? { nodeTextAlignment: o.align } : {}), content: l ? [{ type: 'text', marks, text: l }] : undefined })) };
  it.TextMessage = lines.map(l => '<p dir="ltr" style="">' + (b ? '<strong>' : '') + '<span data-text-color-mark="' + c + '" style="color: ' + c + ';">' + esc(l) + '</span>' + (b ? '</strong>' : '') + '</p>').join('');
  if (o.size) it.FontSize = o.size + 'px'; if (o.align) it.Classes = ['text-align-' + o.align, ''];
};
const txt = (s, x, y) => s.texts.find(it => at(it, x, y));
const KEEP = [[0, 0], [18, 8], [264, 11], [45, 62], [46, 107], [1032, 672], [1136, 672]];
const s = JSON.parse(JSON.stringify(T)); s.Id = uid(); s.Name = 'Aula 3 ao vivo 2';
const cardImg = (T.images || []).find(it => at(it, 40, 140)) || (T.images || []).find(it => px(it.Size.Width) > 300 && px(it.Size.Width) < 420);
const tBody = (T.texts || []).find(it => at(it, 46, 552));
for (const kind of KINDS) s[kind] = (s[kind] || []).filter(it => KEEP.some(([x, y]) => at(it, x, y)));
for (const kind of KINDS) for (const it of s[kind]) { it.Id = uid(); it.IdSlide = s.Id; it.interactivities = {}; }
setText(txt(s, 264, 11), 'Aula 3 · ao vivo');
setText(txt(s, 45, 62), 'Aula 3 ao vivo · Mentimeter: participem!');
setText(txt(s, 46, 107), 'Peguem no telemóvel, leiam o QR code e respondam: as respostas aparecem aqui em direto.');
const IA = {};
for (const x of [1032, 1136]) { const k = rid(); IA[k] = { refId: rid(), type: 'goToSlide', target: { slideId: S[0].id } }; txt(s, x, 672).interactivities = { click: k }; }
let Z = 400;
const add = (src, x, y, w, h) => { const c = JSON.parse(JSON.stringify(src)); c.Id = uid(); c.IdSlide = s.Id; c.interactivities = {}; c.IdGroup = null;
  c.Position = { PositionLeft: x + 'px', PositionTop: y + 'px' }; c.Size = { Width: w + 'px', Height: h + 'px' }; Z++; c.ZIndex = (typeof src.ZIndex === 'number') ? Z : String(Z); c.BigZIndex = Z; return c; };
// cartão + QR + ligação
const card = add(cardImg, 40, 140, 320, 480); card.Source = 'https://kriartstudiooffice-design.github.io/uma-gota-muitas-viagens/Genially_kit/apresentacao/cartao_produto.png'; s.images.push(card);
const qr = add(cardImg, 70, 170, 260, 260); qr.Source = QR; s.images.push(qr);
const t1 = add(tBody, 60, 446, 280, 150); setText(t1, 'ou entrem em\nmenti.com/alk512n68mzj\n\nPergunta 1: nuvem de palavras\n«Para onde vai a água depois de chover?»', { size: 15, bold: false, align: 'center' }); s.texts.push(t1);
// Mentimeter incorporado (resultados em direto)
const ifr = '<iframe src="' + MENTI_EMBED + '" width="960" height="540" style="border:0" allow="autoplay; fullscreen" allowfullscreen></iframe>';
s.richContents = [{ Id: uid(), IdSlide: s.Id, IsHidden: false, Blocked: false, LayerTitle: null, IdGroup: null, ZIndex: '450',
  Position: { PositionLeft: '380px', PositionTop: '140px' }, Size: { Width: '860px', Height: '484px' },
  Effect: 'none', EffectIn: 'none', EffectOut: 'none', EffectHover: 'none', EffectClick: 'none', DurationIn: 'vel3', DurationOut: 'vel3', DelayIn: '0', DelayOut: '0',
  hoverProps: {}, clickProps: {}, Name: 'Conteúdo enriquecido', Opacity: '1', BlendMode: 'normal', ReadingOrder: 60,
  Source: '<div class="card-iframe">' + ifr + '</div>', originalUrl: ifr, BigZIndex: 450, type: 'rich-content' }];
s.Order = 300; s.BigOrder = 300;
X.importData.slides = [s]; X.importData.interactivityActions = IA; X.slideIds = [s.Id];
window.__X6 = X;
return { ok: true, card: !!cardImg, body: !!tBody };
})()
