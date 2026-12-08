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

  // Contagem de cliques nos botões de cotação e contratação.
  // Envia o evento "clique_cotacao" ao Google Tag Manager (dataLayer).
  window.dataLayer = window.dataLayer || [];
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var produto, opcao;
    if (a.dataset.seguradora) {
      produto = "seguro_viagem";
      opcao = a.dataset.seguradora;
    } else if (a.href.indexOf("bpc.capemisa.com.br") !== -1) {
      produto = "seguro_estagiario";
      var plano = /Plano \d+/.exec(a.getAttribute("aria-label") || "");
      opcao = plano ? plano[0] : a.classList.contains("nav-cta") ? "Menu" : (a.textContent || "").trim();
    } else if (/wa\.me|api\.whatsapp\.com/.test(a.href) || a.protocol === "mailto:" || a.protocol === "tel:") {
      // Contato por WhatsApp, e-mail ou telefone: evento "clique_contato"
      var sec = a.closest("section[id], header, footer");
      window.dataLayer.push({
        event: "clique_contato",
        contato_canal: a.protocol === "mailto:" ? "email" : a.protocol === "tel:" ? "telefone" : "whatsapp",
        contato_local: a.id === "fixed-whats" ? "botao_flutuante" : sec ? sec.id || sec.tagName.toLowerCase() : ""
      });
      return;
    } else {
      return;
    }
    var secao = a.closest("section[id], header, footer");
    window.dataLayer.push({
      event: "clique_cotacao",
      cotacao_produto: produto,
      cotacao_opcao: opcao,
      cotacao_local: secao ? secao.id || secao.tagName.toLowerCase() : ""
    });
  });
})();
