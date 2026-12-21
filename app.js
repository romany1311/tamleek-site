(function () {
  var nodes = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.remove('tk-hide'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  nodes.forEach(function (n) {
    if (n.getBoundingClientRect().top > window.innerHeight * 0.92) { n.classList.add('tk-hide'); io.observe(n); }
  });
})();
