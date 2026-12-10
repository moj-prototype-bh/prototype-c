/* =====================================================================
   app.js — منطق موقع معهد الدراسات القضائية والقانونية (نموذج أولي)
   تطبيق صفحة واحدة (SPA) يعمل بالكامل في المتصفح دون خادم:
   - توجيه بالروابط (#programs/lawyersBasic ، #program/P-2709/register ...)
     يعمل على GitHub Pages مباشرة.
   - لا توجد حسابات دخول: التسجيل والسداد من صفحة البرنامج مباشرة، ويحصل
     المتقدم على رقم مرجعي وتأكيد بالبريد (محاكاة) يتضمن الإيصال ورابط
     المحاضرة إن كانت عن بُعد.
   - قائمة علوية (مع قوائم منسدلة) + قائمة جانبية في الصفحات الداخلية.
   - الحالة تُحفظ في localStorage (إن توفر) لأغراض العرض فقط.
   ===================================================================== */
(function () {
  "use strict";

  var D = window.PORTAL_DATA;
  var STORE_KEY = "jlsi_site_v2";
  var DEMO_OTP = "123456";

  /* ------------------------------------------------------------------
     1) النصوص الثنائية اللغة (عربي / إنجليزي)
     ------------------------------------------------------------------ */
  var I18N = {
    ar: {
      skip: "تخطَّ إلى المحتوى الرئيسي", protoTag: "نموذج أولي · شعارات مؤقتة وبيانات توضيحية",
      homeAria: "الصفحة الرئيسية", instAlt: "JUDICIAL & LEGAL STUDIES INSTITUTE", kingdomAlt: "KINGDOM OF BAHRAIN", instName: "معهد الدراسات القضائية والقانونية", kingdom: "مملكة البحرين",
      submenu: "القائمة الفرعية", menu: "القائمة الجانبية", menuShort: "القائمة", mainNav: "التنقل الرئيسي", sideNav: "التنقل الجانبي", search: "البحث", close: "إغلاق",
      "nav.home": "الرئيسية", "nav.about": "عن المعهد", "nav.programs": "البرامج التدريبية",
      "nav.library": "المكتبة والإصدارات", "nav.news": "المركز الإعلامي", "nav.contact": "تواصل معنا",
      searchLabel: "ابحث في الموقع", searchPh: "ابحث في البرامج والإصدارات والأخبار...", searchGo: "بحث",
      searchHint: "تظهر النتائج فوراً أثناء الكتابة. اضغط Enter لعرض كل النتائج.",
      a11y: "أدوات إمكانية الوصول", fontSize: "حجم الخط", fontDown: "تصغير الخط", fontReset: "الحجم الافتراضي", fontUp: "تكبير الخط",
      contrast: "التباين العالي", underline: "تمييز الروابط", stopMotion: "إيقاف الحركة والعرض التلقائي",
      wcagNote: "صُمم الموقع وفق إرشادات WCAG 2.1 (المستوى AA): تباين ألوان كافٍ، تنقل كامل بلوحة المفاتيح، ونصوص بديلة.",
      social: "حسابات المعهد في التواصل الاجتماعي", toTop: "العودة إلى الأعلى",
      "f.quick": "روابط سريعة", "f.plan": "دليل الخطة السنوية 2027", "f.open": "برامج متاحة للتسجيل", "f.elib": "مكتبة المعهد", "f.journal": "المجلة العلمية المحكّمة",
      "f.laws": "التشريعات", "f.sitemap": "خريطة الموقع", "f.programs": "البرامج التدريبية", "f.related": "جهات ذات صلة",
      "f.copy": "© 2026 معهد الدراسات القضائية والقانونية — نموذج أولي غير رسمي لأغراض العرض", "f.updated": "آخر تحديث: 10 ديسمبر 2026",
      "f.newsletter": "اشترك في القائمة البريدية للمعهد", "f.newsletterP": "تصلك مواعيد البرامج الجديدة والإصدارات والفعاليات على بريدك.", subscribe: "اشتراك", emailPh: "name@example.com",
      subscribed: "تم الاشتراك بنجاح. ستصلك رسالة تأكيد على", "f.survey": "استبيان الرأي", "f.surveyP": "شاركنا رأيك في برامج المعهد وموقعه",
      "f.report": "التقرير السنوي للمعهد", "f.reportP": "حصيلة البرامج والمؤشرات والإنجازات", "f.follow": "تابعونا",
      pending: "يُزوَّد من المعهد", pendingNote: "بيانات توضيحية مؤقتة، تُستبدل بالبيانات الفعلية التي يزودنا بها المعهد.",
      // الرئيسية
      prev: "السابق", next: "التالي", pause: "إيقاف العرض", play: "تشغيل العرض", slide: "الشريحة",
      "bb.home": "الرئيسية", "bb.open": "برامج متاحة للتسجيل", "bb.guide": "دليل الخطة 2027", "bb.lib": "مكتبة المعهد", "bb.lec": "المحاضرات الإلكترونية", "bb.contact": "تواصل معنا", "bb.menu": "القائمة", "bb.label": "قائمة سريعة", "bb.openS": "التسجيل", "bb.libS": "المكتبة",
      hsTitle: "ابحث في موقع المعهد", hsPopular: "عمليات بحث شائعة:",
      "strip.laws": "التشريعات", "strip.guide": "دليل الخطة السنوية 2027", "strip.open": "برامج متاحة للتسجيل", "strip.elib": "مكتبة المعهد", "strip.journal": "المجلة العلمية", "strip.training": "قسم التدريب",
      progTitle: "البرامج التدريبية", progSub: "برامج المعهد في خطة 2027 مصنفة حسب الفئات المستهدفة",
      viewOnly: "للاطلاع فقط", regAvail: "متاح للتسجيل", programsN: "برامج", browse: "استعرض البرامج", openN: "متاح للتسجيل",
      guideTitle: "دليل الخطة السنوية لعام 2027", guideP: "الدليل الشامل لبرامج المعهد التدريبية لعام 2027: الفئات المستهدفة، والمواعيد، والرسوم، وشروط الالتحاق.",
      guideBtn: "تحميل الدليل (PDF)", guideSoon: "سيُتاح دليل الخطة السنوية 2027 للتحميل فور تزويد المعهد به.",
      openTitle: "برامج متاحة للتسجيل", openSub: "سجّل وادفع الرسوم إلكترونياً من صفحة البرنامج مباشرة، دون حساب أو كلمة مرور", allCats: "كل الفئات", allOpen: "كل البرامج المتاحة",
      platform: "المنصة الوطنية للتدريب القضائي والقانوني", platformL1: "المنصة الوطنية", platformL2: "للتدريب القضائي والقانوني", platformNote: "ستُتاح المنصة عند إطلاقها.", soonTag: "قريباً",
      groupsTitle: "برامج التأهيل والتدريب", groupsSub: "اختر الفئة لعرض برامجها في خطة 2027", nsTitle: "أخبار المعهد", readMore: "اقرأ المزيد", nsPause: "إيقاف الأخبار", nsPlay: "تشغيل الأخبار",
      statsTitle: "المعهد في أرقام", statsNote: "أرقام مؤقتة إلى حين تزويدنا بالإحصائيات الفعلية من المعهد.",
      aboutTitle: "عن المعهد", aboutLead: "جهة وطنية تُعنى بتأهيل وتدريب أعضاء السلطة القضائية والمحامين وأصحاب المهن القانونية، ودعم البحث القانوني، ونشر الثقافة القانونية في المجتمع البحريني.",
      vision: "الرؤية", mission: "الرسالة", moreAbout: "تعرّف على المعهد",
      pubsTitle: "إصدارات المعهد", allPubs: "المكتبة والإصدارات", pages: "صفحة",
      newsTitle: "الأخبار والفعاليات", allNews: "المركز الإعلامي", kindNews: "خبر", kindEvent: "فعالية",
      // البرامج
      programsHead: "البرامج التدريبية", programsLead: "برامج المعهد لعام 2027 مصنفة حسب الفئات. اطلع على تفاصيل كل برنامج وشروطه ورسومه، وسجّل وادفع من صفحة البرنامج مباشرة.",
      fSearch: "ابحث باسم البرنامج أو رمزه", mode: "طريقة الانعقاد", allModes: "الكل", month: "الشهر", allMonths: "كل الأشهر",
      feeF: "الرسوم", feeAll: "الكل", feeFree: "بدون رسوم", feePaid: "برسوم", reset: "إعادة الضبط", openOnly: "المتاحة للتسجيل فقط",
      vCards: "بطاقات", vTable: "جدول", vCal: "تقويم", results: "برنامج", noResults: "لا توجد برامج مطابقة. جرّب تغيير الفلاتر.",
      code: "الرمز", start: "البدء", end: "الانتهاء", duration: "المدة", location: "المكان", fee: "الرسوم", seatsLeft: "المقاعد المتبقية", deadline: "آخر موعد للتسجيل",
      of: "من", free: "بدون رسوم", register: "سجّل الآن", details: "التفاصيل", objectives: "الأهداف", category: "الفئة",
      axes: "المحاور", conditions: "شروط الالتحاق", program: "البرنامج", calendarOf: "تقويم الخطة 2027", soon: "يفتح التسجيل لاحقاً",
      legendProg: "برنامج متاح للتسجيل", legendRo: "للاطلاع فقط", legendAw: "برنامج توعوي",
      roNoticeT: "برامج للاطلاع فقط", roNotice: "برامج القضاة والنيابة العامة معروضة للاطلاع فقط وليست للتسجيل، وتُنفَّذ بالتنسيق مع المجلس الأعلى للقضاء والنيابة العامة.",
      soonNotice: "لم يُفتح التسجيل في هذا البرنامج بعد. تابع الموقع أو اشترك في القائمة البريدية ليصلك موعد فتح التسجيل.",
      programsPendingNote: "البرامج المعروضة توضيحية إلى حين اعتماد دليل الخطة السنوية 2027 وتزويدنا بالبرامج الفعلية.",
      // التسجيل
      regTitle: "التسجيل في البرنامج", regNoAccount: "التسجيل مباشر دون حساب أو اسم مستخدم أو كلمة مرور.",
      stepData: "بيانات المتقدم", stepPay: "سداد الرسوم", stepDone: "التأكيد",
      fullName: "الاسم الكامل", cpr: "الرقم الشخصي (CPR)", email: "البريد الإلكتروني", mobile: "رقم الهاتف النقال", employer: "جهة العمل", jobTitle: "المسمى الوظيفي",
      qualification: "المؤهل العلمي", q1: "بكالوريوس حقوق", q2: "ماجستير", q3: "دكتوراه", q4: "دبلوم", q5: "أخرى", barNo: "رقم القيد في جدول المحامين", notes: "ملاحظات إضافية (اختياري)",
      attachments: "المستندات المطلوبة", nominationLetter: "خطاب الترشيح من جهة العمل", attachHint: "اسحب الملفات هنا أو اضغط للاختيار — PDF أو JPG أو PNG، بحد أقصى 5 ميجابايت للملف.",
      attachReq: "أرفق المستندات المطلوبة (مثل صورة البطاقة الذكية أو بطاقة القيد).", letterReq: "أرفق خطاب الترشيح.", remove: "حذف",
      declare: "أقر بصحة البيانات والمستندات المرفقة، وأوافق على شروط التسجيل وسياسة الاسترداد.", declareErr: "يجب الموافقة على الإقرار.",
      required: "هذا الحقل مطلوب.", emailErr: "أدخل بريداً إلكترونياً صحيحاً.", mobileErr: "أدخل رقماً بحرينياً من 8 أرقام يبدأ بـ 3 أو 6 أو 1.", cprErr: "أدخل رقماً شخصياً من 9 أرقام.",
      fileTooBig: "الملف أكبر من 5 ميجابايت", fileType: "نوع الملف غير مدعوم",
      toPay: "متابعة إلى السداد", submitReg: "تأكيد التسجيل", summary: "ملخص التسجيل", youGet: "بعد التسجيل تحصل على رقم مرجعي فوراً، ويصلك تأكيد بالبريد الإلكتروني",
      youGetPay: "يتضمن إيصال السداد", youGetLink: "ورابط المحاضرة",
      // السداد
      chooseMethod: "اختر وسيلة الدفع", mBenefitPay: "BenefitPay", mBenefitPayD: "المحفظة الرقمية عبر رمز QR", mDebit: "بطاقة الخصم (بنفت)", mDebitD: "بوابة الدفع الإلكتروني BENEFIT",
      mCredit: "بطاقة ائتمانية", mCreditD: "Visa / Mastercard",
      cardNo: "رقم البطاقة", cardName: "الاسم على البطاقة", expiry: "تاريخ الانتهاء (MM/YY)", cvv: "رمز التحقق CVV",
      cardErr: "أدخل رقم بطاقة صحيحاً من 16 رقماً.", expErr: "تاريخ انتهاء غير صالح.", cvvErr: "أدخل 3 أرقام.",
      scanQr: "امسح الرمز بتطبيق BenefitPay أو تطبيق بنكك، ثم اضغط «تأكيد الدفع».", confirmPay: "تأكيد الدفع",
      continue: "متابعة", back: "رجوع", otpTitle: "التحقق من العملية", otpP: "أرسل البنك رمز تحقق لمرة واحدة إلى هاتفك المسجل.", otp: "رمز التحقق (OTP)", otpErr: "رمز التحقق غير صحيح.",
      otpDemo: "للتجربة استخدم الرمز 123456", processing: "جارٍ معالجة الدفع بأمان...", paidOk: "تمت عملية الدفع بنجاح",
      item: "البند", total: "الإجمالي", secure: "اتصال مشفر · لا يحتفظ المعهد ببيانات بطاقتك",
      receipt: "إيصال سداد إلكتروني", receiptNo: "رقم الإيصال", txn: "رقم العملية", date: "التاريخ", payer: "الدافع", method: "وسيلة الدفع", paid: "مدفوع",
      print: "طباعة / حفظ PDF", viewReceipt: "عرض الإيصال",
      // التأكيد
      doneTitle: "تم تسجيلك بنجاح", refNo: "الرقم المرجعي", copy: "نسخ", copied: "تم النسخ",
      mailSent: "أرسلنا تأكيد التسجيل إلى بريدك الإلكتروني", mailPreview: "معاينة رسالة التأكيد (محاكاة)",
      mFrom: "من", mTo: "إلى", mSubject: "الموضوع", mSubj: "تأكيد التسجيل", mHello: "السلام عليكم", mBody1: "نؤكد تسجيلكم في البرنامج التالي لدى معهد الدراسات القضائية والقانونية:",
      mReceipt: "إيصال السداد", mLink: "رابط المحاضرة عن بُعد", mLinkNote: "يُفعَّل الرابط قبل موعد المحاضرة بـ 30 دقيقة. (رابط توضيحي — يُستبدل بالرابط الفعلي الذي يرسله المعهد)",
      mOnsite: "يُرجى الحضور إلى مقر المعهد قبل بدء البرنامج بـ 15 دقيقة مع إبراز البطاقة الذكية.", mFooter: "للاستفسار: قسم التدريب",
      newReg: "تسجيل شخص آخر", backPrograms: "العودة إلى البرامج", noFeeConfirmed: "البرنامج بدون رسوم، وتم تأكيد تسجيلك.",
      // المكتبة
      libHead: "المكتبة والإصدارات", libLead: "مكتبة المعهد، والمحاضرات الإلكترونية، والمجلة العلمية المحكّمة وهيئة تحريرها، وإصدارات المعهد.",
      "lib.elibrary": "مكتبة المعهد", "lib.lectures": "المحاضرات الإلكترونية", "lib.journal": "المجلة العلمية المحكّمة", "lib.editorial": "هيئة التحرير",
      lecturesP: "تسجيلات المحاضرات الإلكترونية السابقة، والمحاضرات القادمة المتاحة للتسجيل.", lecUpcoming: "محاضرات قادمة", lecRecorded: "تسجيلات المحاضرات", watch: "مشاهدة التسجيل", minutes: "دقيقة", speaker: "المحاضر", watchSim: "تشغيل تجريبي — يُربط بالتسجيل الفعلي لاحقاً.", "lib.pubs": "الإصدارات",
      elibP: "كتب ومراجع قانونية متاحة للاطلاع والتحميل.", journalIssues: "أعداد المجلة", submitGuide: "قواعد النشر وتقديم البحوث", editorialP: "تتولى هيئة التحرير تحكيم البحوث وإجازتها للنشر وفق معايير علمية محددة.",
      pubsP: "الأدلة الإرشادية وسلسلة الثقافة القانونية والتقارير.", pubType: "نوع الإصدار", all: "الكل",
      author: "المؤلف", read: "قراءة", download: "تحميل PDF", simDownload: "سيُتاح الملف للتحميل فور تزويد المعهد به.", cite: "نسخ التوثيق", year: "السنة",
      // الأخبار
      newsHead: "المركز الإعلامي", newsLead: "أخبار المعهد والفعاليات والمحاضرات التوعوية.", events: "الفعاليات", newsOnly: "الأخبار", registerEvent: "سجّل في الفعالية",
      // عن المعهد
      aboutHead: "عن المعهد", aboutLeadHead: "الرؤية والرسالة والقيم، ومجلس الأمناء، والتشريعات، والهيكل التنظيمي.",
      intro: "نبذة عن المعهد", values: "القيم", board: "مجلس الأمناء", legislation: "التشريعات", org: "الهيكل التنظيمي",
      introP: "يتولى المعهد تأهيل وتدريب أعضاء السلطة القضائية والمحامين وأصحاب المهن القانونية والعاملين في الضبطية القضائية في مملكة البحرين، إلى جانب دعم البحث القانوني ونشر الثقافة القانونية في المجتمع.",
      legP: "التشريعات المنظمة لعمل المعهد والبرامج التدريبية والمهن القانونية ذات الصلة.", legNo: "الرقم والتاريخ", viewText: "عرض النص", lawPortal: "البحث في التشريعات لدى هيئة التشريع والرأي القانوني",
      memberName: "الاسم يُزوَّد من المعهد",
      // التواصل
      contactHead: "تواصل معنا", contactLead: "نسعد بتلقي استفساراتكم ومقترحاتكم حول البرامج التدريبية والتسجيل.", trainingSec: "قسم التدريب", address: "العنوان", phone: "الهاتف", hours: "ساعات العمل",
      msgType: "نوع الرسالة", mt1: "استفسار عن برنامج", mt2: "اقتراح", mt3: "شكوى", mt4: "طلب شراكة", message: "نص الرسالة", sendMsg: "إرسال الرسالة",
      msgSent: "تم استلام رسالتك. رقم المتابعة", faq: "الأسئلة الشائعة", contactInfo: "بيانات التواصل",
      // الاستبيان
      surveyTitle: "استبيان رضا المستفيدين", surveyP: "يساعدنا رأيك على تطوير البرامج والموقع. يستغرق دقيقة واحدة.",
      sq1: "رضاك العام عن برامج المعهد", sq2: "سهولة التسجيل والسداد عبر الموقع", sq3: "وضوح المعلومات في الموقع", sComment: "ملاحظاتك ومقترحاتك (اختياري)",
      sSend: "إرسال", sThanks: "شكراً لمشاركتك! تم استلام إجاباتك.", sReq: "يرجى الإجابة عن الأسئلة الثلاثة.", sNote: "نموذج توضيحي — يمكن ربطه بالاستبيان الرسمي للمعهد.",
      rate1: "غير راضٍ", rate5: "راضٍ جداً",
      // البحث وخريطة الموقع
      searchHead: "نتائج البحث", searchFor: "نتائج البحث عن", noSearch: "لم نعثر على نتائج. جرّب كلمات أخرى مثل: المحامين، PLPC، كاتب العدل، المجلة.",
      "res.pages": "الصفحات", "res.programs": "البرامج", "res.pubs": "الإصدارات", "res.news": "الأخبار والفعاليات", "res.faqs": "الأسئلة الشائعة", "res.laws": "التشريعات",
      sitemapHead: "خريطة الموقع", sitemapLead: "جميع أقسام الموقع في مكان واحد.",
      bhd: "د.ب", prototype: "نموذج أولي", overview: "نظرة عامة"
    },
    en: {
      skip: "Skip to main content", protoTag: "Prototype · placeholder logos and sample data",
      homeAria: "Home page", instAlt: "معهد الدراسات القضائية والقانونية", kingdomAlt: "مملكة البحرين", instName: "Judicial & Legal Studies Institute", kingdom: "Kingdom of Bahrain",
      submenu: "Submenu", menu: "Side menu", menuShort: "Menu", mainNav: "Main navigation", sideNav: "Section navigation", search: "Search", close: "Close",
      "nav.home": "Home", "nav.about": "About", "nav.programs": "Training Programmes",
      "nav.library": "Library & Publications", "nav.news": "Media Centre", "nav.contact": "Contact",
      searchLabel: "Search the website", searchPh: "Search programmes, publications and news...", searchGo: "Search",
      searchHint: "Results appear as you type. Press Enter to see all results.",
      a11y: "Accessibility tools", fontSize: "Text size", fontDown: "Smaller text", fontReset: "Default size", fontUp: "Larger text",
      contrast: "High contrast", underline: "Underline links", stopMotion: "Stop motion and autoplay",
      wcagNote: "Designed to WCAG 2.1 AA: sufficient colour contrast, full keyboard navigation and text alternatives.",
      social: "Institute social media", toTop: "Back to top",
      "f.quick": "Quick links", "f.plan": "2027 Annual Plan Guide", "f.open": "Programmes open for registration", "f.elib": "Institute Library", "f.journal": "Peer-reviewed journal",
      "f.laws": "Legislation", "f.sitemap": "Sitemap", "f.programs": "Training programmes", "f.related": "Related entities",
      "f.copy": "© 2026 Judicial & Legal Studies Institute — unofficial prototype for demonstration", "f.updated": "Last updated: 10 December 2026",
      "f.newsletter": "Join the Institute mailing list", "f.newsletterP": "Get new programme dates, publications and events by email.", subscribe: "Subscribe", emailPh: "name@example.com",
      subscribed: "Subscribed. A confirmation email is on its way to", "f.survey": "Feedback survey", "f.surveyP": "Tell us what you think of our programmes and website",
      "f.report": "Institute annual report", "f.reportP": "Programmes, indicators and achievements", "f.follow": "Follow us",
      pending: "To be provided by the Institute", pendingNote: "Temporary sample data, to be replaced with the Institute's actual data.",
      prev: "Previous", next: "Next", pause: "Pause slideshow", play: "Play slideshow", slide: "Slide",
      "bb.home": "Home", "bb.open": "Open for registration", "bb.guide": "2027 Plan Guide", "bb.lib": "Institute Library", "bb.lec": "Online Lectures", "bb.contact": "Contact us", "bb.menu": "Menu", "bb.label": "Quick menu", "bb.openS": "Register", "bb.libS": "Library",
      hsTitle: "Search the Institute website", hsPopular: "Popular searches:",
      "strip.laws": "Legislation", "strip.guide": "2027 Annual Plan Guide", "strip.open": "Open for registration", "strip.elib": "Institute Library", "strip.journal": "Journal", "strip.training": "Training Section",
      progTitle: "Training Programmes", progSub: "The Institute's 2027 programmes, grouped by target audience",
      viewOnly: "For information only", regAvail: "Open for registration", programsN: "programmes", browse: "Browse programmes", openN: "open",
      guideTitle: "2027 Annual Plan Guide", guideP: "The complete guide to the Institute's 2027 training programmes: target groups, dates, fees and admission requirements.",
      guideBtn: "Download the guide (PDF)", guideSoon: "The 2027 Annual Plan Guide will be available to download once the Institute provides it.",
      openTitle: "Programmes Open for Registration", openSub: "Register and pay online straight from the programme page — no account or password needed", allCats: "All categories", allOpen: "All open programmes",
      platform: "National Judicial & Legal Training Platform", platformL1: "National Training", platformL2: "Platform", platformNote: "The platform will be available at launch.", soonTag: "Coming soon",
      groupsTitle: "Qualification & Training Programmes", groupsSub: "Choose a group to see its 2027 programmes", nsTitle: "Institute News", readMore: "Read more", nsPause: "Pause news", nsPlay: "Play news",
      statsTitle: "The Institute in Numbers", statsNote: "Temporary figures until the Institute provides its actual statistics.",
      aboutTitle: "About the Institute", aboutLead: "A national body that trains members of the judiciary, lawyers and legal professionals, supports legal research and spreads legal awareness in Bahraini society.",
      vision: "Vision", mission: "Mission", moreAbout: "Discover the Institute",
      pubsTitle: "Institute Publications", allPubs: "Library & publications", pages: "pages",
      newsTitle: "News & Events", allNews: "Media centre", kindNews: "News", kindEvent: "Event",
      programsHead: "Training Programmes", programsLead: "The Institute's 2027 programmes by category. Check each programme's details, requirements and fees, then register and pay on the programme page.",
      fSearch: "Search by name or code", mode: "Delivery", allModes: "All", month: "Month", allMonths: "All months",
      feeF: "Fees", feeAll: "All", feeFree: "Free", feePaid: "Paid", reset: "Reset", openOnly: "Open for registration only",
      vCards: "Cards", vTable: "Table", vCal: "Calendar", results: "programmes", noResults: "No programmes match. Try changing the filters.",
      code: "Code", start: "Starts", end: "Ends", duration: "Duration", location: "Location", fee: "Fee", seatsLeft: "Seats left", deadline: "Registration deadline",
      of: "of", free: "Free", register: "Register now", details: "Details", objectives: "Objectives", category: "Category",
      axes: "Topics", conditions: "Admission requirements", program: "Programme", calendarOf: "2027 plan calendar", soon: "Registration opens later",
      legendProg: "Open programme", legendRo: "For information only", legendAw: "Awareness programme",
      roNoticeT: "For information only", roNotice: "Programmes for judges and public prosecutors are listed for information only, not for registration. They are arranged with the Supreme Judicial Council and the Public Prosecution.",
      soonNotice: "Registration for this programme has not opened yet. Check back or join the mailing list to hear when it opens.",
      programsPendingNote: "The programmes shown are samples until the 2027 Annual Plan Guide is approved and the actual programmes are provided.",
      regTitle: "Register for this programme", regNoAccount: "Register directly — no account, username or password.",
      stepData: "Your details", stepPay: "Pay fees", stepDone: "Confirmation",
      fullName: "Full name", cpr: "Personal number (CPR)", email: "Email", mobile: "Mobile number", employer: "Employer", jobTitle: "Job title",
      qualification: "Qualification", q1: "LLB", q2: "Master's", q3: "PhD", q4: "Diploma", q5: "Other", barNo: "Bar registration number", notes: "Additional notes (optional)",
      attachments: "Required documents", nominationLetter: "Employer nomination letter", attachHint: "Drag files here or click to choose — PDF, JPG or PNG, up to 5 MB each.",
      attachReq: "Attach the required documents (e.g. smart ID or bar card).", letterReq: "Attach the nomination letter.", remove: "Remove",
      declare: "I confirm the data and documents are correct and accept the registration terms and refund policy.", declareErr: "You must accept the declaration.",
      required: "This field is required.", emailErr: "Enter a valid email address.", mobileErr: "Enter an 8-digit Bahraini number starting with 3, 6 or 1.", cprErr: "Enter a 9-digit CPR number.",
      fileTooBig: "File is larger than 5 MB", fileType: "File type not supported",
      toPay: "Continue to payment", submitReg: "Confirm registration", summary: "Registration summary", youGet: "After registering you instantly get a reference number and an email confirmation",
      youGetPay: "including the payment receipt", youGetLink: "and the lecture link",
      chooseMethod: "Choose a payment method", mBenefitPay: "BenefitPay", mBenefitPayD: "Digital wallet via QR code", mDebit: "Debit card (BENEFIT)", mDebitD: "BENEFIT payment gateway",
      mCredit: "Credit card", mCreditD: "Visa / Mastercard",
      cardNo: "Card number", cardName: "Name on card", expiry: "Expiry (MM/YY)", cvv: "CVV",
      cardErr: "Enter a valid 16-digit card number.", expErr: "Invalid expiry date.", cvvErr: "Enter 3 digits.",
      scanQr: "Scan with BenefitPay or your bank app, then press “Confirm payment”.", confirmPay: "Confirm payment",
      continue: "Continue", back: "Back", otpTitle: "Verify the transaction", otpP: "Your bank sent a one-time code to your registered phone.", otp: "One-time code (OTP)", otpErr: "Incorrect code.",
      otpDemo: "Demo code: 123456", processing: "Processing your payment securely...", paidOk: "Payment successful",
      item: "Item", total: "Total", secure: "Encrypted connection · the Institute does not store card data",
      receipt: "Electronic payment receipt", receiptNo: "Receipt no.", txn: "Transaction ref.", date: "Date", payer: "Payer", method: "Method", paid: "PAID",
      print: "Print / save PDF", viewReceipt: "View receipt",
      doneTitle: "You are registered", refNo: "Reference number", copy: "Copy", copied: "Copied",
      mailSent: "We sent a confirmation to your email", mailPreview: "Confirmation email preview (simulated)",
      mFrom: "From", mTo: "To", mSubject: "Subject", mSubj: "Registration confirmed", mHello: "Dear participant,", mBody1: "We confirm your registration in the following programme at the Judicial & Legal Studies Institute:",
      mReceipt: "Payment receipt", mLink: "Online lecture link", mLinkNote: "The link opens 30 minutes before the lecture. (Sample link — replaced by the actual link the Institute sends)",
      mOnsite: "Please arrive at the Institute 15 minutes before the start and bring your smart ID.", mFooter: "Questions: Training Section",
      newReg: "Register someone else", backPrograms: "Back to programmes", noFeeConfirmed: "This programme is free and your registration is confirmed.",
      libHead: "Library & Publications", libLead: "The Institute Library, online lectures, the peer-reviewed journal and its editorial board, and Institute publications.",
      "lib.elibrary": "Institute Library", "lib.lectures": "Online Lectures", "lib.journal": "Peer-reviewed Journal", "lib.editorial": "Editorial Board",
      lecturesP: "Recordings of past online lectures, and upcoming lectures open for registration.", lecUpcoming: "Upcoming lectures", lecRecorded: "Lecture recordings", watch: "Watch recording", minutes: "min", speaker: "Speaker", watchSim: "Demo playback — will link to the actual recording.", "lib.pubs": "Publications",
      elibP: "Legal books and references to read and download.", journalIssues: "Journal issues", submitGuide: "Author guidelines", editorialP: "The editorial board reviews and approves research for publication against set academic criteria.",
      pubsP: "Guides, the legal awareness series and reports.", pubType: "Type", all: "All",
      author: "Author", read: "Read", download: "Download PDF", simDownload: "The file will be available once the Institute provides it.", cite: "Copy citation", year: "Year",
      newsHead: "Media Centre", newsLead: "Institute news, events and awareness lectures.", events: "Events", newsOnly: "News", registerEvent: "Register for the event",
      aboutHead: "About the Institute", aboutLeadHead: "Vision, mission and values, Board of Trustees, legislation and organisation chart.",
      intro: "Overview", values: "Values", board: "Board of Trustees", legislation: "Legislation", org: "Organisation chart",
      introP: "The Institute qualifies and trains members of the judiciary, lawyers, legal professionals and law-enforcement officers in Bahrain, and supports legal research and public legal awareness.",
      legP: "Legislation governing the Institute, its training programmes and related legal professions.", legNo: "Number and date", viewText: "View text", lawPortal: "Search legislation at the Legislation & Legal Opinion Commission",
      memberName: "Name to be provided",
      contactHead: "Contact Us", contactLead: "We welcome your questions and suggestions about training programmes and registration.", trainingSec: "Training Section", address: "Address", phone: "Phone", hours: "Working hours",
      msgType: "Message type", mt1: "Programme inquiry", mt2: "Suggestion", mt3: "Complaint", mt4: "Partnership request", message: "Message", sendMsg: "Send message",
      msgSent: "Message received. Follow-up number", faq: "Frequently asked questions", contactInfo: "Contact details",
      surveyTitle: "Beneficiary satisfaction survey", surveyP: "Your feedback helps us improve our programmes and website. It takes one minute.",
      sq1: "Overall satisfaction with the Institute's programmes", sq2: "Ease of registering and paying online", sq3: "Clarity of information on the website", sComment: "Comments and suggestions (optional)",
      sSend: "Submit", sThanks: "Thank you! Your answers were received.", sReq: "Please answer all three questions.", sNote: "Sample form — can be linked to the Institute's official survey.",
      rate1: "Not satisfied", rate5: "Very satisfied",
      searchHead: "Search results", searchFor: "Results for", noSearch: "No results. Try other words such as: lawyers, PLPC, notary, journal.",
      "res.pages": "Pages", "res.programs": "Programmes", "res.pubs": "Publications", "res.news": "News & events", "res.faqs": "FAQs", "res.laws": "Legislation",
      sitemapHead: "Sitemap", sitemapLead: "Every section of the website in one place.",
      bhd: "BHD", prototype: "Prototype", overview: "Overview"
    }
  };

  /* ------------------------------------------------------------------
     2) الحالة والتخزين
     ------------------------------------------------------------------ */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() {
    var s = { lang: "ar", scale: 1, hc: false, links: false, nomotion: false, progView: "cards", seq: 1040, regs: [] };
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) { var saved = JSON.parse(raw); for (var k in saved) s[k] = saved[k]; }
    } catch (e) { /* التخزين غير متاح: نكمل بالقيم الافتراضية */ }
    return s;
  }
  function save() { try { window.localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* تجاهل */ } }
  var S = load();
  var UI = { query: "", progFilter: { q: "", mode: "", month: "", fee: "", openOnly: false }, pubType: "", elibQ: "", homeCat: "" };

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
  function cat(id) { for (var i = 0; i < D.categories.length; i++) if (D.categories[i].id === id) return D.categories[i]; return null; }
  function subName(p) { var c = cat(p.cat); if (!c || !p.sub) return ""; for (var i = 0; i < c.subs.length; i++) if (c.subs[i].id === p.sub) return L(c.subs[i].t); return ""; }
  function isRO(p) { var c = cat(p.cat); return !!(c && c.viewOnly); }
  function canReg(p) { return !isRO(p) && !!p.regOpen; }
  function isRemote(p) { return p.mode === "online" || p.mode === "blended"; }
  function isLawyer(p) { return p.cat === "lawyersCont" || p.cat === "lawyersBasic"; }
  function nowISO() { var d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 19); }
  function inIframe() { try { return window.self !== window.top; } catch (e) { return true; } }
  function initials(name) { var p = String(name).trim().split(/\s+/); return (p[0] || "").charAt(0) + (p[1] ? p[1].charAt(0) : ""); }
  function highlight(text, q) {
    var t = esc(text); if (!q) return t;
    var i = String(text).toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return t;
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  }
  function randDigits(n) { var s = ""; for (var i = 0; i < n; i++) s += Math.floor(Math.random() * 10); return s; }
  function pend(txt) { return '<span class="pending">' + icon("info") + esc(txt || T("pending")) + "</span>"; }
  function lectureLink(p) { return "https://meet.jlsi.example/" + p.code.toLowerCase(); }

  /* أيقونات خطية بسيطة */
  var IC = {
    laptop: '<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20M9 9.5l2 2 4-4"/>',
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
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    pin: '<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    chevR: '<path d="M9 18l6-6-6-6"/>',
    chevL: '<path d="M15 18l-6-6 6-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
    receipt: '<path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    building: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/>',
    survey: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 3v2h6V3M8 11l2 2 4-4M8 17h8"/>',
    chart: '<path d="M3 21h18M6 17V10M11 17V6M16 17v-4M21 17V8"/>',
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>'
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
  function copyText(text) {
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) { /* يبقى النص محدداً للنسخ اليدوي */ }
      ta.remove(); toast(T("copied") + ": " + text);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast(T("copied") + ": " + text); }, fallback);
      else fallback();
    } catch (e) { fallback(); }
  }
  function printBtn() { return inIframe() ? "" : '<button type="button" class="btn btn-outline" data-action="print">' + icon("printer") + T("print") + "</button>"; }

  /* ------------------------------------------------------------------
     5) خريطة الأقسام: تُستخدم في القائمة الجانبية والمنزلقة وخريطة الموقع
     ------------------------------------------------------------------ */
  function siteGroups() {
    return [
      { r: "about", t: T("nav.about"), ic: "building", items: [["about", T("intro")], ["about/vision", T("vision") + " · " + T("mission")], ["about/values", T("values")], ["about/board", T("board")], ["about/legislation", T("legislation")], ["about/org", T("org")]] },
      { r: "programs", t: T("nav.programs"), ic: "calendar", items: [["programs/guide", T("guideTitle")], ["programs/open", T("openTitle")]].concat(D.categories.map(function (c) { return ["programs/" + c.id, L(c.short)]; })) },
      { r: "library", t: T("nav.library"), ic: "book", items: [["library/elibrary", T("lib.elibrary")], ["library/lectures", T("lib.lectures")], ["library/journal", T("lib.journal")], ["library/pubs", T("lib.pubs")]] },
      { r: "news", t: T("nav.news"), ic: "megaphone", items: [["news", T("nav.news")], ["news/news", T("newsOnly")], ["news/events", T("events")]] },
      { r: "contact", t: T("nav.contact"), ic: "mail", items: [["contact", T("contactInfo")], ["contact/faq", T("faq")], ["contact/survey", T("f.survey")], ["sitemap", T("f.sitemap")]] }
    ];
  }
  /* القائمة الجانبية الثابتة في الصفحات الداخلية */
  function sideNav(route) {
    var full = route.raw, groupR = route.r === "program" ? "programs" : route.r;
    var p = route.r === "program" ? prog(route.a) : null;
    var activeHref = p ? "programs/" + p.cat : full;
    var curGroup = null;
    var groups = siteGroups().map(function (g) {
      var open = g.r === groupR;
      if (open) curGroup = g;
      return '<details class="sn-group"' + (open ? " open" : "") + '><summary><span class="ic">' + icon(g.ic) + "</span>" + esc(g.t) + '</summary><ul>' +
        g.items.map(function (it) { return '<li><a href="#' + it[0] + '"' + (it[0] === activeHref ? ' aria-current="page"' : "") + ">" + esc(it[1]) + "</a></li>"; }).join("") + "</ul></details>";
    }).join("");
    return '<aside class="side-nav" aria-label="' + T("sideNav") + '"><details class="sn-wrap" id="snWrap" open><summary class="sn-toggle">' + icon("list") + '<span>' + T("menu") + (curGroup ? ": " + esc(curGroup.t) : "") + '</span></summary><nav class="sn-body">' + groups + "</nav></details></aside>";
  }
  function renderDrawer() {
    $("#drawerBody").innerHTML = '<div class="drawer-platform" role="note">' + icon("laptop") + "<span><b>" + T("platform") + '</b><em class="soon-tag">' + T("soonTag") + "</em></span></div>" +
      '<section><ul><li><a href="#home">' + T("nav.home") + "</a></li></ul></section>" + siteGroups().map(function (g) {
      return "<section><h3>" + esc(g.t) + "</h3><ul>" + g.items.map(function (i) { return '<li><a href="#' + i[0] + '">' + esc(i[1]) + "</a></li>"; }).join("") + "</ul></section>";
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

  /* القائمة الموسّعة (Mega menu) لعناصر التنقل العلوي */
  function MI(href, ic, t, d) { return { href: href, ic: ic, t: t, d: d }; }
  function megaDef(key) {
    var A = function (ar, en) { return { ar: ar, en: en }; };
    var defs = {
      about: {
        t: A("عن المعهد", "About the Institute"), p: A("تعرّف على رؤية المعهد ورسالته ومجلس أمنائه والتشريعات المنظمة لعمله.", "The Institute's vision and mission, Board of Trustees and governing legislation."),
        links: [
          MI("#about", "building", A("نبذة عن المعهد", "Overview"), A("من نحن وما نقدمه", "Who we are")),
          MI("#about/vision", "eye", A("الرؤية والرسالة", "Vision & mission"), A("توجهنا الاستراتيجي", "Our direction")),
          MI("#about/values", "heart", A("القيم", "Values"), A("المبادئ التي تحكم عملنا", "Principles we work by")),
          MI("#about/board", "users", A("مجلس الأمناء", "Board of Trustees"), A("رئيس المجلس وأعضاؤه", "Chair and members")),
          MI("#about/legislation", "scale", A("التشريعات", "Legislation"), A("المراسيم والقوانين والقرارات", "Decrees, laws and resolutions")),
          MI("#about/org", "list", A("الهيكل التنظيمي", "Organisation chart"), A("الإدارات والأقسام", "Directorates and sections"))
        ],
        f: { s: A("المعهد في أرقام", "In numbers"), b: A("برامج للقضاء والمحامين والمهن القانونية والمجتمع", "Programmes for the judiciary, lawyers, legal professions and the public"), x: A("أرقام مؤقتة إلى حين تزويدنا بها", "Temporary figures"), href: "#home", c: A("الرئيسية", "Home") }
      },
      programs: {
        t: A("البرامج التدريبية", "Training programmes"), p: A("برامج خطة 2027 مصنفة حسب الفئات، مع التسجيل والسداد من صفحة البرنامج مباشرة.", "2027 programmes by category, with registration and payment on each programme page."),
        links: [MI("#programs/guide", "file", A("دليل الخطة السنوية 2027", "2027 Annual Plan Guide"), A("يُزوَّد من المعهد", "To be provided")), MI("#programs/open", "edit", A("برامج متاحة للتسجيل", "Open for registration"), A("سجّل وادفع إلكترونياً", "Register and pay online"))]
          .concat(D.categories.map(function (c) { return MI("#programs/" + c.id, c.icon, c.short, c.viewOnly ? A("للاطلاع فقط", "For information only") : { ar: c.subs.map(function (s) { return s.t.ar; }).join("، ") || "برامج الفئة", en: c.subs.map(function (s) { return s.t.en; }).join(", ") || "Programmes" }); })),
        f: { s: A("التسجيل مفتوح", "Registration open"), b: A("البرنامج التدريبي الأساسي للمحامين (PLPC)", "Professional Legal Practice Course (PLPC)"), x: A("يبدأ 14 فبراير 2027 · 180 ساعة", "Starts 14 February 2027 · 180 hours"), href: "#program/P-2709", c: A("التفاصيل والتسجيل", "Details & registration") }
      },
      library: {
        t: A("المكتبة والإصدارات", "Library & publications"), p: A("مكتبة المعهد والمحاضرات الإلكترونية والمجلة العلمية المحكّمة وهيئة تحريرها وإصدارات المعهد.", "The Institute Library, online lectures, the peer-reviewed journal and its editorial board, and Institute publications."),
        links: [
          MI("#library/elibrary", "book", A("مكتبة المعهد", "Institute Library"), A("كتب ومراجع قانونية", "Legal books and references")),
          MI("#library/lectures", "video", A("المحاضرات الإلكترونية", "Online lectures"), A("التسجيلات والمحاضرات القادمة", "Recordings and upcoming lectures")),
          MI("#library/journal", "award", A("المجلة العلمية المحكّمة", "Peer-reviewed journal"), A("الأعداد وهيئة التحرير وقواعد النشر", "Issues, editorial board and guidelines")),
          MI("#library/pubs", "file", A("الإصدارات", "Publications"), A("أدلة وكتيبات وتقارير", "Guides, booklets and reports"))
        ],
        f: { s: A("أحدث عدد", "Latest issue"), b: A("المجلة العلمية المحكّمة – العدد 18", "Peer-reviewed Journal – Issue 18"), x: A("2026 · 214 صفحة", "2026 · 214 pages"), action: "open-pub", id: "J-18", c: A("تصفح", "Browse") }
      },
      news: {
        t: A("المركز الإعلامي", "Media centre"), p: A("أخبار المعهد والفعاليات والمحاضرات التوعوية.", "Institute news, events and awareness lectures."),
        links: [
          MI("#news/news", "megaphone", A("الأخبار", "News"), A("آخر أخبار المعهد", "Latest Institute news")),
          MI("#news/events", "calendar", A("الفعاليات", "Events"), A("المحاضرات والندوات", "Lectures and seminars")),
          MI("#news", "list", A("كل المحتوى الإعلامي", "All media"), A("الأخبار والفعاليات معاً", "News and events together")),
          MI("#contact", "mail", A("التواصل الإعلامي", "Media contact"), A("للاستفسارات", "For inquiries"))
        ],
        f: { s: A("فعالية قادمة", "Upcoming event"), b: A("محاضرة إلكترونية: حماية المستهلك في التجارة الإلكترونية", "Online lecture: consumer protection in e-commerce"), x: A("12 يناير 2027 · مجانية", "12 January 2027 · free"), href: "#program/P-2717", c: A("سجّل الآن", "Register") }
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
      '<ul class="mega-links' + (def.links.length > 6 ? " three" : "") + '">' + def.links.map(function (l, i) {
        return '<li style="--i:' + (i + 1) + '"><a href="' + l.href + '"><span class="ic">' + icon(l.ic) + "</span><span><b>" + esc(L(l.t)) + "</b><small>" + esc(L(l.d)) + "</small></span></a></li>";
      }).join("") + "</ul>" +
      '<div class="mega-feature" style="--i:' + (def.links.length + 1) + '"><small>' + esc(L(feat.s)) + "</small><b>" + esc(L(feat.b)) + "</b><span>" + esc(L(feat.x)) + "</span>" + featBtn + "</div>";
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

  /* التذييل والشريط الاجتماعي */
  function socialLinks() {
    var s = D.institute.social;
    return [["instagram", "Instagram", s.instagram], ["youtube", "YouTube", s.youtube], ["linkedin", "LinkedIn", s.linkedin]].filter(function (x) { return x[2]; });
  }
  function renderFooter() {
    var c = D.institute.contact;
    $("#footerContact").innerHTML =
      "<li>" + icon("mail") + '<span><small>' + T("trainingSec") + '</small><a href="mailto:' + c.trainingEmail + '" dir="ltr">' + c.trainingEmail + "</a></span></li>" +
      "<li>" + icon("phone") + '<span><small>' + T("trainingSec") + '</small><a href="tel:+973' + c.trainingPhone + '" dir="ltr">' + c.trainingPhone + "</a></span></li>" +
      "<li>" + icon("pin") + "<span>" + esc(L(c.address)) + "</span></li>";
    $("#footerCats").innerHTML = D.categories.map(function (k) { return '<li><a href="#programs/' + k.id + '">' + esc(L(k.short)) + "</a></li>"; }).join("");
    $("#footerRelated").innerHTML = D.institute.related.map(function (r) { return '<li><a href="' + r.url + '" target="_blank" rel="noopener">' + esc(L(r.name)) + "</a></li>"; }).join("");
    $("#footerSocial").innerHTML = socialLinks().map(function (s) { return '<a href="' + s[2] + '" target="_blank" rel="noopener" aria-label="' + s[1] + '">' + icon(s[0]) + "<span>" + s[1] + "</span></a>"; }).join("") + (D.institute.social.pending ? '<small class="f-pend">' + T("pending") + "</small>" : "");
    $("#socialBar").innerHTML = socialLinks().map(function (s) { return '<a href="' + s[2] + '" target="_blank" rel="noopener" aria-label="' + s[1] + '">' + icon(s[0]) + "</a>"; }).join("");
    $("#fSurveyIc").innerHTML = icon("survey"); $("#fReportIc").innerHTML = icon("chart");
  }

  /* ------------------------------------------------------------------
     6) اللغة والوصول
     ------------------------------------------------------------------ */
  function setLang(lang) {
    S.lang = lang; save();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("#langBtn").textContent = lang === "ar" ? "English" : "العربية";
    $("#langBtn").setAttribute("lang", lang === "ar" ? "en" : "ar");
    applyStatic(); renderDrawer(); renderFooter(); render();
    if (typeof setHdrH === "function") setHdrH();
  }
  function applyStatic() {
    $$("[data-i18n]").forEach(function (e) { e.textContent = T(e.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (e) { e.setAttribute("placeholder", T(e.getAttribute("data-i18n-ph"))); });
    $$("[data-i18n-aria]").forEach(function (e) { e.setAttribute("aria-label", T(e.getAttribute("data-i18n-aria"))); });
    document.title = S.lang === "ar" ? "معهد الدراسات القضائية والقانونية" : "Judicial & Legal Studies Institute";
  }
  function applyA11y() {
    var h = document.documentElement;
    h.style.setProperty("--scale", S.scale);
    h.classList.toggle("hc", !!S.hc);
    h.classList.toggle("links", !!S.links);
    h.classList.toggle("nomotion", !!S.nomotion);
    if (typeof setHdrH === "function") setHdrH();
    $("#hcToggle").checked = !!S.hc; $("#linksToggle").checked = !!S.links; $("#motionToggle").checked = !!S.nomotion;
  }

  /* ------------------------------------------------------------------
     7) البحث
     ------------------------------------------------------------------ */
  function searchIndex() {
    var out = [];
    siteGroups().forEach(function (g) { g.items.forEach(function (i) { out.push({ g: "pages", href: "#" + i[0], t: i[1], d: g.t }); }); });
    D.programs.forEach(function (p) { out.push({ g: "programs", href: "#program/" + p.id, t: L(p.title), d: p.code + " · " + L(cat(p.cat).short) + (subName(p) ? " · " + subName(p) : "") + " · " + L(p.summary) }); });
    D.publications.forEach(function (b) { out.push({ g: "pubs", href: "#library/" + b.section, pub: b.id, t: L(b.title), d: L(D.pubTypes[b.type]) + " · " + b.year }); });
    D.news.forEach(function (n) { out.push({ g: "news", href: "#news", news: n.id, t: L(n.title), d: fmtDate(n.date) }); });
    D.institute.legislation.forEach(function (l) { out.push({ g: "laws", href: "#about/legislation", t: L(l.t), d: L(l.kind) }); });
    D.faqs.forEach(function (f) { out.push({ g: "faqs", href: "#contact/faq", t: L(f.q), d: L(f.a) }); });
    return out;
  }
  function runSearch(q) {
    q = (q || "").trim().toLowerCase(); if (q.length < 2) return [];
    var words = q.split(/\s+/);
    return searchIndex().filter(function (r) { var hay = (r.t + " " + r.d).toLowerCase(); return words.every(function (w) { return hay.indexOf(w) >= 0; }); });
  }
  function resultLink(r, q) {
    var attrs = r.pub ? ' data-action="open-pub" data-id="' + r.pub + '"' : r.news ? ' data-action="open-news" data-id="' + r.news + '"' : "";
    return '<a href="' + r.href + '"' + attrs + ">" + highlight(r.t, q) + "</a>";
  }
  function renderInstant(input, box) {
    var q = input.value;
    if (!q || q.trim().length < 2) { box.innerHTML = ""; return; }
    var res = runSearch(q).slice(0, 7);
    if (!res.length) { box.innerHTML = '<p class="hint">' + T("noSearch") + "</p>"; return; }
    box.innerHTML = res.map(function (r) {
      return resultLink(r, q.trim()).replace("<a ", '<a role="option" ').replace(">", "><small>" + esc(T("res." + r.g)) + "</small><span>").replace(/<\/a>$/, "</span></a>");
    }).join("");
  }

  /* ------------------------------------------------------------------
     8) الموجّه (Router): #route/a/b
     ------------------------------------------------------------------ */
  var VIEWS = {};
  var current = "";
  function parseRoute() {
    var raw = (location.hash || "#home").slice(1) || "home";
    var parts = raw.split("/");
    return { raw: raw, r: parts[0], a: parts[1] || "", b: parts[2] || "" };
  }
  function render() {
    var route = parseRoute();
    if (!VIEWS[route.r]) route = { raw: "home", r: "home", a: "", b: "" };
    current = route.r;
    stopSlides();
    var main = $("#main");
    main.innerHTML = VIEWS[route.r](route);
    if (VIEWS[route.r].mount) VIEWS[route.r].mount(main, route);
    var navR = route.r === "program" ? "programs" : route.r;
    $$("#mainNav [data-route]").forEach(function (a) { if (a.getAttribute("data-route") === navR) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    var bbKey = route.r === "home" ? "home" : (route.r + (route.a ? "/" + route.a : ""));
    $$("#bottomBar [data-bb]").forEach(function (a) { var k = a.getAttribute("data-bb"); if (k === bbKey || (k === "contact" && route.r === "contact")) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    // القائمة الجانبية تُطوى تلقائياً على الشاشات الصغيرة
    var sn = $("#snWrap"); if (sn && window.matchMedia && window.matchMedia("(max-width: 900px)").matches) sn.open = false;
    if (drawerOpen()) openDrawer(false);
    closeMega();
    $("#searchPanel").hidden = true; $("#searchToggle").setAttribute("aria-expanded", "false");
    var target = route.a ? document.getElementById("sec-" + route.a) : null;
    if (route.r === "program" && route.b === "register") target = document.getElementById("sec-register");
    if (target) setTimeout(function () { target.scrollIntoView({ block: "start" }); target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true }); }, 40);
    else window.scrollTo(0, 0);
  }
  function pageHead(title, lead, crumbs) {
    crumbs = crumbs || [];
    return '<div class="page-head"><div class="wrap"><nav class="crumbs" aria-label="breadcrumb"><a href="#home">' + T("nav.home") + "</a>" +
      crumbs.map(function (c) { return "<span>/</span>" + (c[1] ? '<a href="' + c[1] + '">' + esc(c[0]) + "</a>" : "<span>" + esc(c[0]) + "</span>"); }).join("") +
      '</nav><h1>' + esc(title) + "</h1>" + (lead ? "<p>" + esc(lead) + "</p>" : "") + "</div></div>";
  }
  function withSide(route, content) {
    return '<div class="page-body"><div class="wrap with-side">' + sideNav(route) + '<div class="page-main">' + content + "</div></div></div>";
  }
  function secHead(id, t, p, extra) { return '<div class="sec-h" id="sec-' + id + '"><h2>' + esc(t) + "</h2>" + (extra || "") + "</div>" + (p ? '<p class="sec-p">' + esc(p) + "</p>" : ""); }

  /* ------------------------------------------------------------------
     9) الصفحة الرئيسية
     ------------------------------------------------------------------ */
  /* محتوى الشريط الإعلاني يُدار من data.js (slides) — في APEX: جدول JLSI_SLIDES */
  var SLIDES = (D.slides || []).filter(function (s) { return s.active !== false; });
  var slideTimer = null, slidePaused = false, curIdx = 0, SLIDE_MS = 6500;
  function stopSlides() { if (slideTimer) { clearInterval(slideTimer); slideTimer = null; } if (typeof stopNews === "function") stopNews(); }
  function wavesSvg() {
    return '<svg class="waves" viewBox="0 0 1366 600" preserveAspectRatio="none" aria-hidden="true"><path d="M0 440 C 300 330, 620 610, 1366 400 L1366 600 L0 600Z" fill="#60707F" opacity=".35"/><path d="M0 505 C 380 400, 700 620, 1366 485 L1366 600 L0 600Z" fill="#8794A0" opacity=".28"/><path d="M0 560 C 420 505, 820 650, 1366 560 L1366 600 L0 600Z" fill="#C2B39C" opacity=".25"/></svg>';
  }
  function groupById(id) { var g = null; (D.groups || []).forEach(function (x) { if (x.id === id) g = x; }); return g; }
  function groupHref(g) { return g.cats.length === 1 ? "#programs/" + g.cats[0] : "#programs/group/" + g.id; }
  function openPrograms() { return D.programs.filter(canReg).sort(function (a, b) { return a.start < b.start ? -1 : 1; }); }
  VIEWS.home = function () {
    var slides = SLIDES.map(function (s, i) {
      return '<div class="slide' + (i === curIdx ? " active" : "") + '" role="group" aria-roledescription="slide" aria-label="' + T("slide") + " " + (i + 1) + " / " + SLIDES.length + '" data-i="' + i + '"' + (i === curIdx ? "" : ' aria-hidden="true"') + '><div class="slide-bg" aria-hidden="true"></div>' + wavesSvg() +
        '<div class="wrap slide-inner"><div class="slide-copy">' +
        '<div class="l1">' + esc(L(s.l1)) + '</div><div class="l2">' + esc(L(s.l2)) + '</div><div class="l3">' + esc(L(s.l3)) + '</div><p class="p">' + esc(L(s.p)) + "</p>" +
        '<div class="ctas"><a class="btn btn-gold" href="' + s.c1[0] + '">' + esc(L(s.c1[1])) + '</a><a class="btn btn-ghost-light" href="' + s.c2[0] + '">' + esc(L(s.c2[1])) + "</a></div></div>" +
        '<div class="slide-art" aria-hidden="true"><svg viewBox="0 0 520 520" data-art="' + s.art + '"></svg></div></div></div>';
    }).join("");
    var I = D.institute;
    var catCards = D.categories.map(function (c, i) {
      var list = D.programs.filter(function (p) { return p.cat === c.id; });
      var openN = list.filter(canReg).length;
      var subs = c.subs.length ? '<div class="cat-subs">' + c.subs.map(function (s) { return '<a href="#programs/' + c.id + "/" + s.id + '">' + esc(L(s.t)) + "</a>"; }).join("") + "</div>" : "";
      var badge = c.viewOnly ? '<span class="cat-badge ro">' + icon("eye") + T("viewOnly") + "</span>" : '<span class="cat-badge ok">' + icon("edit") + openN + " " + T("openN") + "</span>";
      return '<article class="cat-card" style="--i:' + i + '"><div class="cat-top"><span class="cat-ic">' + icon(c.icon) + "</span>" + badge + '</div><h3><a href="#programs/' + c.id + '">' + esc(L(c.t)) + "</a></h3>" + subs +
        '<div class="cat-ft"><span>' + list.length + " " + T("programsN") + '</span><a class="cat-go" href="#programs/' + c.id + '">' + T("browse") + icon("chevL", "dir") + "</a></div></article>";
    }).join("");
    var openCats = [];
    openPrograms().forEach(function (p) { if (openCats.indexOf(p.cat) < 0) openCats.push(p.cat); });
    var openChips = '<button type="button" class="chip" data-home-cat="" aria-pressed="' + (UI.homeCat === "") + '">' + T("allCats") + "</button>" + openCats.map(function (id) { return '<button type="button" class="chip" data-home-cat="' + id + '" aria-pressed="' + (UI.homeCat === id) + '">' + esc(L(cat(id).short)) + "</button>"; }).join("");
    var stats = I.stats.map(function (s) { return '<div class="stat"><span class="ic">' + icon(s.icon) + '</span><b class="num" data-count="' + s.n + '" data-pre="' + s.pre + '">' + s.pre + s.n.toLocaleString("en-US") + "</b><span>" + esc(L(s.t)) + "</span></div>"; }).join("");
    var pubs = D.publications.slice(0, 10).map(pubCard).join("");
    var nsItems = D.news.slice().sort(function (a, b) { return b.date < a.date ? -1 : 1; }).slice(0, 6);
    var news = D.news.slice().sort(function (a, b) { return b.date < a.date ? -1 : 1; }).filter(function (n) { return n.date <= "2026-12-31"; }).slice(0, 3).map(newsCard).join("");
    
    return '<section class="hero' + (slidePaused || S.nomotion ? " paused" : "") + '" aria-roledescription="carousel" aria-label="' + T("nav.home") + '" style="--slide-ms:' + SLIDE_MS + 'ms">' +
      '<div class="slides" id="slides" tabindex="0" aria-live="off">' + slides + "</div>" +
      '<button type="button" class="hero-arrow prev" data-slide="prev" aria-label="' + T("prev") + '">' + icon("chevL") + "</button>" +
      '<button type="button" class="hero-arrow next" data-slide="next" aria-label="' + T("next") + '">' + icon("chevR") + "</button>" +
      '<div class="hero-dots" role="group">' + SLIDES.map(function (s, i) { return '<button type="button" data-dot="' + i + '" aria-label="' + T("slide") + " " + (i + 1) + '"' + (i === curIdx ? ' aria-current="true"' : "") + "></button>"; }).join("") + "</div>" +
      '<button type="button" class="hero-pause" id="slidePause">' + (slidePaused || S.nomotion ? T("play") : T("pause")) + "</button></section>" +

      // أولاً: أخبار المعهد (شاشة متحركة) بجانب «المعهد في أرقام»
      '<section class="home-split" aria-label="' + T("nsTitle") + " · " + T("statsTitle") + '"><div class="wrap split-grid">' +
      '<div class="ns" id="newsShow" aria-roledescription="carousel" aria-labelledby="nsT"><div class="ns-head"><h2 id="nsT">' + T("nsTitle") + '</h2><a class="ns-all" href="#news">' + T("allNews") + icon("chevL", "dir") + "</a></div>" +
      '<div class="ns-stage" tabindex="0">' + nsItems.map(function (n, i) {
        var d = new Date(n.date + "T00:00:00");
        return '<article class="ns-slide' + (i === 0 ? " active" : "") + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + " / " + nsItems.length + '"' + (i === 0 ? "" : ' aria-hidden="true"') + '>' +
          '<div class="ns-im"><svg viewBox="0 0 480 300" data-news="' + n.img + '" aria-hidden="true"></svg><span class="ns-date num">' + String(d.getDate()).padStart(2, "0") + "<small>" + fmtDate(n.date, { month: "long", year: "numeric" }) + "</small></span></div>" +
          '<div class="ns-txt"><span class="ns-kind">' + (n.kind === "event" ? T("kindEvent") : T("kindNews")) + "</span><h3>" + esc(L(n.title)) + "</h3><p>" + esc(L(n.body)) + '</p><button type="button" class="btn-link" data-action="open-news" data-id="' + n.id + '">' + T("readMore") + icon("chevL", "dir") + "</button></div></article>";
      }).join("") + '<div class="ns-bar" aria-hidden="true"><i></i></div></div>' +
      '<div class="ns-ctrl"><button type="button" class="icon-btn" data-ns="prev" aria-label="' + T("prev") + '">' + icon("chevR", "dir") + '</button><div class="ns-dots">' + nsItems.map(function (n, i) { return '<button type="button" data-nsdot="' + i + '" aria-label="' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : "") + "></button>"; }).join("") + '</div><button type="button" class="icon-btn" data-ns="next" aria-label="' + T("next") + '">' + icon("chevL", "dir") + "</button></div></div>" +
      '<div class="stats-panel" aria-labelledby="stT"><h2 id="stT">' + T("statsTitle") + '</h2><div class="stats-grid">' + stats + '</div><p class="stats-note">' + icon("info") + T("statsNote") + "</p></div>" +
      "</div></section>" +

      // ثانياً: برامج التأهيل والتدريب (أيقونات ثابتة للفئات)
      '<section class="section groups-sec"><div class="wrap"><div class="st"><h2>' + T("groupsTitle") + "</h2><p>" + T("groupsSub") + '</p></div><div class="grp-grid">' +
      (D.groups || []).map(function (g) {
        var n = D.programs.filter(function (p) { return g.cats.indexOf(p.cat) >= 0; }).length;
        return '<a class="grp" href="' + groupHref(g) + '"><span class="grp-ic">' + icon(g.icon) + "</span><b>" + esc(L(g.t)) + "</b><small>" + n + " " + T("programsN") + "</small></a>";
      }).join("") + "</div>" + guideCard(true) + "</div></section>" +

      // ثالثاً: برامج متاحة للتسجيل (كما هي، وفق تصنيف برامج المعهد)
      '<section class="section alt"><div class="wrap"><div class="st"><h2>' + T("openTitle") + "</h2><p>" + T("openSub") + '</p></div><div class="filters" role="group" aria-label="' + T("category") + '">' + openChips + '</div><div class="cards" id="homeOpen"></div>' +
      '<div class="more"><a class="btn btn-outline" href="#programs/open">' + icon("calendar") + T("allOpen") + "</a></div></div></section>" +

      '<div class="strip"><div class="wrap"><ul>' +
      '<li><a href="#about/legislation">' + T("strip.laws") + "</a></li>" +
      '<li><a href="#programs/guide">' + T("strip.guide") + "</a></li>" +
      '<li><a href="#programs/open">' + T("strip.open") + "</a></li>" +
      '<li><a href="#library/elibrary">' + T("strip.elib") + "</a></li>" +
      '<li><a href="#library/journal">' + T("strip.journal") + "</a></li></ul>" +
      '<a class="contact" href="#contact">' + icon("phone") + "<span>" + T("strip.training") + ' <b dir="ltr">' + I.contact.trainingPhone + "</b></span></a></div></div>" +

      '<section class="section"><div class="wrap"><div class="about-band"><div><div class="st" style="text-align:start;margin-bottom:16px"><h2 style="display:inline-block">' + T("aboutTitle") + "</h2></div><p>" + T("aboutLead") + '</p><div class="vm"><div><b>' + T("vision") + ": </b>" + esc(L(I.vision)) + "</div><div><b>" + T("mission") + ": </b>" + esc(L(I.mission)) + '</div></div><p style="margin-top:18px"><a class="btn btn-outline" href="#about">' + T("moreAbout") + "</a></p></div>" +
      '<div class="about-tiles">' + [["about/board", "users", T("board")], ["about/legislation", "scale", T("legislation")], ["about/values", "heart", T("values")], ["about/org", "list", T("org")]].map(function (x) { return '<a class="about-tile" href="#' + x[0] + '"><span class="ic">' + icon(x[1]) + "</span><b>" + esc(x[2]) + "</b>" + icon("chevL", "dir") + "</a>"; }).join("") + "</div></div></div></section>" +

      '<section class="section alt"><div class="wrap"><div class="st"><h2>' + T("pubsTitle") + '</h2></div><div class="pubs" id="pubRail" tabindex="0" aria-label="' + T("pubsTitle") + '">' + pubs + "</div>" +
      '<div class="carousel-nav"><button type="button" class="icon-btn" data-rail="-1" aria-label="' + T("prev") + '">' + icon("chevL") + '</button><a class="btn btn-outline btn-sm" href="#library">' + T("allPubs") + '</a><button type="button" class="icon-btn" data-rail="1" aria-label="' + T("next") + '">' + icon("chevR") + "</button></div></div></section>";
  };
  var nsIdx = 0, nsTimer = null, nsHold = false, NS_MS = 5500;
  function stopNews() { if (nsTimer) { clearInterval(nsTimer); nsTimer = null; } }
  function goNews(i, manual) {
    var box = $("#newsShow"); if (!box) return;
    var sl = $$(".ns-slide", box), n = sl.length; if (!n) return;
    i = (i + n) % n;
    sl.forEach(function (s, k) { var on = k === i; s.classList.toggle("active", on); if (on) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true"); });
    $$(".ns-dots button", box).forEach(function (b, k) { if (k === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    var bar = $(".ns-bar i", box); if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
    nsIdx = i; if (manual) startNews();
  }
  function startNews() {
    stopNews(); var box = $("#newsShow"); if (!box) return;
    box.classList.toggle("held", !!(nsHold || S.nomotion));
    if (S.nomotion) return;
    nsTimer = setInterval(function () { if (!$("#newsShow") || document.hidden || nsHold) return; goNews(nsIdx + 1); }, NS_MS);
  }
  function mountNews(main) {
    var box = $("#newsShow", main); if (!box) return;
    nsIdx = 0; box.style.setProperty("--ns-ms", NS_MS + "ms");
    box.addEventListener("mouseenter", function () { nsHold = true; box.classList.add("held"); });
    box.addEventListener("mouseleave", function () { nsHold = false; box.classList.remove("held"); goNews(nsIdx, true); });
    box.addEventListener("focusin", function () { nsHold = true; box.classList.add("held"); });
    box.addEventListener("focusout", function () { nsHold = false; box.classList.remove("held"); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ns]"); if (b) { var fwd = b.getAttribute("data-ns") === "next"; goNews(nsIdx + (fwd ? 1 : -1), true); return; }
      var d = e.target.closest("[data-nsdot]"); if (d) goNews(+d.getAttribute("data-nsdot"), true);
    });
    $(".ns-stage", box).addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); var fwd = (e.key === "ArrowLeft") === (document.documentElement.dir === "rtl"); goNews(nsIdx + (fwd ? 1 : -1), true); }
    });
    var sx = null; var st = $(".ns-stage", box);
    st.addEventListener("pointerdown", function (e) { sx = e.clientX; });
    st.addEventListener("pointerup", function (e) { if (sx === null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) { var fwd = (dx > 0) === (document.documentElement.dir === "rtl"); goNews(nsIdx + (fwd ? 1 : -1), true); } });
    startNews();
  }
  function fitHero() {
    var sb = $(".hero + .home-split");
    if (sb) document.documentElement.style.setProperty("--stats-h", sb.offsetHeight + "px");
  }
  window.addEventListener("resize", function () { requestAnimationFrame(fitHero); });
  VIEWS.home.mount = function (main) {
    fitHero(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHero);
    drawArt(main);
    mountNews(main);
    renderHomeOpen();
    countUp(main);
    // صورة اختيارية لكل شريحة: الحقل img في data.js، أو slide-1.jpg ... في نفس المجلد
    $$(".slide", main).forEach(function (sl, i) {
      var img = new Image();
      var src = (SLIDES[i] && SLIDES[i].img) || ("slide-" + (i + 1) + ".jpg");
      img.onload = function () { sl.classList.add("has-photo"); $(".slide-bg", sl).style.backgroundImage = "url('" + src + "')"; var art = $(".slide-art", sl); if (art) art.style.visibility = "hidden"; };
      img.onerror = function () { /* لا توجد صورة: تبقى الرسومات */ };
      img.src = src;
    });
    var hero = $(".hero", main), rail = $("#slides");
    hero.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        var forward = (e.key === "ArrowLeft") === (document.documentElement.dir === "rtl");
        goSlide(curIdx + (forward ? 1 : -1), true);
      }
    });
    var sx = null, sy = null;
    rail.addEventListener("pointerdown", function (e) { sx = e.clientX; sy = e.clientY; });
    rail.addEventListener("pointerup", function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { var forward = (dx > 0) === (document.documentElement.dir === "rtl"); goSlide(curIdx + (forward ? 1 : -1), true); }
    });
    startSlides();
  };
  function goSlide(i, manual) {
    var r = $("#slides"); if (!r) return;
    var n = SLIDES.length; i = (i + n) % n;
    $$(".slide", r).forEach(function (s, k) { var on = k === i; s.classList.toggle("active", on); if (on) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true"); });
    $$(".hero-dots button").forEach(function (b, k) { if (k === i) { b.removeAttribute("aria-current"); void b.offsetWidth; b.setAttribute("aria-current", "true"); } else b.removeAttribute("aria-current"); });
    curIdx = i;
    if (manual) startSlides();
  }
  function startSlides() {
    stopSlides();
    var hero = $(".hero");
    if (hero) hero.classList.toggle("paused", !!(slidePaused || S.nomotion));
    if (slidePaused || S.nomotion) return;
    slideTimer = setInterval(function () { if (!$(".hero") || document.hidden) return; goSlide(curIdx + 1); }, SLIDE_MS);
  }
  function drawArt(root) {
    $$("svg[data-art]", root).forEach(function (svg) {
      var k = svg.getAttribute("data-art");
      if (k === "hero") { window.ILLUS.hero(svg); return; }
      svg.innerHTML = '<circle cx="260" cy="260" r="238" fill="none" stroke="#C2B39C" stroke-width="3" opacity=".55"/><circle cx="260" cy="260" r="200" fill="rgba(255,255,255,.07)"/><svg x="30" y="90" width="460" height="350" viewBox="0 0 420 320" class="inner"></svg>';
      window.ILLUS[k]($("svg.inner", svg));
    });
    $$("svg[data-news]", root).forEach(function (svg) { window.ILLUS.newsArt(svg, svg.getAttribute("data-news")); });
  }
  function renderHomeOpen() {
    var box = $("#homeOpen"); if (!box) return;
    var list = openPrograms().filter(function (p) { return !UI.homeCat || p.cat === UI.homeCat; }).slice(0, 6);
    box.innerHTML = list.length ? list.map(progCard).join("") : '<div class="empty">' + T("noResults") + "</div>";
  }
  function countUp(root) {
    var els = $$("[data-count]", root);
    if (S.nomotion || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, to = +el.getAttribute("data-count"), pre = el.getAttribute("data-pre"), t0 = null;
        function step(ts) { if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 1400), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = pre + v.toLocaleString("en-US"); if (k < 1) requestAnimationFrame(step); }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    els.forEach(function (e) { io.observe(e); });
  }
  function guideCard(compact) {
    var g = D.planGuide;
    var btn = g.available ? '<a class="btn btn-gold" href="' + g.file + '" download>' + icon("download") + T("guideBtn") + "</a>" : '<button type="button" class="btn btn-gold" data-action="guide">' + icon("download") + T("guideBtn") + "</button>";
    return '<div class="guide-card' + (compact ? " compact" : "") + '"' + (compact ? "" : ' id="sec-guide"') + '><div class="guide-cover" aria-hidden="true"><svg width="38" height="38"><use href="#emb"/></svg><b>2027</b><small>' + T("guideTitle") + '</small></div><div class="guide-txt"><h3>' + T("guideTitle") + "</h3><p>" + T("guideP") + "</p>" + (g.available ? "" : pend()) + '</div><div class="guide-act">' + btn + (compact ? '<a class="btn btn-ghost-light btn-sm" href="#programs/guide">' + T("nav.programs") + "</a>" : "") + "</div></div>";
  }

  /* بطاقات مشتركة */
  function progCard(p) {
    var d = new Date(p.start + "T00:00:00"), c = cat(p.cat), ro = isRO(p);
    var ft;
    if (ro) ft = '<span class="ro-badge">' + icon("eye") + T("viewOnly") + '</span><a class="btn btn-outline btn-sm" href="#program/' + p.id + '">' + T("details") + "</a>";
    else if (!p.regOpen) ft = '<span class="fee ' + (p.fee ? "" : "free") + '">' + feeLabel(p.fee) + '</span><span class="soon-badge">' + T("soon") + "</span>";
    else ft = '<span class="fee ' + (p.fee ? "" : "free") + '">' + feeLabel(p.fee) + '</span><a class="btn btn-primary btn-sm" href="#program/' + p.id + '/register">' + T("register") + "</a>";
    var seats = !ro && p.seats ? '<div class="seats" title="' + T("seatsLeft") + ": " + p.seatsLeft + '"><i style="width:' + Math.round((1 - p.seatsLeft / p.seats) * 100) + '%"></i></div><span class="hint" style="margin:0">' + T("seatsLeft") + ": " + p.seatsLeft + " " + T("of") + " " + p.seats + (p.deadline && p.regOpen ? " · " + T("deadline") + ": " + fmtDate(p.deadline, { day: "numeric", month: "short" }) : "") + "</span>" : "";
    return '<article class="card' + (ro ? " ro" : "") + '"><div class="date"><span class="d num">' + String(d.getDate()).padStart(2, "0") + '</span><span class="m">' + fmtDate(p.start, { month: "long" }) + "<br>" + d.getFullYear() + '</span><span class="tag">' + esc(subName(p) || L(c.short)) + "</span></div>" +
      '<div class="body"><h3><a href="#program/' + p.id + '">' + esc(L(p.title)) + '</a></h3><div class="meta"><span>' + icon(c.icon) + esc(L(c.short)) + "</span><span>" + icon("clock") + esc(L(p.duration)) + "</span><span>" + icon(isRemote(p) ? "video" : "pin") + esc(L(D.modes[p.mode])) + " · " + esc(L(p.location)) + "</span></div>" + seats + "</div>" +
      '<div class="ft">' + ft + "</div></article>";
  }
  function pubCard(b) {
    return '<button type="button" class="bk" data-action="open-pub" data-id="' + b.id + '"><div class="cv" style="background:' + b.color + '"><small>' + esc(L(D.pubTypes[b.type])) + " · " + b.year + "</small><b>" + esc(L(b.title)) + "</b><em>" + esc(L(b.author)) + "</em></div><p>" + esc(L(b.title)) + '</p><span class="sub">' + b.pages + " " + T("pages") + " · PDF</span></button>";
  }
  function newsCard(n) {
    var d = new Date(n.date + "T00:00:00");
    return '<article class="nw"><div class="im"><svg viewBox="0 0 480 300" data-news="' + n.img + '" role="img" aria-label="' + esc(L(n.title)) + '"></svg><span class="d num">' + String(d.getDate()).padStart(2, "0") + "<small>" + fmtDate(n.date, { month: "long" }) + '</small></span></div><span class="k">' + (n.kind === "event" ? T("kindEvent") : T("kindNews")) + '</span><h3><a href="#news" data-action="open-news" data-id="' + n.id + '">' + esc(L(n.title)) + "</a></h3><p>" + esc(L(n.body)) + "</p></article>";
  }

  /* ------------------------------------------------------------------
     10) البرامج التدريبية (حسب الفئات) والخطة السنوية
     ------------------------------------------------------------------ */
  var progRoute = { cat: "", sub: "" };
  VIEWS.programs = function (route) {
    var a = route.a;
    var grp = a === "group" ? groupById(route.b) : null;
    if (a === "open") { UI.progFilter.openOnly = true; progRoute = { cat: "", sub: "" }; }
    else if (grp) progRoute = { cat: "", sub: "", group: grp.id };
    else if (a && cat(a)) progRoute = { cat: a, sub: route.b };
    else progRoute = { cat: "", sub: "" };
    var f = UI.progFilter, c = cat(progRoute.cat);
    var months = '<option value="">' + T("allMonths") + "</option>" + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (m) { return '<option value="' + m + '"' + (String(f.month) === String(m) ? " selected" : "") + ">" + monthName(m) + "</option>"; }).join("");
    var catChips = '<a class="chip" href="#programs" aria-pressed="' + (!progRoute.cat) + '">' + T("allCats") + "</a>" + D.categories.map(function (k) { return '<a class="chip" href="#programs/' + k.id + '" aria-pressed="' + (progRoute.cat === k.id) + '">' + esc(L(k.short)) + "</a>"; }).join("");
    var subChips = c && c.subs.length ? '<div class="filters sub-chips" role="group">' + '<a class="chip sm" href="#programs/' + c.id + '" aria-pressed="' + (!progRoute.sub) + '">' + T("all") + "</a>" + c.subs.map(function (s) { return '<a class="chip sm" href="#programs/' + c.id + "/" + s.id + '" aria-pressed="' + (progRoute.sub === s.id) + '">' + esc(L(s.t)) + "</a>"; }).join("") + "</div>" : "";
    var notice = c && c.viewOnly ? '<div class="notice ro">' + icon("eye") + "<div><b>" + T("roNoticeT") + "</b><p>" + T("roNotice") + "</p></div></div>" : "";
    var title = c ? L(c.t) : grp ? L(grp.t) : T("programsHead");
    var crumbs = c ? [[T("nav.programs"), "#programs"], [L(c.short)]] : grp ? [[T("nav.programs"), "#programs"], [L(grp.t)]] : [[T("nav.programs")]];
    return pageHead(title, T("programsLead"), crumbs) + withSide(route,
      guideCard(false) +
      '<div class="sec-h" id="sec-open"><h2>' + (f.openOnly ? T("openTitle") : T("progTitle")) + "</h2></div>" +
      '<div class="filters" role="group" aria-label="' + T("category") + '">' + catChips + "</div>" + subChips + notice +
      '<div class="panel" style="margin-bottom:18px"><div class="filters" style="margin:0">' +
      '<div style="flex:1 1 220px"><label class="sr" for="pfQ">' + T("fSearch") + '</label><input type="search" id="pfQ" placeholder="' + T("fSearch") + '" value="' + esc(f.q) + '"></div>' +
      '<label class="field-inline"><span>' + T("mode") + '</span><select id="pfMode"><option value="">' + T("allModes") + "</option>" + Object.keys(D.modes).map(function (k) { return '<option value="' + k + '"' + (f.mode === k ? " selected" : "") + ">" + esc(L(D.modes[k])) + "</option>"; }).join("") + "</select></label>" +
      '<label class="field-inline"><span>' + T("month") + '</span><select id="pfMonth">' + months + "</select></label>" +
      '<label class="field-inline"><span>' + T("feeF") + '</span><select id="pfFee"><option value="">' + T("feeAll") + '</option><option value="free"' + (f.fee === "free" ? " selected" : "") + ">" + T("feeFree") + '</option><option value="paid"' + (f.fee === "paid" ? " selected" : "") + ">" + T("feePaid") + "</option></select></label>" +
      '<label class="check" style="font-size:.85rem"><input type="checkbox" id="pfOpen"' + (f.openOnly ? " checked" : "") + "><span>" + T("openOnly") + "</span></label>" +
      '<button type="button" class="btn btn-sm btn-outline" data-action="reset-filters">' + T("reset") + "</button></div></div>" +
      '<div class="filters"><strong id="pfCount" aria-live="polite"></strong><span class="spacer"></span><div class="view-switch" role="group">' +
      ["cards", "table", "cal"].map(function (v) { return '<button type="button" data-view="' + v + '" aria-pressed="' + (S.progView === v) + '">' + T(v === "cards" ? "vCards" : v === "table" ? "vTable" : "vCal") + "</button>"; }).join("") +
      '</div></div><div id="progResults"></div><p class="pend-note">' + icon("info") + T("programsPendingNote") + "</p>");
  };
  VIEWS.programs.mount = function () { renderProgResults(); };
  function filteredPrograms() {
    var f = UI.progFilter, q = f.q.trim().toLowerCase();
    return D.programs.filter(function (p) {
      if (progRoute.cat && p.cat !== progRoute.cat) return false;
      if (progRoute.group && groupById(progRoute.group).cats.indexOf(p.cat) < 0) return false;
      if (progRoute.sub && p.sub !== progRoute.sub) return false;
      if (q && (L(p.title) + " " + p.code + " " + L(p.summary)).toLowerCase().indexOf(q) < 0) return false;
      if (f.mode && p.mode !== f.mode) return false;
      if (f.fee === "free" && (p.fee > 0 || isRO(p))) return false;
      if (f.fee === "paid" && !(p.fee > 0)) return false;
      if (f.openOnly && !canReg(p)) return false;
      if (f.month !== "") {
        var m = Number(f.month), s = new Date(p.start + "T00:00:00"), e = new Date(p.end + "T00:00:00");
        if (e < new Date(2027, m, 1) || s > new Date(2027, m + 1, 0)) return false;
      }
      return true;
    }).sort(function (a, b) { return a.start < b.start ? -1 : 1; });
  }
  function regCell(p) {
    if (isRO(p)) return '<span class="ro-badge">' + T("viewOnly") + "</span>";
    if (!p.regOpen) return '<span class="soon-badge">' + T("soon") + "</span>";
    return '<a class="btn btn-primary btn-sm" href="#program/' + p.id + '/register">' + T("register") + "</a>";
  }
  function renderProgResults() {
    var list = filteredPrograms(), box = $("#progResults");
    $("#pfCount").textContent = list.length + " " + T("results");
    if (!list.length) { box.innerHTML = '<div class="empty">' + T("noResults") + "</div>"; return; }
    if (S.progView === "table") {
      box.innerHTML = '<div class="scroll-x"><table class="data"><thead><tr><th>' + T("code") + "</th><th>" + T("program") + "</th><th>" + T("category") + "</th><th>" + T("start") + "</th><th>" + T("duration") + "</th><th>" + T("mode") + "</th><th>" + T("fee") + "</th><th></th></tr></thead><tbody>" +
        list.map(function (p) {
          return '<tr><td dir="ltr" class="num">' + p.code + '</td><td><a href="#program/' + p.id + '">' + esc(L(p.title)) + "</a></td><td>" + esc(subName(p) || L(cat(p.cat).short)) + '</td><td class="num">' + fmtDate(p.start) + "</td><td>" + esc(L(p.duration)) + "</td><td>" + esc(L(D.modes[p.mode])) + '</td><td class="num">' + (isRO(p) ? "—" : '<span class="fee ' + (p.fee ? "" : "free") + '">' + feeLabel(p.fee) + "</span>") + "</td><td>" + regCell(p) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    } else if (S.progView === "cal") {
      var now = new Date(), curM = now.getFullYear() === 2027 ? now.getMonth() : -1;
      var head = '<div class="gh" style="text-align:start">' + T("calendarOf") + "</div>" + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (m) { return '<div class="gh' + (m === curM ? " now" : "") + '">' + monthName(m) + "</div>"; }).join("");
      var side = document.documentElement.dir === "rtl" ? "right" : "left";
      var rows = list.map(function (p) {
        var s = new Date(p.start + "T00:00:00"), e = new Date(p.end + "T00:00:00"), cells = "";
        for (var m = 0; m < 12; m++) {
          var ms = new Date(2027, m, 1), me = new Date(2027, m + 1, 0), dim = me.getDate(), bar = "";
          if (!(e < ms || s > me)) {
            var from = s > ms ? (s.getDate() - 1) / dim : 0, to = e < me ? e.getDate() / dim : 1;
            to = Math.max(to, from + 0.12);
            var cls = isRO(p) ? "ro" : p.cat === "awareness" ? "awareness" : "";
            bar = '<span class="bar ' + cls + '" style="' + side + ":" + (from * 100).toFixed(1) + "%;width:" + ((to - from) * 100).toFixed(1) + '%" title="' + esc(L(p.title)) + " · " + fmtDate(p.start) + " – " + fmtDate(p.end) + '"></span>';
          }
          cells += '<div class="' + (m === curM ? "now" : "") + '">' + bar + "</div>";
        }
        return '<div class="gl"><a href="#program/' + p.id + '" title="' + esc(L(p.title)) + '">' + esc(L(p.title)) + "</a></div>" + cells;
      }).join("");
      box.innerHTML = '<div class="scroll-x"><div class="gantt">' + head + rows + '</div></div><div class="legend"><span><i style="background:var(--primary)"></i>' + T("legendProg") + '</span><span><i style="background:var(--grey-2)"></i>' + T("legendRo") + '</span><span><i style="background:var(--accent-d)"></i>' + T("legendAw") + "</span></div>";
    } else {
      box.innerHTML = '<div class="cards">' + list.map(progCard).join("") + "</div>";
    }
  }

  /* ------------------------------------------------------------------
     11) صفحة البرنامج: التفاصيل + التسجيل + السداد + التأكيد
     ------------------------------------------------------------------ */
  var REG = null; // { pid, step: form|pay|otp|done, data, files, method, card, ref, receipt }
  function freshReg(pid) { return { pid: pid, step: "form", data: {}, files: [], method: "benefitpay", card: {}, ref: "", receipt: null }; }
  VIEWS.program = function (route) {
    var p = prog(route.a);
    if (!p) return pageHead(T("nav.programs"), "", [[T("nav.programs"), "#programs"]]) + withSide(route, '<div class="empty">' + T("noResults") + "</div>");
    if (!REG || REG.pid !== p.id) REG = freshReg(p.id);
    var c = cat(p.cat), ro = isRO(p);
    var li = function (arr) { return arr && arr.length ? '<ul class="bul">' + arr.map(function (x) { return "<li>" + esc(L(x)) + "</li>"; }).join("") + "</ul>" : ""; };
    var dg = function (k, v, cls) { return "<div><dt>" + T(k) + '</dt><dd class="' + (cls || "") + '">' + v + "</dd></div>"; };
    var grid = dg("start", fmtDate(p.start)) + dg("end", fmtDate(p.end)) + dg("duration", esc(L(p.duration))) + dg("mode", esc(L(D.modes[p.mode]))) + dg("location", esc(L(p.location))) +
      (ro ? "" : dg("fee", feeLabel(p.fee), p.fee ? "" : "fee free") + (p.deadline ? dg("deadline", fmtDate(p.deadline)) : "") + (p.seats ? dg("seatsLeft", p.seatsLeft + " " + T("of") + " " + p.seats) : ""));
    var details = '<article class="panel prog-detail"><div class="tags"><span class="tag">' + esc(L(c.short)) + "</span>" + (subName(p) ? '<span class="tag">' + esc(subName(p)) + "</span>" : "") + '<span class="tag" dir="ltr">' + p.code + "</span>" + (ro ? '<span class="ro-badge">' + icon("eye") + T("viewOnly") + "</span>" : "") + "</div>" +
      '<p class="lead">' + esc(L(p.summary)) + '</p><dl class="detail-grid">' + grid + "</dl>" +
      "<h3>" + T("objectives") + "</h3>" + li(p.objectives) + "<h3>" + T("axes") + "</h3>" + li(p.axes) + (p.conditions ? "<h3>" + T("conditions") + "</h3>" + li(p.conditions) : "") + "</article>";
    var reg;
    if (ro) reg = '<div class="notice ro" id="sec-register">' + icon("eye") + "<div><b>" + T("roNoticeT") + "</b><p>" + T("roNotice") + "</p></div></div>";
    else if (!p.regOpen) reg = '<div class="notice" id="sec-register">' + icon("clock") + "<div><b>" + T("soon") + "</b><p>" + T("soonNotice") + '</p><a class="btn btn-outline btn-sm" href="#programs/' + p.cat + '">' + T("backPrograms") + "</a></div></div>";
    else reg = regPanel(p);
    return pageHead(L(p.title), "", [[T("nav.programs"), "#programs"], [L(c.short), "#programs/" + c.id], [p.code]]) + withSide(route, details + reg);
  };
  VIEWS.program.mount = function () {
    if (!REG) return;
    if (REG.step === "form") {
      renderFiles();
      $$(".dropzone").forEach(function (dz) {
        dz.addEventListener("dragover", function (e) { e.preventDefault(); dz.classList.add("drag"); });
        dz.addEventListener("dragleave", function () { dz.classList.remove("drag"); });
        dz.addEventListener("drop", function (e) { e.preventDefault(); dz.classList.remove("drag"); addFiles(e.dataTransfer.files); });
      });
      Object.keys(REG.data).forEach(function (k) { var el = document.getElementById(k); if (el && el.type !== "checkbox") el.value = REG.data[k]; });
    }
    if (REG.step === "pay" && REG.method === "benefitpay") drawQr();
    if (REG.step === "otp") { var o = $("#otp"); if (o) o.focus(); }
  };
  function regPanel(p) {
    var hasFee = p.fee > 0, steps = hasFee ? ["stepData", "stepPay", "stepDone"] : ["stepData", "stepDone"];
    var curStep = REG.step === "form" ? 0 : REG.step === "done" ? steps.length - 1 : 1;
    var stepper = '<ol class="steps">' + steps.map(function (s, i) { return '<li class="' + (i < curStep ? "done" : i === curStep ? "cur" : "") + '">' + T(s) + "</li>"; }).join("") + "</ol>";
    var body = REG.step === "form" ? regForm(p) : REG.step === "pay" ? payStep(p) : REG.step === "otp" ? otpStep() : doneStep(p);
    var side = '<aside class="panel reg-sum"><h3>' + T("summary") + '</h3><b class="t">' + esc(L(p.title)) + '</b><div class="meta" style="margin:10px 0"><span>' + icon("calendar") + fmtDate(p.start) + (p.end !== p.start ? " – " + fmtDate(p.end) : "") + "</span><span>" + icon(isRemote(p) ? "video" : "pin") + esc(L(D.modes[p.mode])) + "</span></div>" +
      '<div class="summary-row total"><span>' + T("total") + '</span><span class="num">' + feeLabel(p.fee) + '</span></div><p class="hint">' + icon("mail") + " " + T("youGet") + (hasFee ? " " + T("youGetPay") : "") + (isRemote(p) ? " " + T("youGetLink") : "") + ".</p>" + (hasFee ? '<p class="secure">' + icon("lock") + T("secure") + "</p>" : "") + "</aside>";
    return '<section class="reg-wrap" id="sec-register" aria-labelledby="regT"><div class="sec-h"><h2 id="regT">' + T("regTitle") + '</h2><span class="no-acct">' + icon("user") + T("regNoAccount") + "</span></div>" + stepper +
      '<div class="reg-grid"><div class="panel" id="regPanel">' + body + "</div>" + side + "</div></section>";
  }
  function regForm(p) {
    var aw = p.cat === "awareness", nom = !!p.nomination;
    var fld = function (id, label, input, req, full, err) { return '<div class="field' + (full ? " full" : "") + '" id="f-' + id + '"><label for="' + id + '">' + label + (req ? ' <span class="req">*</span>' : "") + "</label>" + input + '<div class="err">' + (err || T("required")) + "</div></div>"; };
    var html = fld("rName", T("fullName"), '<input id="rName" autocomplete="name">', true) +
      (aw ? "" : fld("rCpr", T("cpr"), '<input id="rCpr" dir="ltr" inputmode="numeric" maxlength="9" placeholder="9XXXXXXXX">', true, false, T("cprErr"))) +
      fld("rEmail", T("email"), '<input id="rEmail" type="email" dir="ltr" autocomplete="email" placeholder="name@example.com">', true, false, T("emailErr")) +
      fld("rMobile", T("mobile"), '<input id="rMobile" type="tel" dir="ltr" inputmode="numeric" maxlength="8" placeholder="3XXXXXXX" autocomplete="tel-national">', true, false, T("mobileErr"));
    if (!aw) {
      html += fld("rEmployer", T("employer"), '<input id="rEmployer" autocomplete="organization">', true) +
        fld("rJob", T("jobTitle"), '<input id="rJob">', true) +
        (isLawyer(p) ? fld("rBar", T("barNo"), '<input id="rBar" dir="ltr">', true) : "") +
        fld("rQual", T("qualification"), '<select id="rQual" style="width:100%"><option>' + T("q1") + "</option><option>" + T("q2") + "</option><option>" + T("q3") + "</option><option>" + T("q4") + "</option><option>" + T("q5") + "</option></select>", true) +
        '<div class="field full" id="f-files"><label>' + (nom ? T("nominationLetter") : T("attachments")) + ' <span class="req">*</span></label><div class="dropzone">' + icon("upload") + '<p style="margin:6px 0 0">' + T("attachHint") + '</p><input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" id="rFiles" aria-label="' + T("attachments") + '"></div><ul class="files" id="fileList"></ul><div class="err">' + (nom ? T("letterReq") : T("attachReq")) + "</div></div>" +
        fld("rNotes", T("notes"), '<textarea id="rNotes"></textarea>', false, true);
    }
    html += '<div class="field full" id="f-decl"><label class="check"><input type="checkbox" id="rDecl"><span>' + T("declare") + '</span></label><div class="err">' + T("declareErr") + "</div></div>";
    return '<form id="regForm" novalidate><div class="form-grid">' + html + '</div><div class="modal-actions"><button type="submit" class="btn btn-primary">' + icon(p.fee > 0 ? "card" : "check") + (p.fee > 0 ? T("toPay") : T("submitReg")) + "</button></div></form>";
  }
  function addFiles(fileList) {
    Array.prototype.forEach.call(fileList, function (f) {
      if (!/\.(pdf|jpe?g|png)$/i.test(f.name)) { toast(T("fileType") + ": " + f.name, "warn"); return; }
      if (f.size > 5 * 1024 * 1024) { toast(T("fileTooBig") + ": " + f.name, "warn"); return; }
      REG.files.push({ name: f.name, size: f.size });
    });
    renderFiles();
  }
  function renderFiles() {
    var ul = $("#fileList"); if (!ul) return;
    ul.innerHTML = REG.files.map(function (f, i) {
      return "<li>" + icon("file") + "<span>" + esc(f.name) + '</span><span class="sz num">' + (f.size / 1024).toFixed(0) + ' KB</span><button type="button" class="icon-btn" data-action="remove-file" data-i="' + i + '" aria-label="' + T("remove") + " " + esc(f.name) + '">' + icon("trash") + "</button></li>";
    }).join("");
  }
  function collectReg() { var o = {}; $$("#regForm input:not([type=file]):not([type=checkbox]), #regForm select, #regForm textarea").forEach(function (el) { if (el.id) o[el.id] = el.value.trim(); }); return o; }
  function submitRegistration() {
    var p = prog(REG.pid), ok = true, aw = p.cat === "awareness";
    function mark(id, bad) { var f = $("#f-" + id); if (f) f.classList.toggle("invalid", !!bad); if (bad) ok = false; }
    var d = collectReg();
    mark("rName", !d.rName);
    if (!aw) mark("rCpr", !/^\d{9}$/.test(d.rCpr || ""));
    mark("rEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.rEmail || ""));
    mark("rMobile", !/^[361]\d{7}$/.test(d.rMobile || ""));
    if (!aw) {
      mark("rEmployer", !d.rEmployer); mark("rJob", !d.rJob);
      if (isLawyer(p)) mark("rBar", !d.rBar);
      mark("files", REG.files.length === 0);
    }
    mark("decl", !$("#rDecl").checked);
    if (!ok) { var first = $(".field.invalid input, .field.invalid select, .field.invalid textarea"); if (first) first.focus(); toast(T("required"), "warn"); return; }
    REG.data = d;
    S.seq += 1; save();
    REG.ref = "JLSI-2027-" + String(S.seq).padStart(5, "0");
    if (p.fee > 0) { REG.step = "pay"; rerenderReg(); }
    else finishRegistration(null);
  }
  function rerenderReg() {
    var p = prog(REG.pid), sec = $("#sec-register"); if (!sec) return;
    sec.outerHTML = regPanel(p);
    VIEWS.program.mount();
    var s2 = $("#sec-register"); if (s2) { s2.scrollIntoView({ block: "start", behavior: S.nomotion ? "auto" : "smooth" }); s2.setAttribute("tabindex", "-1"); s2.focus({ preventScroll: true }); }
  }
  function payStep(p) {
    var M = [["benefitpay", "#CE0E2D", "BenefitPay"], ["debit", "#7E1416", "BENEFIT"], ["credit", "#1A1F71", "VISA"]];
    var methods = '<div class="methods" role="radiogroup" aria-label="' + T("chooseMethod") + '">' + M.map(function (m) {
      var key = m[0] === "benefitpay" ? "mBenefitPay" : m[0] === "debit" ? "mDebit" : "mCredit";
      return '<button type="button" class="method" role="radio" aria-checked="' + (REG.method === m[0]) + '" data-method="' + m[0] + '"><span class="logo" style="background:' + m[1] + '">' + m[2] + "</span><span><b>" + T(key) + "</b><small>" + T(key + "D") + "</small></span></button>";
    }).join("") + "</div>";
    var form = REG.method === "benefitpay" ? '<div style="text-align:center"><div class="qr" id="qr" role="img" aria-label="QR"></div><p class="muted">' + T("scanQr") + "</p></div>" :
      '<form id="cardForm" class="form-grid" novalidate>' +
      '<div class="field full" id="f-cNo"><label for="cNo">' + T("cardNo") + ' <span class="req">*</span></label><input id="cNo" dir="ltr" inputmode="numeric" autocomplete="cc-number" maxlength="19" placeholder="4000 0000 0000 0002"><div class="err">' + T("cardErr") + "</div></div>" +
      '<div class="field full" id="f-cName"><label for="cName">' + T("cardName") + ' <span class="req">*</span></label><input id="cName" dir="ltr" autocomplete="cc-name"><div class="err">' + T("required") + "</div></div>" +
      '<div class="field" id="f-cExp"><label for="cExp">' + T("expiry") + ' <span class="req">*</span></label><input id="cExp" dir="ltr" inputmode="numeric" autocomplete="cc-exp" maxlength="5" placeholder="08/29"><div class="err">' + T("expErr") + "</div></div>" +
      '<div class="field" id="f-cCvv"><label for="cCvv">' + T("cvv") + ' <span class="req">*</span></label><input id="cCvv" dir="ltr" inputmode="numeric" autocomplete="cc-csc" maxlength="3" type="password"><div class="err">' + T("cvvErr") + "</div></div></form>";
    return '<h3 style="margin-top:0">' + T("chooseMethod") + "</h3>" + methods + '<div style="margin-top:20px">' + form + "</div>" +
      '<div class="summary-row total" style="margin-top:14px"><span>' + T("total") + '</span><span class="num">' + money(p.fee) + "</span></div>" +
      '<div class="modal-actions"><button type="button" class="btn btn-outline" data-action="reg-back">' + T("back") + "</button>" + (REG.method === "benefitpay" ? '<button type="button" class="btn btn-primary" data-action="pay-confirm">' + T("confirmPay") + "</button>" : '<button type="button" class="btn btn-primary" data-action="pay-card">' + T("continue") + "</button>") + "</div>";
  }
  function otpStep() {
    return '<h3 style="margin-top:0">' + T("otpTitle") + '</h3><p class="muted">' + T("otpP") + '</p><form id="otpForm" novalidate><div class="field" id="f-otp" style="max-width:260px"><label for="otp">' + T("otp") + '</label><input id="otp" dir="ltr" inputmode="numeric" maxlength="6" autocomplete="one-time-code" style="letter-spacing:.4em;font-size:1.2rem;text-align:center"><div class="err">' + T("otpErr") + '</div></div><p class="demo-hint" style="max-width:260px">' + T("otpDemo") + '</p><div class="modal-actions"><button type="button" class="btn btn-outline" data-action="reg-back">' + T("back") + '</button><button type="submit" class="btn btn-primary">' + icon("lock") + T("confirmPay") + "</button></div></form>";
  }
  function drawQr() {
    var q = $("#qr"); if (!q) return;
    var seed = REG.ref.split("").reduce(function (a, c) { return a + c.charCodeAt(0); }, 7), html = "";
    for (var y = 0; y < 21; y++) for (var x = 0; x < 21; x++) {
      var finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13), on;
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
    if (ok) REG.card = { last4: no.slice(-4) };
    return ok;
  }
  function processPayment() {
    var box = $("#regPanel");
    if (box) box.innerHTML = '<div class="success"><div class="spinner" role="progressbar" aria-label="' + T("processing") + '"></div><p>' + T("processing") + "</p></div>";
    setTimeout(function () {
      var p = prog(REG.pid);
      var rec = { no: "RCPT-2027-" + randDigits(6), txn: "BNF-" + randDigits(4) + "-" + randDigits(5), amount: p.fee, method: REG.method, last4: REG.card.last4 || "", at: nowISO() };
      toast(T("paidOk"));
      finishRegistration(rec);
    }, 1500);
  }
  function finishRegistration(rec) {
    var p = prog(REG.pid);
    REG.receipt = rec; REG.step = "done";
    S.regs.unshift({ ref: REG.ref, pid: p.id, at: nowISO(), email: REG.data.rEmail, fee: p.fee, receipt: rec ? rec.no : "" });
    S.regs = S.regs.slice(0, 20); save();
    rerenderReg();
  }
  function methodName(m) { return T(m === "benefitpay" ? "mBenefitPay" : m === "debit" ? "mDebit" : "mCredit"); }
  function receiptHtml(rec, p, payer) {
    var row = function (a, b, ltr) { return '<div class="summary-row"><span>' + a + '</span><span class="num"' + (ltr ? ' dir="ltr"' : "") + ">" + b + "</span></div>"; };
    return '<div class="receipt"><div class="receipt-head"><svg width="40" height="40" aria-hidden="true"><use href="#emb"/></svg><div><b>' + T("instName") + "</b><span>" + T("receipt") + "</span></div></div>" +
      '<div class="receipt-body"><p style="text-align:end;margin:0 0 6px"><span class="paid-stamp">' + T("paid") + "</span></p>" +
      row(T("receiptNo"), rec.no, true) + row(T("txn"), rec.txn, true) + row(T("date"), fmtDateTime(rec.at)) + row(T("payer"), esc(payer)) +
      row(T("item"), esc(L(p.title))) + row(T("refNo"), REG.ref, true) + row(T("method"), methodName(rec.method) + (rec.last4 ? " •••• " + rec.last4 : "")) +
      '<div class="summary-row total"><span>' + T("total") + '</span><span class="num">' + money(rec.amount) + '</span></div><div class="barcode" aria-hidden="true"></div></div></div>';
  }
  function doneStep(p) {
    var d = REG.data, rec = REG.receipt, c = D.institute.contact;
    var mail = '<div class="mail" aria-label="' + T("mailPreview") + '"><div class="mail-cap">' + icon("mail") + T("mailPreview") + "</div>" +
      '<dl class="mail-head"><div><dt>' + T("mFrom") + '</dt><dd dir="ltr">' + c.trainingEmail + "</dd></div><div><dt>" + T("mTo") + '</dt><dd dir="ltr">' + esc(d.rEmail) + "</dd></div><div><dt>" + T("mSubject") + "</dt><dd>" + T("mSubj") + " — " + esc(L(p.title)) + ' (<span dir="ltr">' + REG.ref + "</span>)</dd></div></dl>" +
      '<div class="mail-body"><div class="mail-brand"><svg width="34" height="34" aria-hidden="true"><use href="#emb"/></svg><b>' + T("instName") + "</b></div>" +
      "<p>" + T("mHello") + (S.lang === "ar" ? "، " : " ") + "<b>" + esc(d.rName) + "</b></p><p>" + T("mBody1") + "</p>" +
      '<table class="mail-t"><tr><th>' + T("program") + "</th><td>" + esc(L(p.title)) + "</td></tr><tr><th>" + T("refNo") + '</th><td dir="ltr">' + REG.ref + "</td></tr><tr><th>" + T("start") + "</th><td>" + fmtDate(p.start) + "</td></tr><tr><th>" + T("mode") + "</th><td>" + esc(L(D.modes[p.mode])) + " · " + esc(L(p.location)) + "</td></tr><tr><th>" + T("fee") + "</th><td>" + feeLabel(p.fee) + "</td></tr></table>" +
      (rec ? "<h4>" + icon("receipt") + T("mReceipt") + "</h4>" + receiptHtml(rec, p, d.rName) : "") +
      (isRemote(p) ? '<h4>' + icon("video") + T("mLink") + '</h4><p class="mail-link"><a href="#" data-action="demo-link" dir="ltr">' + lectureLink(p) + '</a></p><p class="hint">' + T("mLinkNote") + "</p>" : "") +
      (p.mode === "onsite" || p.mode === "blended" ? '<p class="hint">' + T("mOnsite") + "</p>" : "") +
      '<p class="mail-foot">' + T("mFooter") + ': <span dir="ltr">' + c.trainingEmail + "</span> · " + T("phone") + ': <span dir="ltr">' + c.trainingPhone + "</span></p></div></div>";
    return '<div class="success" style="padding-top:6px"><div class="big">' + icon("check") + "</div><h3 style=\"font-size:1.4rem\">" + T("doneTitle") + '</h3><p class="muted" style="margin:6px 0 2px">' + T("refNo") + '</p><p><span class="ref">' + REG.ref + '</span> <button type="button" class="btn btn-sm btn-outline" data-action="copy" data-copy="' + REG.ref + '">' + icon("copy") + T("copy") + "</button></p>" +
      '<p class="muted">' + icon("mail") + " " + T("mailSent") + ': <b dir="ltr">' + esc(d.rEmail) + "</b>" + (rec ? "" : " · " + T("noFeeConfirmed")) + "</p></div>" + mail +
      '<div class="modal-actions" style="justify-content:center">' + (rec ? '<button type="button" class="btn btn-outline" data-action="view-receipt">' + icon("receipt") + T("viewReceipt") + "</button>" : "") + '<button type="button" class="btn btn-outline" data-action="new-reg">' + icon("user") + T("newReg") + '</button><a class="btn btn-primary" href="#programs">' + T("backPrograms") + "</a></div>";
  }

  /* ------------------------------------------------------------------
     12) المكتبة والإصدارات
     ------------------------------------------------------------------ */
  VIEWS.library = function (route) {
    var elib = D.publications.filter(function (b) { return b.section === "elibrary"; });
    var issues = D.publications.filter(function (b) { return b.section === "journal"; });
    var J = D.journal, E = D.editorial;
    var upcoming = D.programs.filter(function (p) { return p.sub === "electures" && canReg(p); });
    var pubTypes = []; D.publications.forEach(function (b) { if (b.section === "pubs" && pubTypes.indexOf(b.type) < 0) pubTypes.push(b.type); });
    var typeChips = '<button type="button" class="chip" data-pubtype="" aria-pressed="' + (UI.pubType === "") + '">' + T("all") + "</button>" + pubTypes.map(function (k) { return '<button type="button" class="chip" data-pubtype="' + k + '" aria-pressed="' + (UI.pubType === k) + '">' + esc(L(D.pubTypes[k])) + "</button>"; }).join("");
    var crumbs = [[T("nav.library"), route.a ? "#library" : ""]]; if (route.a) crumbs.push([T("lib." + route.a)]);
    return pageHead(T("libHead"), T("libLead"), crumbs) + withSide(route,
      '<section class="lib-sec">' + secHead("elibrary", T("lib.elibrary"), T("elibP"), '<div class="sec-tools"><label class="sr" for="elQ">' + T("search") + '</label><input type="search" id="elQ" placeholder="' + T("search") + '..." value="' + esc(UI.elibQ) + '"></div>') + '<div class="lib-grid" id="elGrid">' + elib.map(pubCard).join("") + "</div>" + (D.publicationsPending ? '<p class="pend-note">' + icon("info") + T("pendingNote") + "</p>" : "") + "</section>" +
      // المحاضرات الإلكترونية
      '<section class="lib-sec">' + secHead("lectures", T("lib.lectures"), T("lecturesP")) +
      (upcoming.length ? '<h3 class="sub-h">' + T("lecUpcoming") + '</h3><div class="lec-list">' + upcoming.map(function (p) { return '<a class="lec up" href="#program/' + p.id + '"><span class="lec-ic">' + icon("video") + '</span><span class="lec-b"><b>' + esc(L(p.title)) + "</b><small>" + fmtDate(p.start) + " · " + feeLabel(p.fee) + '</small></span><span class="btn btn-primary btn-sm">' + T("register") + "</span></a>"; }).join("") + "</div>" : "") +
      '<h3 class="sub-h">' + T("lecRecorded") + '</h3><div class="lec-grid">' + (D.lectures || []).map(function (l) { return '<article class="lec-card"><button type="button" class="lec-thumb" data-action="watch" aria-label="' + T("watch") + ": " + esc(L(l.title)) + '">' + icon("video") + '<span class="dur">' + l.mins + " " + T("minutes") + '</span></button><div class="lec-body"><h4>' + esc(L(l.title)) + '</h4><small>' + T("speaker") + ": " + esc(L(l.speaker)) + " · " + fmtDate(l.date) + "</small></div></article>"; }).join("") + "</div>" +
      (D.lecturesPending ? '<p class="pend-note">' + icon("info") + T("pendingNote") + "</p>" : "") + "</section>" +
      '<section class="lib-sec">' + secHead("journal", T("lib.journal"), "") +
      '<div class="journal"><div class="j-cover" aria-hidden="true"><svg width="44" height="44"><use href="#emb"/></svg><b>' + esc(L(J.name)) + "</b><small>ISSN · " + T("pending") + "</small></div><div><h3>" + esc(L(J.name)) + "</h3><p>" + esc(L(J.about)) + '</p><dl class="j-facts">' + J.facts.map(function (f) { return "<div><dt>" + esc(L(f.k)) + "</dt><dd>" + esc(L(f.v)) + "</dd></div>"; }).join("") + '</dl><div class="modal-actions" style="margin-top:12px"><button type="button" class="btn btn-outline btn-sm" data-action="sim-download">' + icon("file") + T("submitGuide") + "</button>" + (J.pending ? pend() : "") + "</div></div></div>" +
      "<h3 class=\"sub-h\">" + T("journalIssues") + '</h3><div class="lib-grid">' + issues.map(pubCard).join("") + "</div>" +
      // هيئة التحرير ضمن صفحة المجلة العلمية المحكّمة
      '<div class="sub-sec" id="sec-editorial"><h3 class="sub-h">' + T("lib.editorial") + '</h3><p class="sec-p">' + T("editorialP") + '</p><div class="people">' + E.members.map(personCard).join("") + "</div>" + (E.pending ? '<p class="pend-note">' + icon("info") + T("pendingNote") + "</p>" : "") + "</div></section>" +
      '<section class="lib-sec">' + secHead("pubs", T("lib.pubs"), T("pubsP")) + '<div class="filters" role="group" aria-label="' + T("pubType") + '">' + typeChips + '</div><div class="lib-grid" id="pubGrid"></div></section>');
  };
  VIEWS.library.mount = function () { renderPubs(); renderElib(); };
  function renderPubs() {
    var g = $("#pubGrid"); if (!g) return;
    g.innerHTML = D.publications.filter(function (b) { return b.section === "pubs" && (!UI.pubType || b.type === UI.pubType); }).map(pubCard).join("");
  }
  function renderElib() {
    var g = $("#elGrid"); if (!g) return;
    var q = UI.elibQ.trim().toLowerCase();
    var list = D.publications.filter(function (b) { return b.section === "elibrary" && (!q || (L(b.title) + " " + L(b.abstract)).toLowerCase().indexOf(q) >= 0); });
    g.innerHTML = list.length ? list.map(pubCard).join("") : '<div class="empty" style="grid-column:1/-1">' + T("noSearch") + "</div>";
  }
  function personCard(m) {
    return '<div class="person' + (m.lead ? " lead" : "") + '"><span class="avatar" aria-hidden="true">' + icon("user") + "</span><div><b>" + esc(L(m.role)) + "</b><small>" + T("memberName") + "</small></div></div>";
  }
  function openPub(id) {
    var b = null; D.publications.forEach(function (x) { if (x.id === id) b = x; }); if (!b) return;
    var citation = L(b.author) + " (" + b.year + "). " + L(b.title) + ". " + T("instName") + ".";
    openModal('<div class="pub-modal"><div class="bk" style="cursor:default"><div class="cv" style="background:' + b.color + '"><small>' + esc(L(D.pubTypes[b.type])) + "</small><b>" + esc(L(b.title)) + "</b><em>" + b.year + '</em></div></div><div><span class="tag">' + esc(L(D.pubTypes[b.type])) + '</span><h2 id="modalTitle" style="margin-top:8px">' + esc(L(b.title)) + '</h2><p class="muted">' + T("author") + ": " + esc(L(b.author)) + " · " + b.year + " · " + b.pages + " " + T("pages") + "</p><p>" + esc(L(b.abstract)) + "</p>" + pend() + '<div class="modal-actions"><button type="button" class="btn btn-primary" data-action="sim-download">' + icon("download") + T("download") + '</button><button type="button" class="btn btn-outline" data-action="sim-download">' + icon("book") + T("read") + '</button><button type="button" class="btn btn-outline" data-action="copy" data-copy="' + esc(citation) + '">' + icon("copy") + T("cite") + "</button></div></div></div>", { noAutofocus: true });
  }

  /* ------------------------------------------------------------------
     13) المركز الإعلامي
     ------------------------------------------------------------------ */
  VIEWS.news = function (route) {
    var kind = route.a === "events" ? "event" : route.a === "news" ? "news" : "";
    var chips = [["news", "", T("all")], ["news/news", "news", T("newsOnly")], ["news/events", "event", T("events")]].map(function (c) { return '<a class="chip" href="#' + c[0] + '" aria-pressed="' + (kind === c[1]) + '">' + c[2] + "</a>"; }).join("");
    var list = D.news.filter(function (n) { return !kind || n.kind === kind; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    return pageHead(T("newsHead"), T("newsLead"), [[T("nav.news")]]) + withSide(route, '<div class="filters">' + chips + '</div><div class="news two">' + list.map(newsCard).join("") + "</div>");
  };
  VIEWS.news.mount = function (main) { drawArt(main); };
  function openNews(id) {
    var n = null; D.news.forEach(function (x) { if (x.id === id) n = x; }); if (!n) return;
    openModal('<div class="nw"><div class="im"><svg viewBox="0 0 480 300" data-news="' + n.img + '" aria-hidden="true"></svg></div></div><span class="k" style="display:block;margin-top:14px">' + (n.kind === "event" ? T("kindEvent") : T("kindNews")) + " · " + fmtDate(n.date) + '</span><h2 id="modalTitle">' + esc(L(n.title)) + "</h2><p>" + esc(L(n.body)) + "</p>" +
      (n.programId ? '<div class="modal-actions"><a class="btn btn-primary" href="#program/' + n.programId + '/register" data-action="close-modal">' + T("registerEvent") + "</a></div>" : ""), { noAutofocus: true, onOpen: function (b) { drawArt(b); } });
  }

  /* ------------------------------------------------------------------
     14) عن المعهد
     ------------------------------------------------------------------ */
  VIEWS.about = function (route) {
    var I = D.institute;
    var values = I.values.map(function (v) { return '<div class="value"><span class="ic">' + icon(v.icon) + "</span><h3>" + esc(L(v.t)) + "</h3><p>" + esc(L(v.d)) + "</p></div>"; }).join("");
    var o = I.org;
    var org = '<div class="org" role="img" aria-label="' + T("org") + '"><div class="node gold">' + esc(L(o.top)) + '</div><div class="vline"></div><div class="node">' + esc(L(o.head)) + '</div><div class="vline"></div><div class="offices">' + o.offices.map(function (x) { return '<div class="node light">' + esc(L(x)) + "</div>"; }).join("") + '</div><div class="vline"></div><div class="row">' + o.departments.map(function (x) { return '<div class="node light">' + esc(L(x)) + "</div>"; }).join("") + "</div></div>";
    var board = '<div class="people">' + I.board.members.map(personCard).join("") + "</div>";
    var laws = '<ul class="laws">' + I.legislation.map(function (l) { return '<li><span class="law-ic">' + icon("scale") + '</span><div><span class="tag">' + esc(L(l.kind)) + "</span><b>" + esc(L(l.t)) + '</b><small>' + T("legNo") + ": " + T("pending") + '</small></div><button type="button" class="btn btn-outline btn-sm" data-action="sim-download">' + icon("file") + T("viewText") + "</button></li>"; }).join("") + "</ul>";
    var crumbs = [[T("nav.about"), route.a ? "#about" : ""]]; if (route.a) crumbs.push([T(route.a === "vision" ? "vision" : route.a)]);
    return pageHead(T("aboutHead"), T("aboutLeadHead"), crumbs) + withSide(route,
      '<section class="ab-sec" id="sec-intro"><h2 class="ab-h">' + T("intro") + "</h2><p class=\"lead-p\">" + T("introP") + "</p></section>" +
      '<section class="ab-sec" id="sec-vision"><div class="vm" style="margin:0"><div><b>' + T("vision") + ": </b>" + esc(L(I.vision)) + "</div><div><b>" + T("mission") + ": </b>" + esc(L(I.mission)) + "</div></div>" + (I.textPending ? '<p class="pend-note">' + icon("info") + T("pendingNote") + "</p>" : "") + "</section>" +
      '<section class="ab-sec" id="sec-values"><h2 class="ab-h">' + T("values") + '</h2><div class="values">' + values + "</div></section>" +
      '<section class="ab-sec" id="sec-board"><h2 class="ab-h">' + T("board") + "</h2><p class=\"muted\">" + esc(L(I.board.intro)) + "</p>" + board + (I.board.pending ? '<p class="pend-note">' + icon("info") + T("pendingNote") + "</p>" : "") + "</section>" +
      '<section class="ab-sec" id="sec-legislation"><h2 class="ab-h">' + T("legislation") + '</h2><p class="muted">' + T("legP") + "</p>" + laws + '<p style="margin-top:14px"><a class="btn-link" href="' + I.lawPortal + '" target="_blank" rel="noopener">' + icon("link") + " " + T("lawPortal") + '</a></p><p class="pend-note">' + icon("info") + T("pendingNote") + "</p></section>" +
      '<section class="ab-sec" id="sec-org"><h2 class="ab-h">' + T("org") + "</h2>" + org + (o.pending ? '<p class="pend-note">' + icon("info") + T("pendingNote") + "</p>" : "") + "</section>");
  };

  /* ------------------------------------------------------------------
     15) تواصل معنا، الاستبيان، البحث، خريطة الموقع
     ------------------------------------------------------------------ */
  VIEWS.contact = function (route) {
    var c = D.institute.contact;
    var card = function (ic, t, v, copy) { return '<div class="cc"><div class="ic">' + icon(ic) + "</div><b>" + t + "</b><span>" + v + "</span>" + (copy ? '<div><button type="button" class="btn-link copy-btn" data-action="copy" data-copy="' + esc(copy) + '">' + T("copy") + "</button></div>" : "") + "</div>"; };
    var faq = D.faqs.map(function (f) { return "<details><summary>" + esc(L(f.q)) + "</summary><p>" + esc(L(f.a)) + "</p></details>"; }).join("");
    return pageHead(T("contactHead"), T("contactLead"), [[T("nav.contact")]]) + withSide(route,
      '<div class="contact-cards">' +
      card("mail", T("trainingSec") + " · " + T("email"), '<a href="mailto:' + c.trainingEmail + '" dir="ltr">' + c.trainingEmail + "</a>", c.trainingEmail) +
      card("phone", T("trainingSec") + " · " + T("phone"), '<a href="tel:+973' + c.trainingPhone + '" dir="ltr">' + c.trainingPhone + "</a>", c.trainingPhone) +
      card("pin", T("address"), esc(L(c.address))) + card("clock", T("hours"), esc(L(c.hours))) + "</div>" +
      '<div class="panel"><h2>' + T("sendMsg") + '</h2><form id="contactForm" class="form-grid" novalidate>' +
      '<div class="field" id="f-cnName"><label for="cnName">' + T("fullName") + ' <span class="req">*</span></label><input id="cnName" autocomplete="name"><div class="err">' + T("required") + "</div></div>" +
      '<div class="field" id="f-cnEmail"><label for="cnEmail">' + T("email") + ' <span class="req">*</span></label><input id="cnEmail" type="email" dir="ltr" autocomplete="email"><div class="err">' + T("emailErr") + "</div></div>" +
      '<div class="field"><label for="cnType">' + T("msgType") + '</label><select id="cnType" style="width:100%"><option>' + T("mt1") + "</option><option>" + T("mt2") + "</option><option>" + T("mt3") + "</option><option>" + T("mt4") + "</option></select></div>" +
      '<div class="field"><label for="cnMobile">' + T("mobile") + '</label><input id="cnMobile" type="tel" dir="ltr" maxlength="8" inputmode="numeric"></div>' +
      '<div class="field full" id="f-cnMsg"><label for="cnMsg">' + T("message") + ' <span class="req">*</span></label><textarea id="cnMsg"></textarea><div class="err">' + T("required") + '</div></div><div class="full"><button class="btn btn-primary" type="submit">' + icon("mail") + T("sendMsg") + '</button></div></form><div id="cnOut" aria-live="polite"></div></div>' +
      '<section class="panel faq" id="sec-faq" style="margin-top:20px"><h2>' + icon("help") + " " + T("faq") + "</h2>" + faq + "</section>" +
      '<section class="survey-cta" id="sec-survey"><span class="ic">' + icon("survey") + "</span><div><b>" + T("f.survey") + "</b><p>" + T("f.surveyP") + '</p></div><button type="button" class="btn btn-gold" data-action="survey">' + T("f.survey") + "</button></section>");
  };
  function openSurvey() {
    var q = function (id, label) {
      return '<fieldset class="rate" id="f-' + id + '"><legend>' + label + '</legend><div class="rate-row">' + [1, 2, 3, 4, 5].map(function (n) { return '<label><input type="radio" name="' + id + '" value="' + n + '"><span>' + n + "</span></label>"; }).join("") + '</div><div class="rate-ends"><small>' + T("rate1") + "</small><small>" + T("rate5") + "</small></div></fieldset>";
    };
    openModal('<h2 id="modalTitle">' + T("surveyTitle") + '</h2><p class="muted">' + T("surveyP") + '</p><form id="surveyForm" novalidate>' + q("sq1", T("sq1")) + q("sq2", T("sq2")) + q("sq3", T("sq3")) +
      '<div class="field"><label for="sCom">' + T("sComment") + '</label><textarea id="sCom"></textarea></div><p class="err-line" id="sErr" hidden>' + T("sReq") + '</p><div class="modal-actions"><button type="submit" class="btn btn-primary">' + T("sSend") + '</button></div><p class="hint">' + T("sNote") + "</p></form>", { narrow: true });
  }
  VIEWS.search = function (route) {
    var q = UI.query, res = runSearch(q), groups = {};
    res.forEach(function (r) { (groups[r.g] = groups[r.g] || []).push(r); });
    var body = !q ? "" : res.length ? Object.keys(groups).map(function (g) { return "<section><h2>" + T("res." + g) + " (" + groups[g].length + ")</h2><ul>" + groups[g].map(function (r) { return "<li>" + resultLink(r, q) + (r.d ? "<p>" + highlight(r.d.slice(0, 180), q) + "</p>" : "") + "</li>"; }).join("") + "</ul></section>"; }).join("") : '<div class="empty">' + T("noSearch") + "</div>";
    return pageHead(T("searchHead"), q ? T("searchFor") + ": «" + q + "» — " + res.length : "", [[T("searchHead")]]) + withSide(route,
      '<form id="bigSearch" class="panel" style="display:flex;gap:10px;margin-bottom:26px" role="search"><label class="sr" for="bigQ">' + T("searchLabel") + '</label><input type="search" id="bigQ" value="' + esc(q) + '" placeholder="' + T("searchPh") + '"><button class="btn btn-primary" type="submit">' + T("searchGo") + '</button></form><div class="results">' + body + "</div>");
  };
  VIEWS.sitemap = function (route) {
    return pageHead(T("sitemapHead"), T("sitemapLead"), [[T("f.sitemap")]]) + withSide(route, '<div class="sitemap">' + siteGroups().map(function (g) { return '<div class="panel"><h2>' + esc(g.t) + "</h2><ul>" + g.items.map(function (i) { return '<li><a href="#' + i[0] + '">' + esc(i[1]) + "</a></li>"; }).join("") + "</ul></div>"; }).join("") + "</div>");
  };

  /* ------------------------------------------------------------------
     16) معالجة الأحداث (تفويض مركزي)
     ------------------------------------------------------------------ */
  function go(hash) { if (location.hash === "#" + hash) render(); else location.hash = hash; }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t.closest("#a11yPanel") && !t.closest("#a11yBtn")) { $("#a11yPanel").hidden = true; $("#a11yBtn").setAttribute("aria-expanded", "false"); }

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
    var hc = t.closest("[data-home-cat]");
    if (hc) { UI.homeCat = hc.getAttribute("data-home-cat"); $$("[data-home-cat]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === hc)); }); renderHomeOpen(); return; }
    var hs = t.closest("[data-hs]");
    if (hs) { var inp = $("#hsQ"); inp.value = hs.getAttribute("data-hs"); renderInstant(inp, $("#hsResults")); inp.focus(); return; }
    var vw = t.closest("[data-view]");
    if (vw) { S.progView = vw.getAttribute("data-view"); save(); $$("[data-view]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === vw)); }); renderProgResults(); return; }
    var pt = t.closest("[data-pubtype]");
    if (pt) { UI.pubType = pt.getAttribute("data-pubtype"); $$("[data-pubtype]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === pt)); }); renderPubs(); return; }
    var pm = t.closest("[data-method]");
    if (pm) { REG.method = pm.getAttribute("data-method"); rerenderReg(); return; }
    var fb = t.closest("[data-font]");
    if (fb) { var v = +fb.getAttribute("data-font"); S.scale = v === 0 ? 1 : Math.min(1.3, Math.max(0.85, Math.round((S.scale + v * 0.1) * 100) / 100)); save(); applyA11y(); return; }

    var a = t.closest("[data-action]");
    if (!a) return;
    var act = a.getAttribute("data-action"), id = a.getAttribute("data-id");
    switch (act) {
      case "open-pub": e.preventDefault(); openPub(id); break;
      case "open-news": e.preventDefault(); openNews(id); break;
      case "close-modal": closeModal(); break;
      case "watch": toast(T("watchSim")); break;
      case "sim-download": toast(T("simDownload"), "warn"); break;
      case "guide": toast(T("guideSoon"), "warn"); break;
      case "demo-link": e.preventDefault(); toast(T("mLinkNote"), "warn"); break;
      case "copy": copyText(a.getAttribute("data-copy")); break;
      case "reset-filters": UI.progFilter = { q: "", mode: "", month: "", fee: "", openOnly: false }; go("programs"); break;
      case "remove-file": REG.files.splice(+a.getAttribute("data-i"), 1); renderFiles(); break;
      case "reg-back": REG.step = REG.step === "otp" ? "pay" : "form"; rerenderReg(); break;
      case "pay-card": if (validateCard()) { REG.step = "otp"; rerenderReg(); } else { var fi = $(".field.invalid input"); if (fi) fi.focus(); } break;
      case "pay-confirm": processPayment(); break;
      case "new-reg": REG = freshReg(REG.pid); rerenderReg(); break;
      case "view-receipt": openModal('<h2 id="modalTitle">' + T("receipt") + "</h2>" + receiptHtml(REG.receipt, prog(REG.pid), REG.data.rName) + '<div class="modal-actions">' + printBtn() + "</div>", { narrow: true, noAutofocus: true }); break;
      case "survey": e.preventDefault(); openSurvey(); break;
      case "annual-report": openPub("AR-2025"); break;
      case "print": try { window.print(); } catch (err) { /* الطباعة غير متاحة */ } break;
    }
  });

  document.addEventListener("submit", function (e) {
    var f = e.target; e.preventDefault();
    if (f.id === "searchForm") { UI.query = $("#q").value.trim(); go("search"); }
    else if (f.id === "homeSearch") { UI.query = $("#hsQ").value.trim(); go("search"); }
    else if (f.id === "bigSearch") { UI.query = $("#bigQ").value.trim(); render(); }
    else if (f.id === "regForm") submitRegistration();
    else if (f.id === "otpForm") {
      var ok = $("#otp").value.trim() === DEMO_OTP;
      $("#f-otp").classList.toggle("invalid", !ok);
      if (ok) processPayment();
    } else if (f.id === "contactForm") {
      var ok2 = true;
      var mk = function (id, bad) { $("#f-" + id).classList.toggle("invalid", !!bad); if (bad) ok2 = false; };
      mk("cnName", !$("#cnName").value.trim()); mk("cnEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#cnEmail").value.trim())); mk("cnMsg", !$("#cnMsg").value.trim());
      if (ok2) { var tk = "INQ-2026-" + randDigits(5); $("#cnOut").innerHTML = '<div class="result-box ok" style="margin-top:14px">' + icon("check") + " " + T("msgSent") + ': <b dir="ltr">' + tk + "</b></div>"; f.reset(); }
    } else if (f.id === "newsletterForm") {
      var em = $("#nlEmail").value.trim(), msg = $("#nlMsg");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { msg.textContent = T("emailErr"); msg.className = "f-msg bad"; $("#nlEmail").focus(); return; }
      msg.textContent = T("subscribed") + " " + em; msg.className = "f-msg ok"; f.reset();
    } else if (f.id === "surveyForm") {
      var all = ["sq1", "sq2", "sq3"].every(function (n) { return !!$('input[name="' + n + '"]:checked'); });
      $("#sErr").hidden = all;
      if (all) $("#modalBody").innerHTML = '<div class="success"><div class="big">' + icon("check") + '</div><h2 id="modalTitle" style="padding:0">' + T("sThanks") + '</h2><p class="muted" dir="ltr">SRV-2026-' + randDigits(5) + "</p></div>";
    }
  });

  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.id === "q") renderInstant(t, $("#instantResults"));
    else if (t.id === "hsQ") renderInstant(t, $("#hsResults"));
    else if (t.id === "pfQ") { UI.progFilter.q = t.value; renderProgResults(); }
    else if (t.id === "elQ") { UI.elibQ = t.value; renderElib(); }
    else if (t.id === "cNo") { var v = t.value.replace(/\D/g, "").slice(0, 16); t.value = v.replace(/(\d{4})(?=\d)/g, "$1 "); }
    else if (t.id === "cExp") { var x = t.value.replace(/\D/g, "").slice(0, 4); t.value = x.length > 2 ? x.slice(0, 2) + "/" + x.slice(2) : x; }
    else if (t.id === "otp" || t.id === "rCpr" || t.id === "rMobile" || t.id === "cCvv" || t.id === "cnMobile") { t.value = t.value.replace(/\D/g, ""); }
    if (REG && t.closest && t.closest("#regForm") && t.id) REG.data[t.id] = t.value;
  });
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.id === "rFiles") { addFiles(t.files); t.value = ""; }
    else if (t.id === "pfMode") { UI.progFilter.mode = t.value; renderProgResults(); }
    else if (t.id === "pfMonth") { UI.progFilter.month = t.value; renderProgResults(); }
    else if (t.id === "pfFee") { UI.progFilter.fee = t.value; renderProgResults(); }
    else if (t.id === "pfOpen") { UI.progFilter.openOnly = t.checked; renderProgResults(); }
    else if (t.id === "hcToggle") { S.hc = t.checked; save(); applyA11y(); }
    else if (t.id === "linksToggle") { S.links = t.checked; save(); applyA11y(); }
    else if (t.id === "motionToggle") { S.nomotion = t.checked; save(); applyA11y(); if (current === "home") startSlides(); var sp = $("#slidePause"); if (sp) sp.textContent = S.nomotion ? T("play") : T("pause"); }
    if (REG && t.closest && t.closest("#regForm") && t.id && t.tagName === "SELECT") REG.data[t.id] = t.value;
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!$("#modalBackdrop").hidden) closeModal();
      else if (megaKey) { var mb = $('.nav-btn[data-mega="' + megaKey + '"]'); closeMega(); if (mb) mb.focus(); }
      else if (drawerOpen()) openDrawer(false);
      else if (!$("#a11yPanel").hidden) { $("#a11yPanel").hidden = true; $("#a11yBtn").focus(); }
      else if (!$("#searchPanel").hidden) { $("#searchPanel").hidden = true; $("#searchToggle").focus(); }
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
    if (!p.hidden) { closeMega(); $("#q").focus(); }
  });
  $("#burgerBtn").addEventListener("click", function () { openDrawer(true); });
  $("#drawerClose").addEventListener("click", function () { openDrawer(false); $("#burgerBtn").focus(); });
  $("#drawerBackdrop").addEventListener("click", function () { openDrawer(false); });
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalBackdrop").addEventListener("click", function (e) { if (e.target === this) closeModal(); });
  $("#a11yBtn").addEventListener("click", function () { var p = $("#a11yPanel"); p.hidden = !p.hidden; this.setAttribute("aria-expanded", String(!p.hidden)); });
  $("#toTop").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: S.nomotion ? "auto" : "smooth" }); $("#main").focus({ preventScroll: true }); });
  function onScroll() { $("#toTop").hidden = window.scrollY < 500; document.body.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  // حماية الترويسة من التداخل: إذا لم تتسع القائمة الرئيسية بجانب الشعار (بسبب عرض الشاشة
  // أو تكبير الخط أو اللغة) تُطوى تلقائياً إلى زر «القائمة».
  function rectsOverlap(a, b) { return a.width && b.width && a.left < b.right - 1 && b.left < a.right - 1; }
  function fitHeader() {
    var hd = $(".site-header"); if (!hd) return;
    hd.classList.remove("nav-collapsed", "badge-compact");
    var nav = $(".hdr-row .main-nav"), ul = $("#mainNav");
    if (nav && ul && getComputedStyle(nav).display !== "none") {
      var nr = ul.getBoundingClientRect();
      var tight = ul.scrollWidth > ul.clientWidth + 1 ||
        rectsOverlap(nr, $(".hdr-row .inst").getBoundingClientRect()) ||
        rectsOverlap(nr, $(".hdr-row .logos-left").getBoundingClientRect()) ||
        $(".hdr-row").scrollWidth > $(".hdr-row").clientWidth + 1;
      if (tight) {
        hd.classList.add("badge-compact");
        nr = ul.getBoundingClientRect();
        tight = ul.scrollWidth > ul.clientWidth + 1 || rectsOverlap(nr, $(".hdr-row .inst").getBoundingClientRect()) || rectsOverlap(nr, $(".hdr-row .logos-left").getBoundingClientRect()) || $(".hdr-row").scrollWidth > $(".hdr-row").clientWidth + 1;
        if (tight) { hd.classList.add("nav-collapsed"); closeMega(); }
      }
    }
    document.documentElement.style.setProperty("--hdr-h", hd.offsetHeight + "px");
  }
  var fitT = null;
  function setHdrH() { if (fitT) cancelAnimationFrame(fitT); fitT = requestAnimationFrame(fitHeader); }
  window.addEventListener("resize", setHdrH); fitHeader(); onScroll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setHdrH);
  window.addEventListener("load", setHdrH);
  $("#bbMenu").addEventListener("click", function () { openDrawer(true); });
  window.addEventListener("hashchange", function () {
    // عند الانتقال إلى برنامج آخر أو العودة إلى نموذج مكتمل، يبدأ تسجيل جديد
    var r = parseRoute();
    if (r.r === "program" && REG && (REG.pid !== r.a || (REG.step === "done" && r.b === "register"))) REG = null;
    render();
  });

  /* ------------------------------------------------------------------
     17) التشغيل
     ------------------------------------------------------------------ */
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
  $("#langBtn").textContent = S.lang === "ar" ? "English" : "العربية";
  applyStatic(); applyA11y(); renderDrawer(); renderFooter(); render();
})();
