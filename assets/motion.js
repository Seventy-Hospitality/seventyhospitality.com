// Fade [data-reveal] content up as it scrolls into view (once each); style="--d:N" staggers it by N steps.
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  var show = function (el) { el.classList.add('is-in'); };
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  items.forEach(function (el) {
    // Anything on screen at load shows right away, even below the trigger line.
    if (el.getBoundingClientRect().top < window.innerHeight) show(el);
    else io.observe(el);
  });

  // At the very bottom the last items can't scroll past the trigger line, so show them.
  var footer = document.querySelector('.footer');
  if (footer) new IntersectionObserver(function (entries, end) {
    if (entries[entries.length - 1].isIntersecting) { items.forEach(show); end.disconnect(); }
  }, { threshold: .9 }).observe(footer);
})();

// Give the sticky header a backing once the page has scrolled.
(function () {
  var head = document.querySelector('[data-masthead]');
  if (!head) return;
  var onScroll = function () { head.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Mark the table of contents link for the current section.
(function () {
  var links = document.querySelectorAll('[data-toc] a');
  if (!links.length) return;
  var mark = function (id) {
    links.forEach(function (a) {
      if (a.hash === '#' + id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  mark(links[0].hash.slice(1));
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) mark(e.target.id); });
  }, { rootMargin: '-40% 0px -60% 0px' });
  links.forEach(function (a) { io.observe(document.querySelector(a.hash)); });
})();

// Light up [data-light] headings word by word (an <em> counts as one) once their top passes 60% of the screen.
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
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-lit'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -40% 0px' });
  heads.forEach(function (h) { io.observe(h); });
})();
