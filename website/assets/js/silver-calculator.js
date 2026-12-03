(() => {
  const form = document.querySelector('#silver-calculator');
  if (!form) return;
  const lots = form.elements.lots;
  const price = form.elements.price;
  const range = document.querySelector('#silver-lots-range');
  const levers = Array.from(form.querySelectorAll('.calc-levers button'));
  const margin = document.querySelector('#silver-margin');
  const exposure = document.querySelector('#silver-exposure');
  const point = document.querySelector('#silver-point');
  const ounces = document.querySelector('#silver-ounces');
  const message = document.querySelector('#silver-message');
  const usd = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
  const dec = new Intl.NumberFormat('en-US', {maximumFractionDigits: 2});
  let rate = Number(levers.find(b => b.getAttribute('aria-pressed') === 'true')?.dataset.rate || 0.005);

  function update() {
    const lotsNum = lots.valueAsNumber;
    const priceNum = price.valueAsNumber;
    const valid = lots.validity.valid && price.validity.valid && Number.isFinite(lotsNum) && Number.isFinite(priceNum) && lotsNum > 0 && priceNum > 0;
    if (!valid) {
      margin.textContent = exposure.textContent = point.textContent = ounces.textContent = '—';
      message.textContent = '请输入有效的手数与价格（步长 0.01，手数最小 0.01）。';
      return;
    }
    message.textContent = '';
    const oz = lotsNum * 5000;
    const notional = oz * priceNum;
    margin.textContent = usd.format(notional * rate);
    exposure.textContent = usd.format(notional);
    point.textContent = usd.format(oz * 0.01);
    ounces.textContent = dec.format(oz);
    if (Number(range.value) !== lotsNum && lotsNum >= Number(range.min) && lotsNum <= Number(range.max)) range.value = String(lotsNum);
  }

  form.addEventListener('submit', event => event.preventDefault());
  lots.addEventListener('input', update);
  price.addEventListener('input', update);
  range.addEventListener('input', () => { lots.value = range.value; update(); });
  levers.forEach(btn => btn.addEventListener('click', () => {
    levers.forEach(b => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    rate = Number(btn.dataset.rate);
    update();
  }));
  update();
})();
