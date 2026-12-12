(function () {
  "use strict";

  var DATA = window.CATALOG || {};
  var SECTIONS = Array.isArray(DATA.sections) ? DATA.sections : [];
  var LANG_KEY = "catalog-lang";
  var UNLOCK_KEY = "catalog-unlocked";
  var lang = "ar";

  try {
    var saved = localStorage.getItem(LANG_KEY);
    if (saved === "ar" || saved === "en") lang = saved;
    var qp = new URLSearchParams(window.location.search).get("lang");
    if (qp === "ar" || qp === "en") lang = qp;
  } catch (e) {}

  var T = {
    ar: {
      brand: "الكتالوج",
      sectionsTitle: "الأقسام",
      gateHint: "اكتب الكود للدخول",
      gateBtn: "دخول",
      gateErr: "الكود غلط، جرب تاني.",
      backHome: "الأقسام",
      pdfs: "ملفات PDF",
      testimonials: "آراء العملاء",
      photos: "صور المشاريع",
      lectures: "المحاضرات",
      noPdf: "لسه مفيش ملفات مضافة.",
      noTesti: "لسه مفيش صور آراء.",
      noPhotos: "لسه مفيش صور.",
      noLectures: "لسه مفيش محاضرات.",
      notFound: "الصفحة دي مش موجودة.",
      itemsWord: "عنصر",
      payments: "طرق الدفع",
      openLink: "فتح اللينك",
      downloadPdf: "تحميل الملف",
      currency: "ج.م",
      lang: "EN"
    },
    en: {
      brand: "Catalog",
      sectionsTitle: "Sections",
      gateHint: "Enter the code to open",
      gateBtn: "Enter",
      gateErr: "Wrong code, try again.",
      backHome: "Sections",
      pdfs: "PDF files",
      testimonials: "Customer testimonials",
      photos: "Project photos",
      lectures: "Lectures",
      noPdf: "No files added yet.",
      noTesti: "No testimonial photos yet.",
      noPhotos: "No photos yet.",
      noLectures: "No lectures yet.",
      notFound: "That page does not exist.",
      itemsWord: "items",
      payments: "Payment methods",
      openLink: "Open link",
      downloadPdf: "Download",
      currency: "EGP",
      lang: "ع"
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

  function param(k) {
    try { return new URLSearchParams(window.location.search).get(k); } catch (e) { return null; }
  }

  function byId(list, id) {
    if (!Array.isArray(list)) return null;
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === String(id)) return list[i];
    }
    return null;
  }

  function priceText(v) {
    if (v === null || v === undefined || v === "") return "";
    var n = Number(v);
    var s = isNaN(n) ? String(v) : n.toLocaleString("en-US");
    return lang === "ar" ? s + " " + t("currency") : t("currency") + " " + s;
  }

  function countItems(section) {
    var n = 0;
    (section.packages || []).forEach(function (p) { n += (p.items || []).length; });
    return n;
  }

  function shotsHtml(list) {
    var html = '<div class="shots">';
    for (var i = 0; i < list.length; i++) {
      html += '<a class="shot" href="' + esc(list[i]) + '" target="_blank" rel="noopener">' +
        '<img src="' + esc(list[i]) + '" alt="" loading="lazy" width="300" height="300"></a>';
    }
    return html + "</div>";
  }

  function paymentsHtml() {
    var p = DATA.payments;
    if (!p || !Array.isArray(p.methods) || !p.methods.length) return "";
    var html = '<section class="block pay"><h2 class="block__h">' + esc((p.title && pick(p.title)) || t("payments")) + "</h2>";
    html += '<div class="links">';
    for (var i = 0; i < p.methods.length; i++) {
      var m = p.methods[i];
      var isPdf = m.type === "pdf";
      html += '<a class="pay__row" href="' + esc(m.url) + '"' + (isPdf ? " download" : ' target="_blank" rel="noopener"') + ">" +
        '<span class="pay__icon" aria-hidden="true">' + (isPdf ? "↓" : "↗") + "</span>" +
        '<span class="pay__body">' +
          '<span class="pay__label">' + esc(pick(m.label)) + "</span>" +
          '<span class="pay__type">' + esc(isPdf ? t("downloadPdf") : t("openLink")) + "</span>" +
        "</span></a>";
    }
    html += "</div></section>";
    return html;
  }

  function renderHome() {
    var view = document.getElementById("view");
    var html = '<h1 class="page-title">' + esc(t("sectionsTitle")) + "</h1>";
    if (DATA.demoNote) html += '<p class="note">' + esc(pick(DATA.demoNote)) + "</p>";
    html += '<div class="sections">';
    for (var i = 0; i < SECTIONS.length; i++) {
      var s = SECTIONS[i];
      html += '<a class="stile stile--' + (i % 4) + '" href="section.html?s=' + encodeURIComponent(s.id) + '">' +
        '<span class="stile__name">' + esc(pick(s.name)) + "</span>" +
        '<span class="stile__meta">' + esc(countItems(s) + " " + t("itemsWord")) + "</span></a>";
    }
    html += "</div>";
    html += paymentsHtml();
    view.innerHTML = html;
    document.title = (DATA.brand && pick(DATA.brand)) || t("brand");
  }

  function renderSection() {
    var view = document.getElementById("view");
    var s = byId(SECTIONS, param("s"));
    if (!s) {
      view.innerHTML = '<p class="empty">' + esc(t("notFound")) + ' <a href="index.html">' + esc(t("backHome")) + "</a></p>";
      return;
    }
    var html = '<a class="back" href="index.html">' + esc(t("backHome")) + "</a>";
    html += '<h1 class="page-title">' + esc(pick(s.name)) + "</h1>";
    (s.packages || []).forEach(function (pkg) {
      html += '<section class="pkg"><h2 class="pkg__name">' + esc(pick(pkg.name)) + "</h2>";
      if (pkg.note) html += '<p class="pkg__note">' + esc(pick(pkg.note)) + "</p>";
      html += '<div class="items">';
      (pkg.items || []).forEach(function (it) {
        html += '<a class="item" href="item.html?s=' + encodeURIComponent(s.id) + '&p=' + encodeURIComponent(pkg.id) + '&i=' + encodeURIComponent(it.id) + '">' +
          '<span class="item__body">' +
            '<span class="item__name">' + esc(pick(it.name)) + "</span>" +
            '<span class="item__price">' + esc(priceText(it.price)) + "</span>" +
          "</span>" +
          '<span class="item__go" aria-hidden="true">' + (lang === "ar" ? "\u2039" : "\u203a") + "</span></a>";
      });
      html += "</div></section>";
    });
    html += paymentsHtml();
    view.innerHTML = html;
    document.title = pick(s.name);
  }

  function renderItem() {
    var view = document.getElementById("view");
    var s = byId(SECTIONS, param("s"));
    var pkg = s ? byId(s.packages, param("p")) : null;
    var it = pkg ? byId(pkg.items, param("i")) : null;
    if (!it) {
      view.innerHTML = '<p class="empty">' + esc(t("notFound")) + ' <a href="index.html">' + esc(t("backHome")) + "</a></p>";
      return;
    }

    var html = '<a class="back" href="section.html?s=' + encodeURIComponent(s.id) + '">' + esc(pick(s.name)) + "</a>";
    html += '<h1 class="page-title">' + esc(pick(it.name)) + "</h1>";
    html += '<p class="item__price item__price--big">' + esc(priceText(it.price)) + "</p>";
    if (it.desc) html += '<p class="p-desc">' + esc(pick(it.desc)) + "</p>";
    if (it.note) html += '<p class="note">' + esc(pick(it.note)) + "</p>";

    html += '<section class="block"><h2 class="block__h">' + esc(t("pdfs")) + "</h2>";
    if (it.pdfs && it.pdfs.length) {
      html += '<div class="links">';
      it.pdfs.forEach(function (f) {
        html += '<a class="btn" href="' + esc(f.file) + '" download><span class="btn__icon" aria-hidden="true">↓</span>' + esc(pick(f.label) || f.file) + "</a>";
      });
      html += "</div>";
    } else {
      html += '<p class="empty">' + esc(t("noPdf")) + "</p>";
    }
    html += "</section>";

    html += '<section class="block"><h2 class="block__h">' + esc(t("testimonials")) + "</h2>";
    html += (it.testimonials && it.testimonials.length) ? shotsHtml(it.testimonials) : '<p class="empty">' + esc(t("noTesti")) + "</p>";
    html += "</section>";

    html += '<section class="block"><h2 class="block__h">' + esc(t("photos")) + "</h2>";
    html += (it.photos && it.photos.length) ? shotsHtml(it.photos) : '<p class="empty">' + esc(t("noPhotos")) + "</p>";
    html += "</section>";

    html += '<section class="block"><h2 class="block__h">' + esc(t("lectures")) + "</h2>";
    if (it.lectures && it.lectures.length) {
      html += '<div class="links">';
      it.lectures.forEach(function (v) {
        html += '<a class="lec" href="' + esc(v.url) + '" target="_blank" rel="noopener">' +
          '<span class="lec__play" aria-hidden="true">▶</span>' +
          '<span class="lec__body">' +
            '<span class="lec__label">' + esc(pick(v.label) || v.url) + "</span>" +
            (pick(v.desc) ? '<span class="lec__desc">' + esc(pick(v.desc)) + "</span>" : "") +
          "</span></a>";
      });
      html += "</div>";
    } else {
      html += '<p class="empty">' + esc(t("noLectures")) + "</p>";
    }
    html += "</section>";

    html += paymentsHtml();
    view.innerHTML = html;
    document.title = pick(it.name);
  }

  function render() {
    var page = document.body.getAttribute("data-page");
    if (page === "section") renderSection();
    else if (page === "item") renderItem();
    else renderHome();
  }

  function isUnlocked() {
    try { return sessionStorage.getItem(UNLOCK_KEY) === "1"; } catch (e) { return false; }
  }

  function codeMatches(v) {
    return String(v).trim() === String(DATA.passcode == null ? "" : DATA.passcode).trim();
  }

  function showApp() {
    var gate = document.getElementById("gate");
    var app = document.getElementById("app");
    if (gate) gate.hidden = true;
    if (app) app.hidden = false;
    render();
  }

  function wireGate() {
    var brand = document.getElementById("gateBrand");
    var hint = document.getElementById("gateHint");
    var btn = document.getElementById("gateBtn");
    var err = document.getElementById("gateErr");
    var form = document.getElementById("gateForm");
    var input = document.getElementById("gateInput");
    if (brand) brand.textContent = (DATA.brand && pick(DATA.brand)) || t("brand");
    if (hint) hint.textContent = t("gateHint");
    if (btn) btn.textContent = t("gateBtn");
    if (err) err.textContent = t("gateErr");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (codeMatches(input.value)) {
          try { sessionStorage.setItem(UNLOCK_KEY, "1"); } catch (e2) {}
          showApp();
        } else if (err) {
          err.hidden = false;
          input.value = "";
          input.focus();
        }
      });
    }
  }

  function wireLang() {
    var btn = document.getElementById("langBtn");
    if (btn) {
      btn.textContent = t("lang");
      btn.addEventListener("click", function () {
        lang = lang === "ar" ? "en" : "ar";
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        var b = document.getElementById("brand");
        if (b) b.textContent = (DATA.brand && pick(DATA.brand)) || t("brand");
        btn.textContent = t("lang");
        render();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    var brand = document.getElementById("brand");
    if (brand) brand.textContent = (DATA.brand && pick(DATA.brand)) || t("brand");

    wireLang();
    if (isUnlocked()) showApp();
    else wireGate();
  });
})();
