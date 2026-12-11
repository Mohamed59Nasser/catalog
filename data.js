/* ============================================================
   بيانات الكتالوج — كل حاجة بتتعدل من هنا وبس.
   عشان تضيف منتج: انسخ أي منتج من اللي تحت وغيّر القيم.

   id       : اسم قصير بالإنجليزي بدون مسافات (بيظهر في لينك المنتج)
   name     : اسم المنتج   (ar عربي / en إنجليزي)
   desc     : وصف قصير     (اختياري)
   note     : تنبيه يظهر فوق صور المنتج (اختياري)
   cover    : صورة الغلاف
   photos   : صور المنتج (أول صورة هي اللي بتظهر كبيرة)
   pdfs     : ملفات للتحميل — label اسم الملف و file مسار الملف
              (مثال لمسار جوه فولدر: "files/اسم-المنتج/spec.pdf")
   videos   : لينكات فيديو — label اسم الفيديو، desc سطر وصف (اختياري)،
              و url اللينك (يوتيوب غير معلن أو لينك جوجل درايف)

   المنتجات اللي تحت كلها تجريبية (demo-01 … demo-12) عشان تشوف شكل
   الموقع لما يبقى فيه منتجات كتير. امسحها كلها وأضف منتجاتك الحقيقية.
   ============================================================ */

window.CATALOG = {
  brand: { ar: "الكتالوج", en: "Catalog" },

  /* لو عايز يظهر رقم واتساب في آخر الصفحة: حط الرقم بكود الدولة بدون + */
  contact: { whatsapp: "" },

  products: [
    {
      id: "demo-01",
      name: { ar: "كرسي مكتب — موديل A1", en: "Office chair — model A1" },
      desc: { ar: "كرسي دوار بظهر قماشي ومسند يد.", en: "Swivel chair with a fabric back and armrests." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-01.svg",
      photos: ["img/demo-01.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف الأبعاد", en: "Dimensions" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-02",
      name: { ar: "طاولة قهوة — موديل B2", en: "Coffee table — model B2" },
      desc: { ar: "طاولة خشب بمستوى واحد وأرجل معدنية.", en: "Wood table with one shelf and metal legs." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-02.svg",
      photos: ["img/demo-02.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-03",
      name: { ar: "لمبة مكتب LED — موديل C3", en: "LED desk lamp — model C3" },
      desc: { ar: "لمبة بتتظبط وثلاث درجات إضاءة.", en: "Adjustable lamp with three brightness levels." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-03.svg",
      photos: ["img/demo-03.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف الأبعاد", en: "Dimensions" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        },
        {
          label: { ar: "فيديو التفاصيل", en: "Detail video" },
          desc: { ar: "لقطات قريبة للخامات والتفاصيل.", en: "Close-up shots of the materials and details." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-04",
      name: { ar: "رف حائط — موديل D4", en: "Wall shelf — model D4" },
      desc: { ar: "رف خشبي بمقاسين مع مسامير تثبيت.", en: "Wooden shelf in two sizes with mounting screws." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-04.svg",
      photos: ["img/demo-04.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-05",
      name: { ar: "سجادة — موديل E5", en: "Rug — model E5" },
      desc: { ar: "سجادة بمقاسات مختلفة وخامة ناعمة.", en: "Rug in several sizes with a soft pile." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-05.svg",
      photos: ["img/demo-05.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف الأبعاد", en: "Dimensions" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-06",
      name: { ar: "مرآة دائرية — موديل F6", en: "Round mirror — model F6" },
      desc: { ar: "مرآة بإطار معدني رفيع.", en: "Mirror with a slim metal frame." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-06.svg",
      photos: ["img/demo-06.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        },
        {
          label: { ar: "فيديو التفاصيل", en: "Detail video" },
          desc: { ar: "لقطات قريبة للخامات والتفاصيل.", en: "Close-up shots of the materials and details." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-07",
      name: { ar: "مكتب دراسة — موديل G7", en: "Study desk — model G7" },
      desc: { ar: "مكتب بدرج جانبي ورف تحت المكتب.", en: "Desk with a side drawer and a shelf underneath." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-07.svg",
      photos: ["img/demo-07.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف الأبعاد", en: "Dimensions" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-08",
      name: { ar: "كرسي بلاستيك — موديل H8", en: "Plastic chair — model H8" },
      desc: { ar: "كرسي بلاستيك خفيف سهل النقل.", en: "Light plastic chair that is easy to move." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-08.svg",
      photos: ["img/demo-08.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-09",
      name: { ar: "ستاند موبايل — موديل J9", en: "Phone stand — model J9" },
      desc: { ar: "ستاند معدني بيتظبط على أكتر من زاوية.", en: "Metal stand that adjusts to several angles." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-09.svg",
      photos: ["img/demo-09.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف الأبعاد", en: "Dimensions" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        },
        {
          label: { ar: "فيديو التفاصيل", en: "Detail video" },
          desc: { ar: "لقطات قريبة للخامات والتفاصيل.", en: "Close-up shots of the materials and details." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-10",
      name: { ar: "صندوق تخزين — موديل K10", en: "Storage box — model K10" },
      desc: { ar: "صندوق بغطاء متوفر بمقاسين.", en: "Box with a lid, available in two sizes." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-10.svg",
      photos: ["img/demo-10.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-11",
      name: { ar: "مروحة مكتب — موديل L11", en: "Desk fan — model L11" },
      desc: { ar: "مروحة مكتب بثلاث سرعات.", en: "Desk fan with three speeds." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-11.svg",
      photos: ["img/demo-11.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف الأبعاد", en: "Dimensions" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        }
      ]
    },
    {
      id: "demo-12",
      name: { ar: "طقم أدراج — موديل M12", en: "Drawer set — model M12" },
      desc: { ar: "طقم أدراج بيتجمع فوق بعضه.", en: "Stackable drawer set." },
      note: { ar: "منتج تجريبي — للتوضيح فقط، مش منتج حقيقي.", en: "Demo product — for illustration only, not a real product." },
      cover: "img/demo-12.svg",
      photos: ["img/demo-12.svg", "img/photo-a.svg", "img/photo-b.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج", en: "Product video" },
          desc: { ar: "فيديو قصير يوضح المنتج من أكتر من زاوية.", en: "A short clip showing the product from a few angles." },
          url: "https://example.com/video"
        },
        {
          label: { ar: "فيديو التفاصيل", en: "Detail video" },
          desc: { ar: "لقطات قريبة للخامات والتفاصيل.", en: "Close-up shots of the materials and details." },
          url: "https://example.com/video"
        }
      ]
    }
  ]
};
