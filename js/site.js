(function () {
  "use strict";
  var header = document.getElementById("header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("navmenu");

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 30);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("open", open);
      header.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setMenu(false);
    });
  }

  var year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Animação de entrada dos blocos ao rolar a página
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Vídeo do YouTube só é carregado quando a pessoa clica (página mais rápida)
  var play = document.querySelector(".video-frame button");
  if (play) {
    play.addEventListener("click", function () {
      var frame = play.parentNode;
      var iframe = document.createElement("iframe");
      iframe.id = "youtubePlayer";
      iframe.src = "https://www.youtube.com/embed/" + frame.dataset.video + "?autoplay=1";
      iframe.title = frame.dataset.title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      frame.innerHTML = "";
      frame.appendChild(iframe);
    });
  }
})();
