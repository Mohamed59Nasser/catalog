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
      heroEyebrow: "كتالوج الخدمات",
      heroTitleA: "خدمات هندسية",
      heroTitleB: "بمعايير تنفيذ",
      heroLead: "باكدجات كهرباء وميكانيكا ومدني ومعماري، بأسعار واضحة وملفات كاملة ومحاضرات شرح. اختار القسم، شوف الباكدج، واعرف السعر قبل أي كلام.",
      cta: "استعرض الأقسام",
      statSections: "أقسام",
      statPackages: "باكدج",
      statItems: "بند بسعر",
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
      itemsWord: "بند",
      packagesWord: "باكدج",
      payments: "طرق الدفع",
      openLink: "فتح اللينك",
      downloadPdf: "تحميل الملف",
      currency: "ج.م",
      lang: "EN",
      orderTitle: "السعر",
      orderHint: "السعر شامل الملفات والمحاضرات المرفقة.",
      orderFiles: "الملفات",
      orderLectures: "المحاضرات",
      orderSection: "القسم",
      orderPackage: "الباكدج",
      footNote: "كتالوج خاص — الأسعار قابلة للتحديث.",
      priceNote: "الأسعار بالجنيه المصري",
      secLead: "اختار الباكدج، شوف البنود، واعرف السعر قبل أي كلام.",
      includedFiles: "ملفات PDF",
      includedLectures: "محاضرات",
      includedPrices: "سعر معلن لكل بند",
      pkgNav: "الباكدجات في القسم",
      from: "من",
      howTitle: "الصفحة دي بتشتغل إزاي",
      how1T: "اختار الباكدج",
      how1D: "كل باكدج فيه بنود مكتوبة بالتفصيل، وكل بند بسعره ظاهر جنبه.",
      how2T: "افتح البند",
      how2D: "صفحة البند فيها ملفاته ومحاضراته وصور المشاريع وآراء العملاء.",
      how3T: "ادفع وحمّل",
      how3D: "طرق الدفع في آخر الصفحة، وبعد الدفع تحمّل الملفات من صفحة البند.",
      ctaTitle: "جاهز تختار؟",
      ctaText: "ابدأ من الباكدج اللي فوق، أو شوف طرق الدفع تحت.",
      ctaBtn: "طرق الدفع"
    },
    en: {
      brand: "Catalog",
      sectionsTitle: "Sections",
      heroEyebrow: "Service catalog",
      heroTitleA: "Engineering work",
      heroTitleB: "built to execute",
      heroLead: "Electrical, mechanical, civil and architectural packages with clear prices, complete files and recorded lectures. Pick a section, open a package, know the number before the conversation.",
      cta: "Browse sections",
      statSections: "sections",
      statPackages: "packages",
      statItems: "priced items",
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
      packagesWord: "packages",
      payments: "Payment methods",
      openLink: "Open link",
      downloadPdf: "Download",
      currency: "EGP",
      lang: "ع",
      orderTitle: "Price",
      orderHint: "Includes the attached files and lectures.",
      orderFiles: "Files",
      orderLectures: "Lectures",
      orderSection: "Section",
      orderPackage: "Package",
      footNote: "Private catalog. Prices can change.",
      priceNote: "Prices in EGP",
      secLead: "Pick a package, open the items, know the number before the conversation.",
      includedFiles: "PDF files",
      includedLectures: "lectures",
      includedPrices: "a published price per item",
      pkgNav: "Packages in this section",
      from: "from",
      howTitle: "How this page works",
      how1T: "Pick a package",
      how1D: "Every package lists its items in full, each with its price next to it.",
      how2T: "Open an item",
      how2D: "The item page carries its files, lectures, project photos and testimonials.",
      how3T: "Pay and download",
      how3D: "Payment methods sit at the bottom of this page; files download from the item page.",
      ctaTitle: "Ready to choose?",
      ctaText: "Start with a package above, or see the payment methods below.",
      ctaBtn: "Payment methods",
      heroTitleA2: ""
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

  function countPackages() {
    var n = 0;
    SECTIONS.forEach(function (s) { n += (s.packages || []).length; });
    return n;
  }

  function countAll() {
    var n = 0;
    SECTIONS.forEach(function (s) { n += countItems(s); });
    return n;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // Project names for the sample photos, keyed by file. Real uploads simply have no entry.
  var PHOTO_NAMES = {
    "demo-01.svg": "فيلا الياسمين|الشيخ زايد · 2024",
    "demo-02.svg": "مول النخيل|التجمع الخامس · 2023",
    "demo-03.svg": "عيادة النور|مدينة نصر · 2024",
    "demo-04.svg": "مصنع الدلتا|العاشر من رمضان · 2022",
    "demo-05.svg": "برج المرسى|العلمين الجديدة · 2025",
    "demo-06.svg": "فيلا الصفا|6 أكتوبر · 2023",
    "demo-07.svg": "صيدلية الرحمة|المعادي · 2024",
    "demo-08.svg": "مدرسة المستقبل|العبور · 2021",
    "demo-09.svg": "مطعم بيت الكرم|الزمالك · 2023",
    "demo-10.svg": "مستشفى الشفاء|الإسكندرية · 2022",
    "demo-11.svg": "فيلا النخلة|الغردقة · 2024",
    "demo-12.svg": "ورشة الأمل|شبرا الخيمة · 2021"
  };

  function shotCap(src) {
    var file = String(src).split("/").pop();
    var hit = PHOTO_NAMES[file];
    if (!hit) return "";
    var parts = hit.split("|");
    return '<span class="shot__cap"><b>' + esc(parts[0]) + "</b><i>" + esc(parts[1] || "") + "</i></span>";
  }

  function shotsHtml(list, tall) {
    var html = '<div class="shots' + (tall ? " shots--tall" : "") + '">';
    for (var i = 0; i < list.length; i++) {
      var cap = tall ? "" : shotCap(list[i]);
      html += '<a class="shot" href="' + esc(list[i]) + '" target="_blank" rel="noopener">' +
        '<img src="' + esc(list[i]) + '" alt="" loading="lazy" width="600" height="600">' + cap + "</a>";
    }
    return html + "</div>";
  }

  function paymentsHtml() {
    var p = DATA.payments;
    if (!p || !Array.isArray(p.methods) || !p.methods.length) return "";
    var html = '<section class="block pay reveal" id="payments"><h2 class="block__h">' + esc((p.title && pick(p.title)) || t("payments")) + "</h2>";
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
    return html + "</div></section>";
  }

  function renderFoot() {
    var foot = document.getElementById("foot");
    if (!foot) return;
    foot.innerHTML = '<div class="foot__in">' +
      '<span><span class="foot__dot"></span><span class="foot__brand">' + esc((DATA.brand && pick(DATA.brand)) || t("brand")) + "</span></span>" +
      "<span>" + esc(t("footNote")) + "</span>" +
      "<span>" + new Date().getFullYear() + "</span></div>";
  }

  function renderHome() {
    var view = document.getElementById("view");
    var html = "";
    html += '<section class="hero"><div class="wrap hero__in"><div class="hero__grid">';
    html += '<div class="hero__text">';
    html += '<span class="eyebrow reveal">' + esc(t("heroEyebrow")) + "</span>";
    html += '<h1 class="hero__title reveal">' + esc(t("heroTitleA")) + "<br><em>" + esc(t("heroTitleB")) + "</em></h1>";
    html += '<p class="hero__lead reveal">' + esc(t("heroLead")) + "</p>";
    html += '<div class="hero__meta reveal">' +
      '<div class="stat"><div class="stat__n">' + pad(SECTIONS.length) + '</div><div class="stat__l">' + esc(t("statSections")) + "</div></div>" +
      '<div class="stat"><div class="stat__n">' + pad(countPackages()) + '</div><div class="stat__l">' + esc(t("statPackages")) + "</div></div>" +
      '<div class="stat"><div class="stat__n">' + pad(countAll()) + '</div><div class="stat__l">' + esc(t("statItems")) + "</div></div>" +
      "</div>";
    html += '<a class="hero__cta reveal" href="#sections">' + esc(t("cta")) + " <span>←</span></a>";
    html += "</div>";
    html += '<div class="orb reveal" aria-hidden="true"><div class="orb__grid"></div>' +
      '<div class="orb__mark">BIM</div><div class="orb__sub">electrical · mechanical · civil · arch</div></div>';
    html += "</div></div></section>";
    var words = SECTIONS.map(function (s) { return pick(s.name); });
    words = words.concat(words);
    html += '<div class="wrap"><div class="marquee" aria-hidden="true"><div class="marquee__track">';
    words.forEach(function (w) { html += "<span>" + esc(w) + "</span>"; });
    html += "</div></div></div>";

    html += '<div class="wrap" id="sections">';
    if (DATA.demoNote) html += '<p class="note reveal">' + esc(pick(DATA.demoNote)) + "</p>";
    html += '<div class="sections stagger">';
    for (var i = 0; i < SECTIONS.length; i++) {
      var s = SECTIONS[i];
      html += '<a class="stile stile--' + (i % 4) + '" href="section.html?s=' + encodeURIComponent(s.id) + '">' +
        '<span class="stile__wm" aria-hidden="true">' + pad(i + 1) + "</span>" +
        '<span class="stile__num">' + pad(i + 1) + " / " + pad(SECTIONS.length) + "</span>" +
        '<span class="stile__name">' + esc(pick(s.name)) + '<span class="stile__arrow" aria-hidden="true">↗</span></span>' +
        '<span class="stile__meta">' + esc(countItems(s) + " " + t("itemsWord") + " · " + (s.packages || []).length + " " + t("packagesWord")) + "</span></a>";
    }
    html += "</div>";
    html += paymentsHtml();
    html += "</div>";
    view.innerHTML = html;
    document.title = (DATA.brand && pick(DATA.brand)) || t("brand");
  }

  function priceRange(pkg) {
    var vals = [];
    (pkg.items || []).forEach(function (it) {
      var n = Number(it.price);
      if (!isNaN(n) && n > 0) vals.push(n);
    });
    if (!vals.length) return "";
    var min = Math.min.apply(null, vals);
    var max = Math.max.apply(null, vals);
    if (min === max) return priceText(min);
    return t("from") + " " + priceText(min);
  }

  function sectionTotals(s) {
    var out = { files: 0, lectures: 0 };
    (s.packages || []).forEach(function (p) {
      (p.items || []).forEach(function (it) {
        out.files += (it.pdfs || []).length;
        out.lectures += (it.lectures || []).length;
      });
    });
    return out;
  }

  function wirePkgBar(view) {
    var links = view.querySelectorAll(".pkgbar__link");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (href.charAt(0) === "#") map[href.slice(1)] = links[i];
    }
    if (links[0]) links[0].classList.add("is-on");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        for (var k in map) map[k].classList.remove("is-on");
        var a = map[en.target.id];
        if (a) a.classList.add("is-on");
      });
    }, { rootMargin: "-25% 0px -60% 0px" });
    var blocks = view.querySelectorAll(".pkg");
    for (var j = 0; j < blocks.length; j++) io.observe(blocks[j]);
  }

  function renderSection() {
    var view = document.getElementById("view");
    var s = byId(SECTIONS, param("s"));
    if (!s) {
      view.innerHTML = '<div class="wrap page-head"><p class="empty">' + esc(t("notFound")) + ' <a href="index.html">' + esc(t("backHome")) + "</a></p></div>";
      return;
    }
    var idx = Math.max(0, SECTIONS.indexOf(s));
    var pkgs = s.packages || [];
    var tot = sectionTotals(s);
    var allPrices = [];
    pkgs.forEach(function (p) {
      (p.items || []).forEach(function (it) {
        var n = Number(it.price);
        if (!isNaN(n) && n > 0) allPrices.push(n);
      });
    });
    var lowest = allPrices.length ? Math.min.apply(null, allPrices) : null;

    var html = '<div class="wrap">';
    html += '<div class="page-head sec-head"><a class="back" href="index.html">' + esc(t("backHome")) + "</a>";
    html += '<span class="eyebrow">' + pad(idx + 1) + " / " + pad(SECTIONS.length) + "</span>";
    html += '<h1 class="page-title">' + esc(pick(s.name)) + "</h1>";
    html += '<p class="page-sub">' + esc(t("secLead")) + "</p>";
    html += '<div class="strip"><span><b>' + pad(countItems(s)) + "</b> " + esc(t("itemsWord")) + "</span>" +
      "<span><b>" + pad(pkgs.length) + "</b> " + esc(t("packagesWord")) + "</span>" +
      (lowest !== null ? "<span>" + esc(t("from")) + " <b>" + esc(priceText(lowest)) + "</b></span>" : "") +
      "</div>";
    html += '<ul class="chips">';
    if (tot.files) html += '<li><b>' + pad(tot.files) + "</b> " + esc(t("includedFiles")) + "</li>";
    if (tot.lectures) html += '<li><b>' + pad(tot.lectures) + "</b> " + esc(t("includedLectures")) + "</li>";
    html += '<li><b>✓</b> ' + esc(t("includedPrices")) + "</li>";
    html += "</ul>";
    html += "</div>";

    if (pkgs.length > 1) {
      html += '<nav class="pkgbar" aria-label="' + esc(t("pkgNav")) + '"><div class="pkgbar__in">' +
        '<span class="pkgbar__label">' + esc(t("packagesWord")) + "</span>" +
        '<div class="pkgbar__list">';
      pkgs.forEach(function (p) {
        html += '<a class="pkgbar__link" href="#p-' + esc(p.id) + '"><span>' + esc(pick(p.name)) + "</span>" +
          "<i>" + esc(priceRange(p)) + "</i></a>";
      });
      html += "</div></div></nav>";
    }

    html += '<div class="wrap">';
    pkgs.forEach(function (pkg) {
      html += '<section class="pkg reveal" id="p-' + esc(pkg.id) + '">';
      html += '<div class="pkg__head"><h2 class="pkg__name">' + esc(pick(pkg.name)) + "</h2>" +
        '<span class="pkg__count">' + pad((pkg.items || []).length) + " " + esc(t("itemsWord")) + "</span>" +
        (priceRange(pkg) ? '<span class="pkg__range">' + esc(priceRange(pkg)) + "</span>" : "") +
        "</div>";
      if (pkg.note) html += '<p class="pkg__note">' + esc(pick(pkg.note)) + "</p>";
      html += '<div class="tiles stagger">';
      (pkg.items || []).forEach(function (it) {
        html += '<a class="tile" href="item.html?s=' + encodeURIComponent(s.id) + "&p=" + encodeURIComponent(pkg.id) + "&i=" + encodeURIComponent(it.id) + '">' +
          '<span class="tile__name">' + esc(pick(it.name)) + "</span>" +
          '<span class="tile__right"><span class="tile__price">' + esc(priceText(it.price)) + "</span>" +
          '<span class="tile__go" aria-hidden="true">←</span></span></a>';
      });
      html += "</div></section>";
    });

    html += '<section class="how reveal"><h2 class="block__h">' + esc(t("howTitle")) + '</h2><ol class="how__list">';
    html += '<li><span class="how__n">01</span><h3>' + esc(t("how1T")) + "</h3><p>" + esc(t("how1D")) + "</p></li>";
    html += '<li><span class="how__n">02</span><h3>' + esc(t("how2T")) + "</h3><p>" + esc(t("how2D")) + "</p></li>";
    html += '<li><span class="how__n">03</span><h3>' + esc(t("how3T")) + "</h3><p>" + esc(t("how3D")) + "</p></li>";
    html += "</ol></section>";

    html += '<section class="ctaband reveal"><h2>' + esc(t("ctaTitle")) + "</h2><p>" + esc(t("ctaText")) + "</p>" +
      '<a class="hero__cta" href="#payments"><span>' + esc(t("ctaBtn")) + "</span></a></section>";

    html += paymentsHtml();
    html += "</div>";
    view.innerHTML = html;
    document.title = pick(s.name);
    wirePkgBar(view);
  }

  function renderItem() {
    var view = document.getElementById("view");
    var s = byId(SECTIONS, param("s"));
    var pkg = s ? byId(s.packages, param("p")) : null;
    var it = pkg ? byId(pkg.items, param("i")) : null;
    if (!it) {
      view.innerHTML = '<div class="wrap page-head"><p class="empty">' + esc(t("notFound")) + ' <a href="index.html">' + esc(t("backHome")) + "</a></p></div>";
      return;
    }

    var pdfCount = (it.pdfs || []).length;
    var lecCount = (it.lectures || []).length;

    var aside = '<aside class="aside reveal"><div class="card">' +
      '<div class="card__label">' + esc(t("orderTitle")) + "</div>" +
      '<div class="card__price">' + esc(priceText(it.price)) + "</div>" +
      '<p class="card__hint">' + esc(t("orderHint")) + "</p>" +
      '<a class="btn" href="#files"><span class="btn__icon" aria-hidden="true">↓</span>' + esc(t("pdfs")) + "</a>" +
      '<ul class="card__list">' +
        "<li><span>" + esc(t("orderSection")) + "</span><b>" + esc(pick(s.name)) + "</b></li>" +
        "<li><span>" + esc(t("orderPackage")) + "</span><b>" + esc(pick(pkg.name)) + "</b></li>" +
        "<li><span>" + esc(t("orderFiles")) + "</span><b>" + pdfCount + "</b></li>" +
        "<li><span>" + esc(t("orderLectures")) + "</span><b>" + lecCount + "</b></li>" +
      "</ul></div></aside>";

    var main = '<div class="item__main">';
    main += '<div class="page-head"><a class="back" href="section.html?s=' + encodeURIComponent(s.id) + '">' + esc(pick(s.name)) + "</a>";
    main += '<h1 class="page-title">' + esc(pick(it.name)) + "</h1>";
    if (it.desc) main += '<p class="p-desc">' + esc(pick(it.desc)) + "</p>";
    if (it.note) main += '<p class="note">' + esc(pick(it.note)) + "</p>";
    main += "</div>";

    main += '<section class="block reveal" id="files"><h2 class="block__h">' + esc(t("pdfs")) + "</h2>";
    if (pdfCount) {
      main += '<div class="links">';
      it.pdfs.forEach(function (f) {
        main += '<a class="btn" href="' + esc(f.file) + '" download><span class="btn__icon" aria-hidden="true">↓</span>' + esc(pick(f.label) || f.file) + "</a>";
      });
      main += "</div>";
    } else {
      main += '<p class="empty">' + esc(t("noPdf")) + "</p>";
    }
    main += "</section>";

    main += '<section class="block reveal"><h2 class="block__h">' + esc(t("testimonials")) + "</h2>";
    main += (it.testimonials && it.testimonials.length) ? shotsHtml(it.testimonials, true) : '<p class="empty">' + esc(t("noTesti")) + "</p>";
    main += "</section>";

    main += '<section class="block reveal"><h2 class="block__h">' + esc(t("photos")) + "</h2>";
    main += (it.photos && it.photos.length) ? shotsHtml(it.photos, false) : '<p class="empty">' + esc(t("noPhotos")) + "</p>";
    main += "</section>";

    main += '<section class="block reveal"><h2 class="block__h">' + esc(t("lectures")) + "</h2>";
    if (lecCount) {
      main += '<div class="links">';
      it.lectures.forEach(function (v) {
        main += '<a class="lec" href="' + esc(v.url) + '" target="_blank" rel="noopener">' +
          '<span class="lec__play" aria-hidden="true">▶</span>' +
          '<span class="lec__body"><span class="lec__label">' + esc(pick(v.label) || v.url) + "</span>" +
          (pick(v.desc) ? '<span class="lec__desc">' + esc(pick(v.desc)) + "</span>" : "") +
          "</span></a>";
      });
      main += "</div>";
    } else {
      main += '<p class="empty">' + esc(t("noLectures")) + "</p>";
    }
    main += "</section></div>";

    view.innerHTML = '<div class="wrap"><div class="item">' + main + aside + "</div>" + paymentsHtml() + "</div>";
    document.title = pick(it.name);
  }

  function render() {
    var page = document.body.getAttribute("data-page");
    if (page === "section") renderSection();
    else if (page === "item") renderItem();
    else renderHome();
    renderFoot();
    wireMotion();
  }

  function wireMotion() {
    var els = document.querySelectorAll(".reveal, .stagger");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add("in");
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    for (var j = 0; j < els.length; j++) io.observe(els[j]);
    // anything already in view at load should animate immediately
    requestAnimationFrame(function () {
      for (var k = 0; k < els.length; k++) {
        var r = els[k].getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92) els[k].classList.add("in");
      }
    });
  }

  function wirePointer() {
    var cards = document.querySelectorAll(".stile");
    for (var i = 0; i < cards.length; i++) {
      (function (el) {
        el.addEventListener("pointermove", function (e) {
          var r = el.getBoundingClientRect();
          el.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
          el.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
        });
      })(cards[i]);
    }
    var orb = document.querySelector(".orb");
    if (!orb) return;
    var onScroll = function () {
      var y = Math.min(window.scrollY, 900);
      orb.style.setProperty("--py", (-y * 0.06).toFixed(1) + "px");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function wireProgress() {
    var bar = document.getElementById("prog");
    if (!bar) return;
    var upd = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? (window.scrollY / h) * 100 : 0;
      bar.style.width = p.toFixed(1) + "%";
    };
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    upd();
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
    wireProgress();
    wirePointer();
    if (isUnlocked()) showApp();
    else wireGate();
  });
})();
