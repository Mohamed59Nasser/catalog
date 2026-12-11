(function () {
  "use strict";

  var DATA = window.CATALOG || {};
  var PRODUCTS = Array.isArray(DATA.products) ? DATA.products : [];
  var KEY = "catalog-lang";
  var lang = "ar";

  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "ar" || saved === "en") lang = saved;
  } catch (e) {}

  try {
    var qp = new URLSearchParams(window.location.search).get("lang");
    if (qp === "ar" || qp === "en") lang = qp;
  } catch (e) {}

  var T = {
    ar: {
      brand: "الكتالوج",
      title: "المنتجات",
      search: "ابحث عن منتج…",
      noResults: "مفيش نتائج للبحث ده.",
      noProducts: "لسه مفيش منتجات مضافة.",
      back: "كل المنتجات",
      photos: "صور المنتج",
      pdfs: "ملفات PDF",
      videos: "فيديوهات",
      noPdf: "لسه مفيش ملفات للمنتج ده.",
      noVideo: "لسه مفيش فيديو للمنتج ده.",
      notFound: "المنتج ده مش موجود.",
      lang: "EN",
      wa: "كلمني على واتساب",
      heroSub: "كل المنتجات في مكان واحد."
    },
    en: {
      brand: "Catalog",
      title: "Products",
      search: "Search products…",
      noResults: "No products match that search.",
      noProducts: "No products added yet.",
      back: "All products",
      photos: "Photos",
      pdfs: "PDF files",
      videos: "Videos",
      noPdf: "No files for this product yet.",
      noVideo: "No video for this product yet.",
      notFound: "That product was not found.",
      lang: "ع",
      wa: "Message on WhatsApp",
      heroSub: "Every product in one place."
    }
  };

  function t(k) { return (T[lang] && T[lang][k]) || T.ar[k] || k; }

  function pick(v) {
    if (!v) return "";
    if (typeof v === "string") return v;
    return v[lang] || v.ar || v.en || "";
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (String(PRODUCTS[i].id) === String(id)) return PRODUCTS[i];
    }
    return null;
  }

  function applyLang() {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    var btn = document.getElementById("langBtn");
    if (btn) btn.textContent = t("lang");

    var brand = document.getElementById("brand");
    if (brand) brand.textContent = (DATA.brand && pick(DATA.brand)) || t("brand");

    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = t(els[i].getAttribute("data-i18n"));
    }
    var phs = document.querySelectorAll("[data-i18n-ph]");
    for (var j = 0; j < phs.length; j++) {
      phs[j].setAttribute("placeholder", t(phs[j].getAttribute("data-i18n-ph")));
    }

    var back = document.getElementById("backLink");
    if (back) back.textContent = t("back");

    renderFoot();
    render();
  }

  function renderFoot() {
    var foot = document.getElementById("foot");
    if (!foot) return;
    var wa = DATA.contact && DATA.contact.whatsapp;
    if (!wa) { foot.innerHTML = ""; return; }
    var digits = String(wa).replace(/[^0-9]/g, "");
    foot.innerHTML = '<a href="https://wa.me/' + esc(digits) + '" target="_blank" rel="noopener">' + esc(t("wa")) + "</a>";
  }

  function render() {
    var page = document.body.getAttribute("data-page");
    if (page === "product") renderProduct();
    else if (page === "list") renderList();
    else renderIndex();
  }

  function renderList() {
    var list = document.getElementById("list");
    var emptyEl = document.getElementById("empty");
    var qEl = document.getElementById("q");
    var countEl = document.getElementById("count");
    var subEl = document.getElementById("heroSub");
    var q = qEl ? qEl.value.trim().toLowerCase() : "";
    if (!list) return;
    if (subEl) subEl.textContent = t("heroSub");

    if (!PRODUCTS.length) {
      list.innerHTML = "";
      emptyEl.textContent = t("noProducts");
      emptyEl.hidden = false;
      if (countEl) countEl.textContent = "";
      return;
    }

    var html = "";
    var shown = 0;
    var chev = lang === "ar" ? "\u2039" : "\u203a";
    for (var i = 0; i < PRODUCTS.length; i++) {
      var p = PRODUCTS[i];
      var name = pick(p.name);
      var desc = pick(p.desc);
      var hay = (name + " " + desc + " " + (p.id || "")).toLowerCase();
      if (q && hay.indexOf(q) === -1) continue;
      shown++;
      html +=
        '<a class="row" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
          '<span class="row__thumb"><img src="' + esc(p.cover || "placeholder.svg") + '" alt="' + esc(name) + '" loading="lazy" width="144" height="144"></span>' +
          '<span class="row__body">' +
            '<span class="row__name">' + esc(name) + "</span>" +
            (desc ? '<span class="row__desc">' + esc(desc) + "</span>" : "") +
          "</span>" +
          '<span class="row__go" aria-hidden="true">' + chev + "</span>" +
        "</a>";
    }
    list.innerHTML = html;
    emptyEl.textContent = t("noResults");
    emptyEl.hidden = shown > 0;
    if (countEl) countEl.textContent = lang === "ar" ? shown + " منتج" : shown + " products";
    document.title = ((DATA.brand && pick(DATA.brand)) || t("brand")) + " — " + t("title");
  }

  function renderIndex() {
    var grid = document.getElementById("grid");
    var emptyEl = document.getElementById("empty");
    var qEl = document.getElementById("q");
    var q = qEl ? qEl.value.trim().toLowerCase() : "";
    if (!grid) return;

    if (!PRODUCTS.length) {
      grid.innerHTML = "";
      emptyEl.textContent = t("noProducts");
      emptyEl.hidden = false;
      return;
    }

    var html = "";
    var shown = 0;
    for (var i = 0; i < PRODUCTS.length; i++) {
      var p = PRODUCTS[i];
      var name = pick(p.name);
      var desc = pick(p.desc);
      var hay = (name + " " + desc + " " + (p.id || "")).toLowerCase();
      if (q && hay.indexOf(q) === -1) continue;
      shown++;
      html +=
        '<a class="card" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
          '<span class="card__media"><img src="' + esc(p.cover || "placeholder.svg") + '" alt="' + esc(name) + '" loading="lazy" width="400" height="400"></span>' +
          '<span class="card__body">' +
            '<span class="card__name">' + esc(name) + "</span>" +
            (desc ? '<span class="card__desc">' + esc(desc) + "</span>" : "") +
          "</span>" +
        "</a>";
    }
    grid.innerHTML = html;
    emptyEl.textContent = t("noResults");
    emptyEl.hidden = shown > 0;
    document.title = ((DATA.brand && pick(DATA.brand)) || t("brand")) + " — " + t("title");
  }

  function renderProduct() {
    var root = document.getElementById("product");
    if (!root) return;
    var id = null;
    try { id = new URLSearchParams(window.location.search).get("id"); } catch (e) {}
    var p = findProduct(id);

    if (!p) {
      root.innerHTML = '<p class="empty">' + esc(t("notFound")) + ' <a href="index.html">' + esc(t("back")) + "</a></p>";
      document.title = t("notFound");
      return;
    }

    var name = pick(p.name);
    var desc = pick(p.desc);
    var note = pick(p.note);
    var photos = (p.photos && p.photos.length) ? p.photos : [p.cover || "placeholder.svg"];

    var html = '<h1 class="p-title">' + esc(name) + "</h1>";
    if (desc) html += '<p class="p-desc">' + esc(desc) + "</p>";
    if (note) html += '<p class="note">' + esc(note) + "</p>";

    html += '<div class="gallery">';
    html += '<img class="gallery__main" id="mainPhoto" src="' + esc(photos[0]) + '" alt="' + esc(name) + '" width="800" height="600">';
    if (photos.length > 1) {
      html += '<div class="gallery__thumbs">';
      for (var i = 0; i < photos.length; i++) {
        html += '<button class="thumb' + (i === 0 ? " is-active" : "") + '" type="button" data-src="' + esc(photos[i]) + '">' +
          '<img src="' + esc(photos[i]) + '" alt="" loading="lazy" width="120" height="120"></button>';
      }
      html += "</div>";
    }
    html += "</div>";

    html += '<section class="block"><h2 class="block__h">' + esc(t("pdfs")) + "</h2>";
    if (p.pdfs && p.pdfs.length) {
      html += '<div class="links">';
      for (var k = 0; k < p.pdfs.length; k++) {
        var f = p.pdfs[k];
        html += '<a class="btn" href="' + esc(f.file) + '" download>' +
          '<span class="btn__icon">↓</span>' + esc(pick(f.label) || f.file) + "</a>";
      }
      html += "</div>";
    } else {
      html += '<p class="empty">' + esc(t("noPdf")) + "</p>";
    }
    html += "</section>";

    html += '<section class="block"><h2 class="block__h">' + esc(t("videos")) + "</h2>";
    if (p.videos && p.videos.length) {
      html += '<div class="links">';
      for (var m = 0; m < p.videos.length; m++) {
        var v = p.videos[m];
        var vlabel = pick(v.label) || pick(v.desc) || t("videos");
        var vdesc = pick(v.desc);
        html += '<a class="vitem" href="' + esc(v.url) + '" target="_blank" rel="noopener">' +
          '<span class="vitem__play" aria-hidden="true">▶</span>' +
          '<span class="vitem__text">' +
            '<span class="vitem__label">' + esc(vlabel) + "</span>" +
            (vdesc ? '<span class="vitem__desc">' + esc(vdesc) + "</span>" : "") +
          "</span>" +
        "</a>";
      }
      html += "</div>";
    } else {
      html += '<p class="empty">' + esc(t("noVideo")) + "</p>";
    }
    html += "</section>";

    root.innerHTML = html;
    document.title = name;

    var main = document.getElementById("mainPhoto");
    var thumbs = document.querySelectorAll(".thumb");
    for (var n = 0; n < thumbs.length; n++) {
      thumbs[n].addEventListener("click", function () {
        var src = this.getAttribute("data-src");
        if (main && src) main.src = src;
        var act = document.querySelector(".thumb.is-active");
        if (act) act.classList.remove("is-active");
        this.classList.add("is-active");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang();

    var btn = document.getElementById("langBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        lang = lang === "ar" ? "en" : "ar";
        try { localStorage.setItem(KEY, lang); } catch (e) {}
        applyLang();
      });
    }

    var qEl = document.getElementById("q");
    if (qEl) {
      qEl.addEventListener("input", function () {
        var keep = qEl.value;
        render();
        qEl.value = keep;
      });
    }
  });
})();
