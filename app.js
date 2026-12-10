'use strict';

// Published preferences. Every screening threshold lives here.
const PREFS = {
  down: { low: 300000, high: 500000, max: 750000 },
  fixedMonthly: { high: 35000, max: 45000 },
  stepped: { startMin: 15000, startHigh: 25000, peakHigh: 45000, peakMax: 50000 },
  growth: { min: 5, max: 15 },
  years: { min: 12, max: 15 },
  area: { min: 120, max: 150 },
  deliveryMonths: 60,
  downFlexUntil: '2027-06-01', // ask whether down payments due before this can be deferred; ignored once passed
  npvRate: 0.12,
  tolerance: 1,
};

const I18N = {
  ar: {
    title: 'فحص عرض الشقة', brand: 'فحص العرض', tag: 'أداة مقارنة عروض الشقق · مصر', langSwitch: 'English',
    eyebrow: 'طريقة أوضح للمقارنة', heroTitle: 'يلا نشوف<br><em>العرض ده يناسبك؟</em>',
    lead: 'دخّل العرض زي ما اتقالك بالظبط. هنرسملك جدول الدفع ونوضّحلك إيه اللي محتاج تبص عليه كويس.',
    noteTitle: 'قبل ما تبدأ', noteBody: 'خلّي جدول الدفع بتاع المطوّر قدامك. الأرقام التقريبية بتفيد، بس التواريخ والمبالغ المؤكدة هي اللي بتخلّي النتيجة ليها معنى.',
    guideEyebrow: 'دليل الاستخدام', guideTitle: 'إزاي تستخدمها؟', guideIntro: 'خمس دقايق وجدول الدفع قدامك. دوس هنا تفتح أو تقفل الشرح.',
    step1: '<strong>الشقة.</strong> اكتب اسم المشروع والمنطقة والمساحة وإجمالي سعر العقد زي ما اتقالك بالظبط.',
    step2: '<strong>المقدّم.</strong> اكتب إجمالي المقدّم، وبعدين دوس «+ تقسيمة» لكل دفعة بتاريخها. مجموع الدفعات لازم يساوي الإجمالي.',
    step3: '<strong>الأقساط.</strong> اختار نوع النظام: <em>ثابت</em> (نفس المبلغ كل شهر أو كل 3 شهور)، <em>متدرّج</em> (بيزيد نسبة كل سنة لحد سقف)، أو <em>مخصّص</em> (مبلغ شهري لكل سنة). واكتب تاريخ أول قسط.',
    step4: '<strong>دفعات زيادة.</strong> أي دفعة سنوية أو دفعة كبيرة جوّه السعر حطّها في «دفعات سنوية أو كبيرة» بتاريخها.',
    step5: '<strong>مصاريف برّه السعر.</strong> الصيانة (الوديعة) والتشطيب والرسوم. اكتب 0 بس لو متأكد إن مفيش، ولو مش عارف سيبها فاضية.',
    step6: '<strong>راجع.</strong> دوس «راجع العرض». بصّ على «فرق الجدول»: لو مش صفر يبقى فيه دفعة ناقصة أو السعر غلط. وبعدين اقرا «خد بالك من» و«ناقص أو محتاج تأكيد».',
    step7: '<strong>شارك.</strong> زرار «انسخ / شارك الملخّص» بيديك نص تبعته على الواتساب أو أي مكان.',
    verdictsTitle: 'النتيجة معناها إيه؟',
    verdict0Desc: 'كل البيانات موجودة والعرض جوّه المواصفات المفضّلة.',
    verdict1Desc: 'فيه بيانات ناقصة أو حاجة برّه المدى المفضّل شوية.',
    verdict2Desc: 'العرض بيعدّي الحدود المسموحة.',
    termsTitle: 'المصطلحات ببساطة',
    termDiff: 'مجموع كل الدفعات ناقص السعر. المفروض يبقى صفر.',
    termAvg: 'متوسط اللي هتدفعه أقساط كل شهر على طول المدة، من غير المقدّم والدفعات الكبيرة.',
    termPeakName: 'أعلى شهر / أعلى سنة', termPeak: 'أتقل شهر أو سنة هتدفع فيها، بكل الدفعات والمصاريف اللي ليها تاريخ.',
    termNpv: 'كل الدفعات دي تساوي كام بفلوس النهارده لو الفلوس بتكسب 12% في السنة. كل ما تقل يبقى العرض أرخص فعلياً. استخدمها للمقارنة بين العروض.',
    tryExample: 'جرّب بمثال', clearForm: 'امسح الكل',
    s1Title: 'الشقة', s1Desc: 'بيانات الوحدة والسعر المعروض.',
    f_project: 'المشروع', ph_project: 'اسم المشروع', f_developer: 'المطوّر', ph_developer: 'اسم الشركة',
    f_location: 'المنطقة', ph_location: 'مثلاً: التجمع الخامس', f_area: 'المساحة', sqm: 'م²', ph_area: 'المفضّل 120–150',
    f_bedrooms: 'عدد الأوض', f_finishing: 'التشطيب', opt_select: 'اختار', opt_full: 'متشطّبة بالكامل', opt_semi: 'نص تشطيب', opt_core: 'على الطوب', opt_other: 'غير كده',
    f_delivery: 'ميعاد الاستلام', f_price: 'سعر العقد', ph_price: 'إجمالي السعر المعروض', egp: 'ج.م',
    s2Title: 'نظام الدفع', s2Desc: 'كل المبالغ بالجنيه. اكتب القسط الحقيقي اللي في العرض، مش رقم محسوب من السعر.',
    f_down: 'إجمالي المقدّم', f_years: 'مدة التقسيط', yearsUnit: 'سنين', f_start: 'تاريخ أول قسط', f_plan: 'نوع النظام',
    plan_fixed: 'أقساط ثابتة', plan_progressive: 'زيادة سنوية متدرّجة', plan_custom: 'جدول سنوي مخصّص',
    f_frequency: 'كل قد إيه', freq_monthly: 'كل شهر', freq_quarterly: 'كل 3 شهور',
    f_amount: 'قيمة القسط', f_amountProgressive: 'أول قسط شهري', f_growth: 'الزيادة السنوية', f_cap: 'أقصى قسط شهري',
    customHint: 'اكتب القسط الشهري لكل سنة بالترتيب، رقم في كل سطر. كل رقم بيتدفع 12 شهر.', f_customAmounts: 'القسط الشهري لكل سنة',
    downRowsTitle: 'مواعيد المقدّم', downRowsDesc: 'قسّم إجمالي المقدّم على دفعات بتواريخها. متكتبوش تاني في أي حتة.', addSplit: '+ تقسيمة',
    extraRowsTitle: 'دفعات سنوية أو كبيرة', extraRowsDesc: 'كل دفعة جوّه سعر العقد اكتبها لوحدها بتاريخها.', addPayment: '+ دفعة',
    s3Title: 'مصاريف إضافية', s3Desc: 'دي برّه سعر العقد. اكتب صفر بس لو متأكد إن مفيش.',
    f_maintenance: 'إجمالي الصيانة (الوديعة)', f_finishCost: 'تكلفة التشطيب المتوقعة', f_fees: 'رسوم تانية', f_costDate: 'ميعاد دفع التشطيب والرسوم',
    maintRowsTitle: 'مواعيد الصيانة', maintRowsDesc: 'قسّم إجمالي الصيانة على دفعات بتواريخها.',
    rowAmount: 'المبلغ', rowDate: 'ميعاد الدفع', rowRemove: 'امسح الدفعة',
    calculate: 'راجع العرض', privacy: 'البيانات بتفضل على جهازك. مفيش حاجة بتتبعت لأي سيرفر، والحاجة الوحيدة اللي بتتحفظ هي اختيار اللغة. متكتبش بيانات شخصية.',
    resultEyebrow: 'نتيجة المراجعة', emptyTitle: 'أرقامك،<br><em>بصورة أوضح.</em>', emptyDesc: 'كمّل بيانات العرض وبعدين راجع جدول الدفع ومدى مناسبته هنا.',
    reasonsTitle: 'خد بالك من', missingTitle: 'ناقص أو محتاج تأكيد', scheduleTitle: 'الدفع لكل سنة',
    fine: 'دي مراجعة مبدئية، مش موافقة ولا نصيحة مالية. القدرة على الدفع محتاجة مراجعة خاصة لوحدها. القيمة الحالية محسوبة بخصم 12% في السنة من النهارده، وأي دفعة فات ميعادها بتتحسب كأنها النهارده. المصاريف اللي من غير تاريخ مش داخلة في القيمة الحالية ولا أعلى شهر.',
    share: 'انسخ / شارك الملخّص ↗', footer: 'معمولة عشان تتفاوض وانت فاهم.',
    verdict0: 'ممكن تناسب', verdict1: 'محتاج مراجعة', verdict2: 'برّه المواصفات المفضّلة',
    verdictSub: 'على أساس المواصفات المفضّلة والبيانات اللي دخلتها. القرار النهائي محتاج مراجعة خاصة.',
    m_contract: 'إجمالي جدول الدفع', m_diff: 'فرق الجدول', m_avg: 'متوسط القسط الشهري', m_peakM: 'أعلى شهر', m_peakY: 'أعلى سنة',
    m_allIn: 'التكلفة الكلية المعروفة', m_sqm: 'سعر المتر', m_npv: 'القيمة الحالية (12%)',
    incomplete: 'ناقص', partialCosts: '+ مصاريف مش معروفة', partialNpv: 'جزئي: فيه مبالغ من غير تاريخ',
    colYear: 'السنة', colDue: 'المطلوب',
    ev_down: 'دفعة مقدّم', ev_extra: 'دفعة إضافية', ev_maint: 'صيانة', ev_inst: 'قسط', ev_costs: 'تشطيب ورسوم',
    planName_progressive: 'المتدرّجة', planName_custom: 'المخصّصة',
    notProvided: '{f}: مش مكتوب.', badNumber: '{f}: لازم يكون رقم صحيح ومش بالسالب.',
    priceZero: 'سعر العقد لازم يكون أكبر من صفر.', areaZero: 'المساحة لازم تكون أكبر من صفر.',
    termRange: 'مدة التقسيط لازم تكون رقم صحيح من 1 لـ 30 سنة.', rowInvalid: '{type} رقم {i} محتاجة مبلغ وتاريخ صحيح.',
    downMismatch: 'مجموع دفعات المقدّم ({sum}) مش مساوي لإجمالي المقدّم ({total}).',
    maintMismatch: 'مجموع دفعات الصيانة ({sum}) مش مساوي لإجمالي الصيانة ({total}).',
    customInvalid: 'اكتب قسط شهري صحيح لكل سنة من الـ {n} سنين، رقم في كل سطر.',
    amountRequired: 'لازم تكتب قيمة القسط.', progRequired: 'النظام المتدرّج محتاج نسبة الزيادة وأقصى قسط أكبر من صفر.',
    capBelow: 'أول قسط مينفعش يكون أكبر من أقصى قسط.', costDateNeeded: 'محتاج ميعاد التشطيب والرسوم عشان نحسب القيمة الحالية وأعلى شهر.',
    scheduleOver: 'مجموع الدفعات أكبر من السعر المعروض بـ {amt}. اتأكد من الدفعات أو من السعر.',
    scheduleUnder: 'مجموع الدفعات أقل من السعر المعروض بـ {amt}. غالباً فيه دفعة ناقصة، اتأكد.',
    downOut: 'المقدّم أعلى من أقصى حد للعروض الخاصة.', downHigh: 'المقدّم أعلى من المدى المفضّل، محتاج مراجعة كعرض خاص.',
    downLow: 'المقدّم أقل من المدى المفضّل، اتأكد من شروط العرض.', downOk: 'المقدّم في المدى المفضّل.',
    fixedOut: 'القسط الثابت (محسوب شهرياً) أعلى من الحد الأقصى.', fixedHigh: 'القسط الثابت أعلى من المدى المفضّل ومحتاج مراجعة.', fixedOk: 'القسط الثابت في المدى الشهري المفضّل.',
    steppedOut: 'الأقساط {plan} بتعدّي الحد المسموح في البداية أو في الذروة.', steppedReview: 'جدول الأقساط {plan} محتاج مراجعة مقابل المدى المفضّل.', steppedOk: 'الأقساط {plan} في المدى المفضّل في البداية والذروة.',
    growthRange: 'الزيادة السنوية برّه المدى المفضّل (5–15%).', termPref: 'مدة التقسيط برّه المدى المفضّل (12–15 سنة).',
    balloon: 'فيه دفعات سنوية أو كبيرة، محتاجة مراجعة. الدفعات الكبيرة مش مفضّلة.', areaPref: 'المساحة برّه المدى المفضّل (120–150 م²).',
    finishPref: 'المفضّل متشطّبة بالكامل، اتأكد من تكلفة ونطاق التشطيب.', deliveryFar: 'الاستلام بعد أكتر من 5 سنين.',
    locationCheck: 'اتأكد إن المنطقة في شرق القاهرة (المنطقة المفضّلة).', customConfirm: 'اتأكد من الجدول المخصّص وأي حد أقصى في العقد مع المطوّر.',
    downFlex: 'اسأل لو ينفع تأجيل مواعيد المقدّم لحد {date}.',
    noDetails: 'دخّل بيانات العرض عشان نقيّمه.', noConcerns: 'مفيش ملاحظات.', noneMissing: 'مفيش حاجة ناقصة. برضه اتأكد من كل الشروط مع المطوّر.',
    shared: 'الملخّص اتشارك.', copied: 'الملخّص اتنسخ.', copyUnavailable: 'النسخ مش متاح في المتصفح ده.',
    sh_title: 'مراجعة عرض شقة', sh_notProvided: 'مش مكتوب', sh_none: 'مفيش', sh_years: 'سنة', sh_payments: 'الدفعات بتواريخها:',
    sh_footer: 'مراجعة مبدئية بس، محتاجة مراجعة خاصة.', sh_missing: 'ناقص / محتاج تأكيد:', sh_verify: 'اتأكد من كل الشروط.',
    ex_project: 'مشروع تجريبي', ex_developer: 'شركة تجريبية', ex_location: 'التجمع الخامس',
  },
  en: {
    title: 'Apartment Offer Check', brand: 'OFFER / CHECK', tag: 'BROKER TOOL · EGYPT', langSwitch: 'عربي',
    eyebrow: 'A clearer way to compare', heroTitle: 'Let’s find the<br><em>right fit.</em>',
    lead: 'Enter the offer as quoted. We’ll map the payment schedule and highlight what needs a closer look.',
    noteTitle: 'Before you start', noteBody: 'Have the developer’s payment schedule ready. Estimates are useful, but confirmed dates and amounts make the result meaningful.',
    guideEyebrow: 'Guide', guideTitle: 'How to use it', guideIntro: 'Five minutes, with the developer’s payment schedule in front of you. Tap to open or close.',
    step1: '<strong>The apartment.</strong> Fill in the project, location, area and the total contract price exactly as quoted.',
    step2: '<strong>Down payment.</strong> Enter the total, then press “+ Add split” for each dated part. The parts must add up to the total.',
    step3: '<strong>Installments.</strong> Pick the plan type: <em>fixed</em> (same amount monthly or quarterly), <em>progressive</em> (rises by a % each year up to a cap), or <em>custom</em> (one monthly amount per year). Enter the first installment date.',
    step4: '<strong>Extra payments.</strong> Annual or balloon payments that are part of the price go under “Annual or balloon payments”, each with its date.',
    step5: '<strong>Costs outside the price.</strong> Maintenance deposit, finishing and fees. Write 0 only if you’re sure there is none; leave it empty if you don’t know.',
    step6: '<strong>Review.</strong> Press “Review this offer”. Check “Schedule difference”: if it isn’t zero, a payment is missing or the quote is wrong. Then read “What to know” and “Missing or unverified”.',
    step7: '<strong>Share.</strong> “Copy / share summary” gives you text to send on WhatsApp or anywhere else.',
    verdictsTitle: 'What the result means',
    verdict0Desc: 'Everything is filled in and within the published preferences.',
    verdict1Desc: 'Something is missing, or slightly outside the preferred range.',
    verdict2Desc: 'The offer exceeds the published limits.',
    termsTitle: 'Terms in plain words',
    termDiff: 'All payments added up, minus the price. It should be 0.',
    termAvg: 'What you pay in installments per month on average across the term, excluding the down payment and balloons.',
    termPeakName: 'Peak month / year', termPeak: 'The heaviest month or year you will pay, counting every dated payment and cost.',
    termNpv: 'What all the payments are worth in today’s money if money earns 12% a year. Lower means cheaper in real terms. Use it to compare offers.',
    tryExample: 'Try an example', clearForm: 'Clear form',
    s1Title: 'The apartment', s1Desc: 'Tell us about the property and quoted price.',
    f_project: 'Project', ph_project: 'Project name', f_developer: 'Developer', ph_developer: 'Developer name',
    f_location: 'Location', ph_location: 'e.g. New Cairo', f_area: 'Area', sqm: 'm²', ph_area: '120–150 preferred',
    f_bedrooms: 'Bedrooms', f_finishing: 'Finishing', opt_select: 'Select status', opt_full: 'Fully finished', opt_semi: 'Semi-finished', opt_core: 'Core and shell', opt_other: 'Other',
    f_delivery: 'Delivery date', f_price: 'Contract price', ph_price: 'Total quoted price', egp: 'EGP',
    s2Title: 'Payment plan', s2Desc: 'All values in EGP. Enter the actual installment, not an estimate derived from the price.',
    f_down: 'Total down payment', f_years: 'Payment term', yearsUnit: 'years', f_start: 'First installment date', f_plan: 'Plan type',
    plan_fixed: 'Fixed installments', plan_progressive: 'Progressive annual increase', plan_custom: 'Custom annual schedule',
    f_frequency: 'Frequency', freq_monthly: 'Monthly', freq_quarterly: 'Quarterly',
    f_amount: 'Amount per installment', f_amountProgressive: 'Initial monthly amount', f_growth: 'Annual increase', f_cap: 'Monthly cap',
    customHint: 'Enter the monthly amount for each payment year, in order. One amount per line. Each applies for 12 monthly payments.', f_customAmounts: 'Year-by-year monthly amounts',
    downRowsTitle: 'Down payment dates', downRowsDesc: 'Split the total above into dated payments; do not enter it again elsewhere.', addSplit: '+ Add split',
    extraRowsTitle: 'Annual or balloon payments', extraRowsDesc: 'Enter each dated payment included in the contract price separately.', addPayment: '+ Add payment',
    s3Title: 'Additional costs', s3Desc: 'These are outside the contract price. Use zero only if confirmed none.',
    f_maintenance: 'Maintenance total', f_finishCost: 'Finishing estimate', f_fees: 'Other fees', f_costDate: 'Finishing & fees date',
    maintRowsTitle: 'Maintenance dates', maintRowsDesc: 'Split the maintenance total into dated payments.',
    rowAmount: 'Amount', rowDate: 'Due date', rowRemove: 'Remove payment',
    calculate: 'Review this offer', privacy: 'Your entries stay in this browser. Nothing is sent to a server; only your language choice is saved. Avoid entering personal information.',
    resultEyebrow: 'The offer review', emptyTitle: 'Your numbers,<br><em>in perspective.</em>', emptyDesc: 'Complete the offer details, then review the payment schedule and potential fit here.',
    reasonsTitle: 'What to know', missingTitle: 'Missing or unverified', scheduleTitle: 'Payment schedule by calendar year',
    fine: 'Screening only, not approval or financial advice. Actual affordability requires a separate private review. NPV uses 12% effective annually, discounted from today by actual days / 365; overdue amounts are treated as due today. Undated costs are excluded from NPV and peak funding.',
    share: 'Copy / share summary ↗', footer: 'Built for a more informed conversation.',
    verdict0: 'Potential match', verdict1: 'Needs review', verdict2: 'Outside published preferences',
    verdictSub: 'Based on published preferences and the information entered. Final decision requires private review.',
    m_contract: 'Contract schedule', m_diff: 'Schedule difference', m_avg: 'Avg. installment / month', m_peakM: 'Peak calendar month', m_peakY: 'Peak calendar year',
    m_allIn: 'Known all-in cost', m_sqm: 'Contract price / m²', m_npv: 'Dated cash-flow NPV',
    incomplete: 'Incomplete', partialCosts: '+ unknown costs', partialNpv: 'Partial: some amounts are undated',
    colYear: 'Year', colDue: 'Total due',
    ev_down: 'Down payment', ev_extra: 'Contract extra', ev_maint: 'Maintenance', ev_inst: 'Installment', ev_costs: 'Finishing and fees',
    planName_progressive: 'Progressive', planName_custom: 'Custom',
    notProvided: '{f} is not provided.', badNumber: '{f} must be a valid, non-negative number.',
    priceZero: 'Contract price must be greater than zero.', areaZero: 'Area must be greater than zero.',
    termRange: 'Payment term must be a whole number between 1 and 30 years.', rowInvalid: '{type} {i} needs a valid amount and date.',
    downMismatch: 'Dated down payment splits ({sum}) do not equal the stated down payment ({total}).',
    maintMismatch: 'Dated maintenance payments ({sum}) do not equal the maintenance total ({total}).',
    customInvalid: 'Provide one valid monthly amount for each of the {n} payment years, one per line.',
    amountRequired: 'Installment amount is required.', progRequired: 'Progressive increase and a positive monthly cap are required.',
    capBelow: 'Initial monthly installment cannot exceed the cap.', costDateNeeded: 'Date for finishing and fees is needed for NPV and peak funding.',
    scheduleOver: 'Contract schedule exceeds the quoted price by {amt}. Confirm missing payments or the quote.',
    scheduleUnder: 'Contract schedule falls short of the quoted price by {amt}. A payment is probably missing; confirm.',
    downOut: 'Down payment exceeds the published special-offer range.', downHigh: 'Down payment is above the preferred range; special-offer review needed.',
    downLow: 'Down payment is below the preferred range; confirm the offer terms.', downOk: 'Down payment is within the preferred range.',
    fixedOut: 'Fixed installment exceeds the published monthly-equivalent range.', fixedHigh: 'Fixed installment is above the preferred range and needs review.', fixedOk: 'Fixed installment is within the preferred monthly range.',
    steppedOut: '{plan} installments exceed the published starting or peak range.', steppedReview: '{plan} schedule needs review against the preferred range.', steppedOk: '{plan} installments are within the published starting and peak ranges.',
    growthRange: 'Annual increase is outside the preferred 5–15% range.', termPref: 'Payment term is outside the preferred 12–15 years.',
    balloon: 'Dated annual or balloon payments require review; large balloons are not preferred.', areaPref: 'Area is outside the preferred 120–150 m² range.',
    finishPref: 'Fully finished is preferred; confirm finishing costs and scope.', deliveryFar: 'Delivery is more than five years away.',
    locationCheck: 'Confirm the location is in the preferred East Cairo area.', customConfirm: 'Confirm the custom schedule and any contractual cap with the developer.',
    downFlex: 'Confirm whether down payment timing can be flexible until {date}.',
    noDetails: 'Add offer details to assess the published preferences.', noConcerns: 'No concerns flagged.', noneMissing: 'None identified. Verify all quoted terms with the developer.',
    shared: 'Summary shared.', copied: 'Summary copied.', copyUnavailable: 'Copy unavailable in this browser.',
    sh_title: 'APARTMENT OFFER REVIEW', sh_notProvided: 'not provided', sh_none: 'None provided', sh_years: 'years', sh_payments: 'Dated payments:',
    sh_footer: 'screening only; private review required.', sh_missing: 'Missing/unverified:', sh_verify: 'Verify all quoted terms.',
    ex_project: 'Sample Project', ex_developer: 'Sample Developer', ex_location: 'New Cairo',
  },
};

const LEVEL = { ok: 0, info: 0, review: 1, out: 2 };
const LOCALE = { ar: 'ar-EG-u-nu-latn', en: 'en-GB' };

const form = document.querySelector('#offer'), $ = s => document.querySelector(s), fields = form.elements;
let lang = (() => { try { return localStorage.getItem('lang') === 'en' ? 'en' : 'ar'; } catch { return 'ar'; } })();
let lastResult = null;

// ---------- i18n ----------
const t = (key, params = {}) => (I18N[lang][key] ?? key).replace(/\{(\w+)\}/g, (_, k) => params[k] ?? '');
const fmtNum = n => Math.round(n).toLocaleString('en-US');
const money = n => `${fmtNum(n)} ${t('egp')}`;
const fmtMonth = ym => new Intl.DateTimeFormat(LOCALE[lang], { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(ym + '-01T00:00:00Z'));

// Params are stored language-neutral; resolve them at display time.
function resolve(params = {}) {
  const out = {};
  for (const [k, v] of Object.entries(params)) {
    if (k === 'amt' || k === 'sum' || k === 'total') out[k] = money(v);
    else if (k === 'f' || k === 'type' || k === 'plan') out[k] = t(v);
    else if (k === 'date') out[k] = fmtMonth(v.slice(0, 7));
    else out[k] = v;
  }
  return out;
}
const msg = m => t(m.key, resolve(m.params));

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); }); // trusted static strings only
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll('.row').forEach(translateRow);
  toggle();
  if (lastResult) render(lastResult);
}

// ---------- form helpers ----------
const val = n => fields[n].value.trim();
const num = n => val(n) === '' ? null : Number(val(n));
const badInput = n => fields[n].validity && fields[n].validity.badInput;
const date = s => { if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null; const d = new Date(s + 'T00:00:00Z'); return Number.isFinite(+d) && d.toISOString().slice(0, 10) === s ? d : null; };
const iso = d => d.toISOString().slice(0, 10);
const addMonths = (d, n) => { const first = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1)); const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate(); return new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), Math.min(d.getUTCDate(), last))); };

function translateRow(row) {
  row.querySelector('[data-l=amount]').textContent = t('rowAmount');
  row.querySelector('[data-l=currency]').textContent = t('egp');
  row.querySelector('[data-l=date]').textContent = t('rowDate');
  row.querySelector('button').setAttribute('aria-label', t('rowRemove'));
}
function addRow(id, amount = '', due = '') {
  const row = document.createElement('div');
  row.className = 'row';
  row.innerHTML = '<label><span data-l="amount"></span> <small data-l="currency"></small><input type="number" inputmode="decimal" min="0" step="any" data-amount></label><label><span data-l="date"></span><input type="date" data-date></label><button type="button">✕</button>';
  row.querySelector('[data-amount]').value = amount;
  row.querySelector('[data-date]').value = due;
  row.querySelector('button').onclick = () => row.remove();
  translateRow(row);
  document.getElementById(id).append(row);
}
document.querySelectorAll('[data-add]').forEach(b => b.onclick = () => addRow(b.dataset.add));

function toggle() {
  const p = val('plan');
  document.querySelectorAll('.progressive').forEach(e => e.classList.toggle('hidden', p !== 'progressive'));
  $('#custom').classList.toggle('hidden', p !== 'custom');
  $('#frequencyLabel').classList.toggle('hidden', p !== 'fixed');
  $('#amountLabel').classList.toggle('hidden', p === 'custom');
  $('#amountText').textContent = t(p === 'progressive' ? 'f_amountProgressive' : 'f_amount');
}
fields.plan.addEventListener('change', toggle);
addEventListener('pageshow', toggle); // browsers may restore form values after load

// ---------- analysis (language-neutral) ----------
function readRows(id, type, events, missing) {
  let sum = 0, count = 0;
  document.querySelectorAll('#' + id + ' .row').forEach((r, i) => {
    const a = r.querySelector('[data-amount]').value, d = date(r.querySelector('[data-date]').value);
    if (a === '' || !Number.isFinite(+a) || +a < 0 || !d) { missing.push({ key: 'rowInvalid', params: { type, i: i + 1 } }); return; }
    sum += +a; count++;
    events.push({ amount: +a, date: d, type });
  });
  return { sum, count };
}

function analyse() {
  const missing = [], findings = [], events = [];
  const add = (level, key, params) => findings.push({ level, key, params });
  const today = new Date(); today.setUTCHours(0, 0, 0, 0);
  const p = num('price'), down = num('down'), years = num('years'), area = num('area'), amount = num('amount'),
    maintenance = num('maintenance'), finish = num('finishCost'), fees = num('fees'), growth = num('growth'), cap = num('cap'),
    start = date(val('start')), delivery = date(val('delivery')), plan = val('plan');

  for (const key of ['project', 'developer', 'location', 'area', 'bedrooms', 'finishing', 'delivery', 'price', 'down', 'years', 'start', 'maintenance', 'finishCost', 'fees'])
    if (!val(key) && !badInput(key)) missing.push({ key: 'notProvided', params: { f: 'f_' + key } });
  for (const key of ['price', 'down', 'years', 'area', 'bedrooms', 'maintenance', 'finishCost', 'fees', 'amount', 'growth', 'cap']) {
    const n = num(key);
    if (badInput(key) || (n !== null && (!Number.isFinite(n) || n < 0))) missing.push({ key: 'badNumber', params: { f: 'f_' + key } });
  }
  if (p !== null && p <= 0) missing.push({ key: 'priceZero' });
  if (area !== null && area <= 0) missing.push({ key: 'areaZero' });
  if (years !== null && (!Number.isInteger(years) || years < 1 || years > 30)) missing.push({ key: 'termRange' });

  const downRows = readRows('downRows', 'ev_down', events, missing),
    extras = readRows('extraRows', 'ev_extra', events, missing),
    maintRows = readRows('maintenanceRows', 'ev_maint', events, missing);
  if (down !== null && Math.abs(downRows.sum - down) > 0.01) missing.push({ key: 'downMismatch', params: { sum: downRows.sum, total: down } });
  if (maintenance !== null && Math.abs(maintRows.sum - maintenance) > 0.01) missing.push({ key: 'maintMismatch', params: { sum: maintRows.sum, total: maintenance } });

  // Installment schedule
  let scheduleValid = !!start && Number.isInteger(years) && years >= 1 && years <= 30, monthly = [];
  if (plan === 'custom') {
    const lines = val('customAmounts') ? val('customAmounts').split(/\n/).map(x => x.trim().replace(/,/g, '')).filter(Boolean) : [];
    monthly = lines.map(Number);
    if (lines.length !== years || monthly.some(x => !Number.isFinite(x) || x < 0)) { missing.push({ key: 'customInvalid', params: { n: years ?? '?' } }); scheduleValid = false; }
  } else {
    if (amount === null || !Number.isFinite(amount) || amount < 0) { missing.push({ key: 'amountRequired' }); scheduleValid = false; }
    if (plan === 'progressive') {
      if (growth === null || cap === null || growth < 0 || cap <= 0) { missing.push({ key: 'progRequired' }); scheduleValid = false; }
      else if (amount !== null && amount > cap) { missing.push({ key: 'capBelow' }); scheduleValid = false; }
    }
  }
  const freq = plan === 'fixed' ? Number(val('frequency')) : 1;
  let instalTotal = 0; const recurring = [];
  if (scheduleValid) for (let i = 0; i < years * 12; i += freq) {
    const yr = Math.floor(i / 12);
    const a = plan === 'fixed' ? amount : plan === 'progressive' ? Math.min(cap, amount * Math.pow(1 + growth / 100, yr)) : monthly[yr];
    const e = { amount: a, date: addMonths(start, i), type: 'ev_inst' };
    events.push(e); recurring.push(e); instalTotal += a;
  }

  // Reconciliation against the quoted price
  const contract = (down || 0) + instalTotal + extras.sum, difference = p === null ? null : contract - p;
  const canReconcile = p !== null && p > 0 && down !== null && scheduleValid && !missing.some(m => m.key === 'rowInvalid' && m.params.type === 'ev_extra');
  if (canReconcile && Math.abs(difference) > PREFS.tolerance) add('review', difference > 0 ? 'scheduleOver' : 'scheduleUnder', { amt: Math.abs(difference) });

  // Costs outside the price
  const costsKnown = maintenance !== null && finish !== null && fees !== null;
  const knownCosts = (maintenance || 0) + (finish || 0) + (fees || 0);
  let undated = false;
  if ((finish || 0) + (fees || 0) > 0) {
    const cd = date(val('costDate'));
    if (cd) events.push({ amount: (finish || 0) + (fees || 0), date: cd, type: 'ev_costs' });
    else { missing.push({ key: 'costDateNeeded' }); undated = true; }
  }
  if (missing.some(m => m.key === 'rowInvalid' || m.key === 'downMismatch' || m.key === 'maintMismatch') || !scheduleValid) undated = true;

  const groupedMonth = {}, groupedYear = {};
  for (const e of events) { const k = iso(e.date).slice(0, 7), y = k.slice(0, 4); groupedMonth[k] = (groupedMonth[k] || 0) + e.amount; groupedYear[y] = (groupedYear[y] || 0) + e.amount; }
  const peak = g => Object.entries(g).sort((a, b) => b[1] - a[1])[0] || null;
  const npv = events.reduce((s, e) => s + e.amount / Math.pow(1 + PREFS.npvRate, Math.max(0, (e.date - today) / 86400000) / 365), 0);

  // Preference screening
  if (down !== null) {
    if (down > PREFS.down.max) add('out', 'downOut');
    else if (down > PREFS.down.high) add('review', 'downHigh');
    else if (down < PREFS.down.low) add('info', 'downLow');
    else add('ok', 'downOk');
  }
  if (recurring.length) {
    const maxMonthly = Math.max(...recurring.map(e => e.amount / freq));
    if (plan === 'fixed') {
      if (maxMonthly > PREFS.fixedMonthly.max) add('out', 'fixedOut');
      else if (maxMonthly > PREFS.fixedMonthly.high) add('review', 'fixedHigh');
      else add('ok', 'fixedOk');
    } else {
      const first = recurring[0].amount, s = PREFS.stepped, planName = 'planName_' + plan;
      if (first > s.startHigh || maxMonthly > s.peakMax) add('out', 'steppedOut', { plan: planName });
      else if (first < s.startMin || maxMonthly > s.peakHigh) add('review', 'steppedReview', { plan: planName });
      else add('ok', 'steppedOk', { plan: planName });
      if (plan === 'progressive' && (growth < PREFS.growth.min || growth > PREFS.growth.max)) add('review', 'growthRange');
    }
  }
  if (years !== null && (years < PREFS.years.min || years > PREFS.years.max)) add('review', 'termPref');
  if (extras.count && extras.sum > 0) add('review', 'balloon');
  if (area !== null && area > 0 && (area < PREFS.area.min || area > PREFS.area.max)) add('review', 'areaPref');
  if (val('finishing') && val('finishing') !== 'full') add('review', 'finishPref');
  if (delivery && delivery > addMonths(today, PREFS.deliveryMonths)) add('review', 'deliveryFar');
  if (val('location')) add('info', 'locationCheck');
  if (plan === 'custom' && scheduleValid) add('review', 'customConfirm');
  const flex = date(PREFS.downFlexUntil);
  if (today < flex && events.some(e => e.type === 'ev_down' && e.date < flex)) add('review', 'downFlex', { date: PREFS.downFlexUntil });

  let status = Math.max(0, ...findings.map(f => LEVEL[f.level]));
  if (missing.length) status = Math.max(status, 1);
  if (!findings.length) findings.push({ level: 'info', key: 'noDetails' });

  return {
    status, missing, findings, price: p, down, contract, canReconcile, difference, years,
    allIn: p === null ? null : p + knownCosts, costsKnown, area, peakM: peak(groupedMonth), peakY: peak(groupedYear),
    npv, npvPartial: undated, events, groupedYear, monthlyEquivalent: scheduleValid ? instalTotal / (years * 12) : null,
    plan, extras: extras.sum, project: val('project'), developer: val('developer'), location: val('location'), delivery: val('delivery'), finishing: val('finishing'),
  };
}

// ---------- rendering ----------
function metricValue(main, sub) {
  const strong = document.createElement('strong');
  const b = document.createElement('bdi'); b.textContent = main; strong.append(b);
  if (!sub) return [strong];
  const s = document.createElement('small'); s.className = 'sub'; s.textContent = sub;
  return [strong, s];
}

function render(r) {
  lastResult = r;
  $('#empty').classList.add('hidden');
  $('#output').classList.remove('hidden');
  $('#copyStatus').textContent = '';
  const cls = ['', 'review', 'out'][r.status];
  $('#verdict').replaceChildren(
    Object.assign(document.createElement('span'), { className: 'verdict-label ' + cls, textContent: t('verdict' + r.status) }),
    Object.assign(document.createElement('p'), { textContent: t('verdictSub') }));
  const inc = t('incomplete');
  const metrics = [
    ['m_contract', r.canReconcile ? money(r.contract) : inc],
    ['m_diff', r.canReconcile ? money(r.difference) : inc],
    ['m_avg', r.monthlyEquivalent === null ? inc : money(r.monthlyEquivalent)],
    ['m_peakM', r.peakM ? money(r.peakM[1]) : inc, r.peakM && fmtMonth(r.peakM[0])],
    ['m_peakY', r.peakY ? money(r.peakY[1]) : inc, r.peakY && r.peakY[0]],
    ['m_allIn', r.allIn === null ? inc : money(r.allIn), r.allIn !== null && !r.costsKnown && t('partialCosts')],
    ['m_sqm', r.price && r.area > 0 ? money(r.price / r.area) : inc],
    ['m_npv', r.events.length ? money(r.npv) : inc, r.events.length && r.npvPartial && t('partialNpv')],
  ];
  $('#metrics').replaceChildren(...metrics.map(([key, value, sub]) => {
    const div = document.createElement('div'); div.className = 'metric';
    const label = document.createElement('span'); label.textContent = t(key);
    div.append(label, ...metricValue(value, sub || ''));
    return div;
  }));
  const list = (id, items, empty) => $(id).replaceChildren(...(items.length ? items : [empty]).map(x => Object.assign(document.createElement('li'), { textContent: x })));
  list('#reasons', r.findings.map(msg), t('noConcerns'));
  list('#missing', r.missing.map(msg), t('noneMissing'));
  const table = document.createElement('table');
  const row = (cells, tag) => { const tr = document.createElement('tr'); cells.forEach(c => tr.append(Object.assign(document.createElement(tag), { textContent: c }))); return tr; };
  table.append(row([t('colYear'), t('colDue')], 'th'), ...Object.entries(r.groupedYear).sort().map(([y, n]) => row([y, money(n)], 'td')));
  $('#schedule').replaceChildren(table);
}

function summary(r) {
  const np = t('sh_notProvided'), inc = t('incomplete');
  const optionText = (name, v) => v ? [...fields[name].options].find(o => o.value === v)?.textContent : np;
  return [
    t('sh_title'),
    `${r.project || np} | ${r.developer || np} | ${r.location || np}`,
    `${t('f_area')}: ${r.area ?? np} ${t('sqm')} | ${t('f_finishing')}: ${optionText('finishing', r.finishing)} | ${t('f_delivery')}: ${r.delivery || np}`,
    `${t('f_price')}: ${r.price === null ? np : money(r.price)} | ${t('f_down')}: ${r.down === null ? np : money(r.down)} | ${t('f_years')}: ${r.years ?? np} ${t('sh_years')}`,
    `${t('f_plan')}: ${optionText('plan', r.plan)} | ${t('ev_extra')}: ${money(r.extras)}`,
    `${t('m_contract')}: ${r.canReconcile ? money(r.contract) : inc} | ${t('m_diff')}: ${r.canReconcile ? money(r.difference) : inc}`,
    `${t('m_avg')}: ${r.monthlyEquivalent === null ? inc : money(r.monthlyEquivalent)}`,
    `${t('m_peakM')}: ${r.peakM ? `${money(r.peakM[1])} (${fmtMonth(r.peakM[0])})` : inc} | ${t('m_peakY')}: ${r.peakY ? `${money(r.peakY[1])} (${r.peakY[0]})` : inc}`,
    `${t('m_allIn')}: ${r.allIn === null ? inc : money(r.allIn) + (r.costsKnown ? '' : ' ' + t('partialCosts'))} | ${t('m_npv')}: ${r.events.length ? money(r.npv) + (r.npvPartial ? ` (${t('partialNpv')})` : '') : inc}`,
    t('sh_payments'),
    r.events.length ? [...r.events].sort((a, b) => a.date - b.date).map(e => `${iso(e.date)} · ${t(e.type)} · ${money(e.amount)}`).join('\n') : t('sh_none'),
    `${t('verdict' + r.status)} — ${t('sh_footer')}`,
    r.findings.map(msg).join('\n'),
    `${t('sh_missing')} ${r.missing.length ? r.missing.map(msg).join(' ') : t('sh_verify')}`,
  ].join('\n');
}

// ---------- actions ----------
form.addEventListener('submit', e => {
  e.preventDefault();
  render(analyse());
  if (innerWidth < 761) $('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

$('#share').onclick = async () => {
  const text = summary(lastResult), status = $('#copyStatus');
  const copy = async () => { try { await navigator.clipboard.writeText(text); status.textContent = t('copied'); } catch { status.textContent = t('copyUnavailable'); } };
  if (!navigator.share) return copy();
  try { await navigator.share({ title: t('sh_title'), text }); status.textContent = t('shared'); }
  catch (err) { if (err.name !== 'AbortError') await copy(); } // user cancelled the share sheet: do nothing
};

$('#lang').onclick = () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('lang', lang); } catch { /* storage blocked: language just won't persist */ }
  applyLang();
};

function clearForm() {
  form.reset();
  ['downRows', 'extraRows', 'maintenanceRows'].forEach(id => $('#' + id).replaceChildren());
  lastResult = null;
  $('#output').classList.add('hidden');
  $('#empty').classList.remove('hidden');
  toggle();
}
$('#clear').onclick = clearForm;

$('#example').onclick = () => {
  clearForm();
  const today = new Date(); today.setUTCHours(0, 0, 0, 0);
  const on = months => iso(addMonths(new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1)), months));
  const values = {
    project: t('ex_project'), developer: t('ex_developer'), location: t('ex_location'), area: 135, bedrooms: 3, finishing: 'full',
    delivery: on(42), price: 2992000, down: 400000, years: 12, start: on(9), plan: 'fixed', frequency: '1', amount: 18000,
    maintenance: 250000, finishCost: 0, fees: 50000, costDate: on(9),
  };
  for (const [k, v] of Object.entries(values)) fields[k].value = v;
  addRow('downRows', 200000, on(8));
  addRow('downRows', 200000, on(11));
  addRow('maintenanceRows', 250000, on(42));
  toggle();
  form.requestSubmit();
};

// Guide starts open on desktop, collapsed on phones (same breakpoint as the CSS).
$('#guide').open = matchMedia('(min-width: 761px)').matches;
applyLang();
