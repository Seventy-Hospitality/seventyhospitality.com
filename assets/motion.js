// Shared page motion: scroll reveals, the sticky header's backing, the page tone and lit-up headings.

// Fade content up as it scrolls into view (once each). Mark elements with data-reveal;
// style="--d:N" staggers them by N steps.
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  items.forEach(function (el) {
    // Anything already on screen at load (like text at the bottom of a full-screen hero) shows right away,
    // even if it sits below the trigger line.
    if (el.getBoundingClientRect().top < window.innerHeight) { el.classList.add('is-in'); return; }
    io.observe(el);
  });

  // At the very bottom the last items (the footer) can't scroll past the trigger line, so show them.
  window.addEventListener('scroll', function () {
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      items.forEach(function (el) { el.classList.add('is-in'); });
    }
  }, { passive: true });
})();

// Give the sticky header a backing once the page has scrolled.
(function () {
  var head = document.querySelector('[data-masthead]');
  if (!head) return;
  var onScroll = function () { head.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Shift the page tone as each [data-tone] section reaches the middle of the screen (colours in site.css).
(function () {
  var sections = document.querySelectorAll('[data-tone]');
  if (!sections.length || !('IntersectionObserver' in window)) return;
  var root = document.documentElement;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) root.dataset.tone = e.target.dataset.tone; });
  }, { rootMargin: '-50% 0px -50% 0px' });
  sections.forEach(function (s) { io.observe(s); });
})();

// Light up [data-light] headings word by word once they've scrolled well into view (their top past 60% of
// the screen), so the reader is there to see it. Each word (an <em> counts as one) gets a stagger step;
// the CSS does the fade.
(function () {
  var heads = document.querySelectorAll('[data-light]');
  if (!heads.length) return;
  heads.forEach(function (h) {
    var i = 0;
    var mark = function (el) { el.classList.add('lw'); el.style.setProperty('--i', i++); };
    Array.prototype.slice.call(h.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { h.insertBefore(document.createTextNode(part), node); return; }
          var span = document.createElement('span');
          span.textContent = part;
          mark(span);
          h.insertBefore(span, node);
        });
        h.removeChild(node);
      } else if (node.nodeType === 1) {
        mark(node);
      }
    });
  });
  if (!('IntersectionObserver' in window)) {
    heads.forEach(function (h) { h.classList.add('is-lit'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-lit'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -40% 0px' });
  heads.forEach(function (h) { io.observe(h); });
})();
