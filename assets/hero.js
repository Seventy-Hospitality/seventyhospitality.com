// Video: plays at the speed in data-speed while it's on screen. With reduced motion on, it stays on the poster.
(function () {
  var video = document.querySelector('[data-hero-video]');
  if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  video.muted = true;   // browsers only autoplay muted video
  video.defaultPlaybackRate = video.playbackRate = parseFloat(video.dataset.speed) || 1;
  var play = function () {
    var p = video.play();
    if (p) p.catch(function () {});   // autoplay blocked: the poster stays
  };
  new IntersectionObserver(function (entries) {
    if (entries[entries.length - 1].isIntersecting) play(); else video.pause();
  }).observe(video);
})();

// Headline: fades the phrase out, swaps in the next one from data-words, and fades it back in.
(function () {
  var word = document.querySelector('[data-words]');
  if (!word || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var words = word.dataset.words.split(',').map(function (w) { return w.trim(); });
  var current = 0;
  if (words.length < 2) return;
  setInterval(function () {
    word.classList.add('is-out');
    setTimeout(function () {
      current = (current + 1) % words.length;
      word.textContent = words[current];
      word.classList.remove('is-out');
    }, 350);
  }, 4500);
})();
