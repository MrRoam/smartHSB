(() => {
  const tabs = [...document.querySelectorAll('.insight-markets button')];
  const search = document.querySelector('.finder input');
  const cards = [...document.querySelectorAll('.collection a')];
  const heading = document.querySelector('#library h2');
  const pager = document.querySelector('#pager');
  const empty = document.querySelector('#empty');
  const params = new URLSearchParams(location.search);
  let category = tabs.find(t => t.textContent === params.get('cat'))?.textContent || '全部';
  let page = Number(params.get('page')) || 1;
  search.value = params.get('q') || '';
  search.parentElement.hidden = tabs[0].parentElement.hidden = false;

  function render() {
    const normalize = value => value.toLowerCase().replace(/[\s/]+/g, '');
    const query = normalize(search.value);
    const browsing = !query && category === '全部';
    document.querySelector('#highlights').hidden = !browsing;
    tabs.forEach(tab => tab.setAttribute('aria-pressed', tab.textContent === category));
    // The six lead stories already appear above the library on the unfiltered page.
    const ordered = browsing ? cards.slice(0,-6) : [...cards.slice(-6), ...cards.slice(0,-6)];
    const results = ordered.filter(card =>
      (category === '全部' || card.querySelector('b').textContent === category) &&
      normalize(card.textContent + ' ' + card.dataset.symbol).includes(query)
    );
    const count = Math.ceil(results.length / 6);
    if (!Number.isInteger(page) || page < 1 || page > count) page = 1;
    const visible = results.slice((page-1)*6,page*6);
    cards.forEach(card => card.hidden = !visible.includes(card));
    visible.forEach(card => card.parentElement.append(card));
    heading.textContent = browsing ? '更多文章' : (query ? '搜索结果' : category + '文章') + '（' + results.length + '）';
    empty.hidden = results.length !== 0;
    pager.hidden = count < 2;
    pager.replaceChildren();
    for (let i = 1; i <= count; i++) {
      const button = document.createElement('button');
      button.textContent = i;
      button.setAttribute('aria-label', '第 ' + i + ' 页');
      if (page === i) button.setAttribute('aria-current', 'page');
      button.onclick = () => {
        page = i;
        render();
        heading.focus({preventScroll:true});
        heading.scrollIntoView();
      };
      pager.append(button);
    }
    const url = new URL(location.href);
    for (const [key,value] of Object.entries({cat:category === '全部' ? '' : category,q:search.value.trim(),page:page > 1 ? page : ''})) {
      if (value) url.searchParams.set(key,value);
      else url.searchParams.delete(key);
    }
    if (location.href !== url.href) history.replaceState(null,'',url);
  }

  tabs.forEach(tab => tab.onclick = () => {
    category = tab.textContent;
    page = 1;
    render();
  });
  search.oninput = () => { page = 1; render(); };
  empty.querySelector('button').onclick = () => {
    search.value = '';
    tabs[0].click();
    search.focus();
  };
  render();
})();
