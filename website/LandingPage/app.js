'use strict';

// Local SEM prototype. Supply approved SmartHSB destinations before launch.
const downloadChannels = {
  ios: { name: 'iOS App Store', url: '' },
  android: { name: 'Google Play', url: '' },
  apk: { name: 'Direct APK', url: '' }
};

const dialog = document.querySelector('#download-dialog');
const toast = document.querySelector('.toast');
const toastText = document.querySelector('#toast-text');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let returnFocus;
let toastTimer;

document.querySelectorAll('[data-download]').forEach(button => {
  button.addEventListener('click', () => {
    returnFocus = button;
    clearTimeout(toastTimer);
    toast.hidden = true;
    dialog.showModal();
    dialog.querySelector('.dialog-close').focus();
  });
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  if (returnFocus) returnFocus.focus({ preventScroll: true });
});
dialog.querySelectorAll('[data-store]').forEach(button => {
  button.addEventListener('click', () => {
    const channel = downloadChannels[button.dataset.store];
    dialog.close();
    if (channel.url) {
      window.location.assign(channel.url);
      return;
    }
    // The draft previews this feedback for all three choices.
    const channelLabel = button.dataset.channelLabel || channel.name;
    const feedback = toastText.dataset.downloadFeedback || 'Launching SmartHSB download for {channel}...';
    toastText.textContent = feedback.replace('{channel}', channelLabel);
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3000);
  });
});

const periods = {
  '15M': { high: '2,754.20', low: '2,718.80', closes: [69,64,70,76,65,59,54,60,65,51,47,54,43,46,53,41,34,42,28,35,32,24,28,19,22,17] },
  '1H':  { high: '2,758.90', low: '2,712.40', closes: [55,62,59,68,78,70,73,64,52,58,48,54,46,39,46,52,40,32,37,29,38,33,25,20,27,19] },
  '4H':  { high: '2,765.00', low: '2,698.50', closes: [82,75,68,71,61,64,50,54,60,57,64,55,43,36,43,31,37,44,33,26,30,21,24,13,20,12] },
  '1D':  { high: '2,772.40', low: '2,684.10', closes: [83,79,82,73,79,70,61,67,55,61,48,40,47,52,42,46,32,27,36,29,19,26,21,14,21,12] }
};
const svgNS = 'http://www.w3.org/2000/svg';
function svgElement(tag, attributes) {
  const element = document.createElementNS(svgNS, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}
function drawChart(timeframe) {
  const period = periods[timeframe];
  const bars = document.createDocumentFragment();
  const averageLine = [];
  period.closes.forEach((close, index, series) => {
    const open = index ? series[index - 1] : close + 4;
    const x = 5 + index * 9.5;
    const color = close <= open ? '#208365' : '#b95452';
    const wickTop = Math.min(open, close) - 2 - index % 5;
    const wickBottom = Math.max(open, close) + 2 + (index * 3) % 5;
    bars.append(svgElement('line', { x1: x, x2: x, y1: wickTop, y2: wickBottom, stroke: color, 'stroke-width': 1.3 }));
    bars.append(svgElement('rect', { x: x - 2.6, y: Math.min(open, close), width: 5.2, height: Math.max(Math.abs(close - open), 1.8), fill: color }));
    const samples = series.slice(Math.max(0, index - 4), index + 1);
    const average = samples.reduce((sum, val) => sum + val, 0) / samples.length;
    averageLine.push((index ? 'L' : 'M') + x + ' ' + average.toFixed(1));
  });
  document.querySelector('#candle-series').replaceChildren(bars);
  document.querySelector('#chart-line').setAttribute('d', averageLine.join(' '));

  document.querySelector('#period-high').textContent = period.high;
  document.querySelector('#period-low').textContent = period.low;
  document.querySelectorAll('[data-timeframe]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.timeframe === timeframe));
  });
}
document.querySelectorAll('[data-timeframe]').forEach(button => {
  button.addEventListener('click', () => drawChart(button.dataset.timeframe));
});
drawChart('15M');

const prices = document.querySelectorAll('[data-price]');
const change = document.querySelector('[data-change]');
const dayChange = document.querySelector('[data-change-day]');
const sell = document.querySelector('#sell');
const buy = document.querySelector('#buy');
const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const ticks = [2748.50, 2748.66, 2748.40, 2748.08, 2748.32, 2748.74, 2748.94, 2748.68, 2748.38, 2748.23];
let tick = 0;
let timer;
function nextTick() {
  tick = (tick + 1) % ticks.length;
  const price = ticks[tick];
  const percent = '+' + ((price / 2710 - 1) * 100).toFixed(2) + '%';
  prices.forEach(el => { el.textContent = formatter.format(price); });
  change.textContent = percent;
  dayChange.textContent = percent + ' ' + (dayChange.dataset.dayLabel || '24h');
  buy.textContent = price.toFixed(1);
  sell.textContent = (price - 0.2).toFixed(1);
}
function updateTicker() {
  clearInterval(timer);
  if (!reduceMotion.matches && !document.hidden) timer = setInterval(nextTick, 2400);
}
reduceMotion.addEventListener('change', updateTicker);
document.addEventListener('visibilitychange', updateTicker);
updateTicker();

