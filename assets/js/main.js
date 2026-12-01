(function () {
  "use strict";

  var header = document.querySelector(".header");
  var nav = document.getElementById("nav");
  var menuBtn = document.querySelector(".menu-btn");

  // En-tête : transparent sur la photo d'accueil, opaque ensuite
  function updateHeader() {
    header.classList.toggle("solid", window.scrollY > window.innerHeight * 0.6 - 76);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader);
  updateHeader();

  // Menu mobile
  function setMenu(open) {
    nav.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Fermer" : "Menu";
  }
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });

  // Apparition douce des blocs au défilement
  if ("IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".section-head, .intro-text, .intro-photo, .room, .table-text, .table-photos, .tour, .place, .info, .house-rules, .contact-top, .contact-cols");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  // Année du pied de page
  var year = document.getElementById("annee");
  if (year) year.textContent = new Date().getFullYear();

  // Visionneuse photo par galerie
  var viewer = document.getElementById("viewer");
  if (!viewer || typeof viewer.showModal !== "function") return;

  var img = viewer.querySelector(".viewer-img");
  var caption = viewer.querySelector(".viewer-caption");
  var galleries = {};
  var current = [];
  var index = 0;

  document.querySelectorAll("a.ph[data-gallery]").forEach(function (link) {
    var name = link.getAttribute("data-gallery");
    var thumb = link.querySelector("img");
    (galleries[name] = galleries[name] || []).push({ src: link.getAttribute("href"), alt: thumb ? thumb.alt : "" });
    link.dataset.index = galleries[name].length - 1;
  });

  function show(i) {
    index = (i + current.length) % current.length;
    img.src = current[index].src;
    img.alt = current[index].alt;
    caption.textContent = current[index].alt + (current.length > 1 ? "  ·  " + (index + 1) + " / " + current.length : "");
  }

  function open(name, i) {
    current = galleries[name] || [];
    if (!current.length) return;
    viewer.classList.toggle("single", current.length < 2);
    show(i || 0);
    viewer.showModal();
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest("a.ph[data-gallery]");
    var trigger = e.target.closest("[data-open]");
    if (link) {
      e.preventDefault();
      open(link.getAttribute("data-gallery"), Number(link.dataset.index));
    } else if (trigger) {
      open(trigger.getAttribute("data-open"), 0);
    }
  });

  viewer.querySelector(".viewer-close").addEventListener("click", function () { viewer.close(); });
  viewer.querySelector(".viewer-prev").addEventListener("click", function () { show(index - 1); });
  viewer.querySelector(".viewer-next").addEventListener("click", function () { show(index + 1); });
  viewer.addEventListener("click", function (e) { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("close", function () { img.removeAttribute("src"); });
  document.addEventListener("keydown", function (e) {
    if (!viewer.open) return;
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  // Balayage sur mobile
  var startX = null;
  viewer.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
