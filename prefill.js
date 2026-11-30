/*
 * Pre-fill for the Sanctions Risk Bayesian Explorer (luminous-gnome-9a520d.netlify.app).
 *
 * The Jones Network Analysis order page opens the explorer with the order's facts in the web address:
 *   ?archetype=defense_tech&destination=Hong%20Kong&intermediary=Vietnam&product=semiconductors_ai
 *    &classification=unknown&valueUsd=250000&factors=transshipment,red_flags&score=1
 *
 * Paste this whole file at the very end of the explorer's app.js (after its closing "})();"),
 * or load it with a <script src="prefill.js"></script> tag after app.js. It only runs when the address
 * carries these parameters, so ordinary visits are unchanged.
 *
 * Tested against the live page's form: select ids archetype, destination, intermediary, product,
 * classification, valueUsd; factor checkboxes are matched on their value attribute; the "Score transaction"
 * button and the "Prospective Risk" tab are found by their text.
 */
(function () {
  const q = new URLSearchParams(location.search);
  if (!q.has('archetype') && !q.has('destination')) return;
  const byText = (sel, re) => [...document.querySelectorAll(sel)].find(e => re.test(e.textContent));
  function setSelect(id, v) {
    const el = document.getElementById(id);
    if (!el || v == null || v === '') return;
    const opt = [...el.options].find(o => o.value === v || o.text === v);
    if (opt) { el.value = opt.value; el.dispatchEvent(new Event('change', { bubbles: true })); }
  }
  function run() {
    const tab = byText('button', /^\s*Prospective Risk\s*$/);
    if (tab) tab.click();
    ['archetype', 'destination', 'intermediary', 'product', 'classification'].forEach(id => setSelect(id, q.get(id)));
    const usd = document.getElementById('valueUsd');
    if (usd && q.get('valueUsd')) { usd.value = q.get('valueUsd'); usd.dispatchEvent(new Event('input', { bubbles: true })); }
    const want = new Set((q.get('factors') || '').split(',').filter(Boolean));
    document.querySelectorAll('input[type=checkbox]').forEach(c => {
      if (!c.value || c.value === 'on') return;
      const on = want.has(c.value);
      if (c.checked !== on) { c.checked = on; c.dispatchEvent(new Event('change', { bubbles: true })); }
    });
    if (q.get('score') === '1') { const b = byText('button', /^\s*Score transaction\s*$/); if (b) b.click(); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(run, 50));
  else setTimeout(run, 50);
})();
