// Builds the support address in the page so it isn't in the HTML for scrapers.
(function () {
  var u = ['sup', 'port'].join(''), d = ['waters', 'rodeo'].join('.');
  var addr = u + '@' + d;
  document.querySelectorAll('[data-mail]').forEach(function (el) {
    var a = document.createElement('a');
    a.href = 'mailto:' + addr + '?subject=' + encodeURIComponent("Pipe Fitter's Companion");
    a.textContent = el.getAttribute('data-mail') || addr;
    if (el.className) a.className = el.className;
    el.replaceWith(a);
  });
})();
