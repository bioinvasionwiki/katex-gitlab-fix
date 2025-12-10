// KaTeX initialization with alignment fix for GitLab wikis
(function() {
  function initKaTeX() {
    if (typeof renderMathInElement !== 'undefined') {
      renderMathInElement(document.body, {
        delimiters: [
          {left: '$$', right: '$$', display: true},
          {left: '$', right: '$', display: false}
        ]
      });
      document.querySelectorAll('.katex').forEach(function(el) {
        el.style.position = 'relative';
        el.style.top = '0.064rem';
        if (el.parentElement) {
          el.parentElement.style.overflow = 'visible';
        }
      });
    } else {
      setTimeout(initKaTeX, 50);
    }
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initKaTeX);
  } else {
    initKaTeX();
  }
})();
