(() => {
  const data = JSON.parse(document.querySelector('#silver-history').textContent);
  const chart = document.querySelector('#candles');
  const slider = document.querySelector('#bar-index');
  const price = new Intl.NumberFormat('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  let period = '1H';
  function selectBar(index) {
    const [time, open, high, low, close] = data[period][index];
    slider.value = index;
    slider.setAttribute('aria-valuetext', period + ' ' + time);
    chart.querySelector('.crosshair').setAttribute('transform', 'translate(' + ((index + 0.5) * 800 / data[period].length) + ' 0)');
    document.querySelector('#ohlc').textContent = period + '　' + time + ' UTC　 开 ' + price.format(open) + '　高 ' + price.format(high) + '　低 ' + price.format(low) + '　收 ' + price.format(close);
  }
  function draw() {
    const bars = data[period];
    const high = Math.ceil(Math.max(...bars.map(b => b[2])) + 1);
    const low = Math.floor(Math.min(...bars.map(b => b[3])) - 1);
    const y = p => 210 * (high - p) / (high - low);
    const step = 800 / bars.length;
    chart.innerHTML = [0,70,140,210].map(v => '<path d="M0 '+v+'h800" stroke="#314757"/>').join('') + bars.map(([,open,h,l,close], i) => {
      const x = (i + 0.5) * step;
      const color = close >= open ? '#5de1b9' : '#fa9396';
      return '<g fill="'+color+'"><path d="M'+x+' '+y(h)+'V'+y(l)+'" stroke="'+color+'" stroke-width="2"/><rect x="'+(x-step*.29)+'" y="'+Math.min(y(open), y(close))+'" width="'+step*.58+'" height="'+Math.max(1.5, Math.abs(y(open)-y(close)))+'"/></g>';
    }).join('') + '<path class="crosshair" d="M0 0v210" stroke="#daeaf1" stroke-dasharray="3 5" opacity=".65"/>';
    document.querySelector('#price-axis').innerHTML = [0,1,2,3].map(i => '<span>'+price.format(high-(high-low)*i/3)+'</span>').join('');
    document.querySelector('#time-axis').innerHTML = [0,12,23].map(i => '<span>'+bars[i][0]+'</span>').join('');
    chart.setAttribute('aria-label', period + ' 白银 K 线，价格单位为美元每金衡盎司');
    selectBar(bars.length - 1);
  }
  slider.addEventListener('input', () => selectBar(Number(slider.value)));
  function inspect(event) {
    const bounds = chart.getBoundingClientRect();
    selectBar(Math.min(23, Math.max(0, Math.floor((event.clientX - bounds.left) * 24 / bounds.width))));
  }
  chart.addEventListener('pointermove', inspect);
  chart.addEventListener('pointerdown', inspect);
  document.querySelectorAll('[data-period]').forEach(button => button.addEventListener('click', () => {
    period = button.dataset.period;
    document.querySelectorAll('[data-period]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    draw();
  }));
  document.querySelectorAll('[data-plan]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-plan]').forEach(b => {
      b.setAttribute('aria-pressed', String(b === button));
      document.getElementById(b.getAttribute('aria-controls')).hidden = b !== button;
    });
  }));
  draw();
})();
