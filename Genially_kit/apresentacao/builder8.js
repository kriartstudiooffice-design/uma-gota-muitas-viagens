// Página «Próximos passos ao vivo»: canção-exemplo (Suno) com letra sincronizada, incorporada (iframe) a seguir a «Próximos passos».
// Modelo: página «Aula 1» (mesmo método do builder4). Deixa o lote em window.__X9; depois de importar, correr renum.js.
(async () => {
const U = 'https://kriartstudiooffice-design.github.io/uma-gota-muitas-viagens/';
const api = geniallyAPI, S = api.getSlides();
const base = S.find(x => x.name === 'Aula 1'); if (!base) throw new Error('falta Aula 1');
const X = JSON.parse(JSON.stringify(await api.exportSlides([base.id])));
const T = X.importData.slides[0];
const px = v => Math.round(parseFloat(v));
const at = (it, x, y) => it.Position && Math.abs(px(it.Position.PositionLeft) - x) <= 2 && Math.abs(px(it.Position.PositionTop) - y) <= 2;
const KINDS = ['images', 'texts', 'richContents', 'baseWidgets', 'svgs'];
const uid = () => crypto.randomUUID();
const KEEP = [[0, 0], [18, 8], [264, 11], [45, 62], [46, 107], [1032, 672], [1136, 672]];
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const setText = (it, text) => {
  const p0 = it.Content.content[0], n0 = p0.content && p0.content[0], marks = (n0 && n0.marks) || [];
  const c = (marks.find(m => m.type === 'textColor') || { attrs: { color: 'rgb(11, 59, 102)' } }).attrs.color, b = marks.some(m => m.type === 'bold');
  it.Content = { type: 'doc', content: [{ type: 'paragraph', attrs: p0.attrs, content: [{ type: 'text', marks, text }] }] };
  const sp = '<span data-text-color-mark="' + c + '" style="color: ' + c + ';">' + esc(text) + '</span>';
  it.TextMessage = '<p dir="ltr" style="">' + (b ? '<strong>' + sp + '</strong>' : sp) + '</p>';
};
const s = T; s.Id = uid(); s.Name = 'Próximos passos ao vivo';
for (const k of KINDS) s[k] = (s[k] || []).filter(it => KEEP.some(([x, y]) => at(it, x, y)));
for (const k of KINDS) for (const it of s[k]) { it.Id = uid(); it.IdSlide = s.Id; it.interactivities = {}; }
const txt = (x, y) => s.texts.find(it => at(it, x, y));
setText(txt(264, 11), 'Próximos passos · ao vivo');
setText(txt(45, 62), 'Próximos passos ao vivo · A canção do Pingo');
setText(txt(46, 107), 'Carregue em ▶: a letra acompanha a música. Clique numa linha ou numa parte (Refrão, Ponte…) para saltar para ela.');
const url = U + 'Professor/Cancao_exemplo/index.html';
const ifr = '<iframe src="' + url + '" width="960" height="540" style="border:0" allow="autoplay; fullscreen" allowfullscreen></iframe>';
s.richContents = [{ Id: uid(), IdSlide: s.Id, IsHidden: false, Blocked: false, LayerTitle: null, IdGroup: null, ZIndex: '60',
  Position: { PositionLeft: '168px', PositionTop: '136px' }, Size: { Width: '944px', Height: '531px' },
  Effect: 'none', EffectIn: 'none', EffectOut: 'none', EffectHover: 'none', EffectClick: 'none', DurationIn: 'vel3', DurationOut: 'vel3', DelayIn: '0', DelayOut: '0',
  hoverProps: {}, clickProps: {}, Name: 'Conteúdo enriquecido', Opacity: '1', BlendMode: 'normal', ReadingOrder: 60,
  Source: '<div class="card-iframe">' + ifr + '</div>', originalUrl: ifr, BigZIndex: 60, type: 'rich-content' }];
X.importData.slides = [s]; X.importData.interactivityActions = {}; X.slideIds = [s.Id];
window.__X9 = X;
return s.Name;
})()
