/* Documentation page: scroll-spy table of contents, reading progress,
   tabbed data flows, and a component filter. */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    /* ------------------------------------------------- reading progress */
    var bar = document.getElementById('docProgress');
    if (bar) {
      var update = function () {
        var h = document.documentElement;
        var max = h.scrollHeight - h.clientHeight;
        var pct = max > 0 ? (h.scrollTop || document.body.scrollTop) / max * 100 : 0;
        bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
      };
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();
    }

    /* ----------------------------------------------------- scroll-spy toc */
    var sections = Array.prototype.slice.call(document.querySelectorAll('.doc-section[id]'));
    var links = Array.prototype.slice.call(document.querySelectorAll('.doc-toc a'));

    function setActive(id) {
      links.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
      });
    }

    if (sections.length && links.length && 'IntersectionObserver' in window) {
      var visible = {};
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          visible[e.target.id] = e.isIntersecting;
        });
        for (var i = 0; i < sections.length; i++) {
          if (visible[sections[i].id]) { setActive(sections[i].id); return; }
        }
      }, { rootMargin: '-88px 0px -60% 0px', threshold: 0 });
      sections.forEach(function (s) { obs.observe(s); });
      setActive(sections[0].id);
    }

    /* --------------------------------------------------- flow tab panels */
    var tabsRoot = document.getElementById('flowTabs');
    if (tabsRoot) {
      var tabs = Array.prototype.slice.call(tabsRoot.querySelectorAll('[role="tab"]'));
      var panels = Array.prototype.slice.call(tabsRoot.querySelectorAll('[role="tabpanel"]'));

      function selectTab(tab) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
        });
        panels.forEach(function (p) {
          p.hidden = p.id !== tab.getAttribute('aria-controls');
        });
      }

      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () { selectTab(tab); });
        tab.addEventListener('keydown', function (e) {
          var next = null;
          if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
          if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
          if (e.key === 'Home') next = tabs[0];
          if (e.key === 'End') next = tabs[tabs.length - 1];
          if (next) { e.preventDefault(); next.focus(); selectTab(next); }
        });
        tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
      });
    }

    /* ------------------------------------------------- component filter */
    var filter = document.getElementById('compFilter');
    var cards = Array.prototype.slice.call(document.querySelectorAll('#compGrid .comp'));
    var count = document.getElementById('compCount');
    var empty = document.getElementById('compEmpty');

    function applyFilter() {
      var q = (filter && filter.value ? filter.value : '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var hay = (card.getAttribute('data-search') || '') + ' ' + card.textContent;
        var hit = !q || hay.toLowerCase().indexOf(q) !== -1;
        card.hidden = !hit;
        if (hit) shown++;
      });
      if (count) count.textContent = shown + ' / ' + cards.length;
      if (empty) empty.classList.toggle('show', shown === 0);
    }

    if (filter) {
      filter.addEventListener('input', applyFilter);
      document.addEventListener('keydown', function (e) {
        if (e.key === '/' && document.activeElement !== filter &&
            !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
          e.preventDefault();
          filter.focus();
        }
      });
      applyFilter();
    }

    /* ------------------------------------------------------------ print */
    var printBtn = document.getElementById('printDoc');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
  });
})();
