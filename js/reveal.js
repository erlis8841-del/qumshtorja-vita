/* ============================================================
   Qumshtorja Vita — Scroll Reveal + Animations
   ============================================================ */
(function(){
  if('IntersectionObserver' in window){
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.1, rootMargin: '0px 0px -40px 0px'});

    document.querySelectorAll('.fade-in, .reveal').forEach(el => observer.observe(el));
  } else {
    // Fallback — show all immediately
    document.querySelectorAll('.fade-in, .reveal').forEach(el => el.classList.add('revealed'));
  }
})();
