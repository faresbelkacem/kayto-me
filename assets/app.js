// kayto.dev: small enhancements. Without JS the site still works and the theme follows the system.
(function () {
  var root = document.documentElement;

  // Theme toggle (choice kept in localStorage).
  var btn = document.querySelector('.theme');
  if (btn) {
    btn.addEventListener('click', function () {
      var dark = root.dataset.theme
        ? root.dataset.theme === 'dark'
        : matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = dark ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    });
  }
})();

// IDE + README: highlight the current README section in the file tree.
(function () {
  var links = document.querySelectorAll('[data-spy]');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      links.forEach(function (l) { l.classList.toggle('on', l.dataset.spy === en.target.id); });
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  links.forEach(function (l) { var t = document.getElementById(l.dataset.spy); if (t) io.observe(t); });
})();


// Contact: copy the email address.
document.querySelectorAll('[data-copy]').forEach(function (b) {
  b.addEventListener('click', function () {
    var label = b.textContent;
    navigator.clipboard.writeText(b.dataset.copy).then(function () {
      b.textContent = document.documentElement.lang === 'en' ? 'copied ✓' : 'copié ✓';
      setTimeout(function () { b.textContent = label; }, 1600);
    });
  });
});

// PDF viewer bar on the CV pages: zoom the sheet by 10 % steps.
(function () {
  var bar = document.querySelector(".pdfbar"), paper = document.querySelector(".pdfview .paper");
  if (!bar || !paper) return;
  var z = 100, out = bar.querySelector(".pdf-z");
  bar.querySelectorAll("[data-z]").forEach(function (b) {
    b.addEventListener("click", function () {
      z = Math.min(200, Math.max(50, z + 10 * +b.dataset.z));
      paper.style.zoom = z / 100;
      out.textContent = z + " %";
    });
  });
})();
