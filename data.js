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
   ============================================================ */

window.CATALOG = {
  brand: { ar: "الكتالوج", en: "Catalog" },

  /* لو عايز يظهر رقم واتساب في آخر الصفحة: حط الرقم بكود الدولة بدون + */
  contact: { whatsapp: "" },

  products: [
    {
      id: "sample-product",
      name: { ar: "منتج تجريبي", en: "Sample product" },
      desc: {
        ar: "ده منتج تجريبي عشان تشوف شكل الصفحة. هيتم استبداله بأول منتج حقيقي.",
        en: "A demo product so you can see the page layout. It will be replaced by your first real product."
      },
      note: {
        ar: "منتج تجريبي — للتوضيح فقط. امسحه أول ما تضيف منتجاتك.",
        en: "Demo product — for illustration only. Delete it once you add your own."
      },
      cover: "placeholder.svg",
      photos: ["placeholder.svg", "placeholder.svg", "placeholder.svg"],
      pdfs: [
        { label: { ar: "ملف المواصفات (مثال)", en: "Spec sheet (example)" }, file: "sample-spec.pdf" }
      ],
      videos: [
        {
          label: { ar: "فيديو المنتج (مثال)", en: "Product video (example)" },
          desc: {
            ar: "سطر وصف قصير للفيديو — بيظهر تحت الاسم.",
            en: "A short line describing the video — shown under its name."
          },
          url: "https://example.com/video"
        }
      ]
    }
  ]
};
