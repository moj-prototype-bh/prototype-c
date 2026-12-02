/* =====================================================================
   app.js — منطق بوابة معهد الدراسات القضائية والقانونية (نموذج أولي)
   تطبيق صفحة واحدة (SPA) يعمل بالكامل في المتصفح دون خادم:
   - توجيه بالروابط (#home, #programs, ...) يعمل على GitHub Pages مباشرة.
   - محاكاة الدخول الموحد eKey 2.0، التسجيل والترشح، السداد الإلكتروني،
     متابعة الطلبات والإشعارات، الشهادات والتحقق منها، والمساعد الرقمي.
   - الحالة تُحفظ في localStorage (إن توفر) لأغراض العرض فقط.
   ===================================================================== */
(function () {
  "use strict";

  var D = window.PORTAL_DATA;
  var STORE_KEY = "jsli_portal_state_v1";
  var DEMO_OTP = "123456";

  /* ------------------------------------------------------------------
     1) النصوص الثنائية اللغة (عربي / إنجليزي)
     ------------------------------------------------------------------ */
  var I18N = {
    ar: {
      skip: "تخطَّ إلى المحتوى الرئيسي", protoTag: "نموذج أولي · شعارات مؤقتة وبيانات افتراضية",
      homeAria: "الصفحة الرئيسية", instAlt: "INSTITUTE OF JUDICIAL & LEGAL STUDIES", kingdomAlt: "KINGDOM OF BAHRAIN", instName: "معهد الدراسات القضائية والقانونية", kingdom: "مملكة البحرين",
      submenu: "القائمة الفرعية", menu: "القائمة الكاملة", mainNav: "التنقل الرئيسي", search: "البحث", close: "إغلاق",
      "nav.home": "الرئيسية", "nav.about": "عن المعهد", "nav.programs": "البرامج والخطة السنوية", "nav.services": "الخدمات الإلكترونية",
      "nav.library": "المكتبة والإصدارات", "nav.news": "المركز الإعلامي", "nav.contact": "تواصل معنا",
      searchLabel: "ابحث في البوابة", searchPh: "ابحث في البرامج والخدمات والإصدارات والأخبار...", searchGo: "بحث",
      searchHint: "تظهر النتائج فوراً أثناء الكتابة. اضغط Enter لعرض كل النتائج.",
      a11y: "أدوات إمكانية الوصول", fontSize: "حجم الخط", fontDown: "تصغير الخط", fontReset: "الحجم الافتراضي", fontUp: "تكبير الخط",
      contrast: "التباين العالي", underline: "تمييز الروابط", stopMotion: "إيقاف الحركة والعرض التلقائي",
      wcagNote: "صُممت البوابة وفق إرشادات WCAG 2.1 (المستوى AA): تباين ألوان كافٍ، تنقل كامل بلوحة المفاتيح، ونصوص بديلة.",
      social: "حسابات التواصل الاجتماعي", toTop: "العودة إلى الأعلى",
      "f.quick": "روابط سريعة", "f.plan": "الخطة التدريبية السنوية", "f.register": "التسجيل والترشح", "f.pay": "سداد الرسوم",
      "f.requests": "متابعة طلباتي", "f.verify": "التحقق من الشهادات", "f.sitemap": "خريطة الموقع", "f.hours": "ساعات العمل والدعم",
      "f.related": "جهات ذات صلة", "f.copy": "© 2026 معهد الدراسات القضائية والقانونية — نموذج أولي غير رسمي لأغراض العرض",
      "f.a11yStmt": "بيان إمكانية الوصول", "f.updated": "آخر تحديث: 2 ديسمبر 2026",
      ekey: "الدخول بالمفتاح الإلكتروني", ekeyShort: "دخول eKey", notifications: "الإشعارات", markAll: "تعليم الكل كمقروء",
      noNotif: "لا توجد إشعارات.", myRequests: "طلباتي", myCerts: "شهاداتي وإفاداتي", payFees: "سداد الرسوم", logout: "تسجيل الخروج",
      hello: "مرحباً", viewAll: "عرض الكل",
      // الرئيسية
      "strip.laws": "القوانين والتشريعات", "strip.events": "أجندة الفعاليات", "strip.eservices": "الخدمات الإلكترونية",
      "strip.library": "المكتبة الرقمية", "strip.verify": "التحقق من الشهادات", "strip.contact": "تواصل معنا",
      prev: "السابق", next: "التالي", pause: "إيقاف العرض", play: "تشغيل العرض", slide: "الشريحة",
      progTitle: "برامج التأهيل والتدريب", progSub: "اختر الفئة للاطلاع على برامجها في الخطة السنوية 2027",
      programsWord: "برامج", programsCount: "عدد البرامج",
      "grp.judiciary": "أعضاء السلطة القضائية", "grp.community": "القانونيين والمجتمع", "grp.officers": "الضبطية القضائية",
      "grpd.judiciary": "القضاة · أعضاء النيابة العامة · المرشحون", "grpd.community": "المحامون · المتدربون · الجهات الحكومية · الجمهور", "grpd.officers": "مأمورو الضبط القضائي · المفتشون",
      upcoming: "البرامج القادمة في الخطة السنوية", allAud: "كل الفئات", type: "نوع البرنامج", allTypes: "كل الأنواع", fullPlan: "عرض الخطة السنوية كاملة",
      eservTitle: "الخدمات الإلكترونية", eservSub: "بوابة ذاتية الخدمة متاحة على مدار الساعة للاستعلام والتسجيل والسداد وتحميل الشهادات",
      allServices: "كل الخدمات الإلكترونية", availNow: "جميع الخدمات متاحة الآن",
      aboutTitle: "عن المعهد ودوره", aboutLead: "جهة وطنية تُعنى بإعداد وتأهيل أعضاء السلطة القضائية والعاملين في الحقل القانوني، وإجراء البحوث، ونشر الثقافة القانونية في المجتمع البحريني.",
      vision: "الرؤية", mission: "الرسالة", moreAbout: "تعرّف على المعهد", statsNote: "أرقام توضيحية لأغراض النموذج الأولي.",
      pubsTitle: "إصدارات المعهد", allPubs: "المكتبة الرقمية", pages: "صفحة",
      newsTitle: "الأخبار والفعاليات", allNews: "المركز الإعلامي", kindNews: "خبر", kindEvent: "فعالية عامة",
      // البرامج
      programsHead: "البرامج التدريبية والخطة السنوية 2027", programsLead: "تصفح برامج التأهيل والتدريب القضائي والقانوني، واطلع على تفاصيل كل برنامج وشروطه ورسومه، ثم سجّل إلكترونياً.",
      fSearch: "ابحث باسم البرنامج أو رمزه", audience: "الفئة المستهدفة", mode: "طريقة الانعقاد", allModes: "الكل", month: "الشهر", allMonths: "كل الأشهر",
      feeF: "الرسوم", feeAll: "الكل", feeFree: "بدون رسوم", feePaid: "برسوم", reset: "إعادة الضبط",
      vCards: "بطاقات", vTable: "جدول", vCal: "تقويم", results: "نتيجة", noResults: "لا توجد برامج مطابقة. جرّب تغيير الفلاتر.",
      code: "الرمز", start: "البدء", end: "الانتهاء", duration: "المدة", location: "المكان", fee: "الرسوم", seatsLeft: "المقاعد المتبقية",
      of: "من", free: "بدون رسوم", register: "سجّل الآن", nominate: "ترشيح مؤسسي", details: "التفاصيل", objectives: "الأهداف",
      axes: "المحاور", conditions: "الشروط", program: "البرنامج", copyLink: "نسخ الرابط", calendarOf: "تقويم الخطة 2027",
      legendProg: "دبلوم / برنامج / ورشة", legendExam: "اختبار", legendAw: "محاضرة توعوية", thisMonth: "الشهر الحالي",
      // تسجيل الدخول
      loginTitle: "الدخول الموحد عبر المفتاح الإلكتروني", loginSub: "eKey 2.0 — الهوية الرقمية الوطنية لمملكة البحرين (محاكاة)",
      cpr: "الرقم الشخصي (CPR)", password: "كلمة المرور", loginBtn: "دخول", quickLogin: "دخول تجريبي سريع",
      loginDemo: "للتجربة: الرقم الشخصي 900512345 وأي كلمة مرور، أو اضغط «دخول تجريبي سريع».",
      ekeyWait: "أرسلنا طلب موافقة إلى تطبيق المفتاح الإلكتروني على هاتفك. يرجى الموافقة لإتمام الدخول...",
      cprErr: "أدخل رقماً شخصياً صحيحاً من 9 أرقام.", passErr: "أدخل كلمة المرور.",
      welcome: "تم تسجيل الدخول بنجاح. مرحباً", loggedOut: "تم تسجيل الخروج.",
      needLogin: "هذه الخدمة تتطلب تسجيل الدخول", needLoginP: "سجّل الدخول عبر المفتاح الإلكتروني eKey لتعبئة بياناتك تلقائياً ومتابعة طلباتك بأمان.",
      // التسجيل
      regHead: "التسجيل والترشح الإلكتروني للبرامج", regLead: "قدّم طلبك فردياً أو رشّح موظفي جهتك، وأرفق المستندات المطلوبة، واحصل على رقم مرجعي فوري.",
      tabInd: "تقديم فردي", tabInst: "ترشيح مؤسسي", selectProgram: "اختر البرنامج", fullName: "الاسم الكامل", email: "البريد الإلكتروني",
      mobile: "رقم الهاتف النقال", employer: "جهة العمل", jobTitle: "المسمى الوظيفي", qualification: "المؤهل العلمي",
      q1: "بكالوريوس حقوق", q2: "ماجستير", q3: "دكتوراه", q4: "دبلوم", q5: "أخرى", notes: "ملاحظات إضافية (اختياري)",
      attachments: "المرفقات", attachHint: "اسحب الملفات هنا أو اضغط للاختيار — PDF أو JPG أو PNG، بحد أقصى 5 ميجابايت للملف.",
      attachReq: "أرفق مستنداً واحداً على الأقل (نسخة الهوية الذكية أو المؤهل).", letterReq: "أرفق خطاب الترشيح الرسمي.",
      declare: "أقر بصحة البيانات والمستندات المرفقة، وأوافق على شروط التسجيل وسياسة الاسترداد.", declareErr: "يجب الموافقة على الإقرار.",
      submit: "إرسال الطلب", required: "هذا الحقل مطلوب.", emailErr: "أدخل بريداً إلكترونياً صحيحاً.", mobileErr: "أدخل رقماً بحرينياً من 8 أرقام يبدأ بـ 3 أو 6 أو 1.",
      entity: "اسم الجهة", entityType: "نوع الجهة", et1: "محكمة / المجلس الأعلى للقضاء", et2: "النيابة العامة", et3: "وزارة / جهة حكومية", et4: "مكتب محاماة", et5: "أخرى",
      coordinator: "اسم منسق التدريب", coordEmail: "بريد المنسق", nominees: "المرشحون", addNominee: "إضافة مرشح", remove: "حذف",
      nomineeName: "اسم المرشح", nomineeCpr: "الرقم الشخصي", nominationLetter: "خطاب الترشيح الرسمي",
      sentTitle: "تم إرسال طلبك بنجاح", refNo: "الرقم المرجعي", sentP: "طلبك الآن «قيد المراجعة». سيصلك إشعار عند صدور قرار المعهد، وإذا كان للبرنامج رسوم ستتمكن من السداد إلكترونياً بعد القبول.",
      sentAw: "تم تأكيد تسجيلك فوراً في المحاضرة التوعوية، وسيصلك رابط الحضور قبل الموعد.",
      trackNow: "متابعة طلباتي", newReq: "طلب جديد", copied: "تم النسخ", copy: "نسخ", fileTooBig: "الملف أكبر من 5 ميجابايت", fileType: "نوع الملف غير مدعوم",
      feeNote: "الرسوم المستحقة بعد القبول", seatsWarn: "تنبيه: المقاعد المتبقية محدودة",
      // الطلبات
      reqHead: "متابعة الطلبات والإشعارات", reqLead: "لوحة واحدة لكل طلباتك: حالة الطلب، المدفوعات، الإيصالات، والشهادات.",
      "s.review": "قيد المراجعة", "s.accepted": "مقبول", "s.pending_payment": "بانتظار الدفع", "s.completed": "مكتمل", "s.cancelled": "ملغى",
      all: "الكل", submitted: "تاريخ التقديم", kind: "نوع الطلب", kInd: "فردي", kInst: "ترشيح مؤسسي", amount: "المبلغ",
      payNow: "ادفع الآن", viewReceipt: "عرض الإيصال", viewCert: "عرض الشهادة", letter: "إفادة مشاركة", simulate: "محاكاة قرار المعهد (للعرض)",
      cancelReq: "إلغاء الطلب", confirmCancel: "تأكيد الإلغاء؟", cancelled: "تم إلغاء الطلب.", noReqs: "لا توجد طلبات بعد.",
      notifCenter: "مركز الإشعارات", decided: "تم تحديث حالة الطلب", needsAction: "يتطلب إجراءً منك",
      // السداد
      payHead: "سداد رسوم البرامج والاختبارات", payLead: "سداد آمن عبر منظومة الدفع الوطنية في مملكة البحرين مع إصدار إيصال رقمي فوري.",
      step1: "اختيار الطلب", step2: "وسيلة الدفع", step3: "التحقق", step4: "الإيصال",
      payable: "الطلبات المستحقة السداد", nothingDue: "لا توجد مبالغ مستحقة حالياً. ستظهر هنا الطلبات المقبولة التي تتطلب سداد رسوم.",
      guestPay: "السداد بالرقم المرجعي", guestPayP: "إذا كنت لا تملك مفتاحاً إلكترونياً، أدخل الرقم المرجعي ورقمك الشخصي.", find: "استعلام",
      chooseMethod: "اختر وسيلة الدفع", mBenefitPay: "BenefitPay", mBenefitPayD: "المحفظة الرقمية عبر رمز QR", mDebit: "بطاقة الخصم (بنفت)", mDebitD: "بوابة الدفع الإلكتروني BENEFIT",
      mCredit: "بطاقة ائتمانية", mCreditD: "Visa / Mastercard", mSadad: "سداد", mSadadD: "رقم فاتورة للسداد عبر أجهزة وقنوات سداد",
      cardNo: "رقم البطاقة", cardName: "الاسم على البطاقة", expiry: "تاريخ الانتهاء (MM/YY)", cvv: "رمز التحقق CVV",
      cardErr: "أدخل رقم بطاقة صحيحاً من 16 رقماً.", expErr: "تاريخ انتهاء غير صالح.", cvvErr: "أدخل 3 أرقام.",
      scanQr: "امسح الرمز بتطبيق BenefitPay أو تطبيق بنكك، ثم اضغط «تأكيد الدفع».", confirmPay: "تأكيد الدفع",
      sadadBill: "رقم فاتورة سداد", sadadP: "استخدم هذا الرقم للسداد عبر أجهزة سداد أو تطبيقات البنوك المشاركة خلال 48 ساعة.", sadadSim: "محاكاة السداد عبر سداد",
      continue: "متابعة", back: "رجوع", otpTitle: "التحقق من العملية", otpP: "أرسل البنك رمز تحقق لمرة واحدة إلى هاتفك المسجل.", otp: "رمز التحقق (OTP)", otpErr: "رمز التحقق غير صحيح.",
      otpDemo: "للتجربة استخدم الرمز 123456", processing: "جارٍ معالجة الدفع بأمان...", paidOk: "تمت عملية الدفع بنجاح",
      summary: "ملخص الدفع", item: "البند", serviceFee: "رسوم الخدمة", total: "الإجمالي", secure: "اتصال مشفر · لا يحتفظ المعهد ببيانات بطاقتك",
      receipt: "إيصال سداد إلكتروني", receiptNo: "رقم الإيصال", txn: "رقم العملية", date: "التاريخ", payer: "الدافع", method: "وسيلة الدفع", paid: "مدفوع",
      print: "طباعة / حفظ PDF", toRequests: "الذهاب إلى طلباتي", notFound: "لم يتم العثور على طلب مستحق السداد بهذه البيانات.",
      // الخدمات
      svcHead: "الخدمات الإلكترونية — متاحة 24/7", svcLead: "بوابة ذاتية الخدمة للجمهور والمتدربين: استعلام، تسجيل، سداد، وتحميل الشهادات والإفادات في أي وقت.",
      bhTime: "التوقيت في البحرين", inquiry: "الاستعلام عن طلب", inquiryP: "تابع حالة طلبك دون تسجيل دخول.", refPh: "مثال: JSLI-2026-005128",
      verifyT: "التحقق من صحة شهادة", verifyP: "لأصحاب العمل والجهات: تحقق من شهادة صادرة عن المعهد.", certNo: "رقم الشهادة", certPh: "مثال: CERT-2026-04417",
      verifyBtn: "تحقق", certValid: "شهادة صحيحة وصادرة عن المعهد", certInvalid: "لم يتم العثور على شهادة بهذا الرقم.", holder: "اسم الحاصل", issued: "تاريخ الإصدار", hours: "الساعات التدريبية",
      certsT: "شهاداتي وإفاداتي", certsP: "حمّل شهادات الحضور وإفادات المشاركة الخاصة بك.", noCerts: "لا توجد شهادات صادرة بعد.",
      assistant: "المساعد الرقمي", assistantP: "اسأل عن التسجيل أو الرسوم أو الشهادات وسيجيبك فوراً.", askPh: "اكتب سؤالك هنا...", send: "إرسال",
      botHello: "مرحباً بك! أنا المساعد الرقمي للمعهد. كيف أستطيع مساعدتك اليوم؟", botUnknown: "لم أفهم سؤالك تماماً. جرّب كلمات مثل: التسجيل، الرسوم، الشهادة، حالة الطلب، ساعات العمل. ويمكنك أيضاً التواصل معنا عبر صفحة «تواصل معنا».",
      faq: "الأسئلة الشائعة", certTitle: "شهادة حضور", certBody: "يشهد معهد الدراسات القضائية والقانونية بأن", certBody2: "قد أتم بنجاح البرنامج التدريبي", verifyAt: "للتحقق: البوابة الإلكترونية للمعهد ← التحقق من الشهادات",
      letterTitle: "إفادة مشاركة", letterBody: "يفيد معهد الدراسات القضائية والقانونية بأن السيد/ة", letterBody2: "مسجل/ة في البرنامج", letterBody3: "وقد أُعطيت هذه الإفادة بناءً على طلبه/ا دون أدنى مسؤولية على المعهد.",
      // المكتبة والأخبار
      libHead: "المكتبة الرقمية والإصدارات", libLead: "مجلة علمية محكّمة، وأبحاث قانونية، وأدلة إجرائية، وسلسلة الثقافة القانونية للجمهور.",
      pubType: "نوع الإصدار", year: "السنة", allYears: "كل السنوات", author: "المؤلف", read: "قراءة", download: "تحميل PDF", simDownload: "محاكاة: سيبدأ تحميل الملف في النسخة النهائية.",
      cite: "نسخ التوثيق", newsHead: "المركز الإعلامي", newsLead: "أخبار المعهد والفعاليات العامة والمحاضرات المفتوحة.", events: "الفعاليات", newsOnly: "الأخبار", registerEvent: "سجّل في الفعالية",
      // عن المعهد
      aboutHead: "عن المعهد", aboutLeadHead: "الهوية المؤسسية للمعهد: الرؤية والرسالة والقيم والاختصاصات والهيكل التنظيمي ودور المعهد.",
      intro: "نبذة", values: "القيم", competencies: "الاختصاصات", org: "الهيكل التنظيمي", role: "دور المعهد",
      introP: "يعمل المعهد على إعداد الكوادر القضائية والقانونية في مملكة البحرين، ويقدم برامج تأهيلية وتدريبية متخصصة للقضاة وأعضاء النيابة العامة والمحامين ومأموري الضبط القضائي وموظفي الجهات الحكومية، إلى جانب دوره البحثي ونشر الثقافة القانونية في المجتمع.",
      roleP: "يجمع المعهد بين التأهيل المهني والتدريب المستمر والبحث العلمي والتوعية القانونية، ليكون مرجعاً معرفياً للمنظومة العدلية والمجتمع.",
      // التواصل
      contactHead: "تواصل معنا", contactLead: "نسعد بتلقي استفساراتكم ومقترحاتكم وشكاواكم، ونرد خلال يومي عمل.", address: "العنوان", phone: "الهاتف", whatsapp: "واتساب",
      msgType: "نوع الرسالة", mt1: "استفسار", mt2: "اقتراح", mt3: "شكوى", mt4: "طلب شراكة", message: "نص الرسالة", sendMsg: "إرسال الرسالة",
      msgSent: "تم استلام رسالتك. رقم المتابعة", mapNote: "خريطة توضيحية — يُستبدل بها رابط الخرائط في النسخة النهائية.", openMap: "فتح في الخرائط",
      // البحث وخريطة الموقع
      searchHead: "نتائج البحث", searchFor: "نتائج البحث عن", noSearch: "لم نعثر على نتائج. جرّب كلمات أخرى مثل: دبلوم، وساطة، سداد، شهادة.",
      "res.pages": "الصفحات", "res.programs": "البرامج", "res.pubs": "الإصدارات", "res.news": "الأخبار والفعاليات", "res.services": "الخدمات", "res.faqs": "الأسئلة الشائعة",
      sitemapHead: "خريطة الموقع", sitemapLead: "جميع صفحات وخدمات البوابة في مكان واحد.",
      "sm.inst": "المعهد", "sm.programs": "البرامج", "sm.eservices": "الخدمات الإلكترونية", "sm.media": "المعرفة والإعلام", "sm.help": "المساعدة",
      bhd: "د.ب", prototype: "نموذج أولي"
    },
    en: {
      skip: "Skip to main content", protoTag: "Prototype · placeholder logos and sample data",
      homeAria: "Home page", instAlt: "معهد الدراسات القضائية والقانونية", kingdomAlt: "مملكة البحرين", instName: "Institute of Judicial & Legal Studies", kingdom: "Kingdom of Bahrain",
      submenu: "Submenu", menu: "Full menu", mainNav: "Main navigation", search: "Search", close: "Close",
      "nav.home": "Home", "nav.about": "About", "nav.programs": "Programmes & Plan", "nav.services": "e-Services",
      "nav.library": "Library", "nav.news": "Media Centre", "nav.contact": "Contact",
      searchLabel: "Search the portal", searchPh: "Search programmes, services, publications and news...", searchGo: "Search",
      searchHint: "Results appear as you type. Press Enter to see all results.",
      a11y: "Accessibility tools", fontSize: "Text size", fontDown: "Smaller text", fontReset: "Default size", fontUp: "Larger text",
      contrast: "High contrast", underline: "Underline links", stopMotion: "Stop motion and autoplay",
      wcagNote: "Designed to WCAG 2.1 AA: sufficient colour contrast, full keyboard navigation and text alternatives.",
      social: "Social media", toTop: "Back to top",
      "f.quick": "Quick links", "f.plan": "Annual training plan", "f.register": "Register & nominate", "f.pay": "Pay fees",
      "f.requests": "Track my requests", "f.verify": "Verify certificates", "f.sitemap": "Sitemap", "f.hours": "Hours & support",
      "f.related": "Related entities", "f.copy": "© 2026 Institute of Judicial & Legal Studies — unofficial prototype for demonstration",
      "f.a11yStmt": "Accessibility statement", "f.updated": "Last updated: 2 December 2026",
      ekey: "Sign in with eKey", ekeyShort: "eKey sign in", notifications: "Notifications", markAll: "Mark all as read",
      noNotif: "No notifications.", myRequests: "My requests", myCerts: "My certificates", payFees: "Pay fees", logout: "Sign out",
      hello: "Hello", viewAll: "View all",
      "strip.laws": "Laws & legislation", "strip.events": "Events agenda", "strip.eservices": "e-Services",
      "strip.library": "Digital library", "strip.verify": "Verify a certificate", "strip.contact": "Contact us",
      prev: "Previous", next: "Next", pause: "Pause slideshow", play: "Play slideshow", slide: "Slide",
      progTitle: "Qualification & Training Programmes", progSub: "Choose a group to see its programmes in the 2027 annual plan",
      programsWord: "Programmes for", programsCount: "Programmes",
      "grp.judiciary": "Members of the Judiciary", "grp.community": "Legal Professionals & Community", "grp.officers": "Judicial Law Enforcement",
      "grpd.judiciary": "Judges · Prosecutors · Candidates", "grpd.community": "Lawyers · Trainees · Government · Public", "grpd.officers": "Law-enforcement officers · Inspectors",
      upcoming: "Upcoming programmes in the annual plan", allAud: "All groups", type: "Programme type", allTypes: "All types", fullPlan: "View the full annual plan",
      eservTitle: "e-Services", eservSub: "A self-service portal open 24/7 for inquiries, registration, payment and certificates",
      allServices: "All e-services", availNow: "All services are available now",
      aboutTitle: "About the Institute", aboutLead: "A national body that prepares members of the judiciary and legal professionals, conducts research and spreads legal awareness in Bahraini society.",
      vision: "Vision", mission: "Mission", moreAbout: "Discover the Institute", statsNote: "Illustrative figures for the prototype.",
      pubsTitle: "Institute Publications", allPubs: "Digital library", pages: "pages",
      newsTitle: "News & Events", allNews: "Media centre", kindNews: "News", kindEvent: "Public event",
      programsHead: "Training Programmes & 2027 Annual Plan", programsLead: "Browse judicial and legal programmes, check objectives, conditions and fees, then register online.",
      fSearch: "Search by name or code", audience: "Target group", mode: "Delivery", allModes: "All", month: "Month", allMonths: "All months",
      feeF: "Fees", feeAll: "All", feeFree: "Free", feePaid: "Paid", reset: "Reset",
      vCards: "Cards", vTable: "Table", vCal: "Calendar", results: "results", noResults: "No programmes match. Try changing the filters.",
      code: "Code", start: "Starts", end: "Ends", duration: "Duration", location: "Location", fee: "Fee", seatsLeft: "Seats left",
      of: "of", free: "Free", register: "Register now", nominate: "Institutional nomination", details: "Details", objectives: "Objectives",
      axes: "Topics", conditions: "Requirements", program: "Programme", copyLink: "Copy link", calendarOf: "2027 plan calendar",
      legendProg: "Diploma / programme / workshop", legendExam: "Exam", legendAw: "Awareness lecture", thisMonth: "Current month",
      loginTitle: "Unified sign-in with eKey", loginSub: "eKey 2.0 — Bahrain's national digital identity (simulated)",
      cpr: "Personal number (CPR)", password: "Password", loginBtn: "Sign in", quickLogin: "Quick demo sign-in",
      loginDemo: "Demo: CPR 900512345 with any password, or press “Quick demo sign-in”.",
      ekeyWait: "We sent an approval request to the eKey app on your phone. Approve it to finish signing in...",
      cprErr: "Enter a valid 9-digit CPR number.", passErr: "Enter your password.",
      welcome: "Signed in. Welcome", loggedOut: "You have signed out.",
      needLogin: "This service needs you to sign in", needLoginP: "Sign in with eKey to pre-fill your details and track your requests securely.",
      regHead: "Online Registration & Nomination", regLead: "Apply as an individual or nominate staff from your organisation, attach documents and get a reference number instantly.",
      tabInd: "Individual application", tabInst: "Institutional nomination", selectProgram: "Choose a programme", fullName: "Full name", email: "Email",
      mobile: "Mobile number", employer: "Employer", jobTitle: "Job title", qualification: "Qualification",
      q1: "LLB", q2: "Master's", q3: "PhD", q4: "Diploma", q5: "Other", notes: "Additional notes (optional)",
      attachments: "Attachments", attachHint: "Drag files here or click to choose — PDF, JPG or PNG, up to 5 MB each.",
      attachReq: "Attach at least one document (smart ID copy or qualification).", letterReq: "Attach the official nomination letter.",
      declare: "I confirm the data and documents are correct and accept the registration terms and refund policy.", declareErr: "You must accept the declaration.",
      submit: "Submit application", required: "This field is required.", emailErr: "Enter a valid email address.", mobileErr: "Enter an 8-digit Bahraini number starting with 3, 6 or 1.",
      entity: "Organisation name", entityType: "Organisation type", et1: "Court / Supreme Judicial Council", et2: "Public Prosecution", et3: "Ministry / government body", et4: "Law firm", et5: "Other",
      coordinator: "Training coordinator", coordEmail: "Coordinator email", nominees: "Nominees", addNominee: "Add nominee", remove: "Remove",
      nomineeName: "Nominee name", nomineeCpr: "CPR number", nominationLetter: "Official nomination letter",
      sentTitle: "Your application was submitted", refNo: "Reference number", sentP: "Your request is now “Under review”. You will be notified of the decision, and if the programme has fees you can pay online once accepted.",
      sentAw: "Your seat at the awareness lecture is confirmed. The joining link will be sent before the date.",
      trackNow: "Track my requests", newReq: "New application", copied: "Copied", copy: "Copy", fileTooBig: "File is larger than 5 MB", fileType: "File type not supported",
      feeNote: "Fee due after acceptance", seatsWarn: "Note: few seats left",
      reqHead: "Requests & Notifications", reqLead: "One dashboard for all your requests: status, payments, receipts and certificates.",
      "s.review": "Under review", "s.accepted": "Accepted", "s.pending_payment": "Awaiting payment", "s.completed": "Completed", "s.cancelled": "Cancelled",
      all: "All", submitted: "Submitted", kind: "Type", kInd: "Individual", kInst: "Institutional", amount: "Amount",
      payNow: "Pay now", viewReceipt: "View receipt", viewCert: "View certificate", letter: "Participation letter", simulate: "Simulate Institute decision (demo)",
      cancelReq: "Cancel request", confirmCancel: "Confirm cancellation?", cancelled: "Request cancelled.", noReqs: "No requests yet.",
      notifCenter: "Notification centre", decided: "Request status updated", needsAction: "Action needed",
      payHead: "Pay Programme & Exam Fees", payLead: "Secure payment through Bahrain's national payment system with an instant digital receipt.",
      step1: "Choose request", step2: "Payment method", step3: "Verification", step4: "Receipt",
      payable: "Requests due for payment", nothingDue: "Nothing is due right now. Accepted requests that need a fee will appear here.",
      guestPay: "Pay by reference number", guestPayP: "No eKey? Enter your reference and CPR number.", find: "Look up",
      chooseMethod: "Choose a payment method", mBenefitPay: "BenefitPay", mBenefitPayD: "Digital wallet via QR code", mDebit: "Debit card (BENEFIT)", mDebitD: "BENEFIT payment gateway",
      mCredit: "Credit card", mCreditD: "Visa / Mastercard", mSadad: "Sadad", mSadadD: "Bill number payable at Sadad channels",
      cardNo: "Card number", cardName: "Name on card", expiry: "Expiry (MM/YY)", cvv: "CVV",
      cardErr: "Enter a valid 16-digit card number.", expErr: "Invalid expiry date.", cvvErr: "Enter 3 digits.",
      scanQr: "Scan with BenefitPay or your bank app, then press “Confirm payment”.", confirmPay: "Confirm payment",
      sadadBill: "Sadad bill number", sadadP: "Use this number at Sadad kiosks or participating bank apps within 48 hours.", sadadSim: "Simulate Sadad payment",
      continue: "Continue", back: "Back", otpTitle: "Verify the transaction", otpP: "Your bank sent a one-time code to your registered phone.", otp: "One-time code (OTP)", otpErr: "Incorrect code.",
      otpDemo: "Demo code: 123456", processing: "Processing your payment securely...", paidOk: "Payment successful",
      summary: "Payment summary", item: "Item", serviceFee: "Service fee", total: "Total", secure: "Encrypted connection · the Institute does not store card data",
      receipt: "Electronic payment receipt", receiptNo: "Receipt no.", txn: "Transaction ref.", date: "Date", payer: "Payer", method: "Method", paid: "PAID",
      print: "Print / save PDF", toRequests: "Go to my requests", notFound: "No payable request found for these details.",
      svcHead: "e-Services — open 24/7", svcLead: "Self-service for the public and trainees: inquire, register, pay and download certificates at any time.",
      bhTime: "Time in Bahrain", inquiry: "Request inquiry", inquiryP: "Check a request's status without signing in.", refPh: "e.g. JSLI-2026-005128",
      verifyT: "Verify a certificate", verifyP: "For employers: check a certificate issued by the Institute.", certNo: "Certificate number", certPh: "e.g. CERT-2026-04417",
      verifyBtn: "Verify", certValid: "Valid certificate issued by the Institute", certInvalid: "No certificate found with this number.", holder: "Holder", issued: "Issued", hours: "Training hours",
      certsT: "My certificates & letters", certsP: "Download your attendance certificates and participation letters.", noCerts: "No certificates issued yet.",
      assistant: "Digital assistant", assistantP: "Ask about registration, fees or certificates and get an instant answer.", askPh: "Type your question...", send: "Send",
      botHello: "Welcome! I'm the Institute's digital assistant. How can I help you today?", botUnknown: "I didn't quite get that. Try words like: register, fees, certificate, status, hours. You can also reach us on the Contact page.",
      faq: "Frequently asked questions", certTitle: "Certificate of Attendance", certBody: "The Institute of Judicial & Legal Studies certifies that", certBody2: "has successfully completed the programme", verifyAt: "Verify at: Institute portal → Verify certificates",
      letterTitle: "Participation Letter", letterBody: "The Institute of Judicial & Legal Studies confirms that", letterBody2: "is registered in the programme", letterBody3: "This letter is issued at the holder's request without any liability on the Institute.",
      libHead: "Digital Library & Publications", libLead: "A peer-reviewed journal, legal research, procedural guides and the public legal-awareness series.",
      pubType: "Publication type", year: "Year", allYears: "All years", author: "Author", read: "Read", download: "Download PDF", simDownload: "Demo: the file will download in the final version.",
      cite: "Copy citation", newsHead: "Media Centre", newsLead: "Institute news, public events and open lectures.", events: "Events", newsOnly: "News", registerEvent: "Register for the event",
      aboutHead: "About the Institute", aboutLeadHead: "Corporate identity: vision, mission, values, competencies, organisation chart and role.",
      intro: "Overview", values: "Values", competencies: "Competencies", org: "Organisation chart", role: "Our role",
      introP: "The Institute prepares Bahrain's judicial and legal professionals, offering specialist qualification and training for judges, prosecutors, lawyers, law-enforcement officers and government staff, alongside research and public legal awareness.",
      roleP: "The Institute combines professional qualification, continuous training, research and public awareness to serve as a knowledge reference for the justice system and society.",
      contactHead: "Contact Us", contactLead: "We welcome your inquiries, suggestions and complaints and reply within two working days.", address: "Address", phone: "Phone", whatsapp: "WhatsApp",
      msgType: "Message type", mt1: "Inquiry", mt2: "Suggestion", mt3: "Complaint", mt4: "Partnership request", message: "Message", sendMsg: "Send message",
      msgSent: "Message received. Follow-up number", mapNote: "Illustrative map — replaced by a maps link in the final version.", openMap: "Open in maps",
      searchHead: "Search results", searchFor: "Results for", noSearch: "No results. Try other words such as: diploma, mediation, payment, certificate.",
      "res.pages": "Pages", "res.programs": "Programmes", "res.pubs": "Publications", "res.news": "News & events", "res.services": "Services", "res.faqs": "FAQs",
      sitemapHead: "Sitemap", sitemapLead: "Every page and service of the portal in one place.",
      "sm.inst": "Institute", "sm.programs": "Programmes", "sm.eservices": "e-Services", "sm.media": "Knowledge & media", "sm.help": "Help",
      bhd: "BHD", prototype: "Prototype"
    }
  };

  /* ------------------------------------------------------------------
     2) الحالة والتخزين
     ------------------------------------------------------------------ */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function defaults() {
    return {
      lang: "ar", scale: 1, hc: false, links: false, nomotion: false,
      user: null,
      requests: clone(D.seedRequests),
      notifications: clone(D.seedNotifications),
      receipts: [{ no: "RCPT-2026-118204", ref: "JSLI-2026-004417", txn: "BNF-7F3K-22981", amount: 150, method: "debit", at: "2026-05-04T18:42:00" }],
      seq: 5302,
      progView: "cards"
    };
  }
  function load() {
    var s = defaults();
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) { var saved = JSON.parse(raw); for (var k in saved) s[k] = saved[k]; }
    } catch (e) { /* التخزين غير متاح: نكمل بالقيم الافتراضية */ }
    return s;
  }
  function save() {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* تجاهل */ }
  }
  var S = load();
  var UI = { query: "", progFilter: { q: "", aud: "", type: "", mode: "", month: "", fee: "", group: "" }, regProgram: "", payRef: "", pubFilter: { q: "", type: "", year: "" }, newsKind: "", reqFilter: "", homeAud: "", homeType: "" };

  /* ------------------------------------------------------------------
     3) أدوات مساعدة
     ------------------------------------------------------------------ */
  function T(k) { var v = I18N[S.lang][k]; return v === undefined ? (I18N.ar[k] || k) : v; }
  function L(o) { return o && typeof o === "object" ? (o[S.lang] || o.ar) : (o || ""); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function locale() { return S.lang === "ar" ? "ar-BH-u-nu-latn" : "en-GB"; }
  function fmtDate(iso, opts) {
    var d = new Date(iso.length === 10 ? iso + "T00:00:00" : iso);
    try { return new Intl.DateTimeFormat(locale(), opts || { day: "numeric", month: "long", year: "numeric" }).format(d); }
    catch (e) { return iso.slice(0, 10); }
  }
  function fmtDateTime(iso) { return fmtDate(iso, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
  function monthName(m) { return fmtDate("2027-" + String(m + 1).padStart(2, "0") + "-01", { month: "long" }); }
  function money(v) { var n = Number(v).toFixed(3); return S.lang === "ar" ? n + " " + T("bhd") : T("bhd") + " " + n; }
  function feeLabel(v) { return v > 0 ? money(v) : T("free"); }
  function prog(id) { for (var i = 0; i < D.programs.length; i++) if (D.programs[i].id === id) return D.programs[i]; return null; }
  function reqByRef(ref) { for (var i = 0; i < S.requests.length; i++) if (S.requests[i].ref === ref) return S.requests[i]; return null; }
  function nowISO() { var d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 19); }
  function inIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
  function initials(name) { var p = String(name).trim().split(/\s+/); return (p[0] || "").charAt(0) + (p[1] ? p[1].charAt(0) : ""); }
  function audList(p) { return p.audience.map(function (a) { return L(D.audiences[a]); }).join("، "); }
  function highlight(text, q) {
    var t = esc(text); if (!q) return t;
    var i = String(text).toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return t;
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  }
  function randDigits(n) { var s = ""; for (var i = 0; i < n; i++) s += Math.floor(Math.random() * 10); return s; }

  var GROUPS = {
    judiciary: ["judges", "prosecution", "candidates"],
    community: ["lawyers", "trainees", "government", "public"],
    officers: ["officers"]
  };

  /* أيقونات خطية بسيطة */
  var IC = {
    scale: '<path d="M12 3v18M7 21h10M4 7h16"/><path d="M4 7l-3 6a3.5 3.5 0 0 0 6 0z"/><path d="M20 7l-3 6a3.5 3.5 0 0 0 6 0z"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
    lightbulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6"/><path d="M16 4a4 4 0 0 1 0 8M22 21c0-3-1.5-5-4-5.7"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    gavel: '<path d="M14 13l-7.5 7.5a2.1 2.1 0 0 1-3-3L11 10"/><path d="M16 16l6-6M8 8l6-6M9 7l8 8M21 11l-8-8"/>',
    grad: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    megaphone: '<path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    pin: '<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L19 4M16 7l3 3M14 9l2 2"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    chevR: '<path d="M9 18l6-6-6-6"/>',
    chevL: '<path d="M15 18l-6-6 6-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
    receipt: '<path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    building: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'
  };
  function icon(n, cls) { return '<svg class="i ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || IC.info) + "</svg>"; }

  /* ------------------------------------------------------------------
     4) التنبيهات والنوافذ المنبثقة
     ------------------------------------------------------------------ */
  function toast(msg, kind) {
    var box = $("#toasts"), t = document.createElement("div");
    t.className = "toast " + (kind || "ok");
    t.innerHTML = icon(kind === "warn" ? "info" : "check") + "<span>" + esc(msg) + "</span>";
    box.appendChild(t);
    setTimeout(function () { t.remove(); }, 3800);
  }
  var lastFocus = null;
  function openModal(html, opts) {
    opts = opts || {};
    lastFocus = document.activeElement;
    var m = $("#modal");
    m.className = "modal" + (opts.narrow ? " narrow" : "");
    $("#modalBody").innerHTML = html;
    $("#modalBackdrop").hidden = false;
    document.body.style.overflow = "hidden";
    var first = $("#modalBody input, #modalBody button, #modalBody a, #modalBody select");
    setTimeout(function () { (first && !opts.noAutofocus ? first : m).focus(); }, 30);
    if (opts.onOpen) opts.onOpen($("#modalBody"));
  }
  function closeModal() {
    $("#modalBackdrop").hidden = true;
    $("#modalBody").innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function copyText(text, btn) {
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) { /* يبقى النص محدداً للنسخ اليدوي */ }
      ta.remove(); toast(T("copied") + ": " + text);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { toast(T("copied") + ": " + text); }, fallback);
      } else fallback();
    } catch (e) { fallback(); }
  }

  /* ------------------------------------------------------------------
     5) الإشعارات
     ------------------------------------------------------------------ */
  function notify(ar, en) {
    S.notifications.unshift({ id: "n" + Date.now(), at: nowISO(), read: false, t: { ar: ar, en: en } });
    save(); renderUserArea();
  }
  function unreadCount() { return S.notifications.filter(function (n) { return !n.read; }).length; }

  /* ------------------------------------------------------------------
     6) الترويسة: الدخول، الإشعارات، اللغة، البحث، القائمة
     ------------------------------------------------------------------ */
  function renderUserArea() {
    var box = $("#userArea");
    if (!S.user) {
      box.innerHTML = '<button type="button" class="ekey-btn" data-action="login">' + icon("key") + '<span class="lbl">' + T("ekeyShort") + "</span></button>";
      return;
    }
    var n = unreadCount();
    box.innerHTML =
      '<div class="rel"><button type="button" class="icon-btn" id="bellBtn" aria-haspopup="true" aria-expanded="false" aria-label="' + T("notifications") + (n ? " (" + n + ")" : "") + '">' + icon("bell") + (n ? '<span class="badge-count">' + n + "</span>" : "") + "</button>" +
      '<div class="dropdown" id="bellDrop" hidden><h3>' + T("notifications") + ' <button type="button" class="btn-link" data-action="mark-read" style="font-size:.78rem">' + T("markAll") + "</button></h3><ul>" +
      (S.notifications.length ? S.notifications.slice(0, 8).map(function (x) { return '<li class="' + (x.read ? "" : "unread") + '">' + esc(L(x.t)) + "<small>" + fmtDateTime(x.at) + "</small></li>"; }).join("") : "<li>" + T("noNotif") + "</li>") +
      '</ul><a class="menu-link" href="#requests">' + icon("list") + T("viewAll") + "</a></div></div>" +
      '<div class="rel"><button type="button" class="user-chip" id="userBtn" aria-haspopup="true" aria-expanded="false"><span class="avatar" aria-hidden="true">' + esc(initials(L(S.user.name))) + '</span><span class="lbl">' + esc(L(S.user.name).split(" ")[0]) + "</span></button>" +
      '<div class="dropdown" id="userDrop" hidden style="width:240px"><h3>' + T("hello") + "، " + esc(L(S.user.name)) + "</h3>" +
      '<a class="menu-link" href="#requests">' + icon("list") + T("myRequests") + "</a>" +
      '<a class="menu-link" href="#payment">' + icon("card") + T("payFees") + "</a>" +
      '<a class="menu-link" href="#certs">' + icon("award") + T("myCerts") + "</a>" +
      '<button type="button" class="menu-link" data-action="logout">' + icon("logout") + T("logout") + "</button></div></div>";
  }
  function toggleDrop(btnId, dropId) {
    var b = $("#" + btnId), d = $("#" + dropId); if (!b || !d) return;
    var open = d.hidden;
    $$(".dropdown").forEach(function (x) { x.hidden = true; });
    $$("[aria-haspopup]").forEach(function (x) { x.setAttribute("aria-expanded", "false"); });
    d.hidden = !open; b.setAttribute("aria-expanded", String(open));
  }

  function openLogin(after) {
    UI.afterLogin = after || null;
    openModal(
      '<div class="ekey-brand"><span class="ekey-logo">eKey</span><div><h2 id="modalTitle" style="padding:0;margin:0">' + T("loginTitle") + '</h2><span class="muted" style="font-size:.85rem">' + T("loginSub") + "</span></div></div>" +
      '<form id="loginForm" novalidate><div class="field" id="fCpr"><label for="lCpr">' + T("cpr") + ' <span class="req">*</span></label><input id="lCpr" inputmode="numeric" maxlength="9" autocomplete="username" dir="ltr"><div class="err">' + T("cprErr") + "</div></div>" +
      '<div class="field" id="fPass" style="margin-top:12px"><label for="lPass">' + T("password") + ' <span class="req">*</span></label><input id="lPass" type="password" autocomplete="current-password" dir="ltr"><div class="err">' + T("passErr") + "</div></div>" +
      '<div class="modal-actions"><button class="btn btn-primary" type="submit">' + icon("lock") + T("loginBtn") + '</button><button class="btn btn-outline" type="button" data-action="quick-login">' + T("quickLogin") + "</button></div>" +
      '<p class="demo-hint">' + T("loginDemo") + "</p></form>",
      { narrow: true }
    );
  }
  function doLogin(cpr) {
    $("#modalBody").innerHTML = '<div class="success"><div class="spinner" role="progressbar" aria-label="..."></div><p>' + T("ekeyWait") + "</p></div>";
    setTimeout(function () {
      S.user = { cpr: cpr || D.demoUser.cpr, name: clone(D.demoUser.name), email: D.demoUser.email, mobile: D.demoUser.mobile, employer: clone(D.demoUser.employer) };
      save(); closeModal(); renderUserArea();
      toast(T("welcome") + " " + L(S.user.name));
      var after = UI.afterLogin; UI.afterLogin = null;
      if (after && location.hash !== "#" + after) location.hash = after; else render();
    }, 1400);
  }

  function setLang(lang) {
    S.lang = lang; save();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("#langBtn").textContent = lang === "ar" ? "English" : "العربية";
    $("#langBtn").setAttribute("lang", lang === "ar" ? "en" : "ar");
    applyStatic(); renderUserArea(); renderDrawer(); renderFooter(); render();
  }
  function applyStatic() {
    $$("[data-i18n]").forEach(function (e) { e.textContent = T(e.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (e) { e.setAttribute("placeholder", T(e.getAttribute("data-i18n-ph"))); });
    $$("[data-i18n-aria]").forEach(function (e) { e.setAttribute("aria-label", T(e.getAttribute("data-i18n-aria"))); });
    document.title = S.lang === "ar" ? "بوابة معهد الدراسات القضائية" : "Judicial Institute Portal";
  }
  function applyA11y() {
    var h = document.documentElement;
    h.style.setProperty("--scale", S.scale);
    h.classList.toggle("hc", !!S.hc);
    h.classList.toggle("links", !!S.links);
    h.classList.toggle("nomotion", !!S.nomotion);
    $("#hcToggle").checked = !!S.hc; $("#linksToggle").checked = !!S.links; $("#motionToggle").checked = !!S.nomotion;
  }

  function sitemapGroups() {
    return [
      { t: T("sm.inst"), items: [["#about", T("intro")], ["#vision", T("vision") + " / " + T("mission")], ["#values", T("values")], ["#competencies", T("competencies")], ["#org", T("org")], ["#role", T("role")]] },
      { t: T("sm.programs"), items: [["#programs", T("nav.programs")], ["#register", T("f.register")], ["#plan", T("calendarOf")]] },
      { t: T("sm.eservices"), items: [["#services", T("nav.services")], ["#payment", T("f.pay")], ["#requests", T("f.requests")], ["#certs", T("certsT")], ["#verify", T("verifyT")], ["#inquiry", T("inquiry")]] },
      { t: T("sm.media"), items: [["#library", T("nav.library")], ["#news", T("nav.news")]] },
      { t: T("sm.help"), items: [["#assistant", T("assistant")], ["#faq", T("faq")], ["#contact", T("nav.contact")], ["#sitemap", T("f.sitemap")], ["#search", T("searchHead")]] }
    ];
  }
  function renderDrawer() {
    $("#drawerBody").innerHTML = sitemapGroups().map(function (g) {
      return "<section><h3>" + esc(g.t) + "</h3><ul>" + g.items.map(function (i) { return '<li><a href="' + i[0] + '">' + esc(i[1]) + "</a></li>"; }).join("") + "</ul></section>";
    }).join("");
  }
  function openDrawer(open) {
    var d = $("#drawer");
    if (open) $$("section", d).forEach(function (s, i) { s.style.setProperty("--i", i); });
    d.classList.toggle("open", open); $("#drawerBackdrop").classList.toggle("open", open);
    d.setAttribute("aria-hidden", String(!open));
    $("#burgerBtn").setAttribute("aria-expanded", String(open));
    if (open) { closeMega(); setTimeout(function () { $("#drawerClose").focus(); }, 60); }
  }
  function drawerOpen() { return $("#drawer").classList.contains("open"); }

  /* القائمة الموسّعة (Mega menu) لعناصر التنقل الرئيسية */
  function MI(href, ic, t, d, extra) { return { href: href, ic: ic, t: t, d: d, extra: extra || "" }; }
  function megaDef(key) {
    var A = function (ar, en) { return { ar: ar, en: en }; };
    var defs = {
      about: {
        t: A("عن المعهد", "About the Institute"), p: A("تعرّف على هوية المعهد ورؤيته ورسالته ودوره في منظومة العدالة.", "Get to know the Institute's identity, vision, mission and role in the justice system."),
        links: [
          MI("#about", "building", A("نبذة عن المعهد", "Overview"), A("من نحن وما نقدمه", "Who we are")),
          MI("#vision", "eye", A("الرؤية والرسالة", "Vision & mission"), A("توجهنا الاستراتيجي", "Our strategic direction")),
          MI("#values", "heart", A("القيم المؤسسية", "Values"), A("المبادئ التي تحكم عملنا", "Principles we work by")),
          MI("#competencies", "scale", A("الاختصاصات", "Competencies"), A("مهام المعهد ومسؤولياته", "Mandate and duties")),
          MI("#org", "users", A("الهيكل التنظيمي", "Organisation chart"), A("الإدارات والمكاتب", "Directorates and offices")),
          MI("#role", "gavel", A("دور المعهد", "Our role"), A("التأهيل والتدريب والتوعية", "Qualification, training, awareness"))
        ],
        f: { s: A("المؤشرات", "Key figures"), b: A("126 برنامجاً و+4,850 مستفيداً سنوياً", "126 programmes and 4,850+ beneficiaries a year"), x: A("أرقام توضيحية للنموذج الأولي", "Illustrative prototype figures"), href: "#role", c: A("دور المعهد", "Our role") }
      },
      programs: {
        t: A("البرامج والخطة السنوية", "Programmes & annual plan"), p: A("برامج التأهيل والتدريب لعام 2027 حسب الفئة المستهدفة، مع التقويم والتسجيل الإلكتروني.", "2027 qualification and training programmes by target group, with the calendar and online registration."),
        links: [
          MI("#programs", "calendar", A("الخطة التدريبية 2027", "2027 training plan"), A("كل البرامج مع الفلاتر", "All programmes with filters"), ' data-action="group" data-group=""'),
          MI("#programs", "gavel", A("أعضاء السلطة القضائية", "Members of the judiciary"), A("القضاة والنيابة والمرشحون", "Judges, prosecutors, candidates"), ' data-action="group" data-group="judiciary"'),
          MI("#programs", "users", A("القانونيون والمجتمع", "Legal professionals & community"), A("المحامون والجهات الحكومية والجمهور", "Lawyers, government, public"), ' data-action="group" data-group="community"'),
          MI("#programs", "shield", A("الضبطية القضائية", "Judicial law enforcement"), A("مأمورو الضبط القضائي", "Law-enforcement officers"), ' data-action="group" data-group="officers"'),
          MI("#plan", "list", A("تقويم الخطة السنوية", "Plan calendar"), A("مخطط زمني لأشهر السنة", "Month-by-month timeline"), ' data-action="plan-cal"'),
          MI("#register", "edit", A("التسجيل والترشح", "Register & nominate"), A("تقديم فردي أو ترشيح مؤسسي", "Individual or institutional"))
        ],
        f: { s: A("التسجيل مفتوح", "Applications open"), b: A("الدبلوم العالي في العلوم القضائية", "Higher Diploma in Judicial Sciences"), x: A("يبدأ 17 يناير 2027 · 720 ساعة", "Starts 17 January 2027 · 720 hours"), action: "open-program", id: "P-2701", c: A("التفاصيل", "Details") }
      },
      services: {
        t: A("الخدمات الإلكترونية", "e-Services"), p: A("خدمات ذاتية متاحة على مدار الساعة 24/7 للجمهور والمتدربين والجهات.", "Self-service available 24/7 for the public, trainees and organisations."),
        links: [
          MI("#register", "edit", A("التسجيل والترشح", "Register & nominate"), A("مع إرفاق المستندات", "With document upload")),
          MI("#payment", "card", A("سداد الرسوم", "Pay fees"), A("بنفت · سداد · البطاقات", "BENEFIT · Sadad · cards")),
          MI("#requests", "list", A("متابعة طلباتي", "Track my requests"), A("الحالة والإشعارات", "Status and notifications")),
          MI("#certs", "award", A("الشهادات والإفادات", "Certificates & letters"), A("تحميل فوري", "Instant download")),
          MI("#verify", "shield", A("التحقق من شهادة", "Verify a certificate"), A("لأصحاب العمل والجهات", "For employers")),
          MI("#inquiry", "help", A("الاستعلام دون دخول", "Inquiry without sign-in"), A("بالرقم المرجعي", "By reference number")),
          MI("#assistant", "chat", A("المساعد الرقمي", "Digital assistant"), A("إجابات فورية", "Instant answers")),
          MI("#faq", "info", A("الأسئلة الشائعة", "FAQs"), A("التسجيل والرسوم والشهادات", "Registration, fees, certificates"))
        ],
        f: { s: A("متاح الآن · 24/7", "Available now · 24/7"), b: A("سجّل وادفع وتابع طلبك في أي وقت", "Register, pay and track at any time"), x: A("دخول موحد بالمفتاح الإلكتروني eKey", "Single sign-on with eKey"), href: "#services", c: A("كل الخدمات", "All services") }
      },
      library: {
        t: A("المكتبة والإصدارات", "Library & publications"), p: A("مجلة علمية محكّمة وأبحاث وأدلة إجرائية وسلسلة الثقافة القانونية.", "A peer-reviewed journal, research, procedural guides and the legal awareness series."),
        links: [
          MI("#library", "book", A("كل الإصدارات", "All publications"), A("المكتبة الرقمية", "Digital library"), ' data-action="lib-type" data-type=""'),
          MI("#library", "award", A("المجلة العلمية", "Journal"), A("مجلة المعهد المحكّمة", "Peer-reviewed journal"), ' data-action="lib-type" data-type="journal"'),
          MI("#library", "file", A("الأبحاث", "Research"), A("دراسات قانونية وقضائية", "Legal & judicial studies"), ' data-action="lib-type" data-type="research"'),
          MI("#library", "list", A("الأدلة الإرشادية", "Guides"), A("أدلة إجرائية وتوعوية", "Procedural & awareness guides"), ' data-action="lib-type" data-type="guide"'),
          MI("#library", "book", A("الكتب", "Books"), A("مؤلفات قانونية متخصصة", "Specialist legal books"), ' data-action="lib-type" data-type="book"'),
          MI("#library", "receipt", A("التقارير السنوية", "Annual reports"), A("الإنجازات والمؤشرات", "Achievements and indicators"), ' data-action="lib-type" data-type="report"')
        ],
        f: { s: A("أحدث إصدار", "Latest issue"), b: A("مجلة المعهد للدراسات القضائية – العدد 18", "Institute Journal – Issue 18"), x: A("214 صفحة · 2026", "214 pages · 2026"), action: "open-pub", id: "B-01", c: A("تصفح", "Browse") }
      },
      news: {
        t: A("المركز الإعلامي", "Media centre"), p: A("أخبار المعهد والفعاليات العامة والمحاضرات المفتوحة للجمهور.", "Institute news, public events and open lectures."),
        links: [
          MI("#news", "megaphone", A("الأخبار", "News"), A("آخر أخبار المعهد", "Latest Institute news"), ' data-action="news-kind" data-kind="news"'),
          MI("#news", "calendar", A("أجندة الفعاليات", "Events agenda"), A("المحاضرات والندوات العامة", "Public lectures and seminars"), ' data-action="news-kind" data-kind="event"'),
          MI("#news", "list", A("كل المحتوى الإعلامي", "All media"), A("الأخبار والفعاليات معاً", "News and events together"), ' data-action="news-kind" data-kind=""'),
          MI("#contact", "mail", A("التواصل الإعلامي", "Media contact"), A("للاستفسارات الصحفية", "For press inquiries"))
        ],
        f: { s: A("فعالية قادمة", "Upcoming event"), b: A("محاضرة عامة: حماية المستهلك في التجارة الإلكترونية", "Public lecture: consumer protection in e-commerce"), x: A("15 ديسمبر · حضورياً وعن بُعد", "15 December · on-site and online"), action: "open-news", id: "N-03", c: A("التفاصيل", "Details") }
      }
    };
    return defs[key];
  }
  var megaKey = null;
  function openMega(key) {
    var m = $("#mega"), def = megaDef(key);
    if (!def) return;
    if (megaKey === key) { closeMega(); return; }
    var feat = def.f;
    var featBtn = feat.href ? '<a class="btn btn-gold btn-sm" href="' + feat.href + '">' + esc(L(feat.c)) + "</a>" : '<button type="button" class="btn btn-gold btn-sm" data-action="' + feat.action + '" data-id="' + feat.id + '">' + esc(L(feat.c)) + "</button>";
    $("#megaInner").innerHTML =
      '<div class="mega-intro" style="--i:0"><h2>' + esc(L(def.t)) + "</h2><p>" + esc(L(def.p)) + "</p></div>" +
      '<ul class="mega-links">' + def.links.map(function (l, i) {
        return '<li style="--i:' + (i + 1) + '"><a href="' + l.href + '"' + l.extra + '><span class="ic">' + icon(l.ic) + "</span><span><b>" + esc(L(l.t)) + "</b><small>" + esc(L(l.d)) + "</small></span></a></li>";
      }).join("") + "</ul>" +
      '<div class="mega-feature" style="--i:' + (def.links.length + 1) + '"><small>' + esc(L(feat.s)) + "</small><b>" + esc(L(feat.b)) + "</b><span>" + esc(L(feat.x)) + "</span>" + featBtn + "</div>";
    // إعادة تشغيل حركة العناصر عند التبديل بين القوائم
    if (m.classList.contains("open")) { m.classList.remove("open"); void m.offsetWidth; }
    m.classList.add("open");
    megaKey = key;
    $$(".nav-btn").forEach(function (b) { b.setAttribute("aria-expanded", String(b.getAttribute("data-mega") === key)); });
    $("#searchPanel").hidden = true; $("#searchToggle").setAttribute("aria-expanded", "false");
  }
  function closeMega() {
    var m = $("#mega"); if (!m) return;
    m.classList.remove("open"); megaKey = null;
    $$(".nav-btn").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  }
  function renderFooter() {
    var c = D.institute.contact;
    $("#footerContact").innerHTML =
      "<li>" + icon("pin") + "<span>" + esc(L(c.address)) + "</span></li>" +
      "<li>" + icon("phone") + '<span dir="ltr">' + esc(c.phone) + "</span></li>" +
      "<li>" + icon("mail") + "<span>" + esc(c.email) + "</span></li>";
    $("#footerHours").innerHTML = "<li>" + esc(L(c.hours)) + '</li><li style="color:var(--gold)">' + esc(L(c.support)) + "</li><li>" + esc(L(c.pobox)) + "</li>";
    $("#footerRelated").innerHTML = D.institute.related.map(function (r) { return '<li><a href="' + r.url + '" target="_blank" rel="noopener">' + esc(L(r.name)) + "</a></li>"; }).join("");
  }

  /* البحث الفوري */
  function searchIndex() {
    var out = [];
    var pages = [["#home", T("nav.home")], ["#about", T("aboutHead")], ["#programs", T("programsHead")], ["#services", T("svcHead")], ["#register", T("regHead")], ["#payment", T("payHead")], ["#requests", T("reqHead")], ["#library", T("libHead")], ["#news", T("newsHead")], ["#contact", T("contactHead")], ["#sitemap", T("sitemapHead")]];
    pages.forEach(function (p) { out.push({ g: "pages", href: p[0], t: p[1], d: "" }); });
    D.programs.forEach(function (p) { out.push({ g: "programs", href: "#programs", prog: p.id, t: L(p.title), d: p.code + " · " + L(D.types[p.type]) + " · " + L(p.summary) }); });
    D.publications.forEach(function (b) { out.push({ g: "pubs", href: "#library", pub: b.id, t: L(b.title), d: L(b.author) + " · " + b.year }); });
    D.news.forEach(function (n) { out.push({ g: "news", href: "#news", news: n.id, t: L(n.title), d: fmtDate(n.date) }); });
    D.services.forEach(function (s) { out.push({ g: "services", href: "#" + (s.anchor || s.route), t: L(s.t), d: L(s.d) }); });
    D.faqs.forEach(function (f) { out.push({ g: "faqs", href: "#faq", t: L(f.q), d: L(f.a) }); });
    return out;
  }
  function runSearch(q) {
    q = (q || "").trim().toLowerCase(); if (q.length < 2) return [];
    var words = q.split(/\s+/);
    return searchIndex().filter(function (r) {
      var hay = (r.t + " " + r.d).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) >= 0; });
    });
  }
  function resultLink(r, q) {
    var attrs = r.prog ? ' data-action="open-program" data-id="' + r.prog + '"' : r.pub ? ' data-action="open-pub" data-id="' + r.pub + '"' : r.news ? ' data-action="open-news" data-id="' + r.news + '"' : "";
    return '<a href="' + r.href + '"' + attrs + ">" + highlight(r.t, q) + "</a>";
  }
  function renderInstant() {
    var q = $("#q").value, box = $("#instantResults");
    var res = runSearch(q).slice(0, 7);
    if (!q || q.trim().length < 2) { box.innerHTML = ""; return; }
    if (!res.length) { box.innerHTML = '<p class="hint">' + T("noSearch") + "</p>"; return; }
    box.innerHTML = res.map(function (r) {
      var html = resultLink(r, q.trim());
      return html.replace("<a ", '<a role="option" ').replace(">", "><small>" + esc(T("res." + r.g)) + "</small><span>") .replace(/<\/a>$/, "</span></a>");
    }).join("");
  }

  /* ------------------------------------------------------------------
     7) الموجّه (Router)
     ------------------------------------------------------------------ */
  var ANCHORS = { verify: "services", certs: "services", inquiry: "services", assistant: "services", faq: "services", vision: "about", values: "about", competencies: "about", org: "about", role: "about", plan: "programs" };
  var VIEWS = {};
  var current = "";
  function render() {
    var h = (location.hash || "#home").slice(1) || "home";
    var anchor = null;
    if (ANCHORS[h]) { anchor = h; h = ANCHORS[h]; }
    if (!VIEWS[h]) h = "home";
    current = h;
    stopSlides();
    var main = $("#main");
    main.innerHTML = VIEWS[h]();
    if (VIEWS[h].mount) VIEWS[h].mount(main);
    $$("#mainNav [data-route]").forEach(function (a) {
      var r = a.getAttribute("data-route");
      if (r === h || (r === "services" && ["payment", "requests", "register"].indexOf(h) >= 0)) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (drawerOpen()) openDrawer(false);
    closeMega();
    $("#searchPanel").hidden = true; $("#searchToggle").setAttribute("aria-expanded", "false");
    if (anchor) {
      var el = document.getElementById("sec-" + anchor);
      if (el) setTimeout(function () { el.scrollIntoView({ block: "start" }); el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }, 40);
    } else {
      window.scrollTo(0, 0);
    }
  }
  function pageHead(title, lead, crumbLabel) {
    return '<div class="page-head"><div class="wrap"><nav class="crumbs" aria-label="breadcrumb"><a href="#home">' + T("nav.home") + "</a><span>/</span><span>" + esc(crumbLabel || title) + '</span></nav><h1>' + esc(title) + "</h1>" + (lead ? "<p>" + esc(lead) + "</p>" : "") + "</div></div>";
  }
  function loginNeeded(route) {
    return '<div class="panel login-needed"><div class="ic">' + icon("lock") + "</div><h2>" + T("needLogin") + '</h2><p class="muted">' + T("needLoginP") + '</p><button type="button" class="btn btn-primary" data-action="login" data-after="' + route + '">' + icon("key") + T("ekey") + "</button></div>";
  }

  /* ------------------------------------------------------------------
     8) الصفحة الرئيسية
     ------------------------------------------------------------------ */
  var SLIDES = [
    { art: "hero", l1: { ar: "يطلق معهد الدراسات القضائية والقانونية", en: "The Institute of Judicial & Legal Studies launches" }, l2: { ar: "الخطة التدريبية 2027", en: "The 2027 Training Plan" }, l3: { ar: "برامج للقضاء والقانونيين والمجتمع", en: "Programmes for the judiciary, lawyers and the public" }, p: { ar: "دبلومات وبرامج تأهيل وورش تخصصية ومحاضرات توعوية، مع تسجيل وسداد إلكتروني متاح على مدار الساعة.", en: "Diplomas, qualification programmes, workshops and awareness lectures, with online registration and payment around the clock." }, c1: ["#programs", { ar: "تصفح الخطة السنوية", en: "Browse the annual plan" }], c2: ["#register", { ar: "سجّل الآن", en: "Register now" }] },
    { art: "community", l1: { ar: "خدمات إلكترونية بلا انتظار", en: "Online services, no waiting" }, l2: { ar: "متاحة 24/7", en: "Available 24/7" }, l3: { ar: "سجّل · ادفع · تابع طلبك · حمّل شهادتك", en: "Register · Pay · Track · Download certificates" }, p: { ar: "دخول موحد بالمفتاح الإلكتروني eKey، وسداد عبر بنفت وسداد مع إيصال رقمي فوري.", en: "Single sign-on with eKey and payment via BENEFIT and Sadad with an instant digital receipt." }, c1: ["#services", { ar: "الخدمات الإلكترونية", en: "e-Services" }], c2: ["#requests", { ar: "تابع طلبك", en: "Track a request" }] },
    { art: "judiciary", l1: { ar: "التسجيل مفتوح للدفعة السابعة", en: "Applications open for the seventh cohort" }, l2: { ar: "الدبلوم العالي في العلوم القضائية", en: "Higher Diploma in Judicial Sciences" }, l3: { ar: "720 ساعة تدريبية · يبدأ 17 يناير 2027", en: "720 training hours · starts 17 January 2027" }, p: { ar: "برنامج تأهيلي متكامل للمرشحين لشغل الوظائف القضائية ووظائف النيابة العامة.", en: "A full qualification programme for judicial and prosecution candidates." }, c1: ["P-2701", { ar: "تفاصيل الدبلوم", en: "Diploma details" }], c2: ["#register", { ar: "قدّم طلبك", en: "Apply" }] },
    { art: "officers", l1: { ar: "سلسلة الثقافة القانونية", en: "Legal Awareness Series" }, l2: { ar: "محاضرة عامة مجانية", en: "Free public lecture" }, l3: { ar: "حماية المستهلك في التجارة الإلكترونية · 15 ديسمبر", en: "Consumer protection in e-commerce · 15 December" }, p: { ar: "محاضرات مفتوحة للجمهور حضورياً وعن بُعد لتعريف أفراد المجتمع بحقوقهم وواجباتهم.", en: "Open lectures, on-site and online, that inform people of their rights and duties." }, c1: ["#news", { ar: "أجندة الفعاليات", en: "Events agenda" }], c2: ["#register", { ar: "سجّل حضورك", en: "Register to attend" }] }
  ];
  var slideTimer = null, slidePaused = false;
  function stopSlides() { if (slideTimer) { clearInterval(slideTimer); slideTimer = null; } }
  function wavesSvg() {
    return '<svg class="waves" viewBox="0 0 1366 600" preserveAspectRatio="none" aria-hidden="true"><path d="M0 440 C 300 330, 620 610, 1366 400 L1366 600 L0 600Z" fill="#C0394C" opacity=".35"/><path d="M0 505 C 380 400, 700 620, 1366 485 L1366 600 L0 600Z" fill="#D25A6A" opacity=".3"/><path d="M0 560 C 420 505, 820 650, 1366 560 L1366 600 L0 600Z" fill="#F0C9CF" opacity=".25"/></svg>';
  }
  VIEWS.home = function () {
    var slides = SLIDES.map(function (s, i) {
      var c1 = s.c1[0].charAt(0) === "#" ? '<a class="btn btn-gold" href="' + s.c1[0] + '">' + esc(L(s.c1[1])) + "</a>" : '<button type="button" class="btn btn-gold" data-action="open-program" data-id="' + s.c1[0] + '">' + esc(L(s.c1[1])) + "</button>";
      return '<div class="slide' + (i === curIdx ? " active" : "") + '" role="group" aria-roledescription="slide" aria-label="' + T("slide") + " " + (i + 1) + " / " + SLIDES.length + '" data-i="' + i + '"' + (i === curIdx ? "" : ' aria-hidden="true"') + '><div class="slide-bg" aria-hidden="true"></div>' + wavesSvg() +
        '<div class="wrap slide-inner"><div class="slide-copy">' +
        '<div class="l1">' + esc(L(s.l1)) + '</div><div class="l2">' + esc(L(s.l2)) + '</div><div class="l3">' + esc(L(s.l3)) + '</div><p class="p">' + esc(L(s.p)) + "</p>" +
        '<div class="ctas">' + c1 + '<a class="btn btn-ghost-light" href="' + s.c2[0] + '">' + esc(L(s.c2[1])) + "</a></div></div>" +
        '<div class="slide-art" aria-hidden="true"><svg viewBox="0 0 520 520" data-art="' + s.art + '"></svg></div></div></div>';
    }).join("");
    var counts = {};
    Object.keys(GROUPS).forEach(function (g) { counts[g] = D.programs.filter(function (p) { return p.audience.some(function (a) { return GROUPS[g].indexOf(a) >= 0; }); }).length; });
    var groupCards = ["judiciary", "community", "officers"].map(function (g) {
      return '<a class="pc" href="#programs" data-action="group" data-group="' + g + '"><svg class="ill" viewBox="0 0 420 320" data-ill="' + g + '" role="img" aria-label="' + esc(T("grp." + g)) + '"></svg><h3><small>' + T("programsWord") + "</small>" + T("grp." + g) + '</h3><div class="m">' + T("grpd." + g) + " · <b>" + T("programsCount") + ": " + counts[g] + "</b></div></a>";
    }).join("");
    var audChips = '<button type="button" class="chip" data-home-aud="" aria-pressed="' + (UI.homeAud === "") + '">' + T("allAud") + "</button>" +
      ["judges", "prosecution", "lawyers", "officers", "government", "public"].map(function (a) { return '<button type="button" class="chip" data-home-aud="' + a + '" aria-pressed="' + (UI.homeAud === a) + '">' + esc(L(D.audiences[a])) + "</button>"; }).join("");
    var typeSel = '<label class="field-inline"><span>' + T("type") + '</span><select id="homeType"><option value="">' + T("allTypes") + "</option>" + Object.keys(D.types).map(function (k) { return '<option value="' + k + '"' + (UI.homeType === k ? " selected" : "") + ">" + esc(L(D.types[k])) + "</option>"; }).join("") + "</select></label>";
    var services = D.services.map(function (s) { return '<a class="s" href="#' + (s.anchor || s.route) + '"><span class="ic">' + icon(s.icon) + "</span><span><b>" + esc(L(s.t)) + "</b><span>" + esc(L(s.d)) + "</span></span></a>"; }).join("");
    var I = D.institute;
    var roles = I.roles.map(function (r) { return '<div class="role"><div class="ic">' + icon(r.icon) + "</div><h3>" + esc(L(r.t)) + "</h3><p>" + esc(L(r.d)) + "</p></div>"; }).join("");
    var stats = I.stats.map(function (s) { return "<div><b>" + (s.suffix === "+" ? "+" : "") + s.n.toLocaleString("en-US") + (s.suffix === "/7" ? "/7" : "") + "</b><span>" + esc(L(s.t)) + "</span></div>"; }).join("");
    var pubs = D.publications.map(pubCard).join("");
    var news = D.news.slice().sort(function (a, b) { return b.date < a.date ? -1 : 1; }).filter(function (n) { return n.date <= "2026-12-31"; }).slice(0, 3).map(newsCard).join("");

    return '<section class="hero' + (slidePaused || S.nomotion ? " paused" : "") + '" aria-roledescription="carousel" aria-label="' + T("nav.home") + '" style="--slide-ms:' + SLIDE_MS + 'ms">' +
      '<div class="slides" id="slides" tabindex="0" aria-live="off">' + slides + "</div>" +
      '<button type="button" class="hero-arrow prev" data-slide="prev" aria-label="' + T("prev") + '">' + icon("chevL") + "</button>" +
      '<button type="button" class="hero-arrow next" data-slide="next" aria-label="' + T("next") + '">' + icon("chevR") + "</button>" +
      '<div class="hero-dots" role="group">' + SLIDES.map(function (s, i) { return '<button type="button" data-dot="' + i + '" aria-label="' + T("slide") + " " + (i + 1) + '"' + (i === curIdx ? ' aria-current="true"' : "") + "></button>"; }).join("") + "</div>" +
      '<button type="button" class="hero-pause" id="slidePause">' + (slidePaused || S.nomotion ? T("play") : T("pause")) + "</button></section>" +

      '<div class="strip"><div class="wrap"><ul>' +
      '<li><a href="https://www.lloc.gov.bh" target="_blank" rel="noopener">' + T("strip.laws") + "</a></li>" +
      '<li><a href="#news">' + T("strip.events") + "</a></li>" +
      '<li><a href="#services">' + T("strip.eservices") + "</a></li>" +
      '<li><a href="#library">' + T("strip.library") + "</a></li>" +
      '<li><a href="#verify">' + T("strip.verify") + "</a></li></ul>" +
      '<a class="contact" href="#contact">' + T("strip.contact") + ' <span class="b" aria-hidden="true"></span><span class="b247" title="24/7">24/7</span></a></div></div>' +

      '<section class="section"><div class="wrap"><div class="st"><h2>' + T("progTitle") + "</h2><p>" + T("progSub") + '</p></div><div class="pcards">' + groupCards + "</div>" +
      '<h3 style="font-size:1.35rem;margin:56px 0 16px">' + T("upcoming") + "</h3>" +
      '<div class="filters" role="group" aria-label="' + T("audience") + '">' + audChips + '<span class="spacer"></span>' + typeSel + '</div><div class="cards" id="homeProgs"></div>' +
      '<div class="more"><a class="btn btn-outline" href="#programs">' + icon("calendar") + T("fullPlan") + "</a></div></div></section>" +

      '<section class="section alt"><div class="wrap"><div class="st"><h2>' + T("eservTitle") + "</h2><p>" + T("eservSub") + '</p></div><div class="sgrid">' + services + "</div>" +
      '<p class="hint" style="text-align:center;margin-top:18px"><span class="live-dot" aria-hidden="true"></span>' + T("availNow") + " · " + esc(L(I.contact.support)) + "</p></div></section>" +

      '<section class="section"><div class="wrap"><div class="about-band"><div><div class="st" style="text-align:start;margin-bottom:16px"><h2 style="display:inline-block">' + T("aboutTitle") + "</h2></div><p>" + T("aboutLead") + '</p><div class="vm"><div><b>' + T("vision") + ": </b>" + esc(L(I.vision)) + "</div><div><b>" + T("mission") + ": </b>" + esc(L(I.mission)) + '</div></div><p style="margin-top:18px"><a class="btn btn-outline" href="#about">' + T("moreAbout") + '</a></p></div><div class="roles">' + roles + '</div></div><div class="stats">' + stats + '</div><p class="stats-note">' + T("statsNote") + "</p></div></section>" +

      '<section class="section alt"><div class="wrap"><div class="st"><h2>' + T("pubsTitle") + '</h2></div><div class="pubs" id="pubRail" tabindex="0" aria-label="' + T("pubsTitle") + '">' + pubs + "</div>" +
      '<div class="carousel-nav"><button type="button" class="icon-btn" data-rail="-1" aria-label="' + T("prev") + '">' + icon("chevL") + '</button><a class="btn btn-outline btn-sm" href="#library">' + T("allPubs") + '</a><button type="button" class="icon-btn" data-rail="1" aria-label="' + T("next") + '">' + icon("chevR") + "</button></div></div></section>" +

      '<section class="section"><div class="wrap"><div class="st"><h2>' + T("newsTitle") + '</h2></div><div class="news">' + news + '</div><div class="more"><a class="btn btn-outline" href="#news">' + T("allNews") + "</a></div></div></section>";
  };
  VIEWS.home.mount = function (main) {
    drawArt(main);
    renderHomeProgs();
    // صور حقيقية اختيارية للبانر: slide-1.jpg ... slide-4.jpg في نفس المجلد
    $$(".slide", main).forEach(function (sl, i) {
      var img = new Image();
      img.onload = function () { sl.classList.add("has-photo"); $(".slide-bg", sl).style.backgroundImage = "url('slide-" + (i + 1) + ".jpg')"; var art = $(".slide-art", sl); if (art) art.style.visibility = "hidden"; };
      img.onerror = function () { /* لا توجد صورة: تبقى الرسومات */ };
      img.src = "slide-" + (i + 1) + ".jpg";
    });
    var hero = $(".hero", main), rail = $("#slides");
    hero.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        var forward = (e.key === "ArrowLeft") === (document.documentElement.dir === "rtl");
        goSlide(curIdx + (forward ? 1 : -1), true);
      }
    });
    // السحب باللمس أو الفأرة
    var sx = null, sy = null;
    rail.addEventListener("pointerdown", function (e) { sx = e.clientX; sy = e.clientY; });
    rail.addEventListener("pointerup", function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        var forward = (dx > 0) === (document.documentElement.dir === "rtl");
        goSlide(curIdx + (forward ? 1 : -1), true);
      }
    });
    startSlides();
  };
  var curIdx = 0, SLIDE_MS = 6500;
  function goSlide(i, manual) {
    var r = $("#slides"); if (!r) return;
    var n = SLIDES.length; i = (i + n) % n;
    $$(".slide", r).forEach(function (s, k) {
      var on = k === i;
      s.classList.toggle("active", on);
      if (on) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true");
    });
    $$(".hero-dots button").forEach(function (b, k) {
      if (k === i) { b.removeAttribute("aria-current"); void b.offsetWidth; b.setAttribute("aria-current", "true"); } else b.removeAttribute("aria-current");
    });
    curIdx = i;
    if (manual) startSlides(); // إعادة ضبط المؤقت بعد التنقل اليدوي
  }
  function startSlides() {
    stopSlides();
    var hero = $(".hero");
    if (hero) hero.classList.toggle("paused", !!(slidePaused || S.nomotion));
    if (slidePaused || S.nomotion) return;
    slideTimer = setInterval(function () {
      if (!$(".hero") || document.hidden) return;
      goSlide(curIdx + 1);
    }, SLIDE_MS);
  }
  function drawArt(root) {
    $$("svg[data-art]", root).forEach(function (svg) {
      var k = svg.getAttribute("data-art");
      if (k === "hero") { window.ILLUS.hero(svg); return; }
      // حلقة نجوم + مشهد داخلي
      svg.innerHTML = '<circle cx="260" cy="260" r="238" fill="none" stroke="#E6C789" stroke-width="3" opacity=".55"/><circle cx="260" cy="260" r="200" fill="rgba(255,255,255,.07)"/><svg x="30" y="90" width="460" height="350" viewBox="0 0 420 320" class="inner"></svg>';
      window.ILLUS[k]($("svg.inner", svg));
    });
    $$("svg[data-ill]", root).forEach(function (svg) { window.ILLUS[svg.getAttribute("data-ill")](svg); });
    $$("svg[data-news]", root).forEach(function (svg) { window.ILLUS.newsArt(svg, svg.getAttribute("data-news")); });
  }
  function renderHomeProgs() {
    var box = $("#homeProgs"); if (!box) return;
    var list = D.programs.filter(function (p) {
      return (!UI.homeAud || p.audience.indexOf(UI.homeAud) >= 0) && (!UI.homeType || p.type === UI.homeType);
    }).sort(function (a, b) { return a.start < b.start ? -1 : 1; }).slice(0, 4);
    box.innerHTML = list.length ? list.map(progCard).join("") : '<div class="empty">' + T("noResults") + "</div>";
  }

  /* بطاقات مشتركة */
  function progCard(p) {
    var d = new Date(p.start + "T00:00:00");
    var pct = Math.round((1 - p.seatsLeft / p.seats) * 100);
    return '<article class="card"><div class="date"><span class="d num">' + String(d.getDate()).padStart(2, "0") + '</span><span class="m">' + fmtDate(p.start, { month: "long" }) + "<br>" + d.getFullYear() + '</span><span class="tag">' + esc(L(D.types[p.type])) + "</span></div>" +
      '<div class="body"><h3><button type="button" data-action="open-program" data-id="' + p.id + '">' + esc(L(p.title)) + '</button></h3><div class="meta"><span>' + icon("clock") + esc(L(p.duration)) + "</span><span>" + icon("users") + esc(audList(p)) + "</span><span>" + icon("pin") + esc(L(D.modes[p.mode])) + " · " + esc(L(p.location)) + "</span></div>" +
      '<div class="seats" title="' + T("seatsLeft") + ": " + p.seatsLeft + '"><i style="width:' + pct + '%"></i></div><span class="hint" style="margin:0">' + T("seatsLeft") + ": " + p.seatsLeft + " " + T("of") + " " + p.seats + "</span></div>" +
      '<div class="ft"><span class="fee ' + (p.fee ? "" : "free") + '">' + feeLabel(p.fee) + '</span><button type="button" class="btn btn-primary btn-sm" data-action="register-program" data-id="' + p.id + '">' + T("register") + "</button></div></article>";
  }
  function pubCard(b) {
    return '<button type="button" class="bk" data-action="open-pub" data-id="' + b.id + '"><div class="cv" style="background:' + b.color + '"><small>' + esc(L(D.pubTypes[b.type])) + " · " + b.year + "</small><b>" + esc(L(b.title)) + "</b><em>" + esc(L(b.author)) + "</em></div><p>" + esc(L(b.title)) + '</p><span class="sub">' + b.pages + " " + T("pages") + " · PDF</span></button>";
  }
  function newsCard(n) {
    var d = new Date(n.date + "T00:00:00");
    return '<article class="nw"><div class="im"><svg viewBox="0 0 480 300" data-news="' + n.img + '" role="img" aria-label="' + esc(L(n.title)) + '"></svg><span class="d num">' + String(d.getDate()).padStart(2, "0") + "<small>" + fmtDate(n.date, { month: "long" }) + '</small></span></div><span class="k">' + (n.kind === "event" ? T("kindEvent") : T("kindNews")) + '</span><h3><a href="#news" data-action="open-news" data-id="' + n.id + '">' + esc(L(n.title)) + "</a></h3><p>" + esc(L(n.body)) + "</p></article>";
  }

  /* ------------------------------------------------------------------
     9) البرامج والخطة السنوية
     ------------------------------------------------------------------ */
  VIEWS.programs = function () {
    var f = UI.progFilter;
    function opts(obj, sel, all) { return '<option value="">' + all + "</option>" + Object.keys(obj).map(function (k) { return '<option value="' + k + '"' + (sel === k ? " selected" : "") + ">" + esc(L(obj[k])) + "</option>"; }).join(""); }
    var months = '<option value="">' + T("allMonths") + "</option>" + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (m) { return '<option value="' + m + '"' + (String(f.month) === String(m) ? " selected" : "") + ">" + monthName(m) + "</option>"; }).join("");
    var groupChips = ["", "judiciary", "community", "officers"].map(function (g) { return '<button type="button" class="chip" data-group-chip="' + g + '" aria-pressed="' + (f.group === g) + '">' + (g ? T("grp." + g) : T("allAud")) + "</button>"; }).join("");
    return pageHead(T("programsHead"), T("programsLead"), T("nav.programs")) +
      '<div class="page-body"><div class="wrap">' +
      '<div class="filters" role="group">' + groupChips + "</div>" +
      '<div class="panel" style="margin-bottom:22px"><div class="filters" style="margin:0">' +
      '<div style="flex:1 1 240px"><label class="sr" for="pfQ">' + T("fSearch") + '</label><input type="search" id="pfQ" placeholder="' + T("fSearch") + '" value="' + esc(f.q) + '"></div>' +
      '<label class="field-inline"><span>' + T("audience") + '</span><select id="pfAud">' + opts(D.audiences, f.aud, T("allAud")) + "</select></label>" +
      '<label class="field-inline"><span>' + T("type") + '</span><select id="pfType">' + opts(D.types, f.type, T("allTypes")) + "</select></label>" +
      '<label class="field-inline"><span>' + T("mode") + '</span><select id="pfMode">' + opts(D.modes, f.mode, T("allModes")) + "</select></label>" +
      '<label class="field-inline"><span>' + T("month") + '</span><select id="pfMonth">' + months + "</select></label>" +
      '<label class="field-inline"><span>' + T("feeF") + '</span><select id="pfFee"><option value="">' + T("feeAll") + '</option><option value="free"' + (f.fee === "free" ? " selected" : "") + ">" + T("feeFree") + '</option><option value="paid"' + (f.fee === "paid" ? " selected" : "") + ">" + T("feePaid") + "</option></select></label>" +
      '<button type="button" class="btn btn-sm btn-outline" data-action="reset-filters">' + T("reset") + "</button></div></div>" +
      '<div class="filters" id="sec-plan"><strong id="pfCount" aria-live="polite"></strong><span class="spacer"></span><div class="view-switch" role="group">' +
      ["cards", "table", "cal"].map(function (v) { return '<button type="button" data-view="' + v + '" aria-pressed="' + (S.progView === v) + '">' + T(v === "cards" ? "vCards" : v === "table" ? "vTable" : "vCal") + "</button>"; }).join("") +
      '</div></div><div id="progResults"></div></div></div>';
  };
  VIEWS.programs.mount = function () { renderProgResults(); };
  function filteredPrograms() {
    var f = UI.progFilter, q = f.q.trim().toLowerCase();
    return D.programs.filter(function (p) {
      if (q && (L(p.title) + " " + p.code + " " + L(p.summary)).toLowerCase().indexOf(q) < 0) return false;
      if (f.aud && p.audience.indexOf(f.aud) < 0) return false;
      if (f.group && !p.audience.some(function (a) { return GROUPS[f.group].indexOf(a) >= 0; })) return false;
      if (f.type && p.type !== f.type) return false;
      if (f.mode && p.mode !== f.mode) return false;
      if (f.fee === "free" && p.fee > 0) return false;
      if (f.fee === "paid" && !p.fee) return false;
      if (f.month !== "") {
        var m = Number(f.month), s = new Date(p.start + "T00:00:00"), e = new Date(p.end + "T00:00:00");
        var ms = new Date(2027, m, 1), me = new Date(2027, m + 1, 0);
        if (e < ms || s > me) return false;
      }
      return true;
    }).sort(function (a, b) { return a.start < b.start ? -1 : 1; });
  }
  function renderProgResults() {
    var list = filteredPrograms(), box = $("#progResults");
    $("#pfCount").textContent = list.length + " " + T("results");
    if (!list.length) { box.innerHTML = '<div class="empty">' + T("noResults") + "</div>"; return; }
    if (S.progView === "table") {
      box.innerHTML = '<div class="scroll-x"><table class="data"><thead><tr><th>' + T("code") + "</th><th>" + T("program") + "</th><th>" + T("type") + "</th><th>" + T("audience") + "</th><th>" + T("start") + "</th><th>" + T("duration") + "</th><th>" + T("mode") + "</th><th>" + T("fee") + "</th><th></th></tr></thead><tbody>" +
        list.map(function (p) {
          return '<tr><td dir="ltr" class="num">' + p.code + '</td><td><button type="button" class="btn-link" data-action="open-program" data-id="' + p.id + '">' + esc(L(p.title)) + "</button></td><td>" + esc(L(D.types[p.type])) + "</td><td>" + esc(audList(p)) + '</td><td class="num">' + fmtDate(p.start) + "</td><td>" + esc(L(p.duration)) + "</td><td>" + esc(L(D.modes[p.mode])) + '</td><td class="num"><span class="fee ' + (p.fee ? "" : "free") + '">' + feeLabel(p.fee) + '</span></td><td><button type="button" class="btn btn-primary btn-sm" data-action="register-program" data-id="' + p.id + '">' + T("register") + "</button></td></tr>";
        }).join("") + "</tbody></table></div>";
    } else if (S.progView === "cal") {
      var now = new Date(); var curM = now.getFullYear() === 2027 ? now.getMonth() : -1;
      var head = '<div class="gh" style="text-align:start">' + T("calendarOf") + "</div>" + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (m) { return '<div class="gh' + (m === curM ? " now" : "") + '">' + monthName(m) + "</div>"; }).join("");
      var rows = list.map(function (p) {
        var s = new Date(p.start + "T00:00:00"), e = new Date(p.end + "T00:00:00");
        var cells = "";
        for (var m = 0; m < 12; m++) {
          var ms = new Date(2027, m, 1), me = new Date(2027, m + 1, 0), dim = me.getDate();
          var bar = "";
          if (!(e < ms || s > me)) {
            var from = s > ms ? (s.getDate() - 1) / dim : 0, to = e < me ? e.getDate() / dim : 1;
            to = Math.max(to, from + 0.12);
            var cls = p.type === "exam" ? "exam" : p.type === "awareness" ? "awareness" : "";
            var side = document.documentElement.dir === "rtl" ? "right" : "left";
            bar = '<span class="bar ' + cls + '" style="' + side + ":" + (from * 100).toFixed(1) + "%;width:" + ((to - from) * 100).toFixed(1) + '%" title="' + esc(L(p.title)) + " · " + fmtDate(p.start) + " – " + fmtDate(p.end) + '"></span>';
          }
          cells += '<div class="' + (m === curM ? "now" : "") + '">' + bar + "</div>";
        }
        return '<div class="gl"><button type="button" data-action="open-program" data-id="' + p.id + '" title="' + esc(L(p.title)) + '">' + esc(L(p.title)) + "</button></div>" + cells;
      }).join("");
      box.innerHTML = '<div class="scroll-x"><div class="gantt">' + head + rows + '</div></div><div class="legend"><span><i style="background:var(--crimson)"></i>' + T("legendProg") + '</span><span><i style="background:var(--gold)"></i>' + T("legendExam") + '</span><span><i style="background:var(--info)"></i>' + T("legendAw") + "</span></div>";
    } else {
      box.innerHTML = '<div class="cards">' + list.map(progCard).join("") + "</div>";
    }
  }
  function openProgram(id) {
    var p = prog(id); if (!p) return;
    var li = function (arr) { return '<ul class="bul">' + arr.map(function (x) { return "<li>" + esc(L(x)) + "</li>"; }).join("") + "</ul>"; };
    openModal(
      '<span class="tag">' + esc(L(D.types[p.type])) + '</span> <span class="tag" dir="ltr">' + p.code + '</span><h2 id="modalTitle" style="margin-top:8px">' + esc(L(p.title)) + '</h2><p class="lead">' + esc(L(p.summary)) + "</p>" +
      '<dl class="detail-grid"><div><dt>' + T("start") + "</dt><dd>" + fmtDate(p.start) + "</dd></div><div><dt>" + T("end") + "</dt><dd>" + fmtDate(p.end) + "</dd></div><div><dt>" + T("duration") + "</dt><dd>" + esc(L(p.duration)) + "</dd></div>" +
      "<div><dt>" + T("mode") + "</dt><dd>" + esc(L(D.modes[p.mode])) + "</dd></div><div><dt>" + T("location") + "</dt><dd>" + esc(L(p.location)) + "</dd></div><div><dt>" + T("fee") + '</dt><dd class="' + (p.fee ? "" : "fee free") + '">' + feeLabel(p.fee) + "</dd></div>" +
      '<div style="grid-column:1/-1"><dt>' + T("audience") + "</dt><dd>" + esc(audList(p)) + "</dd></div></dl>" +
      "<h3>" + T("objectives") + "</h3>" + li(p.objectives) + "<h3>" + T("axes") + "</h3>" + li(p.axes) + "<h3>" + T("conditions") + "</h3>" + li(p.conditions) +
      (p.seatsLeft / p.seats < 0.25 ? '<p class="demo-hint">' + T("seatsWarn") + ": " + p.seatsLeft + " " + T("of") + " " + p.seats + "</p>" : '<p class="hint">' + T("seatsLeft") + ": " + p.seatsLeft + " " + T("of") + " " + p.seats + "</p>") +
      '<div class="modal-actions"><button type="button" class="btn btn-primary" data-action="register-program" data-id="' + p.id + '">' + icon("edit") + T("register") + '</button><button type="button" class="btn btn-outline" data-action="register-program" data-id="' + p.id + '" data-kind="inst">' + icon("building") + T("nominate") + "</button></div>",
      { noAutofocus: true }
    );
  }

  /* ------------------------------------------------------------------
     10) التسجيل والترشح الإلكتروني
     ------------------------------------------------------------------ */
  var regState = { kind: "individual", files: [], letter: [], nominees: [{ name: "", cpr: "", job: "" }], done: null };
  VIEWS.register = function () {
    var head = pageHead(T("regHead"), T("regLead"), T("f.register"));
    if (!S.user) return head + '<div class="page-body"><div class="wrap">' + loginNeeded("register") + "</div></div>";
    if (regState.done) return head + '<div class="page-body"><div class="wrap">' + regSuccess(regState.done) + "</div></div>";
    var open = D.programs.slice().sort(function (a, b) { return a.start < b.start ? -1 : 1; });
    var progOpts = '<option value="">' + T("selectProgram") + "</option>" + open.map(function (p) { return '<option value="' + p.id + '"' + (UI.regProgram === p.id ? " selected" : "") + ">" + esc(L(p.title)) + " — " + fmtDate(p.start) + "</option>"; }).join("");
    var u = S.user, ind = regState.kind === "individual";
    var sel = prog(UI.regProgram);
    var summary = sel ? '<div class="panel side-sticky"><h2>' + T("summary") + '</h2><span class="tag">' + esc(L(D.types[sel.type])) + '</span><h3 style="margin-top:8px">' + esc(L(sel.title)) + '</h3><div class="meta" style="margin:10px 0"><span>' + icon("calendar") + fmtDate(sel.start) + " – " + fmtDate(sel.end) + "</span><span>" + icon("clock") + esc(L(sel.duration)) + "</span><span>" + icon("pin") + esc(L(sel.location)) + '</span></div><div class="summary-row total"><span>' + T("feeNote") + '</span><span class="num">' + feeLabel(sel.fee) + "</span></div>" + '<h3>' + T("conditions") + '</h3><ul class="bul" style="padding-inline-start:18px;font-size:.88rem">' + sel.conditions.map(function (c) { return "<li>" + esc(L(c)) + "</li>"; }).join("") + "</ul></div>"
      : '<div class="panel side-sticky"><h2>' + T("summary") + '</h2><p class="muted">' + T("selectProgram") + "</p></div>";
    var fld = function (id, label, input, req, full, err) { return '<div class="field' + (full ? " full" : "") + '" id="f-' + id + '"><label for="' + id + '">' + label + (req ? ' <span class="req">*</span>' : "") + "</label>" + input + '<div class="err">' + (err || T("required")) + "</div></div>"; };
    var common = fld("rProg", T("selectProgram"), '<select id="rProg" style="width:100%">' + progOpts + "</select>", true, true);
    var body;
    if (ind) {
      body = common +
        fld("rCpr", T("cpr"), '<input id="rCpr" class="prefill" readonly dir="ltr" value="' + esc(u.cpr) + '">', true) +
        fld("rName", T("fullName"), '<input id="rName" class="prefill" readonly value="' + esc(L(u.name)) + '">', true) +
        fld("rEmail", T("email"), '<input id="rEmail" type="email" dir="ltr" value="' + esc(u.email) + '" autocomplete="email">', true, false, T("emailErr")) +
        fld("rMobile", T("mobile"), '<input id="rMobile" type="tel" dir="ltr" inputmode="numeric" maxlength="8" value="' + esc(u.mobile) + '" placeholder="3xxxxxxx">', true, false, T("mobileErr")) +
        fld("rEmployer", T("employer"), '<input id="rEmployer" value="' + esc(L(u.employer)) + '">', true) +
        fld("rJob", T("jobTitle"), '<input id="rJob" value="' + (S.lang === "ar" ? "محامية" : "Lawyer") + '">', true) +
        fld("rQual", T("qualification"), '<select id="rQual" style="width:100%"><option>' + T("q1") + "</option><option>" + T("q2") + "</option><option>" + T("q3") + "</option><option>" + T("q4") + "</option><option>" + T("q5") + "</option></select>", true) +
        fld("rNotes", T("notes"), '<textarea id="rNotes"></textarea>', false, true) +
        '<div class="field full" id="f-files"><label>' + T("attachments") + ' <span class="req">*</span></label>' + dropzone("files") + '<div class="err">' + T("attachReq") + "</div></div>";
    } else {
      body = common +
        fld("iEntity", T("entity"), '<input id="iEntity" value="' + (S.lang === "ar" ? "وزارة العدل والشؤون الإسلامية والأوقاف" : "Ministry of Justice") + '">', true) +
        fld("iType", T("entityType"), '<select id="iType" style="width:100%"><option>' + T("et1") + "</option><option>" + T("et2") + '</option><option selected>' + T("et3") + "</option><option>" + T("et4") + "</option><option>" + T("et5") + "</option></select>", true) +
        fld("iCoord", T("coordinator"), '<input id="iCoord" value="' + esc(L(u.name)) + '">', true) +
        fld("iEmail", T("coordEmail"), '<input id="iEmail" type="email" dir="ltr" value="' + esc(u.email) + '">', true, false, T("emailErr")) +
        fld("iMobile", T("mobile"), '<input id="iMobile" type="tel" dir="ltr" maxlength="8" inputmode="numeric" value="' + esc(u.mobile) + '">', true, false, T("mobileErr")) +
        '<div class="field full" id="f-nominees"><label>' + T("nominees") + ' <span class="req">*</span></label><div class="nominees" id="nomineeList"></div><button type="button" class="btn btn-outline btn-sm" data-action="add-nominee" style="margin-top:10px">' + icon("plus") + T("addNominee") + '</button><div class="err">' + T("required") + "</div></div>" +
        '<div class="field full" id="f-letter"><label>' + T("nominationLetter") + ' <span class="req">*</span></label>' + dropzone("letter") + '<div class="err">' + T("letterReq") + "</div></div>";
    }
    return head + '<div class="page-body"><div class="wrap"><div class="two-col"><div class="panel">' +
      '<div class="tabs" role="tablist"><button type="button" role="tab" data-regkind="individual" aria-selected="' + ind + '">' + icon("user") + " " + T("tabInd") + '</button><button type="button" role="tab" data-regkind="institutional" aria-selected="' + !ind + '">' + icon("building") + " " + T("tabInst") + "</button></div>" +
      '<form id="regForm" novalidate><div class="form-grid">' + body +
      '<div class="field full" id="f-decl"><label class="check"><input type="checkbox" id="rDecl"><span>' + T("declare") + '</span></label><div class="err">' + T("declareErr") + "</div></div>" +
      '</div><div class="modal-actions"><button type="submit" class="btn btn-primary">' + icon("check") + T("submit") + "</button></div></form></div>" + summary + "</div></div></div>";
  };
  VIEWS.register.mount = function () {
    if (!S.user || regState.done) return;
    renderFiles("files"); renderFiles("letter"); renderNominees();
    $$(".dropzone").forEach(function (dz) {
      dz.addEventListener("dragover", function (e) { e.preventDefault(); dz.classList.add("drag"); });
      dz.addEventListener("dragleave", function () { dz.classList.remove("drag"); });
      dz.addEventListener("drop", function (e) { e.preventDefault(); dz.classList.remove("drag"); addFiles(dz.getAttribute("data-bucket"), e.dataTransfer.files); });
    });
  };
  function dropzone(bucket) {
    return '<div class="dropzone" data-bucket="' + bucket + '">' + icon("upload") + "<p style=\"margin:6px 0 0\">" + T("attachHint") + '</p><input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" data-bucket="' + bucket + '" aria-label="' + T("attachments") + '"></div><ul class="files" id="list-' + bucket + '"></ul>';
  }
  function addFiles(bucket, fileList) {
    Array.prototype.forEach.call(fileList, function (f) {
      if (!/\.(pdf|jpe?g|png)$/i.test(f.name)) { toast(T("fileType") + ": " + f.name, "warn"); return; }
      if (f.size > 5 * 1024 * 1024) { toast(T("fileTooBig") + ": " + f.name, "warn"); return; }
      regState[bucket].push({ name: f.name, size: f.size });
    });
    renderFiles(bucket);
  }
  function renderFiles(bucket) {
    var ul = $("#list-" + bucket); if (!ul) return;
    ul.innerHTML = regState[bucket].map(function (f, i) {
      return "<li>" + icon("file") + '<span>' + esc(f.name) + '</span><span class="sz num">' + (f.size / 1024).toFixed(0) + ' KB</span><button type="button" class="icon-btn" data-action="remove-file" data-bucket="' + bucket + '" data-i="' + i + '" aria-label="' + T("remove") + " " + esc(f.name) + '">' + icon("trash") + "</button></li>";
    }).join("");
  }
  function renderNominees() {
    var box = $("#nomineeList"); if (!box) return;
    box.innerHTML = regState.nominees.map(function (n, i) {
      return '<div class="nominee"><div class="field"><label for="nn' + i + '">' + T("nomineeName") + '</label><input id="nn' + i + '" data-nom="' + i + '" data-k="name" value="' + esc(n.name) + '"></div>' +
        '<div class="field"><label for="nc' + i + '">' + T("nomineeCpr") + '</label><input id="nc' + i + '" data-nom="' + i + '" data-k="cpr" dir="ltr" inputmode="numeric" maxlength="9" value="' + esc(n.cpr) + '"></div>' +
        '<div class="field"><label for="nj' + i + '">' + T("jobTitle") + '</label><input id="nj' + i + '" data-nom="' + i + '" data-k="job" value="' + esc(n.job) + '"></div>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="remove-nominee" data-i="' + i + '"' + (regState.nominees.length < 2 ? " disabled" : "") + ">" + T("remove") + "</button></div>";
    }).join("");
  }
  function submitRegistration() {
    var ok = true, ind = regState.kind === "individual";
    function mark(id, bad) { var f = $("#f-" + id); if (f) f.classList.toggle("invalid", !!bad); if (bad) ok = false; }
    var progId = $("#rProg").value; mark("rProg", !progId);
    if (ind) {
      mark("rEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#rEmail").value.trim()));
      mark("rMobile", !/^[361]\d{7}$/.test($("#rMobile").value.trim()));
      mark("rEmployer", !$("#rEmployer").value.trim());
      mark("rJob", !$("#rJob").value.trim());
      mark("files", regState.files.length === 0);
    } else {
      mark("iEntity", !$("#iEntity").value.trim());
      mark("iCoord", !$("#iCoord").value.trim());
      mark("iEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#iEmail").value.trim()));
      mark("iMobile", !/^[361]\d{7}$/.test($("#iMobile").value.trim()));
      var validNom = regState.nominees.filter(function (n) { return n.name.trim() && /^\d{9}$/.test(n.cpr.trim()); });
      mark("nominees", validNom.length === 0 || validNom.length !== regState.nominees.length);
      mark("letter", regState.letter.length === 0);
    }
    mark("decl", !$("#rDecl").checked);
    if (!ok) { var first = $(".field.invalid input, .field.invalid select, .field.invalid textarea"); if (first) first.focus(); toast(T("required"), "warn"); return; }
    var p = prog(progId);
    S.seq += 1;
    var ref = "JSLI-2026-" + String(S.seq).padStart(6, "0");
    var count = ind ? 1 : regState.nominees.length;
    var instant = p.type === "awareness";
    var r = { ref: ref, programId: p.id, kind: ind ? "individual" : "institutional", status: instant ? "completed" : "review", created: nowISO(), fee: p.fee * count, paid: false, count: count, files: (ind ? regState.files : regState.letter).map(function (f) { return f.name; }), history: [{ s: "review", at: nowISO() }] };
    if (instant) { r.history.push({ s: "accepted", at: nowISO() }); r.history.push({ s: "completed", at: nowISO() }); }
    S.requests.unshift(r);
    notify(
      instant ? "تم تأكيد تسجيلك في «" + p.title.ar + "» برقم " + ref + "." : "تم استلام طلبك " + ref + " لبرنامج «" + p.title.ar + "» وهو الآن قيد المراجعة.",
      instant ? "Your seat in “" + p.title.en + "” is confirmed (" + ref + ")." : "Request " + ref + " for “" + p.title.en + "” received and under review."
    );
    save();
    regState = { kind: regState.kind, files: [], letter: [], nominees: [{ name: "", cpr: "", job: "" }], done: { ref: ref, instant: instant, fee: r.fee } };
    render();
  }
  function regSuccess(d) {
    return '<div class="panel success"><div class="big">' + icon("check") + "</div><h2>" + T("sentTitle") + '</h2><p class="muted">' + T("refNo") + '</p><p><span class="ref">' + d.ref + '</span> <button type="button" class="btn btn-sm btn-outline copy-btn" data-action="copy" data-copy="' + d.ref + '">' + icon("copy") + T("copy") + '</button></p><p class="muted" style="max-width:560px;margin-inline:auto">' + (d.instant ? T("sentAw") : T("sentP")) + "</p>" +
      (d.fee ? '<p><strong>' + T("feeNote") + ": " + money(d.fee) + "</strong></p>" : "") +
      '<div class="modal-actions" style="justify-content:center"><a class="btn btn-primary" href="#requests">' + icon("list") + T("trackNow") + '</a><button type="button" class="btn btn-outline" data-action="new-reg">' + T("newReq") + "</button></div></div>";
  }

  /* ------------------------------------------------------------------
     11) متابعة الطلبات والإشعارات
     ------------------------------------------------------------------ */
  var cancelArm = null;
  VIEWS.requests = function () {
    var head = pageHead(T("reqHead"), T("reqLead"), T("myRequests"));
    if (!S.user) return head + '<div class="page-body"><div class="wrap">' + loginNeeded("requests") + "</div></div>";
    var st = ["review", "accepted", "pending_payment", "completed"];
    var kpis = st.map(function (s) {
      var n = S.requests.filter(function (r) { return r.status === s; }).length;
      return '<button type="button" class="kpi k-' + s + '" data-reqfilter="' + s + '" style="text-align:start;cursor:pointer;font:inherit" aria-pressed="' + (UI.reqFilter === s) + '"><b>' + n + "</b><span>" + T("s." + s) + "</span></button>";
    }).join("");
    var list = S.requests.filter(function (r) { return !UI.reqFilter || r.status === UI.reqFilter; });
    var chips = '<button type="button" class="chip" data-reqfilter="" aria-pressed="' + (UI.reqFilter === "") + '">' + T("all") + " (" + S.requests.length + ")</button>" + st.concat(["cancelled"]).map(function (s) { return '<button type="button" class="chip" data-reqfilter="' + s + '" aria-pressed="' + (UI.reqFilter === s) + '">' + T("s." + s) + "</button>"; }).join("");
    var cards = list.length ? list.map(reqCard).join("") : '<div class="empty">' + T("noReqs") + ' <a class="btn-link" href="#programs">' + T("register") + "</a></div>";
    var notifs = '<div class="panel side-sticky"><h2 style="display:flex;justify-content:space-between;align-items:center;gap:8px">' + T("notifCenter") + ' <button type="button" class="btn-link" style="font-size:.8rem" data-action="mark-read">' + T("markAll") + '</button></h2><ul class="notif-list">' +
      (S.notifications.length ? S.notifications.map(function (n) { return '<li class="' + (n.read ? "read" : "") + '"><span class="dot" aria-hidden="true"></span><span>' + esc(L(n.t)) + "<small>" + fmtDateTime(n.at) + "</small></span></li>"; }).join("") : "<li>" + T("noNotif") + "</li>") + "</ul></div>";
    return head + '<div class="page-body"><div class="wrap"><div class="kpis">' + kpis + '</div><div class="two-col"><div><div class="filters">' + chips + "</div>" + cards + "</div>" + notifs + "</div></div></div>";
  };
  function reqCard(r) {
    var p = prog(r.programId);
    var flow = r.fee > 0 ? ["review", "accepted", "pending_payment", "completed"] : ["review", "accepted", "completed"];
    var reached = r.history.map(function (h) { return h.s; });
    var tl = flow.map(function (s) {
      var h = null; r.history.forEach(function (x) { if (x.s === s) h = x; });
      return '<li class="' + (reached.indexOf(s) >= 0 ? "done" : "") + '"><b>' + T("s." + s) + "</b>" + (h ? fmtDateTime(h.at) : "—") + "</li>";
    }).join("");
    var rec = S.receipts.filter(function (x) { return x.ref === r.ref; })[0];
    var acts = "";
    if (r.status === "pending_payment") acts += '<button type="button" class="btn btn-primary btn-sm" data-action="pay-request" data-ref="' + r.ref + '">' + icon("card") + T("payNow") + "</button>";
    if (rec) acts += '<button type="button" class="btn btn-outline btn-sm" data-action="view-receipt" data-no="' + rec.no + '">' + icon("receipt") + T("viewReceipt") + "</button>";
    if (r.cert) acts += '<button type="button" class="btn btn-outline btn-sm" data-action="view-cert" data-no="' + r.cert + '">' + icon("award") + T("viewCert") + "</button>";
    if (r.status === "completed" || r.status === "accepted" || r.status === "pending_payment") acts += '<button type="button" class="btn btn-outline btn-sm" data-action="view-letter" data-ref="' + r.ref + '">' + icon("file") + T("letter") + "</button>";
    if (r.status === "review" || (r.status === "accepted" && !r.fee)) acts += '<button type="button" class="btn btn-outline btn-sm" data-action="simulate" data-ref="' + r.ref + '">' + icon("gavel") + T("simulate") + "</button>";
    if (r.status === "review" || r.status === "pending_payment") acts += '<button type="button" class="btn btn-sm btn-outline" style="border-color:var(--bad);color:var(--bad)" data-action="cancel" data-ref="' + r.ref + '">' + (cancelArm === r.ref ? T("confirmCancel") : T("cancelReq")) + "</button>";
    return '<article class="req' + (r.status === "pending_payment" ? " attn" : "") + '"><div class="req-head"><div><h3>' + esc(p ? L(p.title) : r.programId) + '</h3><div class="sub"><span dir="ltr" class="num">' + r.ref + "</span><span>" + T("submitted") + ": " + fmtDate(r.created) + "</span><span>" + T("kind") + ": " + (r.kind === "individual" ? T("kInd") : T("kInst") + (r.count ? " (" + r.count + ")" : "")) + "</span><span>" + T("amount") + ": " + feeLabel(r.fee) + "</span></div></div>" +
      '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px"><span class="status st-' + r.status + '">' + T("s." + r.status) + "</span>" + (r.status === "pending_payment" ? '<small style="color:var(--warn);font-weight:700">' + T("needsAction") + "</small>" : "") + "</div></div>" +
      (acts ? '<div class="req-actions">' + acts + "</div>" : "") + (r.status !== "cancelled" ? '<ol class="timeline">' + tl + "</ol>" : "") + "</article>";
  }
  function simulateDecision(ref) {
    var r = reqByRef(ref), p = r && prog(r.programId); if (!r) return;
    if (r.status === "review") {
      r.history.push({ s: "accepted", at: nowISO() });
      if (r.fee > 0) {
        r.status = "pending_payment"; r.history.push({ s: "pending_payment", at: nowISO() });
        notify("تم قبول طلبك " + ref + ". يرجى سداد الرسوم (" + Number(r.fee).toFixed(3) + " د.ب) لتأكيد المقعد.", "Request " + ref + " accepted. Please pay BHD " + Number(r.fee).toFixed(3) + " to confirm your seat.");
      } else {
        r.status = "accepted";
        notify("تم قبول طلبك " + ref + " لبرنامج «" + p.title.ar + "».", "Request " + ref + " for “" + p.title.en + "” was accepted.");
      }
    } else if (r.status === "accepted") {
      r.status = "completed"; r.history.push({ s: "completed", at: nowISO() });
      notify("اكتمل طلبك " + ref + " وتم تأكيد مقعدك في البرنامج.", "Request " + ref + " is complete and your seat is confirmed.");
    }
    save(); toast(T("decided")); render();
  }

  /* ------------------------------------------------------------------
     12) السداد الإلكتروني
     ------------------------------------------------------------------ */
  var payState = { step: 1, ref: "", method: "benefitpay", card: {}, sadad: "", receipt: null };
  VIEWS.payment = function () {
    var head = pageHead(T("payHead"), T("payLead"), T("f.pay"));
    var steps = '<ol class="steps">' + [1, 2, 3, 4].map(function (i) { return '<li class="' + (i < payState.step ? "done" : i === payState.step ? "cur" : "") + '">' + T("step" + i) + "</li>"; }).join("") + "</ol>";
    var r = reqByRef(payState.ref), p = r && prog(r.programId);
    var content = "";
    if (payState.step === 1) {
      var due = S.user ? S.requests.filter(function (x) { return x.status === "pending_payment"; }) : [];
      content = (S.user ? "<h2>" + T("payable") + "</h2>" + (due.length ? '<div role="radiogroup" style="display:grid;gap:10px">' + due.map(function (x) {
        var pp = prog(x.programId);
        return '<button type="button" class="pay-item" role="radio" aria-checked="' + (payState.ref === x.ref) + '" data-payref="' + x.ref + '">' + icon("receipt") + "<span><b>" + esc(L(pp.title)) + '</b><br><small class="muted num" dir="ltr">' + x.ref + '</small></span><span class="amt num">' + money(x.fee) + "</span></button>";
      }).join("") + "</div>" : '<div class="empty">' + T("nothingDue") + "</div>") : loginNeeded("payment")) +
        '<h3 style="margin-top:26px">' + T("guestPay") + '</h3><p class="hint">' + T("guestPayP") + '</p><form id="guestPay" class="form-grid" style="margin-top:10px" novalidate><div class="field"><label for="gRef">' + T("refNo") + '</label><input id="gRef" dir="ltr" placeholder="' + T("refPh") + '"></div><div class="field"><label for="gCpr">' + T("cpr") + '</label><input id="gCpr" dir="ltr" inputmode="numeric" maxlength="9" placeholder="900512345"></div><div class="full"><button type="submit" class="btn btn-outline btn-sm">' + T("find") + '</button><div id="gMsg"></div></div></form>' +
        '<div class="modal-actions"><button type="button" class="btn btn-primary" data-action="pay-next"' + (payState.ref ? "" : " disabled") + ">" + T("continue") + "</button></div>";
    } else if (payState.step === 2) {
      var M = [["benefitpay", "#E30613", "BenefitPay"], ["debit", "#C8102E", "BENEFIT"], ["credit", "#1A1F71", "VISA"], ["sadad", "#0E7C3A", "SADAD"]];
      content = "<h2>" + T("chooseMethod") + '</h2><div class="methods" role="radiogroup">' + M.map(function (m) {
        var key = m[0] === "benefitpay" ? "mBenefitPay" : m[0] === "debit" ? "mDebit" : m[0] === "credit" ? "mCredit" : "mSadad";
        return '<button type="button" class="method" role="radio" aria-checked="' + (payState.method === m[0]) + '" data-method="' + m[0] + '"><span class="logo" style="background:' + m[1] + '">' + m[2] + "</span><span><b>" + T(key) + "</b><small>" + T(key + "D") + "</small></span></button>";
      }).join("") + '</div><div id="methodForm" style="margin-top:20px">' + methodForm() + "</div>" +
        '<div class="modal-actions"><button type="button" class="btn btn-outline" data-action="pay-back">' + T("back") + "</button>" + (payState.method === "benefitpay" ? '<button type="button" class="btn btn-primary" data-action="pay-confirm">' + T("confirmPay") + "</button>" : payState.method === "sadad" ? '<button type="button" class="btn btn-primary" data-action="pay-confirm">' + T("sadadSim") + "</button>" : '<button type="button" class="btn btn-primary" data-action="pay-card">' + T("continue") + "</button>") + "</div>";
    } else if (payState.step === 3) {
      content = '<div id="otpBox"><h2>' + T("otpTitle") + '</h2><p class="muted">' + T("otpP") + '</p><form id="otpForm" novalidate><div class="field" id="f-otp" style="max-width:260px"><label for="otp">' + T("otp") + '</label><input id="otp" dir="ltr" inputmode="numeric" maxlength="6" autocomplete="one-time-code" style="letter-spacing:.4em;font-size:1.2rem;text-align:center"><div class="err">' + T("otpErr") + '</div></div><p class="demo-hint" style="max-width:260px">' + T("otpDemo") + '</p><div class="modal-actions"><button type="button" class="btn btn-outline" data-action="pay-back">' + T("back") + '</button><button type="submit" class="btn btn-primary">' + icon("lock") + T("confirmPay") + "</button></div></form></div>";
    } else {
      content = '<div class="success" style="padding-top:0"><div class="big">' + icon("check") + "</div><h2>" + T("paidOk") + "</h2></div>" + receiptHtml(payState.receipt) + '<div class="modal-actions" style="justify-content:center">' + printBtn("receipt") + '<a class="btn btn-primary" href="#requests">' + T("toRequests") + "</a></div>";
    }
    var side = r ? '<div class="panel side-sticky"><h2>' + T("summary") + '</h2><div class="summary-row"><span>' + T("item") + '</span><span style="text-align:end">' + esc(L(p.title)) + '</span></div><div class="summary-row"><span>' + T("refNo") + '</span><span class="num" dir="ltr">' + r.ref + '</span></div><div class="summary-row"><span>' + T("fee") + '</span><span class="num">' + money(r.fee) + '</span></div><div class="summary-row"><span>' + T("serviceFee") + '</span><span class="num">' + money(0) + '</span></div><div class="summary-row total"><span>' + T("total") + '</span><span class="num">' + money(r.fee) + '</span></div><p class="secure">' + icon("lock") + T("secure") + "</p></div>"
      : '<div class="panel side-sticky"><h2>' + T("summary") + '</h2><p class="muted">' + T("step1") + '</p><p class="secure">' + icon("lock") + T("secure") + "</p></div>";
    return head + '<div class="page-body"><div class="wrap">' + steps + '<div class="two-col"><div class="panel">' + content + "</div>" + side + "</div></div></div>";
  };
  VIEWS.payment.mount = function () {
    if (payState.step === 2 && payState.method === "benefitpay") drawQr();
    if (payState.step === 3) { var o = $("#otp"); if (o) o.focus(); }
  };
  function methodForm() {
    var m = payState.method;
    if (m === "benefitpay") return '<div style="text-align:center"><div class="qr" id="qr" role="img" aria-label="QR"></div><p class="muted">' + T("scanQr") + "</p></div>";
    if (m === "sadad") { if (!payState.sadad) payState.sadad = "5" + randDigits(11); return '<div class="result-box neutral"><b>' + T("sadadBill") + ':</b> <span class="ref" style="font-size:1.2rem">' + payState.sadad + '</span> <button type="button" class="btn btn-sm btn-outline" data-action="copy" data-copy="' + payState.sadad + '">' + icon("copy") + T("copy") + '</button><p style="margin:8px 0 0">' + T("sadadP") + "</p></div>"; }
    return '<form id="cardForm" class="form-grid" novalidate>' +
      '<div class="field full" id="f-cNo"><label for="cNo">' + T("cardNo") + ' <span class="req">*</span></label><input id="cNo" dir="ltr" inputmode="numeric" autocomplete="cc-number" maxlength="19" placeholder="4000 0000 0000 0002"><div class="err">' + T("cardErr") + "</div></div>" +
      '<div class="field full" id="f-cName"><label for="cName">' + T("cardName") + ' <span class="req">*</span></label><input id="cName" dir="ltr" autocomplete="cc-name" value="' + esc(S.user ? S.user.name.en.toUpperCase() : "") + '"><div class="err">' + T("required") + "</div></div>" +
      '<div class="field" id="f-cExp"><label for="cExp">' + T("expiry") + ' <span class="req">*</span></label><input id="cExp" dir="ltr" inputmode="numeric" autocomplete="cc-exp" maxlength="5" placeholder="08/29"><div class="err">' + T("expErr") + "</div></div>" +
      '<div class="field" id="f-cCvv"><label for="cCvv">' + T("cvv") + ' <span class="req">*</span></label><input id="cCvv" dir="ltr" inputmode="numeric" autocomplete="cc-csc" maxlength="3" type="password"><div class="err">' + T("cvvErr") + "</div></div></form>";
  }
  function drawQr() {
    var q = $("#qr"); if (!q) return;
    var seed = payState.ref.split("").reduce(function (a, c) { return a + c.charCodeAt(0); }, 7), html = "";
    for (var y = 0; y < 21; y++) for (var x = 0; x < 21; x++) {
      var finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      var on;
      if (finder) { var fx = x > 13 ? x - 14 : x, fy = y > 13 ? y - 14 : y; on = fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx > 1 && fx < 5 && fy > 1 && fy < 5); }
      else { seed = (seed * 9301 + 49297) % 233280; on = seed / 233280 > 0.52; }
      html += '<i class="' + (on ? "on" : "") + '"></i>';
    }
    q.innerHTML = html;
  }
  function validateCard() {
    var ok = true;
    function mark(id, bad) { $("#f-" + id).classList.toggle("invalid", !!bad); if (bad) ok = false; }
    var no = $("#cNo").value.replace(/\s/g, "");
    mark("cNo", !/^\d{16}$/.test(no));
    mark("cName", !$("#cName").value.trim());
    var ex = $("#cExp").value.match(/^(\d{2})\/(\d{2})$/), bad = true;
    if (ex) { var mm = +ex[1], yy = 2000 + +ex[2]; bad = mm < 1 || mm > 12 || new Date(yy, mm, 0) < new Date(); }
    mark("cExp", bad);
    mark("cCvv", !/^\d{3}$/.test($("#cCvv").value));
    if (ok) payState.card = { last4: no.slice(-4) };
    return ok;
  }
  function finishPayment() {
    var box = $("#main .two-col .panel");
    if (box) box.innerHTML = '<div class="success"><div class="spinner" role="progressbar" aria-label="' + T("processing") + '"></div><p>' + T("processing") + "</p></div>";
    setTimeout(function () {
      var r = reqByRef(payState.ref);
      r.paid = true; r.status = "completed"; r.history.push({ s: "completed", at: nowISO() });
      var rec = { no: "RCPT-2026-" + randDigits(6), ref: r.ref, txn: (payState.method === "sadad" ? "SDD-" : "BNF-") + randDigits(4) + "-" + randDigits(5), amount: r.fee, method: payState.method, last4: payState.card.last4 || "", at: nowISO(), payer: S.user ? clone(S.user.name) : clone(D.demoUser.name) };
      S.receipts.unshift(rec);
      notify("تم استلام مبلغ " + Number(r.fee).toFixed(3) + " د.ب للطلب " + r.ref + ". رقم الإيصال " + rec.no + ".", "Payment of BHD " + Number(r.fee).toFixed(3) + " received for " + r.ref + ". Receipt " + rec.no + ".");
      save();
      payState.receipt = rec; payState.step = 4; render();
      toast(T("paidOk"));
    }, 1600);
  }
  function methodName(m) { return T(m === "benefitpay" ? "mBenefitPay" : m === "debit" ? "mDebit" : m === "credit" ? "mCredit" : "mSadad"); }
  function receiptHtml(rec) {
    var r = reqByRef(rec.ref), p = r && prog(r.programId);
    var row = function (a, b, ltr) { return '<div class="summary-row"><span>' + a + '</span><span class="num"' + (ltr ? ' dir="ltr"' : "") + ">" + b + "</span></div>"; };
    return '<div class="receipt"><div class="receipt-head"><svg width="44" height="44" aria-hidden="true"><use href="#emb"/></svg><div><b>' + T("instName") + "</b><span>" + T("receipt") + "</span></div></div>" +
      '<div class="receipt-body"><p style="text-align:end"><span class="paid-stamp">' + T("paid") + "</span></p>" +
      row(T("receiptNo"), rec.no, true) + row(T("txn"), rec.txn, true) + row(T("date"), fmtDateTime(rec.at)) + row(T("payer"), esc(L(rec.payer || D.demoUser.name))) +
      row(T("item"), esc(p ? L(p.title) : rec.ref)) + row(T("refNo"), rec.ref, true) + row(T("method"), methodName(rec.method) + (rec.last4 ? " •••• " + rec.last4 : "")) +
      '<div class="summary-row total"><span>' + T("total") + '</span><span class="num">' + money(rec.amount) + '</span></div><div class="barcode" aria-hidden="true"></div><p class="hint" style="text-align:center">' + T("prototype") + " · " + esc(D.institute.contact.email) + "</p></div></div>";
  }
  function printBtn() {
    return inIframe() ? "" : '<button type="button" class="btn btn-outline" data-action="print">' + icon("printer") + T("print") + "</button>";
  }

  /* ------------------------------------------------------------------
     13) الخدمات الإلكترونية 24/7
     ------------------------------------------------------------------ */
  var chatLog = null;
  VIEWS.services = function () {
    var services = D.services.map(function (s) { return '<a class="s" href="#' + (s.anchor || s.route) + '"><span class="ic">' + icon(s.icon) + "</span><span><b>" + esc(L(s.t)) + "</b><span>" + esc(L(s.d)) + "</span></span></a>"; }).join("");
    var certs = "";
    if (!S.user) certs = loginNeeded("certs");
    else {
      var mine = S.requests.filter(function (r) { return r.cert || r.status === "completed" || r.status === "accepted"; });
      certs = '<div class="panel"><h2>' + T("certsT") + '</h2><p class="muted">' + T("certsP") + "</p>" + (mine.length ? '<div class="scroll-x" style="border:0"><table class="data" style="min-width:560px"><thead><tr><th>' + T("program") + "</th><th>" + T("refNo") + "</th><th>" + T("kind") + "</th><th></th></tr></thead><tbody>" + mine.map(function (r) {
        var p = prog(r.programId);
        return "<tr><td>" + esc(L(p.title)) + '</td><td dir="ltr" class="num">' + r.ref + "</td><td>" + (r.cert ? T("certTitle") : T("letterTitle")) + '</td><td style="white-space:nowrap">' + (r.cert ? '<button type="button" class="btn btn-sm btn-primary" data-action="view-cert" data-no="' + r.cert + '">' + icon("download") + T("viewCert") + "</button> " : "") + '<button type="button" class="btn btn-sm btn-outline" data-action="view-letter" data-ref="' + r.ref + '">' + T("letter") + "</button></td></tr>";
      }).join("") + "</tbody></table></div>" : '<div class="empty">' + T("noCerts") + "</div>") + "</div>";
    }
    var faq = D.faqs.map(function (f) { return "<details><summary>" + esc(L(f.q)) + "</summary><p>" + esc(L(f.a)) + "</p></details>"; }).join("");
    return pageHead(T("svcHead"), T("svcLead"), T("nav.services")) +
      '<div class="page-body"><div class="wrap">' +
      '<div class="panel" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:24px"><span class="b247">24/7</span><span><span class="live-dot" aria-hidden="true"></span><b>' + T("availNow") + '</b></span><span class="spacer" style="flex:1"></span><span class="muted">' + T("bhTime") + ': <b class="num" id="bhClock"></b></span></div>' +
      '<div class="sgrid" style="margin-bottom:34px">' + services + "</div>" +
      '<div class="svc-blocks">' +
      '<div class="panel" id="sec-inquiry"><h2>' + icon("list") + " " + T("inquiry") + '</h2><p class="muted">' + T("inquiryP") + '</p><form id="inqForm" class="form-grid" novalidate><div class="field"><label for="inqRef">' + T("refNo") + '</label><input id="inqRef" dir="ltr" placeholder="' + T("refPh") + '"></div><div class="field"><label for="inqCpr">' + T("cpr") + '</label><input id="inqCpr" dir="ltr" inputmode="numeric" maxlength="9" placeholder="900512345"></div><div class="full"><button type="submit" class="btn btn-primary btn-sm">' + T("find") + '</button></div></form><div id="inqOut" aria-live="polite"></div></div>' +
      '<div class="panel" id="sec-verify"><h2>' + icon("shield") + " " + T("verifyT") + '</h2><p class="muted">' + T("verifyP") + '</p><form id="verForm" class="form-grid" novalidate><div class="field full"><label for="verNo">' + T("certNo") + '</label><input id="verNo" dir="ltr" placeholder="' + T("certPh") + '"></div><div class="full"><button type="submit" class="btn btn-primary btn-sm">' + T("verifyBtn") + '</button></div></form><div id="verOut" aria-live="polite"></div></div>' +
      '</div><div id="sec-certs" style="margin-top:20px">' + certs + "</div>" +
      '<div class="svc-blocks" style="margin-top:20px"><div class="panel" id="sec-assistant"><h2>' + icon("chat") + " " + T("assistant") + '</h2><p class="muted">' + T("assistantP") + '</p><div class="chat"><div class="chat-log" id="chatLog" aria-live="polite"></div><div class="sugg">' + D.faqs.slice(0, 4).map(function (f) { return '<button type="button" class="chip" data-ask="' + esc(L(f.q)) + '">' + esc(L(f.q)) + "</button>"; }).join("") + '</div><form id="chatForm"><label class="sr" for="chatIn">' + T("askPh") + '</label><input id="chatIn" placeholder="' + T("askPh") + '" autocomplete="off"><button class="btn btn-primary btn-sm" type="submit">' + T("send") + "</button></form></div></div>" +
      '<div class="panel faq" id="sec-faq"><h2>' + icon("help") + " " + T("faq") + "</h2>" + faq + "</div></div></div></div>";
  };
  VIEWS.services.mount = function () {
    tickClock();
    if (!chatLog || chatLog.lang !== S.lang) chatLog = { lang: S.lang, items: [{ me: false, t: T("botHello") }] };
    renderChat();
  };
  function tickClock() {
    var c = $("#bhClock"); if (!c) return;
    try { c.textContent = new Intl.DateTimeFormat(locale(), { timeZone: "Asia/Bahrain", weekday: "long", hour: "2-digit", minute: "2-digit" }).format(new Date()); }
    catch (e) { c.textContent = new Date().toLocaleTimeString(); }
  }
  setInterval(tickClock, 30000);
  function renderChat() {
    var log = $("#chatLog"); if (!log) return;
    log.innerHTML = chatLog.items.map(function (m) { return '<div class="msg ' + (m.me ? "me" : "bot") + '">' + esc(m.t) + "</div>"; }).join("");
    log.scrollTop = log.scrollHeight;
  }
  function ask(q) {
    if (!q.trim()) return;
    chatLog.items.push({ me: true, t: q });
    var lq = q.toLowerCase(), best = null, score = 0;
    D.faqs.forEach(function (f) {
      var s = 0;
      f.k.forEach(function (k) { if (lq.indexOf(k.toLowerCase()) >= 0) s += 2; });
      if (lq === L(f.q).toLowerCase()) s += 10;
      if (s > score) { score = s; best = f; }
    });
    var refm = q.match(/JSLI-\d{4}-\d{6}/i);
    var answer;
    if (refm) {
      var r = reqByRef(refm[0].toUpperCase());
      answer = r ? (S.lang === "ar" ? "حالة الطلب " + r.ref + ": " : "Status of " + r.ref + ": ") + T("s." + r.status) : T("notFound");
    } else answer = best ? L(best.a) : T("botUnknown");
    renderChat();
    setTimeout(function () { chatLog.items.push({ me: false, t: answer }); renderChat(); }, 450);
  }
  function certHtml(no) {
    var c = null;
    D.certificates.forEach(function (x) { if (x.no === no) c = x; });
    if (!c) return "";
    var p = prog(c.programId);
    return '<div class="cert"><svg width="64" height="64" aria-hidden="true"><use href="#emb"/></svg><p style="margin:6px 0 0;font-weight:700">' + T("instName") + " · " + T("kingdom") + "</p><h2 id=\"modalTitle\">" + T("certTitle") + "</h2><p>" + T("certBody") + '</p><div class="holder">' + esc(L(c.holder)) + "</div><p>" + T("certBody2") + '</p><p style="font-family:var(--display);font-weight:800;font-size:1.2rem;color:#8C1D2C">«' + esc(L(p.title)) + "»</p><p>" + T("hours") + ": " + c.hours + " · " + T("issued") + ": " + fmtDate(c.issued) + '</p><div class="foot"><span dir="ltr">' + c.no + "</span><span>" + T("verifyAt") + "</span><span>" + T("prototype") + "</span></div></div>";
  }
  function letterHtml(ref) {
    var r = reqByRef(ref), p = r && prog(r.programId); if (!r) return "";
    var name = S.user ? L(S.user.name) : L(D.demoUser.name);
    return '<div class="cert" style="text-align:start;border-style:solid;border-width:2px"><div style="display:flex;align-items:center;gap:12px"><svg width="54" height="54" aria-hidden="true"><use href="#emb"/></svg><div><b>' + T("instName") + '</b><br><small>' + T("kingdom") + '</small></div><span style="margin-inline-start:auto" class="num" dir="ltr">' + fmtDate(nowISO()) + '</span></div><h2 id="modalTitle" style="text-align:center">' + T("letterTitle") + "</h2><p>" + T("letterBody") + " <b>" + esc(name) + "</b> (" + T("cpr") + ': <span dir="ltr">' + esc(S.user ? S.user.cpr : D.demoUser.cpr) + "</span>) " + T("letterBody2") + " <b>«" + esc(L(p.title)) + "»</b> (" + fmtDate(p.start) + " – " + fmtDate(p.end) + "، " + esc(L(p.duration)) + ") — " + T("refNo") + ': <span dir="ltr">' + r.ref + "</span> — " + T("s." + r.status) + ".</p><p>" + T("letterBody3") + '</p><div class="foot"><span>' + T("prototype") + '</span><span dir="ltr">LTR-' + r.ref.slice(5) + "</span></div></div>";
  }

  /* ------------------------------------------------------------------
     14) المكتبة الرقمية والمركز الإعلامي
     ------------------------------------------------------------------ */
  VIEWS.library = function () {
    var f = UI.pubFilter;
    var years = []; D.publications.forEach(function (b) { if (years.indexOf(b.year) < 0) years.push(b.year); });
    return pageHead(T("libHead"), T("libLead"), T("nav.library")) +
      '<div class="page-body"><div class="wrap"><div class="panel" style="margin-bottom:26px"><div class="filters" style="margin:0"><div style="flex:1 1 240px"><label class="sr" for="lbQ">' + T("search") + '</label><input type="search" id="lbQ" placeholder="' + T("search") + '..." value="' + esc(f.q) + '"></div>' +
      '<label class="field-inline"><span>' + T("pubType") + '</span><select id="lbType"><option value="">' + T("all") + "</option>" + Object.keys(D.pubTypes).map(function (k) { return '<option value="' + k + '"' + (f.type === k ? " selected" : "") + ">" + esc(L(D.pubTypes[k])) + "</option>"; }).join("") + "</select></label>" +
      '<label class="field-inline"><span>' + T("year") + '</span><select id="lbYear"><option value="">' + T("allYears") + "</option>" + years.map(function (y) { return '<option value="' + y + '"' + (String(f.year) === String(y) ? " selected" : "") + ">" + y + "</option>"; }).join("") + '</select></label></div></div><div class="lib-grid" id="libGrid"></div></div></div>';
  };
  VIEWS.library.mount = function () { renderLib(); };
  function renderLib() {
    var f = UI.pubFilter, q = f.q.trim().toLowerCase();
    var list = D.publications.filter(function (b) { return (!f.type || b.type === f.type) && (!f.year || String(b.year) === String(f.year)) && (!q || (L(b.title) + " " + L(b.author) + " " + L(b.abstract)).toLowerCase().indexOf(q) >= 0); });
    $("#libGrid").innerHTML = list.length ? list.map(pubCard).join("") : '<div class="empty" style="grid-column:1/-1">' + T("noResults") + "</div>";
  }
  function openPub(id) {
    var b = null; D.publications.forEach(function (x) { if (x.id === id) b = x; }); if (!b) return;
    var citation = L(b.author) + " (" + b.year + "). " + L(b.title) + ". " + T("instName") + ".";
    openModal('<div style="display:grid;grid-template-columns:160px minmax(0,1fr);gap:22px;align-items:start" class="pub-modal"><div class="bk" style="cursor:default"><div class="cv" style="background:' + b.color + '"><small>' + esc(L(D.pubTypes[b.type])) + "</small><b>" + esc(L(b.title)) + "</b><em>" + b.year + '</em></div></div><div><span class="tag">' + esc(L(D.pubTypes[b.type])) + '</span><h2 id="modalTitle" style="margin-top:8px">' + esc(L(b.title)) + '</h2><p class="muted">' + T("author") + ": " + esc(L(b.author)) + " · " + b.year + " · " + b.pages + " " + T("pages") + "</p><p>" + esc(L(b.abstract)) + '</p><div class="modal-actions"><button type="button" class="btn btn-primary" data-action="sim-download">' + icon("download") + T("download") + '</button><button type="button" class="btn btn-outline" data-action="sim-download">' + icon("book") + T("read") + '</button><button type="button" class="btn btn-outline" data-action="copy" data-copy="' + esc(citation) + '">' + icon("copy") + T("cite") + "</button></div></div></div>", { noAutofocus: true });
  }
  VIEWS.news = function () {
    var chips = [["", T("all")], ["news", T("newsOnly")], ["event", T("events")]].map(function (c) { return '<button type="button" class="chip" data-newskind="' + c[0] + '" aria-pressed="' + (UI.newsKind === c[0]) + '">' + c[1] + "</button>"; }).join("");
    var list = D.news.filter(function (n) { return !UI.newsKind || n.kind === UI.newsKind; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    return pageHead(T("newsHead"), T("newsLead"), T("nav.news")) + '<div class="page-body"><div class="wrap"><div class="filters">' + chips + '</div><div class="news">' + list.map(newsCard).join("") + "</div></div></div>";
  };
  VIEWS.news.mount = function (main) { drawArt(main); };
  function openNews(id) {
    var n = null; D.news.forEach(function (x) { if (x.id === id) n = x; }); if (!n) return;
    var aw = n.kind === "event" ? D.programs.filter(function (p) { return p.type === "awareness" && p.start === n.date; })[0] : null;
    openModal('<div class="nw"><div class="im"><svg viewBox="0 0 480 300" data-news="' + n.img + '" aria-hidden="true"></svg></div></div><span class="k" style="display:block;margin-top:14px">' + (n.kind === "event" ? T("kindEvent") : T("kindNews")) + " · " + fmtDate(n.date) + '</span><h2 id="modalTitle">' + esc(L(n.title)) + "</h2><p>" + esc(L(n.body)) + "</p>" +
      (n.kind === "event" ? '<div class="modal-actions"><button type="button" class="btn btn-primary" data-action="register-program" data-id="' + (aw ? aw.id : "P-2709") + '">' + T("registerEvent") + "</button></div>" : ""), { noAutofocus: true, onOpen: function (b) { drawArt(b); } });
  }

  /* ------------------------------------------------------------------
     15) عن المعهد
     ------------------------------------------------------------------ */
  VIEWS.about = function () {
    var I = D.institute;
    var values = I.values.map(function (v) { return '<div class="value"><span class="ic">' + icon(v.icon) + "</span><h3>" + esc(L(v.t)) + "</h3><p>" + esc(L(v.d)) + "</p></div>"; }).join("");
    var comp = '<ol class="comp">' + I.competencies.map(function (c) { return "<li>" + esc(L(c)) + "</li>"; }).join("") + "</ol>";
    var o = I.org;
    var org = '<div class="org" role="img" aria-label="' + T("org") + '"><div class="node gold">' + esc(L(o.top)) + '</div><div class="vline"></div><div class="node">' + esc(L(o.head)) + '</div><div class="vline"></div><div class="offices">' + o.offices.map(function (x) { return '<div class="node light">' + esc(L(x)) + "</div>"; }).join("") + '</div><div class="vline"></div><div class="row">' + o.departments.map(function (x) { return '<div class="node light">' + esc(L(x)) + "</div>"; }).join("") + "</div></div>";
    var roles = I.roles.map(function (r) { return '<div class="role"><div class="ic">' + icon(r.icon) + "</div><h3>" + esc(L(r.t)) + "</h3><p>" + esc(L(r.d)) + "</p></div>"; }).join("");
    var stats = I.stats.map(function (s) { return "<div><b>" + (s.suffix === "+" ? "+" : "") + s.n.toLocaleString("en-US") + (s.suffix === "/7" ? "/7" : "") + "</b><span>" + esc(L(s.t)) + "</span></div>"; }).join("");
    var sub = [["#about", T("intro")], ["#vision", T("vision")], ["#values", T("values")], ["#competencies", T("competencies")], ["#org", T("org")], ["#role", T("role")]].map(function (x) { return '<a class="chip" href="' + x[0] + '">' + x[1] + "</a>"; }).join("");
    return pageHead(T("aboutHead"), T("aboutLeadHead"), T("nav.about")) +
      '<div class="page-body"><div class="wrap"><nav class="subnav" aria-label="' + T("aboutHead") + '">' + sub + "</nav>" +
      '<div class="about-band" style="margin-bottom:44px"><div><h2 style="font-size:1.6rem;margin-bottom:10px">' + T("intro") + "</h2><p>" + T("introP") + '</p></div><div class="vm" id="sec-vision" style="margin:0"><div><b>' + T("vision") + ": </b>" + esc(L(I.vision)) + "</div><div><b>" + T("mission") + ": </b>" + esc(L(I.mission)) + "</div></div></div>" +
      '<section id="sec-values" style="margin-bottom:44px"><div class="st"><h2>' + T("values") + '</h2></div><div class="values">' + values + "</div></section>" +
      '<section id="sec-competencies" class="panel" style="margin-bottom:44px"><h2>' + T("competencies") + "</h2>" + comp + "</section>" +
      '<section id="sec-org" style="margin-bottom:44px"><div class="st"><h2>' + T("org") + "</h2></div>" + org + "</section>" +
      '<section id="sec-role"><div class="st"><h2>' + T("role") + "</h2><p>" + T("roleP") + '</p></div><div class="roles" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">' + roles + '</div><div class="stats">' + stats + '</div><p class="stats-note">' + T("statsNote") + "</p></section>" +
      '<section class="panel" style="margin-top:44px"><h2>' + T("f.a11yStmt") + '</h2><p class="muted">' + T("wcagNote") + "</p></section></div></div>";
  };

  /* ------------------------------------------------------------------
     16) تواصل معنا، البحث، خريطة الموقع
     ------------------------------------------------------------------ */
  VIEWS.contact = function () {
    var c = D.institute.contact;
    var card = function (ic, t, v, copy) { return '<div class="cc"><div class="ic">' + icon(ic) + "</div><b>" + t + "</b><span>" + v + "</span>" + (copy ? '<div><button type="button" class="btn-link copy-btn" data-action="copy" data-copy="' + esc(copy) + '">' + T("copy") + "</button></div>" : "") + "</div>"; };
    return pageHead(T("contactHead"), T("contactLead"), T("nav.contact")) +
      '<div class="page-body"><div class="wrap"><div class="contact-cards">' +
      card("pin", T("address"), esc(L(c.address))) + card("phone", T("phone") + " / " + T("whatsapp"), '<span dir="ltr">' + c.phone + '</span><br><span dir="ltr">' + c.whatsapp + "</span>", c.phone) + card("mail", T("email"), esc(c.email), c.email) + card("clock", T("f.hours"), esc(L(c.hours)) + "<br>" + esc(L(c.support))) +
      '</div><div class="two-col" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><div class="panel"><h2>' + T("sendMsg") + '</h2><form id="contactForm" class="form-grid" novalidate>' +
      '<div class="field" id="f-cnName"><label for="cnName">' + T("fullName") + ' <span class="req">*</span></label><input id="cnName" autocomplete="name" value="' + (S.user ? esc(L(S.user.name)) : "") + '"><div class="err">' + T("required") + "</div></div>" +
      '<div class="field" id="f-cnEmail"><label for="cnEmail">' + T("email") + ' <span class="req">*</span></label><input id="cnEmail" type="email" dir="ltr" autocomplete="email" value="' + (S.user ? esc(S.user.email) : "") + '"><div class="err">' + T("emailErr") + "</div></div>" +
      '<div class="field"><label for="cnType">' + T("msgType") + '</label><select id="cnType" style="width:100%"><option>' + T("mt1") + "</option><option>" + T("mt2") + "</option><option>" + T("mt3") + "</option><option>" + T("mt4") + "</option></select></div>" +
      '<div class="field"><label for="cnMobile">' + T("mobile") + '</label><input id="cnMobile" type="tel" dir="ltr" maxlength="8" inputmode="numeric"></div>' +
      '<div class="field full" id="f-cnMsg"><label for="cnMsg">' + T("message") + ' <span class="req">*</span></label><textarea id="cnMsg"></textarea><div class="err">' + T("required") + '</div></div><div class="full"><button class="btn btn-primary" type="submit">' + icon("mail") + T("sendMsg") + '</button></div></form><div id="cnOut" aria-live="polite"></div></div>' +
      '<div class="panel"><h2>' + T("address") + '</h2><div class="map">' + mapSvg() + '</div><p class="hint">' + T("mapNote") + '</p><a class="btn btn-outline btn-sm" href="https://www.google.com/maps/search/?api=1&query=Seef+District+Manama+Bahrain" target="_blank" rel="noopener">' + icon("pin") + T("openMap") + "</a></div></div></div></div>";
  };
  function mapSvg() {
    return '<svg viewBox="0 0 640 360" role="img" aria-label="' + T("address") + '"><rect width="640" height="360" fill="#EEF1F2"/><path d="M0 250 C120 230 200 300 320 280 S520 220 640 250 V360 H0Z" fill="#CFE3EC"/>' +
      '<g stroke="#fff" stroke-width="14" fill="none"><path d="M0 140 H640"/><path d="M210 0 V250"/><path d="M430 0 L380 270"/></g><g stroke="#fff" stroke-width="6" fill="none"><path d="M0 70 H640"/><path d="M90 0 V260"/><path d="M540 0 V240"/><path d="M210 200 H430"/></g>' +
      '<g fill="#DADDE0"><rect x="110" y="85" width="80" height="40"/><rect x="240" y="80" width="150" height="45"/><rect x="460" y="85" width="60" height="40"/><rect x="110" y="155" width="80" height="80"/><rect x="450" y="160" width="70" height="60"/></g>' +
      '<rect x="240" y="155" width="150" height="38" fill="#E9D7DA" stroke="#8C1D2C" stroke-width="2"/><g transform="translate(315 150)"><path d="M0 0 C-16 -20 -22 -30 -22 -42 a22 22 0 0 1 44 0 C22 -30 16 -20 0 0Z" fill="#8C1D2C"/><circle cy="-42" r="8" fill="#fff"/></g>' +
      '<text x="315" y="186" text-anchor="middle" font-family="Cairo, sans-serif" font-size="13" font-weight="700" fill="#5E0F1B">' + (S.lang === "ar" ? "مقر المعهد" : "Institute HQ") + '</text><text x="560" y="300" font-family="Cairo, sans-serif" font-size="13" fill="#4F7A8C">' + (S.lang === "ar" ? "الخليج العربي" : "Arabian Gulf") + "</text></svg>";
  }
  VIEWS.search = function () {
    var q = UI.query, res = runSearch(q), groups = {};
    res.forEach(function (r) { (groups[r.g] = groups[r.g] || []).push(r); });
    var body = !q ? "" : res.length ? Object.keys(groups).map(function (g) { return "<section><h2>" + T("res." + g) + " (" + groups[g].length + ")</h2><ul>" + groups[g].map(function (r) { return "<li>" + resultLink(r, q) + (r.d ? "<p>" + highlight(r.d.slice(0, 180), q) + "</p>" : "") + "</li>"; }).join("") + "</ul></section>"; }).join("") : '<div class="empty">' + T("noSearch") + "</div>";
    return pageHead(T("searchHead"), q ? T("searchFor") + ": «" + q + "» — " + res.length + " " + T("results") : "", T("searchHead")) +
      '<div class="page-body"><div class="wrap"><form id="bigSearch" class="panel" style="display:flex;gap:10px;margin-bottom:26px" role="search"><label class="sr" for="bigQ">' + T("searchLabel") + '</label><input type="search" id="bigQ" value="' + esc(q) + '" placeholder="' + T("searchPh") + '"><button class="btn btn-primary" type="submit">' + T("searchGo") + '</button></form><div class="results">' + body + "</div></div></div>";
  };
  VIEWS.sitemap = function () {
    return pageHead(T("sitemapHead"), T("sitemapLead"), T("f.sitemap")) + '<div class="page-body"><div class="wrap"><div class="sitemap">' + sitemapGroups().map(function (g) { return '<div class="panel"><h2>' + esc(g.t) + "</h2><ul>" + g.items.map(function (i) { return '<li><a href="' + i[0] + '">' + esc(i[1]) + "</a></li>"; }).join("") + "</ul></div>"; }).join("") + "</div></div></div>";
  };

  /* ------------------------------------------------------------------
     17) معالجة الأحداث (تفويض مركزي)
     ------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var t = e.target;
    // إغلاق القوائم المنسدلة عند النقر خارجها
    if (!t.closest(".rel")) { $$(".dropdown").forEach(function (d) { d.hidden = true; }); }
    if (!t.closest("#a11yPanel") && !t.closest("#a11yBtn")) { $("#a11yPanel").hidden = true; $("#a11yBtn").setAttribute("aria-expanded", "false"); }
    if (t.closest("#bellBtn")) { toggleDrop("bellBtn", "bellDrop"); return; }
    if (t.closest("#userBtn")) { toggleDrop("userBtn", "userDrop"); return; }

    var slideBtn = t.closest("[data-slide]");
    if (slideBtn) { goSlide(curIdx + (slideBtn.getAttribute("data-slide") === "next" ? 1 : -1), true); return; }
    var dot = t.closest("[data-dot]");
    if (dot) { goSlide(+dot.getAttribute("data-dot"), true); return; }
    if (t.closest("#slidePause")) { slidePaused = !slidePaused; t.closest("#slidePause").textContent = slidePaused ? T("play") : T("pause"); startSlides(); return; }
    var nb = t.closest(".nav-btn");
    if (nb) { openMega(nb.getAttribute("data-mega")); return; }
    if (t.closest("#mega a, #mega button")) setTimeout(closeMega, 0);
    else if (!t.closest("#mega")) closeMega();
    var railBtn = t.closest("[data-rail]");
    if (railBtn) { var rail = $("#pubRail"); var dir = document.documentElement.dir === "rtl" ? -1 : 1; rail.scrollBy({ left: dir * (+railBtn.getAttribute("data-rail")) * rail.clientWidth * 0.8, behavior: "smooth" }); return; }

    var ha = t.closest("[data-home-aud]");
    if (ha) { UI.homeAud = ha.getAttribute("data-home-aud"); $$("[data-home-aud]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === ha)); }); renderHomeProgs(); return; }
    var gc = t.closest("[data-group-chip]");
    if (gc) { UI.progFilter.group = gc.getAttribute("data-group-chip"); $$("[data-group-chip]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === gc)); }); renderProgResults(); return; }
    var vw = t.closest("[data-view]");
    if (vw) { S.progView = vw.getAttribute("data-view"); save(); $$("[data-view]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === vw)); }); renderProgResults(); return; }
    var rk = t.closest("[data-regkind]");
    if (rk) { var pv = $("#rProg"); if (pv) UI.regProgram = pv.value; regState.kind = rk.getAttribute("data-regkind"); render(); return; }
    var rf = t.closest("[data-reqfilter]");
    if (rf) { UI.reqFilter = rf.getAttribute("data-reqfilter") === UI.reqFilter && rf.classList.contains("kpi") ? "" : rf.getAttribute("data-reqfilter"); render(); return; }
    var nk = t.closest("[data-newskind]");
    if (nk) { UI.newsKind = nk.getAttribute("data-newskind"); render(); return; }
    var pr = t.closest("[data-payref]");
    if (pr) { payState.ref = pr.getAttribute("data-payref"); render(); return; }
    var pm = t.closest("[data-method]");
    if (pm) { payState.method = pm.getAttribute("data-method"); render(); return; }
    var ak = t.closest("[data-ask]");
    if (ak) { ask(ak.getAttribute("data-ask")); return; }
    var fb = t.closest("[data-font]");
    if (fb) { var v = +fb.getAttribute("data-font"); S.scale = v === 0 ? 1 : Math.min(1.3, Math.max(0.85, Math.round((S.scale + v * 0.1) * 100) / 100)); save(); applyA11y(); return; }

    var a = t.closest("[data-action]");
    if (!a) return;
    var act = a.getAttribute("data-action"), id = a.getAttribute("data-id");
    switch (act) {
      case "login": e.preventDefault(); openLogin(a.getAttribute("data-after")); break;
      case "quick-login": doLogin(D.demoUser.cpr); break;
      case "logout": S.user = null; save(); renderUserArea(); toast(T("loggedOut")); render(); break;
      case "mark-read": S.notifications.forEach(function (n) { n.read = true; }); save(); renderUserArea(); if (current === "requests") render(); break;
      case "open-program": e.preventDefault(); openProgram(id); break;
      case "register-program":
        e.preventDefault(); UI.regProgram = id; regState.done = null; regState.kind = a.getAttribute("data-kind") === "inst" ? "institutional" : "individual";
        closeModal();
        if (location.hash === "#register") render(); else location.hash = "register";
        break;
      case "group": e.preventDefault(); UI.progFilter = { q: "", aud: "", type: "", mode: "", month: "", fee: "", group: a.getAttribute("data-group") }; if (location.hash === "#programs") render(); else location.hash = "programs"; break;
      case "plan-cal": e.preventDefault(); S.progView = "cal"; save(); if (location.hash === "#plan") render(); else location.hash = "plan"; break;
      case "lib-type": e.preventDefault(); UI.pubFilter = { q: "", type: a.getAttribute("data-type"), year: "" }; if (location.hash === "#library") render(); else location.hash = "library"; break;
      case "news-kind": e.preventDefault(); UI.newsKind = a.getAttribute("data-kind"); if (location.hash === "#news") render(); else location.hash = "news"; break;
      case "reset-filters": UI.progFilter = { q: "", aud: "", type: "", mode: "", month: "", fee: "", group: "" }; render(); break;
      case "open-pub": e.preventDefault(); openPub(id); break;
      case "open-news": e.preventDefault(); openNews(id); break;
      case "sim-download": toast(T("simDownload"), "warn"); break;
      case "copy": copyText(a.getAttribute("data-copy"), a); break;
      case "remove-file": regState[a.getAttribute("data-bucket")].splice(+a.getAttribute("data-i"), 1); renderFiles(a.getAttribute("data-bucket")); break;
      case "add-nominee": regState.nominees.push({ name: "", cpr: "", job: "" }); renderNominees(); $("#nn" + (regState.nominees.length - 1)).focus(); break;
      case "remove-nominee": regState.nominees.splice(+a.getAttribute("data-i"), 1); renderNominees(); break;
      case "new-reg": regState.done = null; render(); break;
      case "simulate": simulateDecision(a.getAttribute("data-ref")); break;
      case "cancel":
        var ref = a.getAttribute("data-ref");
        if (cancelArm === ref) {
          var r = reqByRef(ref); r.status = "cancelled"; r.history.push({ s: "cancelled", at: nowISO() }); cancelArm = null;
          notify("تم إلغاء الطلب " + ref + " بناءً على طلبك.", "Request " + ref + " was cancelled at your request."); save(); toast(T("cancelled")); render();
        } else { cancelArm = ref; a.textContent = T("confirmCancel"); setTimeout(function () { if (cancelArm === ref) { cancelArm = null; if (a.isConnected) a.textContent = T("cancelReq"); } }, 5000); }
        break;
      case "pay-request": payState = { step: 2, ref: a.getAttribute("data-ref"), method: "benefitpay", card: {}, sadad: "", receipt: null }; if (location.hash === "#payment") render(); else location.hash = "payment"; break;
      case "pay-next": if (payState.ref) { payState.step = 2; render(); } break;
      case "pay-back": payState.step = Math.max(1, payState.step - 1); render(); break;
      case "pay-card": if (validateCard()) { payState.step = 3; render(); } else { var fi = $(".field.invalid input"); if (fi) fi.focus(); } break;
      case "pay-confirm": finishPayment(); break;
      case "view-receipt": var rec = S.receipts.filter(function (x) { return x.no === a.getAttribute("data-no"); })[0]; if (rec) openModal('<h2 id="modalTitle">' + T("receipt") + "</h2>" + receiptHtml(rec) + '<div class="modal-actions">' + printBtn() + "</div>", { narrow: true, noAutofocus: true }); break;
      case "view-cert": openModal(certHtml(a.getAttribute("data-no")) + '<div class="modal-actions">' + printBtn() + '<button type="button" class="btn btn-outline" data-action="sim-download">' + icon("download") + T("download") + "</button></div>", { noAutofocus: true }); break;
      case "view-letter": openModal(letterHtml(a.getAttribute("data-ref")) + '<div class="modal-actions">' + printBtn() + '<button type="button" class="btn btn-outline" data-action="sim-download">' + icon("download") + T("download") + "</button></div>", { noAutofocus: true }); break;
      case "print": try { window.print(); } catch (err) { /* الطباعة غير متاحة */ } break;
    }
  });

  document.addEventListener("submit", function (e) {
    var f = e.target; e.preventDefault();
    if (f.id === "loginForm") {
      var cpr = $("#lCpr").value.trim(), pass = $("#lPass").value;
      $("#fCpr").classList.toggle("invalid", !/^\d{9}$/.test(cpr));
      $("#fPass").classList.toggle("invalid", !pass);
      if (/^\d{9}$/.test(cpr) && pass) doLogin(cpr);
    } else if (f.id === "searchForm") {
      UI.query = $("#q").value.trim(); if (location.hash === "#search") render(); else location.hash = "search";
    } else if (f.id === "bigSearch") {
      UI.query = $("#bigQ").value.trim(); render();
    } else if (f.id === "regForm") {
      submitRegistration();
    } else if (f.id === "otpForm") {
      var ok = $("#otp").value.trim() === DEMO_OTP;
      $("#f-otp").classList.toggle("invalid", !ok);
      if (ok) finishPayment();
    } else if (f.id === "guestPay") {
      var gr = reqByRef($("#gRef").value.trim().toUpperCase()), gc = $("#gCpr").value.trim();
      if (gr && gr.status === "pending_payment" && gc === D.demoUser.cpr) { payState.ref = gr.ref; payState.step = 2; render(); }
      else $("#gMsg").innerHTML = '<div class="result-box bad">' + T("notFound") + "</div>";
    } else if (f.id === "inqForm") {
      var ir = reqByRef($("#inqRef").value.trim().toUpperCase()), icpr = $("#inqCpr").value.trim(), out = $("#inqOut");
      if (ir && icpr === D.demoUser.cpr) {
        var ip = prog(ir.programId);
        out.innerHTML = '<div class="result-box neutral"><b>' + esc(L(ip.title)) + '</b><br><span dir="ltr">' + ir.ref + '</span> · <span class="status st-' + ir.status + '">' + T("s." + ir.status) + "</span><br>" + T("submitted") + ": " + fmtDate(ir.created) + " · " + T("amount") + ": " + feeLabel(ir.fee) + (ir.status === "pending_payment" ? '<div style="margin-top:8px"><button type="button" class="btn btn-primary btn-sm" data-action="pay-request" data-ref="' + ir.ref + '">' + T("payNow") + "</button></div>" : "") + "</div>";
      } else out.innerHTML = '<div class="result-box bad">' + (S.lang === "ar" ? "لم يتم العثور على طلب مطابق. تأكد من الرقم المرجعي والرقم الشخصي." : "No matching request. Check the reference and CPR.") + "</div>";
    } else if (f.id === "verForm") {
      var no = $("#verNo").value.trim().toUpperCase(), c = null, vo = $("#verOut");
      D.certificates.forEach(function (x) { if (x.no === no) c = x; });
      if (c) { var cp = prog(c.programId); vo.innerHTML = '<div class="result-box ok"><b>' + icon("check") + " " + T("certValid") + "</b><br>" + T("holder") + ": " + esc(L(c.holder)) + "<br>" + T("program") + ": " + esc(L(cp.title)) + "<br>" + T("issued") + ": " + fmtDate(c.issued) + " · " + T("hours") + ": " + c.hours + "</div>"; }
      else vo.innerHTML = '<div class="result-box bad">' + T("certInvalid") + "</div>";
    } else if (f.id === "chatForm") {
      var ci = $("#chatIn"); ask(ci.value); ci.value = "";
    } else if (f.id === "contactForm") {
      var ok2 = true;
      function mk(id, bad) { $("#f-" + id).classList.toggle("invalid", !!bad); if (bad) ok2 = false; }
      mk("cnName", !$("#cnName").value.trim()); mk("cnEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#cnEmail").value.trim())); mk("cnMsg", !$("#cnMsg").value.trim());
      if (ok2) { var tk = "INQ-2026-" + randDigits(5); $("#cnOut").innerHTML = '<div class="result-box ok" style="margin-top:14px">' + icon("check") + " " + T("msgSent") + ': <b dir="ltr">' + tk + "</b></div>"; f.reset(); }
    }
  });

  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.id === "q") renderInstant();
    else if (t.id === "pfQ") { UI.progFilter.q = t.value; renderProgResults(); }
    else if (t.id === "lbQ") { UI.pubFilter.q = t.value; renderLib(); }
    else if (t.hasAttribute("data-nom")) { regState.nominees[+t.getAttribute("data-nom")][t.getAttribute("data-k")] = t.value; }
    else if (t.id === "cNo") { var v = t.value.replace(/\D/g, "").slice(0, 16); t.value = v.replace(/(\d{4})(?=\d)/g, "$1 "); }
    else if (t.id === "cExp") { var x = t.value.replace(/\D/g, "").slice(0, 4); t.value = x.length > 2 ? x.slice(0, 2) + "/" + x.slice(2) : x; }
    else if (t.id === "lCpr" || t.id === "otp" || t.id === "inqCpr" || t.id === "gCpr" || t.id === "cCvv") { t.value = t.value.replace(/\D/g, ""); }
  });
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.matches("input[type=file][data-bucket]")) { addFiles(t.getAttribute("data-bucket"), t.files); t.value = ""; }
    else if (t.id === "homeType") { UI.homeType = t.value; renderHomeProgs(); }
    else if (t.id === "pfAud") { UI.progFilter.aud = t.value; renderProgResults(); }
    else if (t.id === "pfType") { UI.progFilter.type = t.value; renderProgResults(); }
    else if (t.id === "pfMode") { UI.progFilter.mode = t.value; renderProgResults(); }
    else if (t.id === "pfMonth") { UI.progFilter.month = t.value; renderProgResults(); }
    else if (t.id === "pfFee") { UI.progFilter.fee = t.value; renderProgResults(); }
    else if (t.id === "lbType") { UI.pubFilter.type = t.value; renderLib(); }
    else if (t.id === "lbYear") { UI.pubFilter.year = t.value; renderLib(); }
    else if (t.id === "rProg") { UI.regProgram = t.value; var keep = collectReg(); render(); restoreReg(keep); }
    else if (t.id === "hcToggle") { S.hc = t.checked; save(); applyA11y(); }
    else if (t.id === "linksToggle") { S.links = t.checked; save(); applyA11y(); }
    else if (t.id === "motionToggle") { S.nomotion = t.checked; save(); applyA11y(); if (current === "home") startSlides(); var sp = $("#slidePause"); if (sp) sp.textContent = S.nomotion ? T("play") : T("pause"); }
  });
  /* الحفاظ على قيم النموذج عند تغيير البرنامج المختار */
  function collectReg() { var o = {}; $$("#regForm input:not([type=file]), #regForm select, #regForm textarea").forEach(function (el) { if (el.id && el.id !== "rProg") o[el.id] = el.type === "checkbox" ? el.checked : el.value; }); return o; }
  function restoreReg(o) { Object.keys(o).forEach(function (k) { var el = document.getElementById(k); if (el) { if (el.type === "checkbox") el.checked = o[k]; else el.value = o[k]; } }); }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!$("#modalBackdrop").hidden) closeModal();
      else if (megaKey) { var mb = $('.nav-btn[data-mega="' + megaKey + '"]'); closeMega(); if (mb) mb.focus(); }
      else if (drawerOpen()) openDrawer(false);
      else if (!$("#a11yPanel").hidden) { $("#a11yPanel").hidden = true; $("#a11yBtn").focus(); }
      else if (!$("#searchPanel").hidden) { $("#searchPanel").hidden = true; $("#searchToggle").focus(); }
      $$(".dropdown").forEach(function (d) { d.hidden = true; });
    }
    if (e.key === "Tab" && !$("#modalBackdrop").hidden) {
      var f = $$("#modal button, #modal a[href], #modal input, #modal select, #modal textarea").filter(function (x) { return !x.disabled && x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* عناصر الترويسة الثابتة */
  $("#langBtn").addEventListener("click", function () { setLang(S.lang === "ar" ? "en" : "ar"); });
  $("#searchToggle").addEventListener("click", function () {
    var p = $("#searchPanel"); p.hidden = !p.hidden; this.setAttribute("aria-expanded", String(!p.hidden));
    if (!p.hidden) $("#q").focus();
  });
  $("#burgerBtn").addEventListener("click", function () { openDrawer(true); });
  $("#drawerClose").addEventListener("click", function () { openDrawer(false); $("#burgerBtn").focus(); });
  $("#drawerBackdrop").addEventListener("click", function () { openDrawer(false); });
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalBackdrop").addEventListener("click", function (e) { if (e.target === this) closeModal(); });
  $("#a11yBtn").addEventListener("click", function () { var p = $("#a11yPanel"); p.hidden = !p.hidden; this.setAttribute("aria-expanded", String(!p.hidden)); });
  $("#toTop").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: S.nomotion ? "auto" : "smooth" }); $("#main").focus({ preventScroll: true }); });
  window.addEventListener("scroll", function () { $("#toTop").hidden = window.scrollY < 500; }, { passive: true });
  window.addEventListener("hashchange", function () {
    var h = location.hash.slice(1);
    if (h === "payment" && payState.step === 4) payState = { step: 1, ref: "", method: "benefitpay", card: {}, sadad: "", receipt: null };
    if (h === "register") regState.done = null;
    render();
  });

  /* ------------------------------------------------------------------
     18) التشغيل
     ------------------------------------------------------------------ */
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
  $("#langBtn").textContent = S.lang === "ar" ? "English" : "العربية";
  applyStatic(); applyA11y(); renderUserArea(); renderDrawer(); renderFooter(); render();
})();
