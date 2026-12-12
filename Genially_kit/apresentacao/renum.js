// Renumera a apresentação linear: páginas principais = páginas (sem pop-ups) até «Balanço e ligações».
// Migalha (264,11) = «n/N · nome»; setas (1032,672) ◀ e (1136,672) ▶ → página anterior/seguinte (a última volta à capa).
// Uso: window.__R = {de: 0, ate: 10}; eval(renum) — atualiza só as migalhas das páginas de..ate-1 (lotes pequenos, com saveNow entre lotes).
(async () => {
const api = geniallyAPI, R = window.__R || {};
const todas = api.getSlides().filter(s => !s.isPopup);
const fim = todas.findIndex(s => s.name === 'Balanço e ligações'); if (fim < 0) throw new Error('falta Balanço e ligações');
const M = todas.slice(0, fim + 1), N = M.length, capa = todas[0].id;
const near = (it, x, y) => Math.abs(it.position.x - x) <= 2 && Math.abs(it.position.y - y) <= 2;
const feito = [];
for (let i = (R.de || 0); i < Math.min(N, R.ate || N); i++) {
  const its = api.getSlideItems(M[i].id).map(t => api.getItem(t.id || t)).filter(t => t.type === 'text');
  const c = its.find(t => near(t, 264, 11));
  if (c) {
    const atual = (api.getTextItemDetails(c.id) || {}).text || '';
    const nome = atual.includes(' · ') ? atual.slice(atual.indexOf(' · ') + 3) : atual;
    const novo = (i + 1) + '/' + N + ' · ' + nome;
    if (novo !== atual) api.updateTextContent(c.id, novo, { format: 'plain', keepMarks: true });
  }
  const ant = its.find(t => near(t, 1032, 672)), seg = its.find(t => near(t, 1136, 672));
  const liga = (it, alvo) => {
    const ia = (api.getItemInteractivities(it.id) || []).find(x => x.actionType === 'goToSlide');
    if (ia && ia.props && ia.props.target && ia.props.target.slideId === alvo) return;
    if (ia) api.deleteItemInteractivity(it.id, 'goToSlide');
    api.setGoToSlideInteractivity({ itemId: it.id, target: { slideId: alvo } });
  };
  if (ant && i > 0) liga(ant, M[i - 1].id);
  if (seg) liga(seg, i < N - 1 ? M[i + 1].id : capa);
  feito.push(i + 1);
}
await api.saveNow();
return { N, feito };
})()
