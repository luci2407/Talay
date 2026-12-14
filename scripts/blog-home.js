(function () {
  var LATEST_COUNT = 3;

  var featuredEl = document.getElementById('featured-post');
  var gridEl = document.getElementById('latest-grid');
  var emptyEl = document.getElementById('blog-empty');
  var latestHead = document.querySelector('.latest-head');
  if (!featuredEl || !gridEl) return;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(d) {
    if (!d) return '';
    return new Date(d).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  // Desde index.html la ruta de la imagen va tal cual (sin "../")
  function imgSrc(path) {
    if (!path) return 'pic/hero.jpg';
    if (/^https?:\/\//i.test(path)) return path;
    return path.replace(/^(\.\.\/)+/, '');
  }
  // articulo.js busca por ?slug=
  function link(a) { return 'html/articulo.html?slug=' + encodeURIComponent(a.slug); }

  function featuredHTML(a) {
    return (
      '<a class="featured-media" href="' + link(a) + '">' +
        '<img src="' + esc(imgSrc(a.cover_image)) + '" alt="' + esc(a.title) + '">' +
      '</a>' +
      '<div class="featured-body">' +
        '<span class="post-tag">Noticia principal</span>' +
        '<h3><a href="' + link(a) + '">' + esc(a.title) + '</a></h3>' +
        '<p>' + esc(a.excerpt) + '</p>' +
        '<span class="post-date">' + fmtDate(a.created_at) + '</span>' +
        '<a class="btn-ghost" href="' + link(a) + '">Leer más</a>' +
      '</div>'
    );
  }

  function cardHTML(a) {
    return (
      '<article class="post-card">' +
        '<a href="' + link(a) + '" class="post-card-media">' +
          '<img src="' + esc(imgSrc(a.cover_image)) + '" alt="' + esc(a.title) + '" loading="lazy">' +
        '</a>' +
        '<div class="post-card-body">' +
          '<h4><a href="' + link(a) + '">' + esc(a.title) + '</a></h4>' +
          '<span class="post-date">' + fmtDate(a.created_at) + '</span>' +
        '</div>' +
      '</article>'
    );
  }

  function render() {
    var list = window.TALAY_ARTICLES || [];
    if (!list.length) {
      featuredEl.style.display = 'none';
      if (latestHead) latestHead.style.display = 'none';
      if (emptyEl) emptyEl.style.display = 'block';
      return;
    }
    // Ya vienen ordenados del más nuevo al más viejo
    var main = list[0];
    var rest = list.slice(1, 1 + LATEST_COUNT);

    featuredEl.innerHTML = featuredHTML(main);
    gridEl.innerHTML = rest.map(cardHTML).join('');

    // Si solo hay 1 artículo, no mostramos la sección "Últimas actualizaciones"
    var hasRest = rest.length > 0;
    if (latestHead) latestHead.style.display = hasRest ? '' : 'none';
    gridEl.style.display = hasRest ? '' : 'none';
    if (emptyEl) emptyEl.style.display = 'none';
  }

  document.addEventListener('talay:articles-ready', render);
})();