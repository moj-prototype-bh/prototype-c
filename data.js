/* =====================================================================
   data.js — بيانات موقع معهد الدراسات القضائية والقانونية (نموذج أولي)
   -------------------------------------------------------------------
   كل ما يحمل العلامة  pending: true  أو النص «يُزوَّد من المعهد» بيانات
   مؤقتة تنتظر البيانات الفعلية من المعهد (انظر README.md — «بيانات مطلوبة»).
   بيانات التواصل الخاصة بقسم التدريب معتمدة من المعهد.
   في التطبيق النهائي على Oracle APEX 24.2 تُستبدل هذه المصفوفات بجداول
   قاعدة البيانات (انظر README.md — نموذج البيانات).
   ===================================================================== */

window.PORTAL_DATA = {

  /* ---------- الشريط الإعلاني الرئيسي (قابل للإدارة) ----------
     كل شريحة: active (إظهار/إخفاء)، img (صورة اختيارية بدل الرسم، مثل slide-1.jpg)،
     art (رسم توضيحي)، l1..l3 والنص p، وزرّان c1/c2 [رابط، نص].
     يُضاف أو يُحذف أو يُعاد ترتيب الشرائح هنا فقط، وفي APEX من جدول JLSI_SLIDES. */
  slides: [
    { active: true, img: "", art: "hero", l1: { ar: "يعلن معهد الدراسات القضائية والقانونية", en: "The Judicial & Legal Studies Institute announces" }, l2: { ar: "الخطة التدريبية 2027", en: "The 2027 Training Plan" }, l3: { ar: "برامج مصنفة لكل فئة من فئات المنظومة العدلية", en: "Programmes for every group in the justice sector" }, p: { ar: "برامج لأعضاء السلطة القضائية والمحامين والمهن القانونية والباحثين والضبطية القضائية، وبرامج توعوية للمجتمع.", en: "Programmes for the judiciary, lawyers, legal professions, researchers and law enforcement, plus public awareness programmes." }, c1: ["#programs/guide", { ar: "دليل الخطة السنوية 2027", en: "2027 Annual Plan Guide" }], c2: ["#programs/open", { ar: "برامج متاحة للتسجيل", en: "Open for registration" }] },
    { active: true, img: "", art: "community", l1: { ar: "التسجيل مفتوح", en: "Registration is open" }, l2: { ar: "البرنامج التدريبي الأساسي للمحامين", en: "Professional Legal Practice Course" }, l3: { ar: "PLPC · 180 ساعة · يبدأ 14 فبراير 2027", en: "PLPC · 180 hours · starts 14 February 2027" }, p: { ar: "سجّل وادفع الرسوم إلكترونياً من صفحة البرنامج مباشرة، واحصل على رقم مرجعي وتأكيد على بريدك.", en: "Register and pay online on the programme page, and get a reference number and email confirmation." }, c1: ["#program/P-2709/register", { ar: "سجّل الآن", en: "Register now" }], c2: ["#programs/lawyersBasic", { ar: "برامج المحامين", en: "Lawyers' programmes" }] },
    { active: true, img: "", art: "judiciary", l1: { ar: "التدريب المستمر", en: "Continuous training" }, l2: { ar: "لأعضاء السلطة القضائية", en: "For members of the judiciary" }, l3: { ar: "القضاة · النيابة العامة", en: "Judges · Public Prosecution" }, p: { ar: "برامج تخصصية تُنفَّذ بالتنسيق مع المجلس الأعلى للقضاء والنيابة العامة.", en: "Specialist programmes arranged with the Supreme Judicial Council and the Public Prosecution." }, c1: ["#programs/judiciary", { ar: "استعرض البرامج", en: "Browse programmes" }], c2: ["#about", { ar: "عن المعهد", en: "About the Institute" }] },
    { active: true, img: "", art: "officers", l1: { ar: "البرامج التوعوية", en: "Awareness programmes" }, l2: { ar: "محاضرات إلكترونية مجانية", en: "Free online lectures" }, l3: { ar: "حماية المستهلك في التجارة الإلكترونية · 12 يناير", en: "Consumer protection in e-commerce · 12 January" }, p: { ar: "محاضرات وندوات مفتوحة للجمهور، ويصلك رابط المحاضرة على بريدك فور التسجيل.", en: "Open lectures and seminars; the lecture link arrives in your inbox as soon as you register." }, c1: ["#program/P-2717/register", { ar: "سجّل حضورك", en: "Register to attend" }], c2: ["#programs/awareness", { ar: "البرامج التوعوية", en: "Awareness programmes" }] }
  ],

  /* ---------- معلومات المعهد ---------- */
  institute: {
    name: { ar: "معهد الدراسات القضائية والقانونية", en: "Judicial & Legal Studies Institute" },
    country: { ar: "مملكة البحرين", en: "Kingdom of Bahrain" },
    vision: {
      ar: "الريادة في التدريب القضائي والقانوني، وبناء كفاءات عدلية متميزة ومعرفة قانونية متاحة للجميع.",
      en: "Leadership in judicial and legal training, building outstanding justice professionals and legal knowledge accessible to all."
    },
    mission: {
      ar: "تأهيل وتدريب أعضاء السلطة القضائية والمحامين وأصحاب المهن القانونية وفق أفضل الممارسات، ودعم البحث القانوني، ونشر الثقافة القانونية في المجتمع البحريني.",
      en: "To qualify and train members of the judiciary, lawyers and legal professionals to best practice, support legal research and spread legal awareness in Bahraini society."
    },
    textPending: true,
    values: [
      { icon: "scale", t: { ar: "النزاهة والحياد", en: "Integrity & impartiality" }, d: { ar: "الالتزام بأعلى معايير الأمانة والاستقلال في كل ما نقدمه.", en: "Upholding the highest standards of honesty and independence." } },
      { icon: "award", t: { ar: "التميز المهني", en: "Professional excellence" }, d: { ar: "برامج مبنية على الكفاءات ومعايير الجودة.", en: "Competency-based programmes built on quality standards." } },
      { icon: "lightbulb", t: { ar: "الابتكار", en: "Innovation" }, d: { ar: "تطوير أساليب التدريب ومحتواه باستمرار.", en: "Continuously improving training methods and content." } },
      { icon: "users", t: { ar: "الشراكة", en: "Partnership" }, d: { ar: "التكامل مع الجهات القضائية والأكاديمية محلياً ودولياً.", en: "Working with judicial and academic bodies locally and internationally." } },
      { icon: "eye", t: { ar: "الشفافية", en: "Transparency" }, d: { ar: "وضوح الشروط والرسوم والمعايير لجميع المستفيدين.", en: "Clear conditions, fees and criteria for every beneficiary." } },
      { icon: "heart", t: { ar: "خدمة المجتمع", en: "Community service" }, d: { ar: "إتاحة المعرفة القانونية للجمهور بلغة واضحة.", en: "Making legal knowledge available to the public in plain language." } }
    ],

    /* مجلس الأمناء — الأسماء والمناصب تُزوَّد من المعهد */
    board: {
      pending: true,
      intro: {
        ar: "يتولى مجلس الأمناء رسم السياسة العامة للمعهد واعتماد خططه وبرامجه السنوية ومتابعة تنفيذها.",
        en: "The Board of Trustees sets the Institute's general policy, approves its annual plans and programmes and oversees their delivery."
      },
      members: [
        { role: { ar: "رئيس مجلس الأمناء", en: "Chair of the Board" }, lead: true },
        { role: { ar: "نائب رئيس مجلس الأمناء", en: "Vice-Chair" }, lead: true },
        { role: { ar: "عضو مجلس الأمناء", en: "Board member" } },
        { role: { ar: "عضو مجلس الأمناء", en: "Board member" } },
        { role: { ar: "عضو مجلس الأمناء", en: "Board member" } },
        { role: { ar: "عضو مجلس الأمناء", en: "Board member" } },
        { role: { ar: "عضو مجلس الأمناء", en: "Board member" } },
        { role: { ar: "أمين سر المجلس", en: "Board secretary" } }
      ]
    },

    /* التشريعات — العناوين والأرقام والنصوص تُستكمل من المعهد */
    legislation: [
      { kind: { ar: "مرسوم", en: "Decree" }, t: { ar: "المرسوم الخاص بإنشاء معهد الدراسات القضائية والقانونية وتنظيمه", en: "Decree establishing and organising the Judicial & Legal Studies Institute" } },
      { kind: { ar: "مرسوم بقانون", en: "Decree-Law" }, t: { ar: "قانون السلطة القضائية", en: "Judicial Authority Law" } },
      { kind: { ar: "قانون", en: "Law" }, t: { ar: "قانون المحاماة", en: "Advocacy Law" } },
      { kind: { ar: "قوانين وقرارات", en: "Laws & resolutions" }, t: { ar: "التشريعات المنظمة للمهن القانونية: المنفذ الخاص، وكاتب العدل الخاص، والخبراء", en: "Legislation regulating legal professions: private enforcement officers, private notaries and experts" } },
      { kind: { ar: "قرار", en: "Resolution" }, t: { ar: "القرار المنظم للبرامج التدريبية ورسومها", en: "Resolution regulating training programmes and their fees" } },
      { kind: { ar: "لائحة", en: "Regulation" }, t: { ar: "لائحة شؤون المتدربين", en: "Trainee affairs regulation" } }
    ],
    lawPortal: "https://www.lloc.gov.bh",

    org: {
      pending: true,
      top: { ar: "مجلس الأمناء", en: "Board of Trustees" },
      head: { ar: "المدير التنفيذي", en: "Executive Director" },
      offices: [
        { ar: "مكتب الجودة", en: "Quality Office" },
        { ar: "مكتب الاتصال المؤسسي", en: "Corporate Communication Office" }
      ],
      departments: [
        { ar: "إدارة التدريب القضائي", en: "Judicial Training" },
        { ar: "إدارة التدريب القانوني", en: "Legal Training" },
        { ar: "إدارة البحوث والنشر والمكتبة", en: "Research, Publishing & Library" },
        { ar: "قسم التدريب", en: "Training Section" },
        { ar: "إدارة الشؤون الإدارية والمالية", en: "Administration & Finance" }
      ]
    },

    /* الإحصائيات — أرقام مؤقتة إلى حين تزويدنا بالأرقام الفعلية */
    statsPending: true,
    stats: [
      { n: 120, pre: "", t: { ar: "برنامجاً تدريبياً في خطة 2027", en: "training programmes in the 2027 plan" }, icon: "calendar" },
      { n: 3500, pre: "+", t: { ar: "متدرب ومستفيد سنوياً", en: "trainees & beneficiaries a year" }, icon: "users" },
      { n: 18000, pre: "", t: { ar: "ساعة تدريبية", en: "training hours" }, icon: "clock" },
      { n: 40, pre: "+", t: { ar: "إصداراً وبحثاً منشوراً", en: "publications & studies" }, icon: "book" }
    ],

    /* بيانات التواصل — قسم التدريب (معتمدة من المعهد) */
    contact: {
      trainingEmail: "training.jlsi@moj.gov.bh",
      trainingPhone: "17111546",
      address: { ar: "المنامة، مملكة البحرين (العنوان التفصيلي يُزوَّد من المعهد)", en: "Manama, Kingdom of Bahrain (full address to be provided by the Institute)" },
      hours: { ar: "الأحد – الخميس (ساعات العمل تُزوَّد من المعهد)", en: "Sunday – Thursday (working hours to be provided)" }
    },
    social: {
      instagram: "https://www.instagram.com/jlsi_bh/?hl=ar",
      youtube: "https://www.youtube.com/@jlsi_bh",
      linkedin: "https://www.linkedin.com/in/jlsi/?locale=ar",
      pending: false
    },
    related: [
      { name: { ar: "المجلس الأعلى للقضاء", en: "Supreme Judicial Council" }, url: "https://www.sjc.bh" },
      { name: { ar: "وزارة العدل والشؤون الإسلامية والأوقاف", en: "Ministry of Justice, Islamic Affairs & Waqf" }, url: "https://www.moj.gov.bh" },
      { name: { ar: "النيابة العامة", en: "Public Prosecution" }, url: "https://www.ppo.gov.bh" },
      { name: { ar: "هيئة التشريع والرأي القانوني", en: "Legislation & Legal Opinion Commission" }, url: "https://www.lloc.gov.bh" },
      { name: { ar: "البوابة الوطنية لمملكة البحرين", en: "Bahrain National Portal" }, url: "https://www.bahrain.bh" }
    ]
  },

  /* ---------- دليل الخطة السنوية 2027 ----------
     ضع ملف الدليل في المجلد نفسه باسم annual-plan-2027.pdf
     ثم غيّر available إلى true ليصبح زر التحميل فعّالاً. */
  planGuide: { available: false, file: "annual-plan-2027.pdf", year: 2027 },

  /* ---------- فئات البرامج التدريبية (حسب تصنيف المعهد) ---------- */
  categories: [
    { id: "judiciary", icon: "gavel", viewOnly: true,
      t: { ar: "البرامج التدريبية المستمرة لأعضاء السلطة القضائية", en: "Continuous Training for Members of the Judiciary" },
      short: { ar: "أعضاء السلطة القضائية", en: "Members of the judiciary" },
      subs: [ { id: "judges", t: { ar: "القضاة", en: "Judges" } }, { id: "prosecution", t: { ar: "النيابة العامة", en: "Public Prosecution" } } ] },
    { id: "lawyersCont", icon: "briefcase",
      t: { ar: "برامج التدريب المستمر للمحامين", en: "Continuing Training for Lawyers" },
      short: { ar: "التدريب المستمر للمحامين", en: "Lawyers – continuing" }, subs: [] },
    { id: "lawyersBasic", icon: "grad",
      t: { ar: "برامج التدريب الأساسية للمحامين", en: "Foundation Training for Lawyers" },
      short: { ar: "التدريب الأساسي للمحامين", en: "Lawyers – foundation" },
      subs: [ { id: "newLawyers", t: { ar: "المحامون الجدد", en: "New lawyers" } }, { id: "plpc", t: { ar: "البرنامج التدريبي الأساسي للمحامين (PLPC)", en: "Professional Legal Practice Course (PLPC)" } } ] },
    { id: "professions", icon: "scale",
      t: { ar: "المهن القانونية", en: "Legal Professions" },
      short: { ar: "المهن القانونية", en: "Legal professions" },
      subs: [ { id: "enforcer", t: { ar: "المنفذ الخاص", en: "Private enforcement officer" } }, { id: "notary", t: { ar: "كاتب العدل الخاص", en: "Private notary" } }, { id: "experts", t: { ar: "الخبراء الفنيون", en: "Technical experts" } } ] },
    { id: "researchers", icon: "search",
      t: { ar: "الباحثون القانونيون", en: "Legal Researchers" },
      short: { ar: "الباحثون القانونيون", en: "Legal researchers" }, subs: [] },
    { id: "officers", icon: "shield",
      t: { ar: "الضبطية القضائية", en: "Judicial Law Enforcement" },
      short: { ar: "الضبطية القضائية", en: "Law enforcement" }, subs: [] },
    { id: "awareness", icon: "megaphone",
      t: { ar: "البرامج التوعوية", en: "Awareness Programmes" },
      short: { ar: "البرامج التوعوية", en: "Awareness" },
      subs: [ { id: "electures", t: { ar: "المحاضرات الإلكترونية", en: "Online lectures" } }, { id: "seminars", t: { ar: "الندوات التوعوية", en: "Awareness seminars" } } ] },
    { id: "students", icon: "grad",
      t: { ar: "برامج طلبة كليات القانون", en: "Programmes for Law Students" },
      short: { ar: "طلبة كليات القانون", en: "Law students" }, subs: [] }
  ],

  /* ---------- مجموعات «برامج التأهيل والتدريب» في الصفحة الرئيسية (أيقونات ثابتة) ----------
     كل مجموعة تضم فئة أو أكثر من الفئات أعلاه. */
  groups: [
    { id: "judiciary",   icon: "gavel",     cats: ["judiciary"],                 t: { ar: "أعضاء السلطة القضائية", en: "Members of the Judiciary" } },
    { id: "officers",    icon: "shield",    cats: ["officers"],                  t: { ar: "الضبطية القضائية", en: "Judicial Law Enforcement" } },
    { id: "lawyers",     icon: "briefcase", cats: ["lawyersBasic", "lawyersCont"], t: { ar: "المحامون", en: "Lawyers" } },
    { id: "professions", icon: "scale",     cats: ["professions"],               t: { ar: "المهن القانونية", en: "Legal Professions" } },
    { id: "community",   icon: "users",     cats: ["researchers", "awareness"],  t: { ar: "القانونيون والمجتمع", en: "Legal Practitioners & the Public" } },
    { id: "students",    icon: "grad",      cats: ["students"],                  t: { ar: "طلبة كليات القانون", en: "Law Students" } }
  ],

  modes: {
    onsite: { ar: "حضوري", en: "On-site" },
    online: { ar: "عن بُعد", en: "Online" },
    blended:{ ar: "مدمج", en: "Blended" }
  },

  /* ---------- البرامج التدريبية 2027 ----------
     جميعها برامج توضيحية (pending) إلى حين اعتماد دليل الخطة السنوية 2027.
     viewOnly يُستمد من الفئة: برامج القضاة والنيابة العامة للاطلاع فقط. */
  programsPending: true,
  programs: [
    /* أعضاء السلطة القضائية — للاطلاع فقط */
    { id: "P-2701", code: "JD-301", cat: "judiciary", sub: "judges", mode: "onsite",
      title: { ar: "مهارات تسبيب الأحكام القضائية", en: "Reasoning of Judicial Decisions" },
      summary: { ar: "برنامج متقدم حول بناء الحكم القضائي وتسبيبه وفق المبادئ المستقرة لمحكمة التمييز.", en: "An advanced programme on structuring and reasoning judgments in line with Court of Cassation principles." },
      objectives: [ { ar: "تحليل نماذج من أحكام محكمة التمييز.", en: "Analyse Court of Cassation rulings." }, { ar: "تجنب أوجه القصور الشائعة في التسبيب.", en: "Avoid common reasoning defects." } ],
      axes: [ { ar: "عناصر الحكم القضائي", en: "Elements of a judgment" }, { ar: "التسبيب الواقعي والقانوني", en: "Factual & legal reasoning" }, { ar: "تطبيقات عملية", en: "Practical exercises" } ],
      duration: { ar: "3 أيام (15 ساعة)", en: "3 days (15 hours)" }, start: "2027-03-14", end: "2027-03-16",
      location: { ar: "مقر المعهد", en: "Institute premises" } },
    { id: "P-2702", code: "JD-305", cat: "judiciary", sub: "judges", mode: "onsite",
      title: { ar: "إدارة الدعوى المدنية والجلسات", en: "Civil Case and Hearing Management" },
      summary: { ar: "أدوات عملية لإدارة الدعوى المدنية من القيد حتى الحكم وتقليل مدد التقاضي.", en: "Practical tools for managing a civil case from filing to judgment and reducing case duration." },
      objectives: [ { ar: "تطبيق أساليب إدارة الدعوى الحديثة.", en: "Apply modern case-management methods." } ],
      axes: [ { ar: "التحضير للجلسات", en: "Preparing hearings" }, { ar: "إدارة الوقت والجدولة", en: "Time and scheduling" } ],
      duration: { ar: "يومان (10 ساعات)", en: "2 days (10 hours)" }, start: "2027-02-21", end: "2027-02-22",
      location: { ar: "مقر المعهد", en: "Institute premises" } },
    { id: "P-2703", code: "PP-210", cat: "judiciary", sub: "prosecution", mode: "onsite",
      title: { ar: "التحقيق في الجرائم الاقتصادية وغسل الأموال", en: "Investigating Economic Crime and Money Laundering" },
      summary: { ar: "برنامج تخصصي لأعضاء النيابة العامة في تتبع الأموال وإثبات الجرائم الاقتصادية.", en: "A specialist programme for prosecutors on tracing assets and proving economic crime." },
      objectives: [ { ar: "فهم أنماط غسل الأموال.", en: "Understand money-laundering typologies." }, { ar: "إتقان أساليب التحقيق المالي.", en: "Master financial investigation techniques." } ],
      axes: [ { ar: "الإطار التشريعي", en: "Legal framework" }, { ar: "التحقيق المالي", en: "Financial investigation" }, { ar: "التعاون الدولي", en: "International cooperation" } ],
      duration: { ar: "4 أيام (20 ساعة)", en: "4 days (20 hours)" }, start: "2027-04-18", end: "2027-04-21",
      location: { ar: "مقر المعهد", en: "Institute premises" } },
    { id: "P-2704", code: "PP-215", cat: "judiciary", sub: "prosecution", mode: "onsite",
      title: { ar: "الجرائم الإلكترونية والأدلة الرقمية", en: "Cybercrime and Digital Evidence" },
      summary: { ar: "التعامل مع الدليل الرقمي وإثبات الجرائم المعلوماتية أمام القضاء.", en: "Handling digital evidence and proving cybercrime in court." },
      objectives: [ { ar: "التعرف على سلسلة حفظ الدليل الرقمي.", en: "Learn the digital-evidence chain of custody." } ],
      axes: [ { ar: "الجرائم المعلوماتية", en: "Cybercrime offences" }, { ar: "الأدلة الجنائية الرقمية", en: "Digital forensics" } ],
      duration: { ar: "3 أيام (15 ساعة)", en: "3 days (15 hours)" }, start: "2027-09-19", end: "2027-09-21",
      location: { ar: "مقر المعهد", en: "Institute premises" } },

    /* التدريب المستمر للمحامين */
    { id: "P-2705", code: "LC-120", cat: "lawyersCont", mode: "blended", fee: 120, seats: 40, seatsLeft: 14, regOpen: true, deadline: "2027-01-31",
      title: { ar: "فن الترافع أمام المحاكم", en: "Courtroom Advocacy" },
      summary: { ar: "يطوّر مهارات الترافع الشفهي والمكتوب وبناء الحجة القانونية أمام المحاكم البحرينية.", en: "Develops oral and written advocacy and legal argument before Bahraini courts." },
      objectives: [ { ar: "رفع كفاءة الترافع الشفهي والمكتوب.", en: "Improve oral and written advocacy." }, { ar: "بناء حجة قانونية متماسكة.", en: "Build a coherent legal argument." } ],
      axes: [ { ar: "إعداد المذكرات", en: "Preparing briefs" }, { ar: "المرافعة الشفهية", en: "Oral pleading" }, { ar: "محاكاة الجلسات", en: "Moot hearings" } ],
      duration: { ar: "4 أيام (16 ساعة)", en: "4 days (16 hours)" }, start: "2027-02-07", end: "2027-02-10",
      location: { ar: "مقر المعهد + عن بُعد", en: "Institute premises + online" },
      conditions: [ { ar: "القيد في جدول المحامين المشتغلين.", en: "Registered as a practising lawyer." }, { ar: "إرفاق صورة بطاقة القيد.", en: "Attach a copy of the bar card." } ] },
    { id: "P-2706", code: "LC-140", cat: "lawyersCont", mode: "onsite", fee: 150, seats: 30, seatsLeft: 11, regOpen: true, deadline: "2027-02-28",
      title: { ar: "صياغة العقود التجارية", en: "Commercial Contract Drafting" },
      summary: { ar: "أصول صياغة العقود التجارية وتجنب الثغرات الشائعة مع تطبيقات عملية.", en: "Principles of drafting commercial contracts and avoiding common gaps, with practical exercises." },
      objectives: [ { ar: "إتقان هيكلة العقد وبنوده الجوهرية.", en: "Master contract structure and key clauses." } ],
      axes: [ { ar: "بنود المسؤولية والتعويض", en: "Liability and indemnity" }, { ar: "تسوية المنازعات", en: "Dispute resolution" } ],
      duration: { ar: "3 أيام (12 ساعة)", en: "3 days (12 hours)" }, start: "2027-03-07", end: "2027-03-09",
      location: { ar: "مقر المعهد", en: "Institute premises" },
      conditions: [ { ar: "القيد في جدول المحامين.", en: "Registered on the lawyers' roll." } ] },
    { id: "P-2707", code: "LC-160", cat: "lawyersCont", mode: "onsite", fee: 250, seats: 30, seatsLeft: 30, regOpen: false,
      title: { ar: "التحكيم التجاري الدولي", en: "International Commercial Arbitration" },
      summary: { ar: "إجراءات التحكيم وتنفيذ أحكام التحكيم الأجنبية في مملكة البحرين.", en: "Arbitration procedure and enforcement of foreign awards in Bahrain." },
      objectives: [ { ar: "الإلمام بقواعد التحكيم الدولية.", en: "Know international arbitration rules." } ],
      axes: [ { ar: "اتفاق التحكيم", en: "Arbitration agreement" }, { ar: "تنفيذ الأحكام", en: "Enforcing awards" } ],
      duration: { ar: "4 أيام (20 ساعة)", en: "4 days (20 hours)" }, start: "2027-11-07", end: "2027-11-10",
      location: { ar: "مقر المعهد", en: "Institute premises" },
      conditions: [ { ar: "خبرة مهنية لا تقل عن 3 سنوات.", en: "At least 3 years of professional experience." } ] },

    /* التدريب الأساسي للمحامين */
    { id: "P-2708", code: "NL-101", cat: "lawyersBasic", sub: "newLawyers", mode: "onsite", fee: 100, seats: 60, seatsLeft: 23, regOpen: true, deadline: "2027-01-14",
      title: { ar: "البرنامج التعريفي للمحامين الجدد", en: "Induction Programme for New Lawyers" },
      summary: { ar: "يعرّف المحامين الجدد بإجراءات التقاضي وأخلاقيات المهنة والتعامل مع المحاكم والجهات العدلية.", en: "Introduces new lawyers to litigation procedure, professional ethics and dealing with courts and justice bodies." },
      objectives: [ { ar: "تأسيس المعرفة الإجرائية.", en: "Build procedural knowledge." }, { ar: "ترسيخ أخلاقيات المهنة.", en: "Instil professional ethics." } ],
      axes: [ { ar: "إجراءات رفع الدعوى", en: "Filing proceedings" }, { ar: "أخلاقيات المحاماة", en: "Legal ethics" } ],
      duration: { ar: "أسبوعان (30 ساعة)", en: "2 weeks (30 hours)" }, start: "2027-01-24", end: "2027-02-04",
      location: { ar: "مقر المعهد", en: "Institute premises" },
      conditions: [ { ar: "القيد في جدول المحامين تحت التمرين.", en: "Registered on the trainee lawyers' roll." } ] },
    { id: "P-2709", code: "PLPC-27", cat: "lawyersBasic", sub: "plpc", mode: "blended", fee: 650, seats: 40, seatsLeft: 9, regOpen: true, deadline: "2027-01-28",
      title: { ar: "البرنامج التدريبي الأساسي للمحامين (PLPC)", en: "Professional Legal Practice Course (PLPC)" },
      summary: { ar: "برنامج أساسي متكامل يغطي المهارات العملية لممارسة مهنة المحاماة: الصياغة والترافع وإدارة القضايا.", en: "A comprehensive foundation course covering the practical skills of legal practice: drafting, advocacy and case management." },
      objectives: [ { ar: "إكساب المتدرب المهارات العملية الأساسية للمهنة.", en: "Give trainees the core practical skills of the profession." }, { ar: "التهيئة لممارسة المهنة باحترافية.", en: "Prepare for professional practice." } ],
      axes: [ { ar: "الصياغة القانونية", en: "Legal drafting" }, { ar: "الترافع", en: "Advocacy" }, { ar: "إدارة القضايا والعملاء", en: "Case and client management" }, { ar: "التنفيذ القضائي", en: "Enforcement" } ],
      duration: { ar: "6 أشهر (180 ساعة)", en: "6 months (180 hours)" }, start: "2027-02-14", end: "2027-07-29",
      location: { ar: "مقر المعهد + عن بُعد", en: "Institute premises + online" },
      conditions: [ { ar: "القيد في جدول المحامين.", en: "Registered on the lawyers' roll." }, { ar: "إرفاق صورة بطاقة القيد والمؤهل العلمي.", en: "Attach the bar card and qualification." } ] },

    /* المهن القانونية */
    { id: "P-2710", code: "PE-110", cat: "professions", sub: "enforcer", mode: "onsite", fee: 300, seats: 25, seatsLeft: 12, regOpen: true, deadline: "2027-03-25",
      title: { ar: "البرنامج التأهيلي للمنفذ الخاص", en: "Qualification Programme for Private Enforcement Officers" },
      summary: { ar: "يؤهل المرشحين لمزاولة مهنة المنفذ الخاص وفق التشريعات المنظمة للتنفيذ.", en: "Prepares candidates to practise as private enforcement officers under enforcement legislation." },
      objectives: [ { ar: "فهم إجراءات التنفيذ وضماناته.", en: "Understand enforcement procedure and safeguards." } ],
      axes: [ { ar: "قانون التنفيذ", en: "Enforcement law" }, { ar: "إجراءات الحجز والبيع", en: "Attachment and sale" } ],
      duration: { ar: "5 أيام (25 ساعة)", en: "5 days (25 hours)" }, start: "2027-04-04", end: "2027-04-08",
      location: { ar: "مقر المعهد", en: "Institute premises" },
      conditions: [ { ar: "استيفاء شروط الترخيص المقررة.", en: "Meet the licensing requirements." } ] },
    { id: "P-2711", code: "PN-120", cat: "professions", sub: "notary", mode: "onsite", fee: 300, seats: 25, seatsLeft: 17, regOpen: true, deadline: "2027-04-22",
      title: { ar: "البرنامج التأهيلي لكاتب العدل الخاص", en: "Qualification Programme for Private Notaries" },
      summary: { ar: "يعرّف المرشحين بأحكام التوثيق وإجراءاته ومسؤوليات كاتب العدل الخاص.", en: "Introduces candidates to notarisation rules, procedures and the duties of a private notary." },
      objectives: [ { ar: "إتقان إجراءات التوثيق.", en: "Master notarisation procedure." } ],
      axes: [ { ar: "أحكام التوثيق", en: "Notarisation rules" }, { ar: "المسؤولية المهنية", en: "Professional liability" } ],
      duration: { ar: "5 أيام (25 ساعة)", en: "5 days (25 hours)" }, start: "2027-05-02", end: "2027-05-06",
      location: { ar: "مقر المعهد", en: "Institute premises" },
      conditions: [ { ar: "استيفاء شروط الترخيص المقررة.", en: "Meet the licensing requirements." } ] },
    { id: "P-2712", code: "PX-130", cat: "professions", sub: "experts", mode: "onsite", fee: 180, seats: 30, seatsLeft: 19, regOpen: true, deadline: "2027-05-27",
      title: { ar: "إعداد تقارير الخبرة الفنية أمام المحاكم", en: "Preparing Technical Expert Reports for Courts" },
      summary: { ar: "يرفع كفاءة الخبراء في إعداد تقارير الخبرة وفق المتطلبات الإجرائية للمحاكم.", en: "Improves experts' reports in line with court procedural requirements." },
      objectives: [ { ar: "إعداد تقرير خبرة سليم شكلاً وموضوعاً.", en: "Produce sound expert reports." } ],
      axes: [ { ar: "مهمة الخبير", en: "The expert's mandate" }, { ar: "هيكل التقرير", en: "Report structure" } ],
      duration: { ar: "3 أيام (15 ساعة)", en: "3 days (15 hours)" }, start: "2027-06-06", end: "2027-06-08",
      location: { ar: "مقر المعهد", en: "Institute premises" },
      conditions: [ { ar: "القيد في جدول الخبراء أو التقدم للقيد.", en: "Registered as, or applying to be, a court expert." } ] },

    /* الباحثون القانونيون */
    { id: "P-2713", code: "LR-150", cat: "researchers", mode: "online", fee: 80, seats: 50, seatsLeft: 26, regOpen: true, deadline: "2027-03-10",
      title: { ar: "مناهج البحث القانوني والكتابة العلمية", en: "Legal Research Methods and Academic Writing" },
      summary: { ar: "يعرّف الباحثين بمناهج البحث القانوني والتوثيق والنشر في المجلات المحكّمة.", en: "Introduces researchers to legal research methods, citation and peer-reviewed publishing." },
      objectives: [ { ar: "إتقان منهجية البحث القانوني.", en: "Master legal research methodology." } ],
      axes: [ { ar: "مصادر البحث", en: "Research sources" }, { ar: "التوثيق والإحالة", en: "Citation" }, { ar: "النشر العلمي", en: "Academic publishing" } ],
      duration: { ar: "4 لقاءات (8 ساعات)", en: "4 sessions (8 hours)" }, start: "2027-03-15", end: "2027-03-18",
      location: { ar: "عن بُعد", en: "Online" },
      conditions: [ { ar: "مؤهل جامعي في القانون.", en: "A law degree." } ] },

    /* الضبطية القضائية */
    { id: "P-2714", code: "LE-120", cat: "officers", mode: "onsite", fee: 0, seats: 35, seatsLeft: 20, regOpen: true, deadline: "2027-04-01", nomination: true,
      title: { ar: "إجراءات الضبط القضائي والتحقيق الأولي", en: "Judicial Law Enforcement and Preliminary Investigation" },
      summary: { ar: "يعرّف مأموري الضبط القضائي بصلاحياتهم وضمانات المتهم وإجراءات تحرير المحاضر.", en: "Introduces law-enforcement officers to their powers, suspects' safeguards and report writing." },
      objectives: [ { ar: "التعريف بحدود سلطات مأمور الضبط القضائي.", en: "Clarify the limits of officers' powers." }, { ar: "إتقان تحرير المحاضر.", en: "Master report writing." } ],
      axes: [ { ar: "القبض والتفتيش", en: "Arrest and search" }, { ar: "تحرير المحاضر", en: "Report writing" } ],
      duration: { ar: "5 أيام (25 ساعة)", en: "5 days (25 hours)" }, start: "2027-04-11", end: "2027-04-15",
      location: { ar: "مقر المعهد", en: "Institute premises" },
      conditions: [ { ar: "إرفاق خطاب ترشيح من جهة العمل.", en: "Attach a nomination letter from the employer." } ] },

    /* طلبة كليات القانون */
    { id: "P-2718", code: "ST-010", cat: "students", mode: "onsite", fee: 0, seats: 60, seatsLeft: 41, regOpen: true, deadline: "2027-06-15",
      title: { ar: "البرنامج الصيفي لطلبة كليات القانون", en: "Summer Programme for Law Students" },
      summary: { ar: "برنامج تعريفي بالعمل القضائي والمهن القانونية يتضمن محاضرات وزيارات ميدانية للمحاكم (برنامج توضيحي).", en: "An introduction to judicial work and the legal professions, with lectures and court visits (sample programme)." },
      objectives: [ { ar: "تعريف الطلبة ببيئة العمل القضائي.", en: "Introduce students to the judicial workplace." }, { ar: "ربط الدراسة النظرية بالتطبيق العملي.", en: "Link academic study with practice." } ],
      axes: [ { ar: "التنظيم القضائي", en: "Court organisation" }, { ar: "مهارات الصياغة", en: "Drafting skills" }, { ar: "زيارات ميدانية", en: "Field visits" } ],
      duration: { ar: "أسبوعان (40 ساعة)", en: "Two weeks (40 hours)" }, start: "2027-07-04", end: "2027-07-15",
      location: { ar: "مقر المعهد", en: "Institute premises" },
      conditions: [ { ar: "طالب في السنة الثالثة أو الرابعة بإحدى كليات القانون.", en: "Third- or fourth-year law student." }, { ar: "إرفاق إفادة من الكلية.", en: "Attach a letter from the faculty." } ] },

    /* البرامج التوعوية */
    { id: "P-2715", code: "AW-001", cat: "awareness", sub: "electures", mode: "online", fee: 0, seats: 500, seatsLeft: 312, regOpen: true, deadline: "2027-01-25",
      title: { ar: "اعرف حقوقك: عقد العمل في القطاع الخاص", en: "Know Your Rights: Private-Sector Employment Contracts" },
      summary: { ar: "محاضرة إلكترونية مفتوحة للجمهور حول حقوق العامل وصاحب العمل.", en: "An open online lecture on employee and employer rights." },
      objectives: [ { ar: "تبسيط أحكام قانون العمل للجمهور.", en: "Explain labour-law provisions in plain language." } ],
      axes: [ { ar: "إبرام العقد وإنهاؤه", en: "Concluding and ending a contract" }, { ar: "الإجازات ومكافأة نهاية الخدمة", en: "Leave and end-of-service benefits" } ],
      duration: { ar: "ساعتان", en: "2 hours" }, start: "2027-01-26", end: "2027-01-26",
      location: { ar: "محاضرة إلكترونية مباشرة", en: "Live online lecture" },
      conditions: [ { ar: "مفتوحة للجميع.", en: "Open to everyone." } ] },
    { id: "P-2716", code: "AW-014", cat: "awareness", sub: "seminars", mode: "blended", fee: 0, seats: 250, seatsLeft: 97, regOpen: true, deadline: "2027-02-21",
      title: { ar: "ندوة: الذكاء الاصطناعي ومستقبل العدالة", en: "Seminar: Artificial Intelligence and the Future of Justice" },
      summary: { ar: "ندوة توعوية يشارك فيها خبراء قضائيون وتقنيون حول توظيف الذكاء الاصطناعي في المحاكم.", en: "An awareness seminar with judicial and tech experts on AI in the courts." },
      objectives: [ { ar: "استشراف أثر الذكاء الاصطناعي على العمل القضائي.", en: "Explore AI's impact on judicial work." } ],
      axes: [ { ar: "التقاضي الرقمي", en: "Digital litigation" }, { ar: "الضمانات الأخلاقية والقانونية", en: "Ethical and legal safeguards" } ],
      duration: { ar: "4 ساعات", en: "4 hours" }, start: "2027-02-23", end: "2027-02-23",
      location: { ar: "مقر المعهد + بث مباشر", en: "Institute premises + live stream" },
      conditions: [ { ar: "التسجيل المسبق مطلوب.", en: "Prior registration required." } ] },
    { id: "P-2717", code: "AW-020", cat: "awareness", sub: "electures", mode: "online", fee: 0, seats: 500, seatsLeft: 405, regOpen: true, deadline: "2027-01-11",
      title: { ar: "حماية المستهلك في التجارة الإلكترونية", en: "Consumer Protection in E-commerce" },
      summary: { ar: "محاضرة إلكترونية توعوية حول حقوق المستهلك عند الشراء عبر الإنترنت.", en: "An online awareness lecture on consumer rights when shopping online." },
      objectives: [ { ar: "التعريف بحقوق المستهلك وآليات الشكوى.", en: "Explain consumer rights and complaint channels." } ],
      axes: [ { ar: "حقوق المستهلك", en: "Consumer rights" }, { ar: "الاسترجاع والاستبدال", en: "Returns and exchanges" } ],
      duration: { ar: "ساعة ونصف", en: "90 minutes" }, start: "2027-01-12", end: "2027-01-12",
      location: { ar: "محاضرة إلكترونية مباشرة", en: "Live online lecture" },
      conditions: [ { ar: "مفتوحة للجميع.", en: "Open to everyone." } ] }
  ],

  /* ---------- المكتبة والإصدارات ----------
     section: elibrary (المكتبة الإلكترونية) | journal (المجلة العلمية المحكّمة) | pubs (الإصدارات) */
  pubTypes: {
    book:    { ar: "كتاب", en: "Book" },
    reference:{ ar: "مرجع", en: "Reference" },
    issue:   { ar: "عدد", en: "Issue" },
    guide:   { ar: "دليل", en: "Guide" },
    booklet: { ar: "كتيّب توعوي", en: "Awareness booklet" },
    report:  { ar: "تقرير", en: "Report" }
  },
  publicationsPending: true,
  publications: [
    { id: "J-18", section: "journal", type: "issue", year: 2026, pages: 214, color: "#192431",
      title: { ar: "المجلة العلمية المحكّمة – العدد 18", en: "Peer-reviewed Journal – Issue 18" },
      author: { ar: "هيئة التحرير", en: "Editorial board" },
      abstract: { ar: "دراسات محكّمة حول التقاضي الإلكتروني وضمانات المحاكمة العادلة.", en: "Peer-reviewed studies on e-litigation and fair-trial guarantees." } },
    { id: "J-17", section: "journal", type: "issue", year: 2025, pages: 198, color: "#60707F",
      title: { ar: "المجلة العلمية المحكّمة – العدد 17", en: "Peer-reviewed Journal – Issue 17" },
      author: { ar: "هيئة التحرير", en: "Editorial board" },
      abstract: { ar: "أبحاث في التحكيم والوساطة وقانون الشركات.", en: "Research on arbitration, mediation and company law." } },
    { id: "J-16", section: "journal", type: "issue", year: 2025, pages: 186, color: "#5E5C60",
      title: { ar: "المجلة العلمية المحكّمة – العدد 16", en: "Peer-reviewed Journal – Issue 16" },
      author: { ar: "هيئة التحرير", en: "Editorial board" },
      abstract: { ar: "دراسات في الإجراءات الجنائية والعدالة الإصلاحية.", en: "Studies on criminal procedure and restorative justice." } },
    { id: "E-01", section: "elibrary", type: "book", year: 2025, pages: 386, color: "#192431",
      title: { ar: "شرح قانون الإجراءات الجنائية – الجزء الأول", en: "Commentary on Criminal Procedure Law – Part I" },
      author: { ar: "يُزوَّد من المعهد", en: "To be provided" },
      abstract: { ar: "شرح منهجي لأحكام الدعوى الجنائية مع المبادئ القضائية.", en: "A systematic commentary on criminal proceedings with judicial principles." } },
    { id: "E-02", section: "elibrary", type: "reference", year: 2026, pages: 240, color: "#85754E",
      title: { ar: "مجموعة المبادئ القضائية المختارة", en: "Selected Judicial Principles" },
      author: { ar: "يُزوَّد من المعهد", en: "To be provided" },
      abstract: { ar: "مرجع مصنف لأبرز المبادئ القضائية.", en: "A classified reference of key judicial principles." } },
    { id: "E-03", section: "elibrary", type: "book", year: 2024, pages: 310, color: "#60707F",
      title: { ar: "الوجيز في قانون المرافعات المدنية والتجارية", en: "Concise Civil & Commercial Procedure" },
      author: { ar: "يُزوَّد من المعهد", en: "To be provided" },
      abstract: { ar: "مرجع مختصر لطلبة القانون والمحامين الجدد.", en: "A concise reference for law students and new lawyers." } },
    { id: "E-04", section: "elibrary", type: "reference", year: 2026, pages: 120, color: "#5E5C60",
      title: { ar: "معجم المصطلحات القانونية (عربي – إنجليزي)", en: "Legal Terms Glossary (Arabic – English)" },
      author: { ar: "يُزوَّد من المعهد", en: "To be provided" },
      abstract: { ar: "مصطلحات قانونية شائعة مع مقابلها الإنجليزي.", en: "Common legal terms with English equivalents." } },
    { id: "B-01", section: "pubs", type: "guide", year: 2026, pages: 64, color: "#192431",
      title: { ar: "الدليل الإرشادي لإجراءات التقاضي المدني", en: "Guide to Civil Litigation Procedures" },
      author: { ar: "المعهد", en: "The Institute" },
      abstract: { ar: "دليل مبسّط لمراحل الدعوى المدنية من القيد حتى التنفيذ.", en: "A plain guide to the civil case lifecycle from filing to enforcement." } },
    { id: "B-02", section: "pubs", type: "booklet", year: 2026, pages: 28, color: "#85754E",
      title: { ar: "سلسلة الثقافة القانونية: عقد الإيجار", en: "Legal Awareness Series: Leases" },
      author: { ar: "المعهد", en: "The Institute" },
      abstract: { ar: "كتيّب توعوي يوضح حقوق والتزامات المؤجر والمستأجر.", en: "A booklet on landlord and tenant rights and duties." } },
    { id: "B-03", section: "pubs", type: "guide", year: 2025, pages: 40, color: "#60707F",
      title: { ar: "دليل حقوق المتهم في مرحلة الاستدلال والتحقيق", en: "Guide to Suspects' Rights in Investigation" },
      author: { ar: "المعهد", en: "The Institute" },
      abstract: { ar: "الضمانات الدستورية والقانونية المقررة للمتهم.", en: "Constitutional and legal safeguards for suspects." } },
    { id: "AR-2025", section: "pubs", type: "report", year: 2026, pages: 72, color: "#5E5C60", annualReport: true,
      title: { ar: "التقرير السنوي للمعهد 2025", en: "Institute Annual Report 2025" },
      author: { ar: "المعهد", en: "The Institute" },
      abstract: { ar: "حصيلة البرامج والمؤشرات والإنجازات خلال عام 2025 (يُزوَّد من المعهد).", en: "Programmes, indicators and achievements in 2025 (to be provided)." } }
  ],

  /* المجلة العلمية المحكّمة — البيانات الرسمية تُزوَّد من المعهد */
  journal: {
    pending: true,
    name: { ar: "مجلة معهد الدراسات القضائية والقانونية", en: "Journal of the Judicial & Legal Studies Institute" },
    about: { ar: "مجلة علمية محكّمة تُعنى بنشر البحوث والدراسات القانونية والقضائية الأصيلة باللغتين العربية والإنجليزية.", en: "A peer-reviewed journal publishing original legal and judicial research in Arabic and English." },
    facts: [
      { k: { ar: "الدورية", en: "Frequency" }, v: { ar: "نصف سنوية", en: "Biannual" } },
      { k: { ar: "الرقم الدولي ISSN", en: "ISSN" }, v: { ar: "يُزوَّد من المعهد", en: "To be provided" } },
      { k: { ar: "لغة النشر", en: "Languages" }, v: { ar: "العربية والإنجليزية", en: "Arabic & English" } }
    ]
  },

  /* أعضاء هيئة التحرير — الأسماء تُزوَّد من المعهد */
  editorial: {
    pending: true,
    members: [
      { role: { ar: "رئيس هيئة التحرير", en: "Editor-in-Chief" }, lead: true },
      { role: { ar: "مدير التحرير", en: "Managing Editor" }, lead: true },
      { role: { ar: "عضو هيئة التحرير", en: "Editorial board member" } },
      { role: { ar: "عضو هيئة التحرير", en: "Editorial board member" } },
      { role: { ar: "عضو هيئة التحرير", en: "Editorial board member" } },
      { role: { ar: "عضو هيئة التحرير", en: "Editorial board member" } }
    ]
  },

  /* ---------- المحاضرات الإلكترونية (المكتبة والإصدارات) ---------- */
  lecturesPending: true,
  lectures: [
    { id: "L-01", date: "2026-11-10", mins: 58, speaker: { ar: "يُزوَّد من المعهد", en: "To be provided" },
      title: { ar: "الإثبات الإلكتروني أمام المحاكم", en: "Electronic evidence before the courts" } },
    { id: "L-02", date: "2026-10-14", mins: 45, speaker: { ar: "يُزوَّد من المعهد", en: "To be provided" },
      title: { ar: "حقوق المستأجر والمؤجر في القانون البحريني", en: "Landlord and tenant rights under Bahraini law" } },
    { id: "L-03", date: "2026-09-22", mins: 62, speaker: { ar: "يُزوَّد من المعهد", en: "To be provided" },
      title: { ar: "مبادئ الوساطة في المنازعات المدنية", en: "Principles of mediation in civil disputes" } },
    { id: "L-04", date: "2026-08-30", mins: 50, speaker: { ar: "يُزوَّد من المعهد", en: "To be provided" },
      title: { ar: "التوقيع الإلكتروني والعقود عن بُعد", en: "E-signatures and remote contracts" } }
  ],

  /* ---------- المركز الإعلامي ---------- */
  news: [
    { id: "N-01", date: "2026-11-30", kind: "news", img: "ceremony",
      title: { ar: "تخريج دفعة جديدة من البرنامج التدريبي الأساسي للمحامين", en: "New cohort graduates from the Professional Legal Practice Course" },
      body: { ar: "احتفل المعهد بتخريج دفعة جديدة من المحامين بعد إتمامهم البرنامج التدريبي الأساسي (خبر توضيحي).", en: "The Institute celebrated a new cohort of lawyers completing the foundation course (sample news)." } },
    { id: "N-02", date: "2026-11-18", kind: "news", img: "mou",
      title: { ar: "مذكرة تفاهم لتطوير البحث القانوني", en: "MoU to advance legal research" },
      body: { ar: "تهدف المذكرة إلى تبادل الخبرات وإصدار أبحاث مشتركة (خبر توضيحي).", en: "The MoU covers expertise exchange and joint research (sample news)." } },
    { id: "N-03", date: "2027-01-12", kind: "event", img: "lecture", programId: "P-2717",
      title: { ar: "محاضرة إلكترونية: حماية المستهلك في التجارة الإلكترونية", en: "Online lecture: Consumer protection in e-commerce" },
      body: { ar: "محاضرة توعوية مفتوحة للجمهور، والتسجيل متاح من صفحة البرنامج مباشرة.", en: "An open awareness lecture; registration is on the programme page." } },
    { id: "N-04", date: "2026-11-05", kind: "news", img: "digital",
      title: { ar: "التسجيل والسداد مباشرة من صفحات البرامج", en: "Register and pay directly from programme pages" },
      body: { ar: "أصبح التسجيل في البرامج المفتوحة وسداد رسومها إلكترونياً من الموقع مباشرة دون الحاجة إلى حساب.", en: "Open programmes can now be booked and paid for directly on the website, no account needed." } },
    { id: "N-05", date: "2027-01-26", kind: "event", img: "lecture", programId: "P-2715",
      title: { ar: "اعرف حقوقك: عقد العمل في القطاع الخاص", en: "Know your rights: private-sector employment contracts" },
      body: { ar: "أولى المحاضرات الإلكترونية لعام 2027، مجانية ومفتوحة للجميع.", en: "The first online lecture of 2027, free and open to all." } },
    { id: "N-06", date: "2026-10-22", kind: "news", img: "ceremony",
      title: { ar: "المعهد يعتمد الخطة التدريبية لعام 2027", en: "Institute approves the 2027 training plan" },
      body: { ar: "تتضمن الخطة برامج لأعضاء السلطة القضائية والمحامين والمهن القانونية والبرامج التوعوية (خبر توضيحي).", en: "The plan covers the judiciary, lawyers, legal professions and awareness programmes (sample news)." } }
  ],

  /* ---------- الأسئلة الشائعة ---------- */
  faqs: [
    { q: { ar: "كيف أسجل في برنامج تدريبي؟", en: "How do I register for a programme?" }, a: { ar: "افتح صفحة البرنامج واضغط «سجّل الآن»، ثم عبّئ بياناتك وأرفق المستندات المطلوبة. لا تحتاج إلى حساب أو اسم مستخدم أو كلمة مرور.", en: "Open the programme page and press “Register now”, fill in your details and attach the required documents. No account, username or password is needed." } },
    { q: { ar: "ماذا يصلني بعد التسجيل؟", en: "What do I receive after registering?" }, a: { ar: "تحصل فوراً على رقم مرجعي، ويصلك تأكيد على بريدك الإلكتروني يتضمن إيصال السداد إن كان البرنامج برسوم، ورابط المحاضرة إن كانت عن بُعد.", en: "You instantly get a reference number and an email confirmation that includes the payment receipt (if the programme has fees) and the lecture link (if it is online)." } },
    { q: { ar: "ما وسائل سداد الرسوم؟", en: "How can I pay?" }, a: { ar: "BenefitPay، وبطاقة الخصم عبر بوابة بنفت، والبطاقات الائتمانية. يتم السداد في الخطوة التالية للتسجيل مباشرة.", en: "BenefitPay, debit card via the BENEFIT gateway, or credit card — right after you register." } },
    { q: { ar: "هل يمكنني التسجيل في برامج القضاة والنيابة العامة؟", en: "Can I register for judges' and prosecutors' programmes?" }, a: { ar: "برامج القضاة والنيابة العامة معروضة للاطلاع فقط، وتُنفَّذ بالتنسيق مع المجلس الأعلى للقضاء والنيابة العامة، فلا يتم التسجيل فيها عبر الموقع.", en: "These programmes are listed for information only and are arranged with the Supreme Judicial Council and the Public Prosecution, so there is no online registration." } },
    { q: { ar: "هل يمكن استرداد الرسوم؟", en: "Can fees be refunded?" }, a: { ar: "وفق سياسة الاسترداد المعتمدة لدى المعهد (تُزوَّد من المعهد).", en: "According to the Institute's refund policy (to be provided)." } },
    { q: { ar: "كيف أتواصل مع قسم التدريب؟", en: "How do I contact the Training Section?" }, a: { ar: "عبر البريد الإلكتروني training.jlsi@moj.gov.bh أو الهاتف 17111546.", en: "Email training.jlsi@moj.gov.bh or call 17111546." } }
  ]
};
