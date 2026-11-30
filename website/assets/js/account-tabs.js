(() => {
  const tablist = document.querySelector('.account-tabs');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const comparison = document.querySelector('.trade-account-comparison');
  const mobile = window.matchMedia('(max-width: 900px)');
  let selected = 0;

  function update() {
    tablist.hidden = !mobile.matches;
    comparison.classList.toggle('tabs-active', mobile.matches);
    tabs.forEach((tab, index) => {
      const active = index === selected;
      const panel = panels[index];
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panel.hidden = mobile.matches && !active;
      if (mobile.matches) {
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tab.id);
        panel.classList.add('si-done');
      } else {
        panel.removeAttribute('role');
        panel.removeAttribute('aria-labelledby');
      }
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      selected = index;
      update();
    });
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].click();
      tabs[next].focus();
    });
  });
  mobile.addEventListener('change', update);
  update();
})();
