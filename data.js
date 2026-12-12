/* ============================================================
   بيانات الكتالوج — كل حاجة بتتعدل من هنا وبس.

   passcode : الكود اللي بيفتح الموقع. غيّره لأي حاجة تحبها.
   sections : الأقسام الأربعة. كل قسم فيه packages،
              وكل باكدج فيه items.
   item     : الاسم + السعر + الوصف + الملفات + الصور + المحاضرات
   payments : طرق الدفع — label الاسم، type "pdf" أو "link"، url اللينك أو الملف

   ملاحظة: كل اللي تحت تجريبي (أسماء وأسعار وصور للتوضيح).
   ============================================================ */

window.CATALOG = {
  brand: { ar: "الكتالوج", en: "Catalog" },

  passcode: "2468",

  demoNote: {
    ar: "نسخة تجريبية — الأسماء والأسعار والصور والمحاضرات كلها للتوضيح فقط.",
    en: "Demo build — names, prices, photos and lectures are placeholders only."
  },

  sections: [
    {
      id: "electrical",
      name: { ar: "كهرباء", en: "Electrical" },
      packages: [
      {
        id: "full-electrical",
        name: { ar: "باكدج الكهرباء الشاملة", en: "Full electrical package" },
        items: [
        {
          id: "lighting",
          name: { ar: "لايتنج", en: "Lighting" },
          price: 1200,
          desc: { ar: "توريد وتركيب وحدات الإضاءة الداخلية والخارجية.", en: "Supply and install indoor and outdoor lighting." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-02.svg", "testi-03.svg"],
          photos: ["demo-03.svg", "demo-04.svg", "demo-05.svg", "demo-06.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        },
        {
          id: "power",
          name: { ar: "باور", en: "Power" },
          price: 1500,
          desc: { ar: "لوحات ومآخذ وكابلات التغذية.", en: "Panels, sockets and feeder cables." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-03.svg", "testi-01.svg"],
          photos: ["demo-05.svg", "demo-06.svg", "demo-07.svg", "demo-08.svg", "demo-09.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        },
        {
          label: { ar: "محاضرة تفصيلية", en: "Detailed lecture" },
          desc: { ar: "شرح أعمق بالتفاصيل.", en: "A deeper pass with the details." },
          url: "https://example.com/lecture-2"
        }
          ]
        },
        {
          id: "boards",
          name: { ar: "لوحات توزيع", en: "Distribution boards" },
          price: 900,
          desc: { ar: "لوحات توزيع رئيسية وفرعية.", en: "Main and sub distribution boards." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف التفاصيل", en: "Details sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-01.svg", "testi-02.svg"],
          photos: ["demo-07.svg", "demo-08.svg", "demo-09.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        },
        {
          id: "earthing",
          name: { ar: "تأريض", en: "Earthing" },
          price: 700,
          desc: { ar: "شبكة تأريض واختبار المقاومة.", en: "Earthing network and resistance testing." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-02.svg", "testi-03.svg"],
          photos: ["demo-09.svg", "demo-10.svg", "demo-11.svg", "demo-12.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        },
        {
          label: { ar: "محاضرة تفصيلية", en: "Detailed lecture" },
          desc: { ar: "شرح أعمق بالتفاصيل.", en: "A deeper pass with the details." },
          url: "https://example.com/lecture-2"
        }
          ]
        }
        ]
      },
      {
        id: "technical-office",
        name: { ar: "مكتب فني", en: "Technical office" },
        items: [
        {
          id: "panel-review",
          name: { ar: "مراجعة لوحات", en: "Panel review" },
          price: 2000,
          desc: { ar: "مراجعة لوحات الكهرباء قبل التنفيذ.", en: "Review of electrical panels before execution." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-03.svg", "testi-01.svg"],
          photos: ["demo-11.svg", "demo-12.svg", "photo-a.svg", "photo-b.svg", "demo-01.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        },
        {
          id: "qty-takeoff",
          name: { ar: "حصر كميات", en: "Quantity take-off" },
          price: 1800,
          desc: { ar: "حصر كميات الكهرباء من المخططات.", en: "Electrical quantity take-off from drawings." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف التفاصيل", en: "Details sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-01.svg", "testi-02.svg"],
          photos: ["photo-a.svg", "photo-b.svg", "demo-01.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        },
        {
          label: { ar: "محاضرة تفصيلية", en: "Detailed lecture" },
          desc: { ar: "شرح أعمق بالتفاصيل.", en: "A deeper pass with the details." },
          url: "https://example.com/lecture-2"
        }
          ]
        }
        ]
      }
      ]
    },
    {
      id: "mechanical",
      name: { ar: "ميكانيكا", en: "Mechanical" },
      packages: [
      {
        id: "hvac",
        name: { ar: "باكدج التكييف", en: "HVAC package" },
        items: [
        {
          id: "central-ac",
          name: { ar: "تكييف مركزي", en: "Central AC" },
          price: 3500,
          desc: { ar: "وحدات تكييف مركزي وشبكة مواسير.", en: "Central AC units and pipe network." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-02.svg", "testi-03.svg"],
          photos: ["demo-01.svg", "demo-02.svg", "demo-03.svg", "demo-04.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        },
        {
          id: "ducting",
          name: { ar: "دكتات", en: "Ducting" },
          price: 2200,
          desc: { ar: "تصنيع وتركيب الدكتات والعزل.", en: "Duct fabrication, installation and insulation." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-03.svg", "testi-01.svg"],
          photos: ["demo-03.svg", "demo-04.svg", "demo-05.svg", "demo-06.svg", "demo-07.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        },
        {
          label: { ar: "محاضرة تفصيلية", en: "Detailed lecture" },
          desc: { ar: "شرح أعمق بالتفاصيل.", en: "A deeper pass with the details." },
          url: "https://example.com/lecture-2"
        }
          ]
        }
        ]
      },
      {
        id: "plumbing",
        name: { ar: "باكدج السباكة", en: "Plumbing package" },
        items: [
        {
          id: "supply-drain",
          name: { ar: "تغذية وصرف", en: "Supply and drainage" },
          price: 2600,
          desc: { ar: "شبكات التغذية والصرف الداخلية.", en: "Internal supply and drainage networks." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف التفاصيل", en: "Details sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-01.svg", "testi-02.svg"],
          photos: ["demo-05.svg", "demo-06.svg", "demo-07.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        },
        {
          id: "pumps",
          name: { ar: "مضخات", en: "Pumps" },
          price: 1900,
          desc: { ar: "مضخات رفع واختبار تشغيل.", en: "Booster pumps and commissioning test." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-02.svg", "testi-03.svg"],
          photos: ["demo-07.svg", "demo-08.svg", "demo-09.svg", "demo-10.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        },
        {
          label: { ar: "محاضرة تفصيلية", en: "Detailed lecture" },
          desc: { ar: "شرح أعمق بالتفاصيل.", en: "A deeper pass with the details." },
          url: "https://example.com/lecture-2"
        }
          ]
        }
        ]
      },
      {
        id: "mech-office",
        name: { ar: "مكتب فني ميكانيكا", en: "Mechanical technical office" },
        items: [
        {
          id: "shop-drawings",
          name: { ar: "شوب دروينج", en: "Shop drawings" },
          price: 2400,
          desc: { ar: "مخططات تنفيذية لأعمال الميكانيكا.", en: "Mechanical shop drawings." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-03.svg", "testi-01.svg"],
          photos: ["demo-09.svg", "demo-10.svg", "demo-11.svg", "demo-12.svg", "photo-a.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        }
        ]
      }
      ]
    },
    {
      id: "civil",
      name: { ar: "مدني", en: "Civil" },
      packages: [
      {
        id: "concrete",
        name: { ar: "باكدج الخرسانة", en: "Concrete package" },
        items: [
        {
          id: "concrete-works",
          name: { ar: "أعمال خرسانية", en: "Concrete works" },
          price: 4200,
          desc: { ar: "شدات وصب ومعالجة الخرسانة.", en: "Formwork, pouring and curing." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف التفاصيل", en: "Details sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-01.svg", "testi-02.svg"],
          photos: ["demo-11.svg", "demo-12.svg", "photo-a.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        },
        {
          label: { ar: "محاضرة تفصيلية", en: "Detailed lecture" },
          desc: { ar: "شرح أعمق بالتفاصيل.", en: "A deeper pass with the details." },
          url: "https://example.com/lecture-2"
        }
          ]
        },
        {
          id: "steel-formwork",
          name: { ar: "حدادة ونجارة", en: "Steel and formwork" },
          price: 3100,
          desc: { ar: "حدادة تسليح ونجارة مسلحة.", en: "Rebar and formwork carpentry." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-02.svg", "testi-03.svg"],
          photos: ["photo-a.svg", "photo-b.svg", "demo-01.svg", "demo-02.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        }
        ]
      },
      {
        id: "finishing",
        name: { ar: "باكدج التشطيبات", en: "Finishing package" },
        items: [
        {
          id: "plaster-paint",
          name: { ar: "محارة ودهانات", en: "Plaster and paint" },
          price: 2800,
          desc: { ar: "محارة ودهانات داخلية.", en: "Internal plaster and paint." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-03.svg", "testi-01.svg"],
          photos: ["demo-01.svg", "demo-02.svg", "demo-03.svg", "demo-04.svg", "demo-05.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        },
        {
          label: { ar: "محاضرة تفصيلية", en: "Detailed lecture" },
          desc: { ar: "شرح أعمق بالتفاصيل.", en: "A deeper pass with the details." },
          url: "https://example.com/lecture-2"
        }
          ]
        },
        {
          id: "tiling",
          name: { ar: "بلاط وأرضيات", en: "Tiling and floors" },
          price: 3300,
          desc: { ar: "تركيب بلاط وأرضيات.", en: "Tiling and floor installation." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف التفاصيل", en: "Details sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-01.svg", "testi-02.svg"],
          photos: ["demo-03.svg", "demo-04.svg", "demo-05.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        }
        ]
      },
      {
        id: "qs",
        name: { ar: "حصر كميات", en: "Quantity survey" },
        items: [
        {
          id: "civil-takeoff",
          name: { ar: "حصر كميات مدني", en: "Civil take-off" },
          price: 1500,
          desc: { ar: "حصر كميات الأعمال المدنية.", en: "Civil works quantity take-off." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-02.svg", "testi-03.svg"],
          photos: ["demo-05.svg", "demo-06.svg", "demo-07.svg", "demo-08.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        },
        {
          label: { ar: "محاضرة تفصيلية", en: "Detailed lecture" },
          desc: { ar: "شرح أعمق بالتفاصيل.", en: "A deeper pass with the details." },
          url: "https://example.com/lecture-2"
        }
          ]
        }
        ]
      }
      ]
    },
    {
      id: "architectural",
      name: { ar: "معماري", en: "Architectural" },
      packages: [
      {
        id: "design",
        name: { ar: "باكدج التصميم", en: "Design package" },
        items: [
        {
          id: "arch-design",
          name: { ar: "تصميم معماري", en: "Architectural design" },
          price: 5000,
          desc: { ar: "تصميم معماري كامل للمشروع.", en: "Full architectural design for the project." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-03.svg", "testi-01.svg"],
          photos: ["demo-07.svg", "demo-08.svg", "demo-09.svg", "demo-10.svg", "demo-11.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        },
        {
          id: "facades",
          name: { ar: "واجهات", en: "Facades" },
          price: 3800,
          desc: { ar: "تصميم واجهات ومواد التشطيب.", en: "Facade design and finishing materials." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف التفاصيل", en: "Details sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-01.svg", "testi-02.svg"],
          photos: ["demo-09.svg", "demo-10.svg", "demo-11.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        },
        {
          label: { ar: "محاضرة تفصيلية", en: "Detailed lecture" },
          desc: { ar: "شرح أعمق بالتفاصيل.", en: "A deeper pass with the details." },
          url: "https://example.com/lecture-2"
        }
          ]
        }
        ]
      },
      {
        id: "execution",
        name: { ar: "باكدج التنفيذ", en: "Execution package" },
        items: [
        {
          id: "working-drawings",
          name: { ar: "مخططات تنفيذية", en: "Working drawings" },
          price: 3000,
          desc: { ar: "مخططات تنفيذية للمعماري.", en: "Architectural working drawings." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-02.svg", "testi-03.svg"],
          photos: ["demo-11.svg", "demo-12.svg", "photo-a.svg", "photo-b.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        },
        {
          id: "details",
          name: { ar: "تفاصيل معمارية", en: "Architectural details" },
          price: 2100,
          desc: { ar: "تفاصيل تنفيذ للعناصر المعمارية.", en: "Execution details for architectural elements." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-03.svg", "testi-01.svg"],
          photos: ["photo-a.svg", "photo-b.svg", "demo-01.svg", "demo-02.svg", "demo-03.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        },
        {
          label: { ar: "محاضرة تفصيلية", en: "Detailed lecture" },
          desc: { ar: "شرح أعمق بالتفاصيل.", en: "A deeper pass with the details." },
          url: "https://example.com/lecture-2"
        }
          ]
        }
        ]
      },
      {
        id: "arch-office",
        name: { ar: "مكتب فني معماري", en: "Architectural technical office" },
        items: [
        {
          id: "drawing-review",
          name: { ar: "مراجعة مخططات", en: "Drawing review" },
          price: 1600,
          desc: { ar: "مراجعة مخططات المعماري قبل التنفيذ.", en: "Review of architectural drawings before execution." },
          pdfs: [
        { label: { ar: "ملف المواصفات", en: "Spec sheet" }, file: "sample-spec.pdf" },
        { label: { ar: "ملف التفاصيل", en: "Details sheet" }, file: "sample-spec.pdf" }
          ],
          testimonials: ["testi-01.svg", "testi-02.svg"],
          photos: ["demo-01.svg", "demo-02.svg", "demo-03.svg"],
          lectures: [
        {
          label: { ar: "محاضرة تعريفية", en: "Intro lecture" },
          desc: { ar: "شرح مختصر للمحتوى.", en: "A short walkthrough of the content." },
          url: "https://example.com/lecture"
        }
          ]
        }
        ]
      }
      ]
    }
  ],

  payments: {
    title: { ar: "طرق الدفع", en: "Payment methods" },
    methods: [
      { label: { ar: "تفاصيل التحويل البنكي (مثال)", en: "Bank transfer details (demo)" }, type: "pdf", url: "sample-spec.pdf" },
      { label: { ar: "لينك دفع أونلاين (مثال)", en: "Online payment link (demo)" }, type: "link", url: "https://example.com/pay" },
      { label: { ar: "فودافون كاش — 01000000000 (مثال)", en: "Vodafone Cash — 01000000000 (demo)" }, type: "pdf", url: "sample-spec.pdf" }
    ]
  }
};
