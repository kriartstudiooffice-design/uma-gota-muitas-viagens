// Páginas «ao vivo» acrescentadas (vídeos das Aulas 2 e 3, mapa de conceitos da Aula 4). Mesmo método do builder3: cada uma incorpora um material real (iframe) dentro da apresentação, para mostrar sem sair dela.
// Modelo: página «Aula 1». Deixa em window.__X4 um lote por aula (window.__X4[n]) para importar a seguir à página dessa aula.
(async () => {
const U = 'https://kriartstudiooffice-design.github.io/uma-gota-muitas-viagens/';
const F_QUIZ = 'https://docs.google.com/forms/d/e/1FAIpQLSeddEUEnJqfIMKkr8KqMyIfGNKEdWdwZzdjnk1Ap8LmIVBiXg/viewform?embedded=true';
const api = geniallyAPI, S = api.getSlides();
const base = S.find(x => x.name === 'Aula 1'); if (!base) throw new Error('falta Aula 1');
const X0 = JSON.parse(JSON.stringify(await api.exportSlides([base.id])));
const T = X0.importData.slides[0];
const CAPA_ID = S[0].id;
const px = v => Math.round(parseFloat(v));
const at = (it, x, y) => it.Position && Math.abs(px(it.Position.PositionLeft) - x) <= 2 && Math.abs(px(it.Position.PositionTop) - y) <= 2;
const KINDS = ['images', 'texts', 'richContents', 'baseWidgets', 'svgs'];
const uid = () => crypto.randomUUID();
const rid = () => Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
const KEEP = [[0, 0], [18, 8], [264, 11], [45, 62], [46, 107], [1032, 672], [1136, 672]];
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const setText = (it, text) => {
  const p0 = it.Content.content[0], n0 = p0.content && p0.content[0], marks = (n0 && n0.marks) || [];
  const c = (marks.find(m => m.type === 'textColor') || { attrs: { color: 'rgb(11, 59, 102)' } }).attrs.color, b = marks.some(m => m.type === 'bold');
  it.Content = { type: 'doc', content: [{ type: 'paragraph', attrs: p0.attrs, content: [{ type: 'text', marks, text }] }] };
  const sp = '<span data-text-color-mark="' + c + '" style="color: ' + c + ';">' + esc(text) + '</span>';
  it.TextMessage = '<p dir="ltr" style="">' + (b ? '<strong>' + sp + '</strong>' : sp) + '</p>';
};
const txt = (s, x, y) => s.texts.find(it => at(it, x, y));
const pagina = (n, k, nome, url, dica) => {
  const IA = {};
  const s = JSON.parse(JSON.stringify(T)); s.Id = uid(); s.Name = 'Aula ' + n + ' ao vivo ' + k;
  for (const kind of KINDS) s[kind] = (s[kind] || []).filter(it => KEEP.some(([x, y]) => at(it, x, y)));
  for (const kind of KINDS) for (const it of s[kind]) { it.Id = uid(); it.IdSlide = s.Id; it.interactivities = {}; }
  setText(txt(s, 264, 11), 'Aula ' + n + ' · ao vivo');
  setText(txt(s, 45, 62), 'Aula ' + n + ' ao vivo · ' + nome);
  setText(txt(s, 46, 107), dica);
  for (const x of [1032, 1136]) { const k2 = rid(); IA[k2] = { refId: rid(), type: 'goToSlide', target: { slideId: CAPA_ID } }; txt(s, x, 672).interactivities = { click: k2 }; }
  const ifr = '<iframe src="' + url + '" width="960" height="540" style="border:0" allow="autoplay; fullscreen" allowfullscreen></iframe>';
  s.richContents = [{ Id: uid(), IdSlide: s.Id, IsHidden: false, Blocked: false, LayerTitle: null, IdGroup: null, ZIndex: '60',
    Position: { PositionLeft: '168px', PositionTop: '136px' }, Size: { Width: '944px', Height: '531px' },
    Effect: 'none', EffectIn: 'none', EffectOut: 'none', EffectHover: 'none', EffectClick: 'none', DurationIn: 'vel3', DurationOut: 'vel3', DelayIn: '0', DelayOut: '0',
    hoverProps: {}, clickProps: {}, Name: 'Conteúdo enriquecido', Opacity: '1', BlendMode: 'normal', ReadingOrder: 60,
    Source: '<div class="card-iframe">' + ifr + '</div>', originalUrl: ifr, BigZIndex: 60, type: 'rich-content' }];
  return [s, IA];
};
const L = {
 2: [['Vídeo «As transformações da gota»', U + 'Aula_02/01_Motivacao/index.html', 'Carregue em ▶ no vídeo: a gota fica a saber o que acontece quando uma poça seca.', 0]],
 3: [['Animação «Dois caminhos para a chuva»', U + 'Aula_03/01_Motivacao/index.html', 'Mostre as imagens do jardim e da rua asfaltada e depois carregue em «Animação».', 0]],
 4: [['Mapa de conceitos interativo', U + 'Aula_04/02_Mapa_conceitos/index.html', 'Arraste um conceito para o seu lugar e carregue em «Verificar».', 0]]};
window.__X5 = {};
for (const n of [2, 3, 4]) {
  const slides = [], IA = {};
  L[n].forEach(([nome, url, dica, k], i) => { const [s, ia] = pagina(n, k, nome, url, dica); s.Order = 200 + n * 10 + i; s.BigOrder = s.Order; slides.push(s); Object.assign(IA, ia); });
  const X = JSON.parse(JSON.stringify(X0)); X.importData.slides = slides; X.importData.interactivityActions = IA; X.slideIds = slides.map(s => s.Id);
  window.__X5[n] = X;
}
return Object.fromEntries(Object.entries(window.__X5).map(([n, X]) => [n, X.importData.slides.map(s => s.Name)]));
})()
