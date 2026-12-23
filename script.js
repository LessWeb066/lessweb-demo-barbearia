// Status "aberto agora" calculado do horário da página (seg–sex 9–19, sáb 8–17)
(function () {
  var now = new Date();
  var day = now.getDay(); // 0 dom … 6 sáb
  var mins = now.getHours() * 60 + now.getMinutes();
  var open = null, close = null, label = "";
  if (day >= 1 && day <= 5) { open = 9 * 60; close = 19 * 60; }
  if (day === 6) { open = 8 * 60; close = 17 * 60; }
  var isOpen = open !== null && mins >= open && mins < close;
  if (isOpen) {
    var h = Math.floor(close / 60);
    label = "Aberto agora · fecha às " + h + "h";
  } else if (open !== null && mins < open) {
    label = "Fechado agora · abre hoje às " + Math.floor(open / 60) + "h";
  } else if (day === 6) {
    label = "Fechado agora · abre segunda às 9h";
  } else if (day === 0) {
    label = "Fechado hoje (domingo) · abre segunda às 9h";
  } else {
    label = "Fechado agora · abre amanhã às " + (day === 5 ? "8h" : "9h");
  }
  ["openStatus", "openStatus2"].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.add(isOpen ? "is-open" : "is-closed");
    el.innerHTML = '<span class="dot"></span>' + label;
  });
})();

// Lenis rolagem suave + GSAP ScrollTrigger + Swiper
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lenis = null;
  if (!reduced && typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(t){ lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener('click', function(e){
        var id=a.getAttribute('href'); if(id.length<2) return;
        var el=document.querySelector(id); if(!el) return;
        e.preventDefault(); lenis.scrollTo(el,{offset:-70});
      });
    });
  }
  var galleryEl = document.querySelector('.gallery-swiper');
  if (galleryEl && typeof Swiper !== 'undefined' && !galleryEl.swiper) {
    new Swiper(galleryEl, {
      loop:true, speed:600, slidesPerView:1, spaceBetween:0, grabCursor:true,
      observer:true, observeParents:true, resizeObserver:true,
      autoplay: reduced ? false : { delay:3500, disableOnInteraction:true },
      pagination:{ el:galleryEl.querySelector('.swiper-pagination'), clickable:true },
      navigation:{ nextEl:galleryEl.querySelector('.swiper-button-next'), prevEl:galleryEl.querySelector('.swiper-button-prev') },
      breakpoints:{ 820:{ slidesPerView:2, spaceBetween:16 } }
    });
  }
  if (!reduced && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);
    gsap.from('.hero-text > *', {y:24, opacity:0, duration:.7, stagger:.08, ease:'power2.out'});
    gsap.from('.hero-photo', {y:30, opacity:0, duration:.8, delay:.2, ease:'power2.out'});
    gsap.utils.toArray('.section, .cta-final').forEach(function(sec){
      gsap.from(sec.children, {y:28, opacity:0, duration:.65, stagger:.07, ease:'power2.out',
        scrollTrigger:{ trigger:sec, start:'top 85%', once:true }});
    });
  }
})();
