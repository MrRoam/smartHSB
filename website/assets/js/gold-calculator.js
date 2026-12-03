(() => {
  const form = document.querySelector('#gold-calculator');
  const { lots, price, rate } = form.elements;
  const margin = document.querySelector('#gold-margin');
  const point = document.querySelector('#gold-point');
  const message = document.querySelector('#gold-message');
  const usd = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
  function update() {
    const ounces = lots.valueAsNumber * 100;
    const estimate = ounces * price.valueAsNumber * Number(rate.value);
    const valid = lots.validity.valid && price.validity.valid && Number.isFinite(estimate);
    document.querySelector('#gold-exposure').textContent = valid ? usd.format(ounces * price.valueAsNumber) : '—';
    margin.textContent = valid ? usd.format(estimate) : '—';
    point.textContent = valid ? usd.format(ounces * 0.01) : '—';
    message.textContent = valid ? '' : '请输入有效的手数和价格，最小值与输入步长均为 0.01。';
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', update);
  update();
})();
