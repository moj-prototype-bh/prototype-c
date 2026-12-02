/* =====================================================================
   data.js — البيانات التجريبية لبوابة معهد الدراسات القضائية والقانونية
   نموذج أولي (Prototype) — جميع البيانات افتراضية لأغراض العرض فقط.
   في التطبيق النهائي على Oracle APEX 24.2 تُستبدل هذه المصفوفات بجداول
   قاعدة البيانات (انظر README.md — قسم نموذج البيانات).
   ===================================================================== */

window.PORTAL_DATA = {

  /* ---------- معلومات المعهد ---------- */
  institute: {
    name: { ar: "معهد الدراسات القضائية والقانونية", en: "Institute of Judicial & Legal Studies" },
    country: { ar: "مملكة البحرين", en: "Kingdom of Bahrain" },
    vision: {
      ar: "الريادة إقليمياً في التأهيل القضائي والقانوني، وبناء منظومة عدالة كفؤة ومعرفة قانونية متاحة للجميع.",
      en: "Regional leadership in judicial and legal training, building an efficient justice system and legal knowledge accessible to all."
    },
    mission: {
      ar: "إعداد وتأهيل أعضاء السلطة القضائية والعاملين في الحقل القانوني وفق أفضل الممارسات، وإجراء البحوث القانونية، ونشر الثقافة القانونية في المجتمع البحريني عبر برامج نوعية وخدمات رقمية متاحة على مدار الساعة.",
      en: "To prepare and qualify members of the judiciary and legal professionals according to best practice, conduct legal research, and spread legal awareness in Bahraini society through quality programmes and round-the-clock digital services."
    },
    values: [
      { icon: "scale", t: { ar: "النزاهة والحياد", en: "Integrity & impartiality" }, d: { ar: "الالتزام بأعلى معايير الأمانة والاستقلال في كل ما نقدمه.", en: "Upholding the highest standards of honesty and independence." } },
      { icon: "award", t: { ar: "التميز المهني", en: "Professional excellence" }, d: { ar: "برامج مبنية على الكفاءات ومعايير الجودة والاعتماد.", en: "Competency-based programmes built on quality and accreditation standards." } },
      { icon: "lightbulb", t: { ar: "الابتكار", en: "Innovation" }, d: { ar: "توظيف التقنية الحديثة في التدريب والخدمات والتقاضي.", en: "Using modern technology in training, services and litigation." } },
      { icon: "users", t: { ar: "الشراكة", en: "Partnership" }, d: { ar: "التكامل مع الجهات القضائية والأكاديمية محلياً ودولياً.", en: "Working with judicial and academic bodies locally and internationally." } },
      { icon: "eye", t: { ar: "الشفافية", en: "Transparency" }, d: { ar: "وضوح الإجراءات والرسوم والمعايير لجميع المستفيدين.", en: "Clear procedures, fees and criteria for every beneficiary." } },
      { icon: "heart", t: { ar: "خدمة المجتمع", en: "Community service" }, d: { ar: "إتاحة المعرفة القانونية للجمهور بلغة واضحة.", en: "Making legal knowledge available to the public in plain language." } }
    ],
    competencies: [
      { ar: "إعداد وتأهيل المرشحين لشغل الوظائف القضائية ووظائف النيابة العامة.", en: "Preparing and qualifying candidates for judicial and public prosecution posts." },
      { ar: "التدريب المستمر للقضاة وأعضاء النيابة العامة ورفع كفاءتهم المهنية.", en: "Continuous training of judges and prosecutors to raise their professional competence." },
      { ar: "تأهيل المحامين المتدربين وتنظيم اختبارات القيد بالتنسيق مع الجهات المختصة.", en: "Qualifying trainee lawyers and organising admission exams with the competent authorities." },
      { ar: "تدريب مأموري الضبط القضائي والعاملين في الجهات الحكومية على الجوانب القانونية.", en: "Training judicial law-enforcement officers and government staff on legal matters." },
      { ar: "إجراء الدراسات والبحوث القانونية والقضائية ونشرها.", en: "Conducting and publishing legal and judicial studies and research." },
      { ar: "نشر الثقافة القانونية في المجتمع عبر المحاضرات والإصدارات التوعوية.", en: "Spreading legal culture in society through lectures and awareness publications." },
      { ar: "عقد الشراكات مع المعاهد القضائية والجامعات ومراكز البحث الإقليمية والدولية.", en: "Partnering with judicial institutes, universities and research centres regionally and internationally." }
    ],
    org: {
      top: { ar: "مجلس الإدارة", en: "Board of Directors" },
      head: { ar: "المدير العام", en: "Director General" },
      offices: [
        { ar: "مكتب الجودة والاعتماد الأكاديمي", en: "Quality & Accreditation Office" },
        { ar: "مكتب الاتصال المؤسسي", en: "Corporate Communication Office" }
      ],
      departments: [
        { ar: "إدارة التأهيل والتدريب القضائي", en: "Judicial Training Directorate" },
        { ar: "إدارة البرامج القانونية والتوعية", en: "Legal Programmes & Awareness Directorate" },
        { ar: "إدارة البحوث والنشر والمكتبة", en: "Research, Publishing & Library Directorate" },
        { ar: "إدارة الخدمات الإلكترونية وتقنية المعلومات", en: "e-Services & IT Directorate" },
        { ar: "إدارة الشؤون الإدارية والمالية", en: "Administration & Finance Directorate" }
      ]
    },
    roles: [
      { icon: "gavel", t: { ar: "التأهيل القضائي", en: "Judicial qualification" }, d: { ar: "برامج تأسيسية للمرشحين للقضاء والنيابة العامة تجمع بين المعرفة النظرية والتطبيق العملي في المحاكم.", en: "Foundation programmes for judicial and prosecution candidates combining theory with court practice." } },
      { icon: "grad", t: { ar: "التدريب المستمر", en: "Continuous training" }, d: { ar: "ورش وبرامج تخصصية لتطوير مهارات القضاة وأعضاء النيابة والمحامين ومأموري الضبط.", en: "Specialist workshops for judges, prosecutors, lawyers and law-enforcement officers." } },
      { icon: "book", t: { ar: "البحث والنشر", en: "Research & publishing" }, d: { ar: "مجلة علمية محكّمة وأدلة إجرائية وأبحاث تخدم تطوير التشريع والممارسة القضائية.", en: "A peer-reviewed journal, procedural guides and research supporting legislation and judicial practice." } },
      { icon: "megaphone", t: { ar: "الثقافة القانونية للمجتمع", en: "Legal awareness" }, d: { ar: "محاضرات مفتوحة ومحتوى مبسّط يعرّف أفراد المجتمع بحقوقهم وواجباتهم.", en: "Open lectures and plain-language content that inform people of their rights and duties." } }
    ],
    stats: [
      { n: 126, suffix: "", t: { ar: "برنامجاً في الخطة السنوية", en: "programmes in the annual plan" } },
      { n: 4850, suffix: "+", t: { ar: "متدرباً ومستفيداً سنوياً", en: "trainees & beneficiaries a year" } },
      { n: 38, suffix: "", t: { ar: "إصداراً وبحثاً منشوراً", en: "publications & studies" } },
      { n: 24, suffix: "/7", t: { ar: "خدمات إلكترونية متاحة", en: "online services availability" } }
    ],
    contact: {
      address: { ar: "مبنى المعهد، طريق 2803، ضاحية السيف، المنامة، مملكة البحرين (عنوان افتراضي)", en: "Institute Building, Road 2803, Seef District, Manama, Kingdom of Bahrain (sample address)" },
      phone: "+973 1700 0000",
      whatsapp: "+973 3300 0000",
      email: "info@jsli-prototype.example",
      pobox: { ar: "ص.ب 0000، المنامة", en: "P.O. Box 0000, Manama" },
      hours: { ar: "الأحد – الخميس: 7:30 ص – 2:30 م", en: "Sunday – Thursday: 7:30 AM – 2:30 PM" },
      support: { ar: "الخدمات الإلكترونية والمساعد الرقمي: على مدار الساعة 24/7", en: "Online services & digital assistant: 24/7" }
    },
    related: [
      { name: { ar: "المجلس الأعلى للقضاء", en: "Supreme Judicial Council" }, url: "https://www.sjc.bh" },
      { name: { ar: "وزارة العدل والشؤون الإسلامية والأوقاف", en: "Ministry of Justice, Islamic Affairs & Waqf" }, url: "https://www.moj.gov.bh" },
      { name: { ar: "النيابة العامة", en: "Public Prosecution" }, url: "https://www.ppo.gov.bh" },
      { name: { ar: "البوابة الوطنية لمملكة البحرين", en: "Bahrain National Portal" }, url: "https://www.bahrain.bh" }
    ]
  },

  /* ---------- القوائم المرجعية ---------- */
  audiences: {
    judges:     { ar: "القضاة", en: "Judges" },
    prosecution:{ ar: "أعضاء النيابة العامة", en: "Public prosecutors" },
    candidates: { ar: "المرشحون للقضاء والنيابة", en: "Judicial candidates" },
    lawyers:    { ar: "المحامون", en: "Lawyers" },
    trainees:   { ar: "المحامون المتدربون", en: "Trainee lawyers" },
    officers:   { ar: "مأمورو الضبط القضائي", en: "Law-enforcement officers" },
    government: { ar: "موظفو الجهات الحكومية والمحاكم", en: "Government & court staff" },
    public:     { ar: "الجمهور والباحثون والطلاب", en: "Public, researchers & students" }
  },
  types: {
    diploma:  { ar: "دبلوم", en: "Diploma" },
    program:  { ar: "برنامج تدريبي", en: "Training programme" },
    workshop: { ar: "ورشة عمل", en: "Workshop" },
    exam:     { ar: "اختبار", en: "Exam" },
    awareness:{ ar: "محاضرة / ندوة توعوية", en: "Awareness lecture / seminar" }
  },
  modes: {
    onsite: { ar: "حضوري", en: "On-site" },
    online: { ar: "عن بُعد", en: "Online" },
    blended:{ ar: "مدمج", en: "Blended" }
  },

  /* ---------- البرامج التدريبية والخطة السنوية 2027 ---------- */
  programs: [
    {
      id: "P-2701", code: "JD-101", type: "diploma", audience: ["candidates"], mode: "onsite",
      title: { ar: "الدبلوم العالي في العلوم القضائية", en: "Higher Diploma in Judicial Sciences" },
      summary: { ar: "برنامج تأهيلي متكامل لإعداد المرشحين لشغل الوظائف القضائية ووظائف النيابة العامة.", en: "A comprehensive programme preparing candidates for judicial and prosecution posts." },
      objectives: [
        { ar: "إكساب المرشحين المعارف القانونية والقضائية المتخصصة.", en: "Give candidates specialist legal and judicial knowledge." },
        { ar: "تنمية مهارات إدارة الجلسات وتسبيب الأحكام.", en: "Develop hearing management and reasoning of judgments." },
        { ar: "ترسيخ قيم الاستقلال والحياد وأخلاقيات العمل القضائي.", en: "Instil independence, impartiality and judicial ethics." }
      ],
      axes: [
        { ar: "فقه المرافعات المدنية والتجارية", en: "Civil & commercial procedure" },
        { ar: "الإجراءات الجنائية وحقوق الدفاع", en: "Criminal procedure & defence rights" },
        { ar: "صياغة الأحكام والقرارات القضائية", en: "Drafting judgments & decisions" },
        { ar: "التطبيق العملي في المحاكم", en: "Court practicum" }
      ],
      duration: { ar: "9 أشهر (720 ساعة تدريبية)", en: "9 months (720 training hours)" },
      hours: 720,
      start: "2027-01-17", end: "2027-09-30",
      conditions: [
        { ar: "أن يكون المتقدم بحريني الجنسية.", en: "Applicant must be a Bahraini national." },
        { ar: "الحصول على درجة البكالوريوس في الحقوق بتقدير جيد جداً على الأقل.", en: "LLB with a minimum grade of Very Good." },
        { ar: "اجتياز الاختبار التحريري والمقابلة الشخصية.", en: "Pass the written exam and personal interview." },
        { ar: "الترشيح من المجلس الأعلى للقضاء أو النيابة العامة.", en: "Nomination by the Supreme Judicial Council or Public Prosecution." }
      ],
      fee: 0, seats: 30, seatsLeft: 6, location: { ar: "مقر المعهد – المنامة", en: "Institute HQ – Manama" }
    },
    {
      id: "P-2702", code: "LW-210", type: "diploma", audience: ["lawyers", "trainees"], mode: "blended",
      title: { ar: "دبلوم الدراسات القانونية التطبيقية للمحامين", en: "Applied Legal Studies Diploma for Lawyers" },
      summary: { ar: "دبلوم مهني يطوّر مهارات الترافع والصياغة وإدارة القضايا لدى المحامين.", en: "A professional diploma developing advocacy, drafting and case-management skills." },
      objectives: [
        { ar: "رفع كفاءة الترافع الشفهي والمكتوب.", en: "Improve oral and written advocacy." },
        { ar: "إتقان صياغة اللوائح والمذكرات والعقود.", en: "Master drafting of pleadings, memoranda and contracts." },
        { ar: "التعرف على منظومة التقاضي الإلكتروني في المحاكم البحرينية.", en: "Understand e-litigation in Bahraini courts." }
      ],
      axes: [
        { ar: "فن الترافع أمام المحاكم", en: "Courtroom advocacy" },
        { ar: "صياغة العقود التجارية", en: "Commercial contract drafting" },
        { ar: "التقاضي الإلكتروني", en: "Electronic litigation" },
        { ar: "أخلاقيات مهنة المحاماة", en: "Legal professional ethics" }
      ],
      duration: { ar: "6 أشهر (180 ساعة)", en: "6 months (180 hours)" },
      hours: 180,
      start: "2027-02-07", end: "2027-07-29",
      conditions: [
        { ar: "القيد في جدول المحامين المشتغلين أو المتدربين.", en: "Registered as a practising or trainee lawyer." },
        { ar: "إرفاق صورة بطاقة القيد والهوية الذكية.", en: "Attach bar registration card and smart ID." }
      ],
      fee: 650, seats: 40, seatsLeft: 14, location: { ar: "مقر المعهد + منصة التعلم عن بُعد", en: "Institute HQ + online platform" }
    },
    {
      id: "P-2703", code: "JT-305", type: "workshop", audience: ["judges", "prosecution"], mode: "onsite",
      title: { ar: "مهارات تسبيب الأحكام القضائية", en: "Reasoning of Judicial Decisions" },
      summary: { ar: "ورشة متقدمة حول بناء الحكم القضائي وتسبيبه وفق مبادئ محكمة التمييز.", en: "An advanced workshop on structuring and reasoning judgments in line with Court of Cassation principles." },
      objectives: [
        { ar: "تحليل نماذج من أحكام محكمة التمييز.", en: "Analyse Court of Cassation rulings." },
        { ar: "تجنب أوجه القصور الشائعة في التسبيب.", en: "Avoid common reasoning defects." }
      ],
      axes: [
        { ar: "عناصر الحكم القضائي", en: "Elements of a judgment" },
        { ar: "التسبيب الواقعي والقانوني", en: "Factual & legal reasoning" },
        { ar: "تطبيقات عملية", en: "Practical exercises" }
      ],
      duration: { ar: "3 أيام (15 ساعة)", en: "3 days (15 hours)" },
      hours: 15,
      start: "2027-03-14", end: "2027-03-16",
      conditions: [{ ar: "ترشيح من المجلس الأعلى للقضاء أو النيابة العامة.", en: "Nomination by the SJC or Public Prosecution." }],
      fee: 0, seats: 25, seatsLeft: 9, location: { ar: "قاعة المحاكاة القضائية", en: "Moot court hall" }
    },
    {
      id: "P-2704", code: "LE-120", type: "program", audience: ["officers", "government"], mode: "onsite",
      title: { ar: "إجراءات الضبط القضائي والتحقيق الأولي", en: "Judicial Law-Enforcement & Preliminary Investigation" },
      summary: { ar: "برنامج يعرّف مأموري الضبط القضائي بصلاحياتهم وضمانات المتهم وإجراءات تحرير المحاضر.", en: "Introduces law-enforcement officers to their powers, suspects' safeguards and report writing." },
      objectives: [
        { ar: "التعريف بحدود سلطات مأمور الضبط القضائي.", en: "Clarify the limits of officers' powers." },
        { ar: "إتقان تحرير محاضر جمع الاستدلالات.", en: "Master writing evidence-gathering reports." },
        { ar: "احترام ضمانات حقوق الإنسان أثناء الإجراءات.", en: "Respect human-rights safeguards during procedures." }
      ],
      axes: [
        { ar: "قانون الإجراءات الجنائية البحريني", en: "Bahrain Criminal Procedure Law" },
        { ar: "القبض والتفتيش والضبط", en: "Arrest, search and seizure" },
        { ar: "تحرير المحاضر", en: "Report writing" }
      ],
      duration: { ar: "5 أيام (25 ساعة)", en: "5 days (25 hours)" },
      hours: 25,
      start: "2027-04-11", end: "2027-04-15",
      conditions: [{ ar: "ترشيح مؤسسي من جهة العمل الحكومية.", en: "Institutional nomination by the employing government body." }],
      fee: 120, seats: 35, seatsLeft: 20, location: { ar: "مقر المعهد – المنامة", en: "Institute HQ – Manama" }
    },
    {
      id: "P-2705", code: "AD-140", type: "program", audience: ["lawyers", "government", "public"], mode: "blended",
      title: { ar: "الوساطة والتسوية الودية للمنازعات", en: "Mediation & Amicable Dispute Settlement" },
      summary: { ar: "برنامج معتمد يؤهل المشاركين لإدارة جلسات الوساطة وفق التشريعات البحرينية.", en: "An accredited programme preparing participants to run mediation sessions under Bahraini law." },
      objectives: [
        { ar: "فهم الإطار القانوني للوساطة في البحرين.", en: "Understand Bahrain's legal framework for mediation." },
        { ar: "اكتساب مهارات التفاوض وإدارة النزاع.", en: "Gain negotiation and conflict-management skills." }
      ],
      axes: [
        { ar: "مبادئ الوساطة", en: "Mediation principles" },
        { ar: "مهارات التفاوض", en: "Negotiation skills" },
        { ar: "محاكاة جلسات الوساطة", en: "Mediation simulations" }
      ],
      duration: { ar: "4 أيام (20 ساعة)", en: "4 days (20 hours)" },
      hours: 20,
      start: "2027-05-09", end: "2027-05-12",
      conditions: [{ ar: "مؤهل جامعي في القانون أو خبرة مهنية ذات صلة.", en: "Law degree or relevant professional experience." }],
      fee: 150, seats: 30, seatsLeft: 11, location: { ar: "مقر المعهد + عن بُعد", en: "Institute HQ + online" }
    },
    {
      id: "P-2706", code: "LG-220", type: "program", audience: ["government"], mode: "onsite",
      title: { ar: "أساسيات الصياغة التشريعية", en: "Fundamentals of Legislative Drafting" },
      summary: { ar: "يعرّف موظفي الجهات الحكومية بأصول صياغة القوانين واللوائح والقرارات.", en: "Teaches government staff how to draft laws, regulations and decisions." },
      objectives: [
        { ar: "إتقان قواعد الصياغة التشريعية السليمة.", en: "Master sound legislative drafting rules." },
        { ar: "تجنب التعارض والغموض في النصوص.", en: "Avoid conflict and ambiguity in texts." }
      ],
      axes: [
        { ar: "هيكل التشريع", en: "Structure of legislation" },
        { ar: "لغة النص القانوني", en: "Language of legal texts" },
        { ar: "مراجعة مشروعات اللوائح", en: "Reviewing draft regulations" }
      ],
      duration: { ar: "5 أيام (25 ساعة)", en: "5 days (25 hours)" },
      hours: 25,
      start: "2027-06-06", end: "2027-06-10",
      conditions: [{ ar: "موظف في جهة حكومية ويعمل في الشؤون القانونية.", en: "Government employee working in legal affairs." }],
      fee: 180, seats: 30, seatsLeft: 17, location: { ar: "مقر المعهد – المنامة", en: "Institute HQ – Manama" }
    },
    {
      id: "P-2707", code: "CY-310", type: "workshop", audience: ["prosecution", "officers", "judges"], mode: "onsite",
      title: { ar: "الجرائم الإلكترونية والأدلة الرقمية", en: "Cybercrime & Digital Evidence" },
      summary: { ar: "ورشة تخصصية في التعامل مع الدليل الرقمي وإثبات الجرائم المعلوماتية.", en: "A specialist workshop on handling digital evidence and proving cybercrime." },
      objectives: [
        { ar: "فهم أنواع الجرائم المعلوماتية في التشريع البحريني.", en: "Understand cybercrime types under Bahraini law." },
        { ar: "التعرف على سلسلة حفظ الدليل الرقمي.", en: "Learn the digital-evidence chain of custody." }
      ],
      axes: [
        { ar: "قانون جرائم تقنية المعلومات", en: "IT Crimes Law" },
        { ar: "الأدلة الجنائية الرقمية", en: "Digital forensics" },
        { ar: "دراسات حالة", en: "Case studies" }
      ],
      duration: { ar: "3 أيام (15 ساعة)", en: "3 days (15 hours)" },
      hours: 15,
      start: "2027-09-19", end: "2027-09-21",
      conditions: [{ ar: "ترشيح مؤسسي.", en: "Institutional nomination." }],
      fee: 0, seats: 25, seatsLeft: 12, location: { ar: "مختبر التدريب الرقمي", en: "Digital training lab" }
    },
    {
      id: "P-2708", code: "EX-010", type: "exam", audience: ["trainees"], mode: "onsite",
      title: { ar: "اختبار القيد في جدول المحامين المشتغلين", en: "Bar Admission Exam (Practising Lawyers Roll)" },
      summary: { ar: "اختبار تحريري للمحامين المتدربين المستوفين لمدة التدريب المقررة.", en: "A written exam for trainee lawyers who completed the required training period." },
      objectives: [
        { ar: "قياس جاهزية المتدرب لممارسة المهنة.", en: "Assess readiness to practise." }
      ],
      axes: [
        { ar: "القانون المدني والتجاري", en: "Civil & commercial law" },
        { ar: "قانون المرافعات", en: "Procedure law" },
        { ar: "قانون العقوبات والإجراءات الجنائية", en: "Criminal law & procedure" },
        { ar: "قانون المحاماة وآدابها", en: "Advocates law & ethics" }
      ],
      duration: { ar: "يوم واحد (3 ساعات)", en: "One day (3 hours)" },
      hours: 3,
      start: "2027-03-28", end: "2027-03-28",
      conditions: [
        { ar: "إتمام مدة التدريب المقررة قانوناً.", en: "Completion of the statutory training period." },
        { ar: "إرفاق شهادة إتمام التدريب من المكتب المشرف.", en: "Attach training completion letter from the supervising firm." }
      ],
      fee: 50, seats: 120, seatsLeft: 48, location: { ar: "قاعة الاختبارات – مقر المعهد", en: "Exam hall – Institute HQ" }
    },
    {
      id: "P-2709", code: "AW-001", type: "awareness", audience: ["public"], mode: "online",
      title: { ar: "اعرف حقوقك: عقد العمل في القطاع الأهلي", en: "Know Your Rights: Private-Sector Employment Contracts" },
      summary: { ar: "محاضرة توعوية مفتوحة للجمهور حول حقوق العامل وصاحب العمل.", en: "An open awareness lecture on employee and employer rights." },
      objectives: [
        { ar: "تبسيط أحكام قانون العمل للجمهور.", en: "Explain labour-law provisions in plain language." }
      ],
      axes: [
        { ar: "إبرام العقد وإنهاؤه", en: "Concluding and ending a contract" },
        { ar: "الإجازات ومكافأة نهاية الخدمة", en: "Leave and end-of-service benefits" }
      ],
      duration: { ar: "ساعتان", en: "2 hours" },
      hours: 2,
      start: "2027-01-26", end: "2027-01-26",
      conditions: [{ ar: "مفتوحة للجميع دون شروط.", en: "Open to everyone." }],
      fee: 0, seats: 500, seatsLeft: 312, location: { ar: "بث مباشر عبر منصة المعهد", en: "Live stream on the Institute platform" }
    },
    {
      id: "P-2710", code: "TR-150", type: "program", audience: ["trainees"], mode: "blended",
      title: { ar: "برنامج تأهيل المحامين المتدربين", en: "Trainee Lawyers Qualification Programme" },
      summary: { ar: "برنامج إلزامي يغطي المهارات الأساسية لممارسة المحاماة قبل اختبار القيد.", en: "A mandatory programme covering core advocacy skills before the bar exam." },
      objectives: [
        { ar: "تأسيس المعرفة الإجرائية للمتدرب.", en: "Build trainees' procedural knowledge." },
        { ar: "التهيئة لاختبار القيد.", en: "Prepare for the bar exam." }
      ],
      axes: [
        { ar: "إجراءات رفع الدعوى", en: "Filing proceedings" },
        { ar: "التنفيذ القضائي", en: "Enforcement of judgments" },
        { ar: "الصياغة القانونية", en: "Legal drafting" }
      ],
      duration: { ar: "12 أسبوعاً (96 ساعة)", en: "12 weeks (96 hours)" },
      hours: 96,
      start: "2027-10-03", end: "2027-12-23",
      conditions: [{ ar: "القيد في جدول المحامين المتدربين.", en: "Registered on the trainee lawyers roll." }],
      fee: 300, seats: 60, seatsLeft: 33, location: { ar: "مقر المعهد + عن بُعد", en: "Institute HQ + online" }
    },
    {
      id: "P-2711", code: "AR-260", type: "workshop", audience: ["lawyers", "judges"], mode: "onsite",
      title: { ar: "التحكيم التجاري الدولي", en: "International Commercial Arbitration" },
      summary: { ar: "ورشة حول إجراءات التحكيم وتنفيذ أحكام التحكيم الأجنبية في البحرين.", en: "Arbitration procedure and enforcement of foreign awards in Bahrain." },
      objectives: [
        { ar: "الإلمام بقواعد التحكيم الدولية.", en: "Know international arbitration rules." },
        { ar: "فهم إجراءات الاعتراف بالأحكام الأجنبية وتنفيذها.", en: "Understand recognition and enforcement of foreign awards." }
      ],
      axes: [
        { ar: "اتفاق التحكيم", en: "Arbitration agreement" },
        { ar: "إدارة الإجراءات", en: "Managing proceedings" },
        { ar: "تنفيذ الأحكام", en: "Enforcing awards" }
      ],
      duration: { ar: "4 أيام (20 ساعة)", en: "4 days (20 hours)" },
      hours: 20,
      start: "2027-11-07", end: "2027-11-10",
      conditions: [{ ar: "خبرة مهنية لا تقل عن 3 سنوات.", en: "At least 3 years of professional experience." }],
      fee: 250, seats: 30, seatsLeft: 22, location: { ar: "مقر المعهد – المنامة", en: "Institute HQ – Manama" }
    },
    {
      id: "P-2712", code: "AW-014", type: "awareness", audience: ["public", "lawyers", "judges"], mode: "blended",
      title: { ar: "ندوة: الذكاء الاصطناعي ومستقبل العدالة", en: "Seminar: Artificial Intelligence and the Future of Justice" },
      summary: { ar: "ندوة عامة يشارك فيها خبراء قضائيون وتقنيون حول توظيف الذكاء الاصطناعي في المحاكم.", en: "A public seminar with judicial and tech experts on AI in the courts." },
      objectives: [
        { ar: "استشراف أثر الذكاء الاصطناعي على العمل القضائي.", en: "Explore AI's impact on judicial work." }
      ],
      axes: [
        { ar: "التقاضي الرقمي", en: "Digital litigation" },
        { ar: "الضمانات الأخلاقية والقانونية", en: "Ethical and legal safeguards" }
      ],
      duration: { ar: "يوم واحد (4 ساعات)", en: "One day (4 hours)" },
      hours: 4,
      start: "2027-02-23", end: "2027-02-23",
      conditions: [{ ar: "التسجيل المسبق مطلوب.", en: "Prior registration required." }],
      fee: 0, seats: 250, seatsLeft: 97, location: { ar: "مركز المؤتمرات + بث مباشر", en: "Conference centre + live stream" }
    }
  ],

  /* ---------- الإصدارات والمكتبة الرقمية ---------- */
  pubTypes: {
    journal: { ar: "مجلة علمية", en: "Journal" },
    research:{ ar: "بحث", en: "Research" },
    guide:   { ar: "دليل", en: "Guide" },
    book:    { ar: "كتاب", en: "Book" },
    report:  { ar: "تقرير", en: "Report" }
  },
  publications: [
    { id: "B-01", type: "journal", year: 2026, pages: 214, color: "#8C1D2C",
      title: { ar: "مجلة المعهد للدراسات القضائية – العدد 18", en: "Institute Journal of Judicial Studies – Issue 18" },
      author: { ar: "هيئة التحرير", en: "Editorial board" },
      abstract: { ar: "يتضمن العدد دراسات محكّمة حول التقاضي الإلكتروني، وضمانات المحاكمة العادلة، وتطبيقات قانون الإفلاس الجديد.", en: "Peer-reviewed studies on e-litigation, fair-trial guarantees and the new insolvency law." } },
    { id: "B-02", type: "guide", year: 2026, pages: 64, color: "#5A4A2F",
      title: { ar: "الدليل الإرشادي لإجراءات التقاضي المدني", en: "Guide to Civil Litigation Procedures" },
      author: { ar: "إدارة البرامج القانونية", en: "Legal Programmes Directorate" },
      abstract: { ar: "دليل مبسّط يشرح مراحل الدعوى المدنية من القيد حتى التنفيذ مع نماذج استرشادية.", en: "A plain guide to the civil case lifecycle from filing to enforcement, with sample forms." } },
    { id: "B-03", type: "research", year: 2026, pages: 48, color: "#2F3A4A",
      title: { ar: "التحكيم الإلكتروني: الإطار القانوني والتحديات العملية", en: "E-Arbitration: Legal Framework and Practical Challenges" },
      author: { ar: "د. فاطمة عيسى الدوسري", en: "Dr. Fatima Isa Al-Dosari" },
      abstract: { ar: "بحث يناقش مدى صلاحية الإجراءات الإلكترونية في التحكيم ومدى حجيتها أمام القضاء البحريني.", en: "Examines the validity of electronic arbitration procedures before Bahraini courts." } },
    { id: "B-04", type: "guide", year: 2025, pages: 40, color: "#8C1D2C",
      title: { ar: "دليل حقوق المتهم في مرحلة الاستدلال والتحقيق", en: "Guide to Suspects' Rights in Investigation" },
      author: { ar: "إدارة التأهيل والتدريب القضائي", en: "Judicial Training Directorate" },
      abstract: { ar: "يعرض الضمانات الدستورية والقانونية المقررة للمتهم ودور مأمور الضبط في احترامها.", en: "Sets out the constitutional and legal safeguards for suspects and officers' duties." } },
    { id: "B-05", type: "book", year: 2025, pages: 386, color: "#3B3F44",
      title: { ar: "شرح قانون الإجراءات الجنائية البحريني – الجزء الأول", en: "Commentary on the Bahraini Criminal Procedure Law – Part I" },
      author: { ar: "د. يوسف إبراهيم المطوع", en: "Dr. Yousif Ibrahim Al-Mutawa" },
      abstract: { ar: "شرح منهجي لأحكام الدعوى الجنائية ومرحلة جمع الاستدلالات مع أحدث المبادئ القضائية.", en: "A systematic commentary on criminal proceedings and evidence gathering with recent case law." } },
    { id: "B-06", type: "guide", year: 2026, pages: 28, color: "#7A6A3A",
      title: { ar: "سلسلة الثقافة القانونية: عقد الإيجار وحقوق المستأجر", en: "Legal Awareness Series: Leases and Tenants' Rights" },
      author: { ar: "إدارة البرامج القانونية والتوعية", en: "Legal Awareness Directorate" },
      abstract: { ar: "كتيّب توعوي للجمهور يوضح حقوق والتزامات المؤجر والمستأجر وفق قانون الإيجارات.", en: "A public booklet on landlord and tenant rights under the Leases Law." } },
    { id: "B-07", type: "report", year: 2026, pages: 72, color: "#4A2F35",
      title: { ar: "التقرير السنوي للمعهد 2025", en: "Institute Annual Report 2025" },
      author: { ar: "مكتب الجودة والاعتماد", en: "Quality & Accreditation Office" },
      abstract: { ar: "حصيلة البرامج والمؤشرات والإنجازات خلال عام 2025.", en: "Programmes, indicators and achievements in 2025." } },
    { id: "B-08", type: "research", year: 2025, pages: 36, color: "#2F4A44",
      title: { ar: "العدالة الناجزة وأثر التقاضي عن بُعد على سرعة الفصل", en: "Speedy Justice: The Effect of Remote Hearings on Case Duration" },
      author: { ar: "أ. حسن علي الشهابي", en: "Hasan Ali Al-Shehabi" },
      abstract: { ar: "دراسة إحصائية مقارنة لمتوسط مدة الفصل في القضايا قبل وبعد تطبيق الجلسات المرئية.", en: "A comparative statistical study of case durations before and after video hearings." } }
  ],

  /* ---------- الأخبار والفعاليات ---------- */
  news: [
    { id: "N-01", date: "2026-11-30", kind: "news", img: "ceremony",
      title: { ar: "تخريج الدفعة السادسة من الدبلوم العالي في العلوم القضائية", en: "Sixth cohort graduates from the Higher Diploma in Judicial Sciences" },
      body: { ar: "احتفل المعهد بتخريج 28 من المرشحين للعمل القضائي بعد إتمامهم 720 ساعة تدريبية نظرية وعملية.", en: "The Institute celebrated 28 judicial candidates completing 720 hours of theory and practice." } },
    { id: "N-02", date: "2026-11-18", kind: "news", img: "mou",
      title: { ar: "مذكرة تفاهم مع جامعة بحرينية لتطوير البحث القانوني", en: "MoU with a Bahraini university to advance legal research" },
      body: { ar: "تهدف المذكرة إلى تبادل الخبرات وإصدار أبحاث مشتركة وإتاحة المكتبة الرقمية لطلبة الحقوق.", en: "The MoU covers expertise exchange, joint research and digital-library access for law students." } },
    { id: "N-03", date: "2026-12-15", kind: "event", img: "lecture",
      title: { ar: "محاضرة عامة: حماية المستهلك في التجارة الإلكترونية", en: "Public lecture: Consumer protection in e-commerce" },
      body: { ar: "محاضرة مفتوحة للجمهور تُعقد حضورياً وعن بُعد، والتسجيل متاح عبر البوابة.", en: "An open lecture held on-site and online; registration is open on the portal." } },
    { id: "N-04", date: "2026-11-05", kind: "news", img: "digital",
      title: { ar: "إطلاق خدمة الدفع الإلكتروني لرسوم البرامج والاختبارات", en: "Online payment launched for programme and exam fees" },
      body: { ar: "أصبح بإمكان المستفيدين سداد الرسوم عبر بنفت وبطاقات الدفع واستلام إيصال رقمي فوري.", en: "Beneficiaries can now pay via BENEFIT and payment cards and receive an instant digital receipt." } },
    { id: "N-05", date: "2027-01-26", kind: "event", img: "lecture",
      title: { ar: "اعرف حقوقك: عقد العمل في القطاع الأهلي", en: "Know your rights: private-sector employment contracts" },
      body: { ar: "أولى محاضرات سلسلة الثقافة القانونية لعام 2027، بث مباشر مجاني.", en: "The first legal-awareness lecture of 2027, streamed free of charge." } },
    { id: "N-06", date: "2026-10-22", kind: "news", img: "ceremony",
      title: { ar: "المعهد يحصل على اعتماد دولي لبرامجه التدريبية", en: "Institute's programmes receive international accreditation" },
      body: { ar: "حصل المعهد على اعتماد جودة التدريب من جهة دولية مستقلة لمدة أربع سنوات.", en: "An independent international body accredited the Institute's training quality for four years." } }
  ],

  /* ---------- الخدمات الإلكترونية ---------- */
  services: [
    { id: "register", icon: "edit", route: "register", t: { ar: "التسجيل والترشح للبرامج", en: "Register for programmes" }, d: { ar: "تقديم فردي أو ترشيح مؤسسي مع إرفاق المستندات.", en: "Individual applications or institutional nominations with documents." } },
    { id: "pay", icon: "card", route: "payment", t: { ar: "سداد الرسوم إلكترونياً", en: "Pay fees online" }, d: { ar: "سداد رسوم البرامج والاختبارات عبر بنفت وسداد.", en: "Pay programme and exam fees via BENEFIT and Sadad." } },
    { id: "track", icon: "list", route: "requests", t: { ar: "متابعة طلباتي", en: "Track my requests" }, d: { ar: "حالة الطلبات والإشعارات في لوحة واحدة.", en: "Request status and notifications in one place." } },
    { id: "certs", icon: "award", route: "services", anchor: "certs", t: { ar: "الشهادات والإفادات", en: "Certificates & letters" }, d: { ar: "تحميل شهادات الحضور وإفادات المشاركة.", en: "Download attendance certificates and letters." } },
    { id: "plan", icon: "calendar", route: "programs", t: { ar: "الخطة التدريبية السنوية", en: "Annual training plan" }, d: { ar: "تقويم البرامج لعام 2027 قابل للفلترة.", en: "Filterable calendar of 2027 programmes." } },
    { id: "verify", icon: "shield", route: "services", anchor: "verify", t: { ar: "التحقق من الشهادات", en: "Verify a certificate" }, d: { ar: "تحقق فوري من صحة شهادة صادرة عن المعهد.", en: "Instantly check a certificate issued by the Institute." } },
    { id: "library", icon: "book", route: "library", t: { ar: "المكتبة الرقمية", en: "Digital library" }, d: { ar: "الإصدارات والأبحاث والأدلة القانونية.", en: "Publications, research and legal guides." } },
    { id: "inquiry", icon: "help", route: "services", anchor: "inquiry", t: { ar: "الاستعلام والدعم 24/7", en: "Inquiries & 24/7 support" }, d: { ar: "استعلام عن طلب دون تسجيل دخول، ومساعد رقمي.", en: "Look up a request without signing in, plus a digital assistant." } }
  ],

  /* ---------- الأسئلة الشائعة (يستخدمها المساعد الرقمي أيضاً) ---------- */
  faqs: [
    { k: ["تسجيل","ترشح","register","apply","تقديم"], q: { ar: "كيف أسجل في برنامج تدريبي؟", en: "How do I register for a programme?" }, a: { ar: "سجّل الدخول بالمفتاح الإلكتروني eKey، ثم اختر البرنامج من الخطة السنوية واضغط «سجّل الآن»، أو افتح خدمة «التسجيل والترشح». ستصلك رسالة بالرقم المرجعي فور الإرسال.", en: "Sign in with eKey, pick a programme from the annual plan and press “Register now”, or open the “Register” service. You get a reference number as soon as you submit." } },
    { k: ["مؤسسي","جهة","ترشيح","nomination","institution"], q: { ar: "هل يمكن لجهة العمل ترشيح أكثر من موظف؟", en: "Can an employer nominate several staff?" }, a: { ar: "نعم. اختر «ترشيح مؤسسي» في نموذج التسجيل وأضف بيانات المرشحين وأرفق خطاب الترشيح الرسمي.", en: "Yes. Choose “Institutional nomination” on the form, add the nominees and attach the official letter." } },
    { k: ["دفع","سداد","رسوم","بنفت","pay","fee","benefit","sadad"], q: { ar: "ما وسائل سداد الرسوم المتاحة؟", en: "How can I pay fees?" }, a: { ar: "BenefitPay، وبطاقة الخصم عبر بوابة بنفت، والبطاقات الائتمانية، وخدمة سداد للمدفوعات. يصدر إيصال رقمي فوراً بعد السداد.", en: "BenefitPay, debit cards via the BENEFIT gateway, credit cards, and Sadad. A digital receipt is issued instantly." } },
    { k: ["استرداد","إلغاء","refund","cancel"], q: { ar: "هل يمكن استرداد الرسوم؟", en: "Can fees be refunded?" }, a: { ar: "تسترد الرسوم كاملة إذا أُلغي الطلب قبل بدء البرنامج بسبعة أيام عمل على الأقل، أو إذا ألغى المعهد البرنامج.", en: "Fees are refunded in full if you cancel at least seven working days before the start, or if the Institute cancels the programme." } },
    { k: ["شهادة","إفادة","certificate","letter"], q: { ar: "متى تصدر شهادة الحضور؟", en: "When is the certificate issued?" }, a: { ar: "تصدر إلكترونياً خلال ثلاثة أيام عمل من انتهاء البرنامج بشرط حضور 80٪ من الساعات، ويمكن تحميلها من «الشهادات والإفادات».", en: "Within three working days after the programme ends, provided you attended 80% of hours. Download it from “Certificates & letters”." } },
    { k: ["حالة","طلب","متابعة","status","track"], q: { ar: "كيف أتابع حالة طلبي؟", en: "How do I track my request?" }, a: { ar: "من لوحة «طلباتي» بعد تسجيل الدخول، أو بإدخال الرقم المرجعي ورقمك الشخصي في خدمة الاستعلام دون تسجيل دخول.", en: "From “My requests” after signing in, or by entering the reference and CPR number in the inquiry service." } },
    { k: ["ساعات","دوام","تواصل","hours","contact"], q: { ar: "ما ساعات العمل وكيف أتواصل مع المعهد؟", en: "What are the opening hours?" }, a: { ar: "الأحد إلى الخميس من 7:30 صباحاً حتى 2:30 ظهراً. أما الخدمات الإلكترونية فمتاحة على مدار الساعة.", en: "Sunday to Thursday, 7:30 AM to 2:30 PM. Online services are available 24/7." } }
  ],

  /* ---------- مستخدم تجريبي (محاكاة المفتاح الإلكتروني eKey 2.0) ---------- */
  demoUser: {
    cpr: "900512345",
    name: { ar: "مريم خالد المناعي", en: "Maryam Khalid Al-Mannai" },
    email: "maryam.example@mail.example",
    mobile: "36001234",
    employer: { ar: "مكتب محاماة خاص", en: "Private law firm" },
    role: "lawyers"
  },

  /* ---------- طلبات مسبقة للمستخدم التجريبي ---------- */
  seedRequests: [
    { ref: "JSLI-2026-004417", programId: "P-2705", kind: "individual", status: "completed", created: "2026-05-02T09:14:00", fee: 150, paid: true, receipt: "RCPT-2026-118204", cert: "CERT-2026-04417",
      history: [
        { s: "review", at: "2026-05-02T09:14:00" }, { s: "accepted", at: "2026-05-04T11:20:00" }, { s: "pending_payment", at: "2026-05-04T11:20:00" }, { s: "completed", at: "2026-05-04T18:42:00" }
      ] },
    { ref: "JSLI-2026-005128", programId: "P-2702", kind: "individual", status: "pending_payment", created: "2026-11-24T10:05:00", fee: 650, paid: false,
      history: [ { s: "review", at: "2026-11-24T10:05:00" }, { s: "accepted", at: "2026-11-27T08:40:00" }, { s: "pending_payment", at: "2026-11-27T08:40:00" } ] },
    { ref: "JSLI-2026-005301", programId: "P-2712", kind: "individual", status: "review", created: "2026-12-01T16:30:00", fee: 0, paid: false,
      history: [ { s: "review", at: "2026-12-01T16:30:00" } ] }
  ],

  seedNotifications: [
    { id: "n3", at: "2026-12-01T16:31:00", read: false, t: { ar: "تم استلام طلبك JSLI-2026-005301 وهو الآن قيد المراجعة.", en: "Request JSLI-2026-005301 received and under review." } },
    { id: "n2", at: "2026-11-27T08:41:00", read: false, t: { ar: "تم قبول طلبك JSLI-2026-005128. يرجى سداد الرسوم (650.000 د.ب) لتأكيد المقعد.", en: "Request JSLI-2026-005128 accepted. Please pay BHD 650.000 to confirm your seat." } },
    { id: "n1", at: "2026-05-07T09:00:00", read: true, t: { ar: "شهادتك CERT-2026-04417 جاهزة للتحميل.", en: "Your certificate CERT-2026-04417 is ready to download." } }
  ],

  /* سجل شهادات صادرة — للتحقق العام من صحة الشهادات */
  certificates: [
    { no: "CERT-2026-04417", holder: { ar: "مريم خالد المناعي", en: "Maryam Khalid Al-Mannai" }, programId: "P-2705", issued: "2026-05-15", hours: 20 },
    { no: "CERT-2026-03980", holder: { ar: "عبدالرحمن جاسم البنعلي", en: "Abdulrahman Jasim Al-Binali" }, programId: "P-2704", issued: "2026-04-20", hours: 25 },
    { no: "CERT-2025-11202", holder: { ar: "نوف أحمد الزياني", en: "Nouf Ahmed Al-Zayani" }, programId: "P-2706", issued: "2025-06-12", hours: 25 }
  ]
};
