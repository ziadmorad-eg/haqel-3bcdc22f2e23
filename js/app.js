/* حقل — منطق التطبيق */

/* ---------- i18n ---------- */
const I18N = {
  ar: {
    appName: 'حقل',
    tabCrops: 'المحاصيل', tabKey: 'التشخيص', tabCamera: 'الكاميرا', tabAbout: 'عن التطبيق',
    heroTitle: 'دليل الحقل المصري',
    heroLede: 'أمراض وآفات محاصيل مصر، بالأعراض والظروف الملائمة والمواد الفعالة، مع مفتاح تشخيص وصورة تُرسل للمساعد.',
    searchPh: 'ابحث عن محصول أو مرض أو مادة فعالة…',
    searchLabel: 'بحث',
    cropsTitle: 'المحاصيل',
    keyCta: 'شخّص من الأعراض', camCta: 'صوّر النبات',
    keyTitle: 'التشخيص بالأعراض',
    keyIntro: 'اختر المحصول، ثم الجزء المصاب، ثم ما تراه بعينك. التطبيق يرتب الاحتمالات ويشرح سبب كل احتمال.',
    pickCrop: 'اختر المحصول',
    pickPart: 'أي جزء من النبات مصاب؟',
    pickSigns: 'ما الذي تراه؟ اختر كل ما ينطبق',
    resultsTitle: 'الاحتمالات',
    noSigns: 'لم تختر أي عرض بعد. اختر عرضاً واحداً على الأقل.',
    noMatch: 'لا يوجد بند يطابق هذه الأعراض في قاعدة البيانات. جرّب عرضاً آخر أو صوّر النبات وأرسله للمساعد.',
    match: 'تطابق الأعراض',
    matched: 'يطابق ما اخترت',
    expect: 'علامات أخرى متوقعة — تحقق منها',
    conditions: 'الظروف الملائمة',
    openEntry: 'افتح البطاقة',
    restart: 'ابدأ من جديد',
    entries: 'بنداً',
    crop: 'المحصول',
    symptoms: 'الأعراض في الحقل',
    actives: 'المواد الفعالة',
    activesNote: 'المادة الفعالة مرجع فقط. أي منتج أو معدل استخدام يحتاج ملصق التسجيل المصري وتحليل التربة والمحصول.',
    registeredEg: 'مسجلة في مصر',
    sources: 'المصدر',
    provenance: 'التوثيق',
    egVerified: 'مصري موثّق',
    egPartial: 'مصري جزئي',
    egIntl: 'مرجع دولي',
    egIntlNote: 'هذا البند مبني على مراجع دولية ولم أجد له مصدراً مصرياً موثّقاً في هذه النسخة. تعامل معه كمرجع عام حتى تؤكده من الإرشاد الزراعي.',
    egPartialNote: 'الأعراض والمسبب من مصدر مصري، وقائمة المواد الفعالة تحتاج تأكيداً من ملصق التسجيل المصري.',
    camTitle: 'الكاميرا',
    photoDiag: 'شخّص الصورة داخل التطبيق',
    photoDiagIntro: 'التطبيق لا يحلل الصورة آليًا. الصورة معك للمراجعة، والتشخيص مبني على إجاباتك: المحصول، الجزء المصاب، وشكل العَرَض. النتيجة أقرب ثلاثة احتمالات من قاعدة البيانات، وكل احتمال يفتح بطاقته.',
    photoNone: 'لا توجد صورة بعد. ارجع إلى الكاميرا واختر صورة أولًا.',
    photoNote: 'الصورة للعرض والمراجعة فقط، ولا تُرسل ولا تُحلل داخل التطبيق.',
    likely: 'احتمال مرجّح',
    weakSepTitle: 'الأعراض التي اخترتها لا تفرّق بين احتمالين',
    weakSepBody: 'الاحتمالان الأولان متقاربان، فلا أقدّم أحدهما على الآخر. علامة واحدة زيادة تحسم الفرق:',
    confirmWhat: 'ما يؤكد التشخيص',
    confirmBody: 'رؤية الأعراض نفسها على أكثر من نبات في الحقل، أو فحص عينة في المعمل. النسبة هنا تعني مطابقة إجاباتك لبنود البطاقة، وليست تحليلًا للصورة.',
    stepCrop: '١ المحصول', stepPart: '٢ الجزء المصاب', stepSigns: '٣ شكل العَرَض',
    camIntro: 'صوّر الورقة أو الثمرة المصابة الآن بكاميرا هاتفك، أو اختر صورة موجودة على هاتفك من معرض الصور. بعد اختيار الصورة، اضغط «شخّص الصورة داخل التطبيق» لتصل إلى أقرب الاحتمالات من قاعدة البيانات. زر المشاركة اختياري، ويفتح قائمة المشاركة في هاتفك إن أردت أن ترسلها للمساعد.',
    camOpen: 'صوّر الآن بكاميرا الهاتف',
    camChoose: 'اختر صورة من معرض الصور',
    camLive: 'كاميرا مباشرة',
    camStop: 'إيقاف الكاميرا',
    camSend: 'مشاركة الصورة مع المساعد',
    camRetake: 'صورة أخرى',
    camSave: 'احفظ في حالاتي',
    camSaved: 'تم الحفظ في حالاتي',
    camWhat: 'ماذا يحدث للصورة؟',
    camWhatBody: 'التطبيق لا يرسل الصورة إلى أي جهة بنفسه. عند الضغط على «مشاركة الصورة مع المساعد» يفتح هاتفك قائمة المشاركة، فتختار منها تطبيق المحادثة (تيليجرام أو واتساب مثلاً)، وتحدد محادثتك مع المساعد، وترسل الصورة هناك. لو لم تكن المشاركة متاحة، تُحفظ الصورة في «حالاتي» لترفقها بنفسك.',
    camNoShare: 'المشاركة غير متاحة هنا، فحُفظت الصورة في «حالاتي». أرفقها بنفسك في محادثة المساعد.',
    camHttps: 'الكاميرا المباشرة تحتاج فتح التطبيق على رابط آمن (https). التقاط الصورة من كاميرا الهاتف يعمل بدون ذلك.',
    camPending: 'لم تُشخَّص بعد',
    camEmpty: 'لا توجد صورة بعد',
    camCaption: 'تشخيص من صورة — حقل',
    casesTitle: 'حالاتي',
    casesEmpty: 'لا توجد صور محفوظة بعد.',
    casesDelete: 'حذف',
    aboutTitle: 'عن التطبيق',
    aboutBody: 'حقل دليل حقلي لأمراض وآفات المحاصيل المصرية، مبني لمهندس زراعي يعمل في الحقل: أعراض تُرى بالعين، ظروف ملائمة، ومواد فعالة بأسمائها العربية والإنجليزية، ومصدر لكل بند.',
    aboutSources: 'المصادر',
    aboutScope: 'ما يغطيه',
    aboutScopeBody: 'المحاصيل الحقلية والخضر والفاكهة والزراعة المحمية الأكثر انتشاراً في مصر، مع التركيز على ما يواجهه العمل الحقلي في الصعيد والدلتا.',
    aboutLimits: 'حدود النسخة الأولى',
    aboutLimitsBody: 'هذا مفتاح أعراض وليس تشخيصاً مؤكداً: الأعراض تتشابه بين أمراض مختلفة، ونقص التغذية وإجهاد المياه ينتجان أعراضاً تشبه الأمراض. البند الذي لا يوجد له مصدر مصري موثّق معلَّم بذلك صراحةً.',
    aboutInstall: 'أضف التطبيق إلى الشاشة الرئيسية',
    aboutInstallBody: 'من متصفح الهاتف: قائمة المتصفح ← «إضافة إلى الشاشة الرئيسية». بعد أول فتح يعمل التطبيق بدون إنترنت.',
    aboutOffline: 'متصل بالمساعد',
    aboutOfflineBody: 'التطبيق يعمل على اتصال: يفتح بسرعة من ذاكرة الهاتف، ويحتاج الشبكة للبحث والتشخيص بالصورة وإرسال الصورة للمساعد.',
    disclaimer: 'تنبيه',
    disclaimerBody: 'المواد الفعالة هنا مرجع للتعرف، وليست توصية بمنتج أو جرعة. أي رش يحتاج ملصق التسجيل المصري للمنتج، وجرعة معتمدة، وتحليل التربة والمحصول، واحترام فترة ما قبل الحصاد.',
    keyDisclaimer: 'هذا مفتاح أعراض يعمل بالقاعدة المحلية، وليس تشخيصاً معملياً. أكّد النتيجة في الحقل، أو أرسل صورة للمساعد.',
    back: 'رجوع',
    noResults: 'لا توجد نتائج.',
    all: 'الكل',
    fieldCrops: 'محاصيل حقلية', veg: 'خضر', fruit: 'فاكهة', prot: 'زراعة محمية',
    entryCount: 'بنداً موثقاً',
    fromBook: 'من دليل المبيدات',
    notInBook: 'تفاصيل الأعراض غير مذكورة في الدليل لهذا البند.',
    actNotRead: 'لم تُقرأ المواد الفعالة لهذا البند من الدليل. راجع ملصق التسجيل المصري أو الإرشاد الزراعي.',
    ocrNote: 'نص الأعراض مأخوذ من نسخة ممسوحة ضوئياً من الدليل، وقد يظهر فيه تشويش بسيط.',
    readFull: 'اقرأ البطاقة الكاملة',
    bookProducts: 'مبيدات معتمدة في الدليل لهذه الآفة',
    cropCount: 'محصولاً'
  },
  en: {
    appName: 'Haqel',
    tabCrops: 'Crops', tabKey: 'Diagnose', tabCamera: 'Camera', tabAbout: 'About',
    heroTitle: 'The Egyptian field guide',
    heroLede: 'Diseases and pests of Egyptian crops: symptoms, favourable conditions and active ingredients, with a symptom key and a photo line to the assistant.',
    searchPh: 'Search a crop, a disease or an active ingredient…',
    searchLabel: 'Search',
    cropsTitle: 'Crops',
    keyCta: 'Diagnose from symptoms', camCta: 'Photograph the plant',
    keyTitle: 'Diagnose from symptoms',
    keyIntro: 'Pick the crop, then the affected part, then what you actually see. The app ranks the likely causes and shows its reasoning.',
    pickCrop: 'Choose the crop',
    pickPart: 'Which part is affected?',
    pickSigns: 'What do you see? Choose everything that applies',
    resultsTitle: 'Candidates',
    noSigns: 'Nothing selected yet. Choose at least one symptom.',
    noMatch: 'Nothing in the database matches those symptoms. Try another symptom, or photograph the plant and send it to the assistant.',
    match: 'Symptom match',
    matched: 'Matches what you chose',
    expect: 'Other signs to check',
    conditions: 'Favourable conditions',
    openEntry: 'Open the card',
    restart: 'Start again',
    entries: 'entries',
    crop: 'Crop',
    symptoms: 'What you see in the field',
    actives: 'Active ingredients',
    activesNote: 'Active ingredients are a reference only. Any product or rate needs the Egyptian registered label and your own soil and crop analysis.',
    registeredEg: 'Registered in Egypt',
    sources: 'Source',
    provenance: 'Grounding',
    egVerified: 'Egyptian, sourced',
    egPartial: 'Partly Egyptian',
    egIntl: 'International only',
    egIntlNote: 'This entry rests on international references; no verified Egyptian source was found for it in this version. Treat it as general until Egyptian extension confirms it.',
    egPartialNote: 'Symptoms and causal agent come from an Egyptian source; the ingredient list still needs checking against the Egyptian registered label.',
    camTitle: 'Camera',
    photoDiag: 'Diagnose the photo in the app',
    photoDiagIntro: 'The app does not analyse the photo itself. The photo stays with you for reference, and the diagnosis is built from your answers: the crop, the affected part, and the symptom pattern. You get the three closest candidates from the database, and each one opens its card.',
    photoNone: 'No photo yet. Go back to the camera and choose one first.',
    photoNote: 'The photo is shown for reference only. It is not sent anywhere and it is not analysed in the app.',
    likely: 'Likely match',
    weakSepTitle: 'Your signs do not separate two candidates',
    weakSepBody: 'The top two are too close to call, so neither is put ahead. One more sign from the list settles it:',
    confirmWhat: 'What would confirm it',
    confirmBody: 'Seeing the same symptoms on more than one plant in the field, or checking a sample in a lab. The percentage is how well your answers match the card, not an analysis of the photo.',
    stepCrop: '1 Crop', stepPart: '2 Affected part', stepSigns: '3 Symptom pattern',
    camIntro: 'Photograph the affected leaf or fruit now with the phone camera, or pick a photo you already took from the gallery. Once you have a photo, tap “Diagnose the photo in the app” to reach the closest candidates from the database. Sharing is optional: it opens the phone share sheet if you want to send the photo to the assistant.',
    camOpen: 'Take a photo now',
    camChoose: 'Pick a photo from the gallery',
    camLive: 'Live camera',
    camStop: 'Stop camera',
    camSend: 'Share the photo with the assistant',
    camRetake: 'Another photo',
    camSave: 'Save to my cases',
    camSaved: 'Saved to my cases',
    camWhat: 'What happens to the photo?',
    camWhatBody: 'This app does not send your photo anywhere itself. Tapping “Share the photo with the assistant” opens the phone share sheet: you pick the chat app (Telegram, WhatsApp, and so on), choose your chat with the assistant, and send the photo there. If sharing is not available, the photo is saved to “My cases” so you can attach it yourself.',
    camNoShare: 'Sharing is not available here, so the photo was saved to “My cases”. Attach it yourself in your chat with the assistant.',
    camHttps: 'The live camera needs the app opened over a secure link (https). Taking a photo with the phone camera works without it.',
    camPending: 'Not yet diagnosed',
    camEmpty: 'No photo yet',
    camCaption: 'Photo diagnosis — Haqel',
    casesTitle: 'My cases',
    casesEmpty: 'No saved photos yet.',
    casesDelete: 'Delete',
    aboutTitle: 'About',
    aboutBody: 'Haqel is a field guide to the diseases and pests of Egyptian crops, built for an engineer who works in the field: symptoms you can see, the conditions that favour them, active ingredients in Arabic and English, and a source for every entry.',
    aboutSources: 'Sources',
    aboutScope: 'What it covers',
    aboutScopeBody: 'The field crops, vegetables, fruit and protected cultivation most widely grown in Egypt, weighted to what field work meets in the Delta and Upper Egypt.',
    aboutLimits: 'Limits of this first version',
    aboutLimitsBody: 'This is a symptom key, not a confirmed diagnosis: different diseases share symptoms, and nutrient deficiency or water stress mimic disease. Entries without a verified Egyptian source say so plainly.',
    aboutInstall: 'Add it to your home screen',
    aboutInstallBody: 'In the phone browser: browser menu → “Add to Home screen”. After the first open it works offline.',
    aboutOffline: 'Connected to the assistant',
    aboutOfflineBody: 'The app runs online: it opens fast from your phone cache, and needs a connection to search, to diagnose and to send a photo to the assistant.',
    disclaimer: 'Note',
    disclaimerBody: 'The active ingredients here are for recognition, not a product or rate recommendation. Any spray needs the product’s Egyptian registered label, an approved rate, your own soil and crop analysis, and respect for the pre-harvest interval.',
    keyDisclaimer: 'This key runs on the local database; it is not a laboratory diagnosis. Confirm in the field, or send a photo to the assistant.',
    back: 'Back',
    noResults: 'No results.',
    all: 'All',
    fieldCrops: 'Field crops', veg: 'Vegetables', fruit: 'Fruit', prot: 'Protected cultivation',
    entryCount: 'sourced entries',
    fromBook: 'From the APC guide',
    notInBook: 'Symptom detail is not given in the book for this entry.',
    actNotRead: 'The active ingredients for this entry could not be read from the guide. Check the Egyptian registered label or your local extension office.',
    ocrNote: 'Symptom text comes from a scanned copy of the book and may carry slight OCR noise.',
    readFull: 'Open the full card',
    bookProducts: 'Products approved in the book for this pest',
    cropCount: 'crops'
  }
};

const KIND_LABEL = {
  fungal:    { ar: 'فطري',     en: 'Fungal' },
  bacterial: { ar: 'بكتيري',   en: 'Bacterial' },
  viral:     { ar: 'فيروسي',   en: 'Viral' },
  oomycete:  { ar: 'فطري مائي', en: 'Oomycete' },
  pest:      { ar: 'حشرة/آفة', en: 'Pest' },
  weed:      { ar: 'حشيش/متطفل', en: 'Weed/parasitic plant' }
};


/* ---------- icons (inline SVG, no font dependency) ---------- */
const S = (p) => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICONS = {
  grain: S('<path d="M12 21V7"/><path d="M12 11c0-2.2 1.6-4 3.6-4 0 2.2-1.6 4-3.6 4z"/><path d="M12 11c0-2.2-1.6-4-3.6-4 0 2.2 1.6 4 3.6 4z"/><path d="M12 15.5c0-2.2 1.6-4 3.6-4 0 2.2-1.6 4-3.6 4z"/><path d="M12 15.5c0-2.2-1.6-4-3.6-4 0 2.2 1.6 4 3.6 4z"/><path d="M12 7c0-2 1.2-3.6 2.8-4"/>'),
  cob: S('<path d="M12 21c-2.8 0-4.6-2.2-4.6-5.4V8.2C7.4 5 9.2 3 12 3s4.6 2 4.6 5.2v7.4C16.6 18.8 14.8 21 12 21z"/><path d="M9.6 7h4.8M9.2 10.4h5.6M9.2 13.8h5.6M9.8 17.2h4.4"/><path d="M7.4 12c-1.6.4-2.4 1.8-2.2 3.4 1.6 0 2.8-1 3.4-2.4"/>'),
  boll: S('<circle cx="12" cy="12" r="4.2"/><path d="M12 3.2c1.9 0 3.4 1.5 3.4 3.4M20.8 12c0 1.9-1.5 3.4-3.4 3.4M12 20.8c-1.9 0-3.4-1.5-3.4-3.4M3.2 12c0-1.9 1.5-3.4 3.4-3.4"/><path d="M12 12l2.4 2.4"/>'),
  root: S('<path d="M12 3c1.4 1.6 2.2 3 2.2 4.6M12 3c-1.4 1.6-2.2 3-2.2 4.6"/><path d="M9.8 7.6h4.4"/><path d="M12 7.6c3.4 1.6 5 4 5 7.2 0 3.2-2.2 5.2-5 5.2s-5-2-5-5.2c0-3.2 1.6-5.6 5-7.2z"/><path d="M10.4 13.4c1 .8 2.2.8 3.2 0"/>'),
  pod: S('<path d="M5 18.6C3.6 15.4 5 11.4 8.6 8.6c3.4-2.6 7.4-3 9.4-1.6 1.4 3.2 0 7.2-3.6 10-3.4 2.6-7.4 3-9.4 1.6z"/><circle cx="9.4" cy="14.4" r="1.1"/><circle cx="12.6" cy="11.4" r="1.1"/><circle cx="15.6" cy="8.6" r="1.1"/>'),
  clover: S('<circle cx="12" cy="8" r="3.2"/><circle cx="8" cy="14.6" r="3.2"/><circle cx="16" cy="14.6" r="3.2"/><path d="M12 11.2V20"/>'),
  cane: S('<path d="M9 21c0-5 1.4-9 4.4-12.4"/><path d="M13.4 8.6C15 6.6 17 5.6 19 5.6c0 2.2-1.2 4.2-3.4 5.4"/><path d="M10.6 15.6h3.2M11.4 12.2h3M12.6 9h2.6"/>'),
  round: S('<circle cx="12" cy="14" r="6.4"/><path d="M12 7.6V5"/><path d="M12 5c1.6-1.6 3.4-1.8 4.8-1.4-.4 1.8-1.8 3-3.6 3"/>'),
  long: S('<path d="M8.4 5.2c4.6 1 7.4 5 7.4 9.4 0 3.2-1.4 5.2-3.6 5.2-2.6 0-4.2-2.2-4.2-5.6 0-3.2 0-6.6.4-9z"/><path d="M8.4 5.2c-1.2-.6-1.8-1.6-1.8-2.8"/>'),
  berry: S('<circle cx="9" cy="9.6" r="2.1"/><circle cx="15" cy="9.6" r="2.1"/><circle cx="12" cy="13.2" r="2.1"/><circle cx="8.4" cy="15.2" r="2.1"/><circle cx="15.6" cy="15.2" r="2.1"/><circle cx="12" cy="18.8" r="2.1"/><path d="M12 7.4c0-1.8.8-3 2.2-3.8"/>'),
  bulb: S('<path d="M12 21c-3.4 0-5.6-2.6-5.6-6 0-3 2.2-5.6 4.2-7 .8-.6 2-.6 2.8 0 2 1.4 4.2 4 4.2 7 0 3.4-2.2 6-5.6 6z"/><path d="M12 8V4.6"/><path d="M10 21v1.6M14 21v1.6"/>'),
  palm: S('<path d="M11 21c0-5 .4-8.6 1.4-11.6"/><path d="M12.4 9.4C10 6.4 6.6 5.6 3.4 7c2 2.2 5 3 9 2.4z"/><path d="M12.4 9.4c1-3.6 3.4-5.6 6.8-5.8-.8 2.8-3 4.6-6.8 5.8z"/><path d="M12.4 9.4c.6-2.6 2.2-4.2 4.6-4.8"/><path d="M12.4 9.4C12 6.8 10.6 5.2 8.2 4.6"/>'),
  house: S('<path d="M3.4 20.6V11L12 4.4 20.6 11v9.6"/><path d="M3.4 20.6h17.2"/><path d="M9 20.6v-5.4h6v5.4"/><path d="M8 11.4h8"/>'),
  leaf: S('<path d="M5 19c0-7.2 4.8-12 12-12 0 7.2-4.8 12-12 12z"/><path d="M5 19c2.6-2.6 5.4-4.8 8.6-6.4"/>'),
  stem: S('<path d="M12 21V5"/><path d="M12 9c0-2.4 1.8-4.2 4.2-4.2 0 2.4-1.8 4.2-4.2 4.2z"/><path d="M12 13c0-2.4-1.8-4.2-4.2-4.2 0 2.4 1.8 4.2 4.2 4.2z"/>'),
  whole: S('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.4-2.6-6.4-6.4C9.6 7.6 12 10 12 14z"/><path d="M12 14c4 0 6.4-2.6 6.4-6.4C14.4 7.6 12 10 12 14z"/>'),
  search: S('<circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8L20.4 20.4"/>'),
  compass: S('<circle cx="12" cy="12" r="8.4"/><path d="M14.8 9.2l-1.8 4.4-4.4 1.8 1.8-4.4z"/>'),
  camera: S('<path d="M4 8.6h3l1.6-2.2h6.8L17 8.6h3v10.2H4z"/><circle cx="12" cy="13.4" r="3.2"/>'),
  info: S('<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.4M12 7.9v.2"/>'),
  crops: S('<path d="M6 21V9"/><path d="M6 13c0-2.6 1.8-4.6 4.4-4.6 0 2.6-1.8 4.6-4.4 4.6z"/><path d="M6 17c0-2.6-1.8-4.6-4.4-4.6 0 2.6 1.8 4.6 4.4 4.6z"/><path d="M17 21V6"/><path d="M17 10c0-2.6 1.8-4.6 4.4-4.6 0 2.6-1.8 4.6-4.4 4.6z"/>')
};
const CROP_ICON = {
  wheat: 'grain', rice: 'grain', maize: 'cob', cotton: 'boll', beet: 'root', faba: 'pod', clover: 'clover',
  sesame: 'pod', peanut: 'pod', sugarcane: 'cane', tomato: 'round', potato: 'root', onion: 'bulb', garlic: 'bulb',
  cucumber: 'long', pepper: 'long', eggplant: 'long', okra: 'pod', strawberry: 'berry', bean: 'pod', cabbage: 'clover',
  citrus: 'round', mango: 'round', grape: 'berry', palm: 'palm', banana: 'long', apple: 'round', peach: 'round',
  soybean: 'pod', squash: 'long', watermelon: 'round', melon: 'round', cantaloupe: 'round', pea: 'pod',
  cowpea: 'pod', guava: 'round', pear: 'round', plum: 'round', apricot: 'round', stored: 'grain',
  olive: 'round', protected: 'house'
};
const PART_ICON = { leaf: 'leaf', stem: 'stem', fruit: 'round', root: 'root', plant: 'whole' };
const icon = (id) => ICONS[CROP_ICON[id] || 'leaf'];
const partIcon = (id) => ICONS[PART_ICON[id] || 'leaf'];

/* ---------- state ---------- */
const ENTRIES = [].concat(E_FIELD, E_VEG, E_FRUIT, (typeof E_BOOK !== 'undefined' ? E_BOOK : []));
const CROP_BY_ID = Object.fromEntries(CROPS.map((c) => [c.id, c]));
const ENTRY_BY_ID = Object.fromEntries(ENTRIES.map((e) => [e.id, e]));
const TAG_BY_ID = Object.fromEntries(TAGS.map((t) => [t.id, t]));
const PART_BY_ID = Object.fromEntries(PARTS.map((p) => [p.id, p]));

let LANG = (() => { try { return localStorage.getItem('haqel-lang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } })();
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || k;
const pick = (o) => (o && (o[LANG] !== undefined ? o[LANG] : o.ar)) || '';

let diag = { crop: null, part: null, tags: new Set() };
let cam = { photo: null, saved: false, stream: null };

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const entriesFor = (cropId) => ENTRIES.filter((e) => e.c === cropId);
const cropName = (id) => { const c = CROP_BY_ID[id]; return c ? pick(c) : ''; };
const entryName = (e) => pick({ ar: e.ar, en: e.en });

function egBadge(level) {
  const map = { eg: ['b-eg', t('egVerified')], partial: ['b-partial', t('egPartial')], intl: ['b-intl', t('egIntl')] };
  const [cls, label] = map[level] || map.partial;
  return `<span class="badge ${cls}">${esc(label)}</span>`;
}
function kindBadge(k) {
  const l = KIND_LABEL[k] || { ar: k, en: k };
  return `<span class="badge b-${esc(k)}">${esc(pick(l))}</span>`;
}
function srcList(ids) {
  return (ids || []).map((id) => {
    const s = SOURCES[id];
    if (!s) return '';
    const name = esc(pick(s));
    const note = s.note ? ` <span class="tiny muted">(${esc(pick(s.note))})</span>` : '';
    return s.url
      ? `<li>${s.url ? `<a class="src-link" href="${esc(s.url)}" target="_blank" rel="noopener">${name}</a>` : name}${note}</li>`
      : `<li>${name}${note}</li>`;
  }).join('');
}
function isRegEg(name) {
  if (!window.EG_ACTIVES) return false;
  const first = String(name).toLowerCase().split(/[\s+/,-]/)[0].replace(/[^a-z]/g, '');
  if (first.length < 4) return false;
  return window.EG_ACTIVES.some((a) => a.toLowerCase().replace(/[^a-z]/g, '').startsWith(first));
}

/* ---------- storage (IndexedDB for cases) ---------- */
function db() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('haqel', 1);
    req.onupgradeneeded = () => {
      const d = req.result;
      if (!d.objectStoreNames.contains('cases')) d.createObjectStore('cases', { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function caseAdd(item) {
  const d = await db();
  return new Promise((resolve, reject) => {
    const tx = d.transaction('cases', 'readwrite');
    tx.objectStore('cases').put(item);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}
async function caseAll() {
  const d = await db();
  return new Promise((resolve, reject) => {
    const tx = d.transaction('cases', 'readonly');
    const r = tx.objectStore('cases').getAll();
    r.onsuccess = () => resolve((r.result || []).sort((a, b) => b.ts - a.ts));
    r.onerror = () => reject(r.error);
  });
}
async function caseDel(id) {
  const d = await db();
  return new Promise((resolve, reject) => {
    const tx = d.transaction('cases', 'readwrite');
    tx.objectStore('cases').delete(id);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

/* ---------- diagnosis engine ---------- */
/* Weighted symptom match. Every sign is weighted by how rare it is inside the
   crop: a sign only one card carries counts far more than one seven cards
   share. A ceiling tied to the strength of what was selected keeps a single
   generic sign from reading as a confident answer. */
function rank(cropId, part, selected) {
  const sel = new Set(selected);
  if (!sel.size) return [];
  const pool = entriesFor(cropId).filter((e) => !e.book);
  const N = pool.length || 1;
  const count = {};
  for (const e of pool) for (const tg of e.tags) count[tg] = (count[tg] || 0) + 1;
  const spec = (id) => (N <= 1 ? 1 : 1 - ((count[id] || 1) - 1) / (N - 1));
  const wgt = (id) => spec(id) + 0.25;
  const selIds = [...sel];
  const strength = selIds.reduce((a, id) => a + spec(id), 0);
  const ceiling = 0.32 + 0.63 * Math.min(1, strength / 1.7);
  const selW = selIds.reduce((a, id) => a + wgt(id), 0) || 1;
  const out = [];
  for (const e of pool) {
    const hit = e.tags.filter((x) => sel.has(x));
    if (!hit.length) continue;
    const matchedW = hit.reduce((a, id) => a + wgt(id), 0);
    const rest = e.tags.filter((x) => !sel.has(x));
    const extraW = rest.reduce((a, id) => a + wgt(id), 0);
    const coverage = matchedW / selW;
    const extraRatio = extraW / (extraW + matchedW || 1);
    let s = ceiling * coverage * (1 - 0.15 * extraRatio);
    const partMatch = e.parts.includes(part);
    if (!partMatch) s *= 0.75;
    else if (e.parts.length === 1) s += 0.03;
    const matchedSpec = hit.reduce((a, id) => a + spec(id), 0);
    out.push({ e, s: Math.min(0.95, s), hit, rest, partMatch, matchedSpec, spec });
  }
  out.sort((a, b) => b.s - a.s || b.matchedSpec - a.matchedSpec || a.e.id.localeCompare(b.e.id));
  return out;
}

/* When the top two sit within 3 points the app says so instead of putting one
   of them ahead, and names the one sign that would separate them. */
function separation(rows) {
  if (rows.length < 2 || rows[0].s - rows[1].s >= 0.03) return null;
  const sign = (r) => r.rest.slice().sort((a, b) => r.spec(b) - r.spec(a))[0];
  return { a: rows[0], b: rows[1], signA: sign(rows[0]), signB: sign(rows[1]) };
}

function sepCallout(sep) {
  if (!sep) return '';
  const line = (r, id) => `<li><b>${esc(entryName(r.e))}</b>${id ? ` — ${esc(pick(TAG_BY_ID[id]))}` : ''}</li>`;
  return `<div class="callout callout-warn small">
    <b>${esc(t('weakSepTitle'))}</b>
    <div style="margin-top:4px">${esc(t('weakSepBody'))}</div>
    <ul style="margin:6px 0 0;padding-inline-start:18px">${line(sep.a, sep.signA)}${line(sep.b, sep.signB)}</ul>
  </div>`;
}

/* ---------- views ---------- */
function viewHome() {
  const q = (new URLSearchParams((location.hash.split('?')[1] || ''))).get('q') || '';
  if (q) return viewSearch(q);
  const groups = GROUPS.map((g) => {
    const crops = CROPS.filter((c) => c.group === g.id && entriesFor(c.id).length);
    return `
      <section class="stack">
        <div class="row-between"><h2>${esc(pick(g))}</h2><span class="small muted">${crops.length}</span></div>
        <div class="crop-grid">
          ${crops.map((c) => `
            <a class="crop-tile" href="#/crop/${c.id}">
              <span class="crop-ico">${icon(c.id)}</span>
              <span class="crop-name">${esc(pick(c))}</span>
              <span class="crop-count">${entriesFor(c.id).length} ${esc(t('entries'))}</span>
            </a>`).join('')}
        </div>
      </section>`;
  }).join('');

  return `
  <div class="stack fade">
    <section class="hero">
      <h1>${esc(t('heroTitle'))}</h1>
      <p class="lede">${esc(t('heroLede'))}</p>
      <div class="hero-actions">
        <a class="btn btn-light" href="#/key">${esc(t('keyCta'))}</a>
        <a class="btn btn-light" href="#/camera">${esc(t('camCta'))}</a>
      </div>
    </section>

    <form class="search" role="search" onsubmit="return false">
      <span class="si" aria-hidden="true">🔍</span>
      <input id="q" type="search" inputmode="search" autocomplete="off" placeholder="${esc(t('searchPh'))}" aria-label="${esc(t('searchLabel'))}">
    </form>

    <div class="row wrap small muted" style="justify-content:space-between">
      <span>${CROPS.filter((c) => entriesFor(c.id).length).length} ${esc(t('cropCount'))} · ${ENTRIES.length} ${esc(t('entryCount'))}</span>
      <span>${esc(t('aboutOffline'))} ✓</span>
    </div>


    ${groups}
  </div>`;
}

function viewSearch(q) {
  const s = q.trim().toLowerCase();
  const hits = ENTRIES.filter((e) => {
    const hay = [e.ar, e.en, e.sci, cropName(e.c), ...(e.act || []).flat()].join(' ').toLowerCase();
    return hay.includes(s);
  }).slice(0, 60);
  const cropHits = CROPS.filter((c) => (c.ar + ' ' + c.en).toLowerCase().includes(s));

  return `
  <div class="stack fade">
    <a class="btn btn-ghost" href="#/" style="align-self:flex-start">${LANG==='ar'?'→':'←'} ${esc(t('back'))}</a>
    <form class="search" role="search" onsubmit="return false">
      <span class="si" aria-hidden="true">🔍</span>
      <input id="q" type="search" value="${esc(q)}" placeholder="${esc(t('searchPh'))}" aria-label="${esc(t('searchLabel'))}">
    </form>
    ${cropHits.length ? `<div class="chips">${cropHits.map((c) => `<a class="chip" href="#/crop/${c.id}">${c.icon} ${esc(pick(c))}</a>`).join('')}</div>` : ''}
    <div class="rows">
      ${hits.length ? hits.map((e) => `
        <a class="row-card" href="#/entry/${e.id}">
          <span class="row-ico" aria-hidden="true">${icon(e.c)}</span>
          <span class="grow">
            <span class="row-title">${esc(entryName(e))}</span>
            <span class="row-sub">${esc(cropName(e.c))} · <span style="font-style:italic">${esc(e.sci)}</span></span>
          </span>
          <span class="chev" aria-hidden="true">›</span>
        </a>`).join('') : `<div class="empty">${esc(t('noResults'))}</div>`}
    </div>
  </div>`;
}

function viewCrop(cropId) {
  const c = CROP_BY_ID[cropId];
  if (!c) return viewHome();
  const list = entriesFor(cropId);
  return `
  <div class="stack fade">
    <a class="btn btn-ghost" href="#/" style="align-self:flex-start">${LANG==='ar'?'→':'←'} ${esc(t('back'))}</a>
    <div class="row" style="gap:12px">
      <span class="row-ico" style="width:52px;height:52px">${icon(c.id)}</span>
      <div class="grow">
        <h1 style="margin:0">${esc(pick(c))}</h1>
        <p class="small muted">${list.length} ${esc(t('entries'))}</p>
      </div>
    </div>
    <a class="btn btn-primary btn-block" href="#/key/${c.id}">${esc(t('keyCta'))}</a>
    <div class="rows">
      ${list.map((e) => `
        <a class="row-card" href="#/entry/${e.id}">
          <span class="grow">
            <span class="row-title">${esc(entryName(e))}</span>
            <span class="row-sub"><span style="font-style:italic">${esc(e.sci)}</span></span>
            <span class="chips" style="margin-top:8px">${kindBadge(e.k)}${egBadge(e.eg)}</span>
          </span>
          <span class="chev" aria-hidden="true">›</span>
        </a>`).join('')}
    </div>
  </div>`;
}

function viewKey(cropId, partId) {
  if (!cropId) {
    const groups = GROUPS.map((g) => {
      const crops = CROPS.filter((c) => c.group === g.id && entriesFor(c.id).length);
      return `<section class="stack"><h2>${esc(pick(g))}</h2>
        <div class="crop-grid">${crops.map((c) => `
          <a class="crop-tile" href="#/key/${c.id}">
            <span class="crop-ico">${icon(c.id)}</span>
            <span class="crop-name">${esc(pick(c))}</span>
          </a>`).join('')}</div></section>`;
    }).join('');
    return `<div class="stack fade">
      <h1>${esc(t('keyTitle'))}</h1>
      <p class="lede">${esc(t('keyIntro'))}</p>
      <div class="callout callout-info small">${esc(t('keyDisclaimer'))}</div>
      ${groups}
    </div>`;
  }

  const c = CROP_BY_ID[cropId];
  if (!partId) {
    diag.crop = cropId; diag.part = null; diag.tags = new Set();
    return `<div class="stack fade">
      <a class="btn btn-ghost" href="#/key" style="align-self:flex-start">${LANG==='ar'?'→':'←'} ${esc(t('back'))}</a>
      <div class="steps"><i class="step-dot on"></i><i class="step-dot"></i><i class="step-dot"></i></div>
      <h1>${esc(pick(c))}</h1>
      <h2>${esc(t('pickPart'))}</h2>
      <div class="rows">
        ${PARTS.map((p) => `<a class="row-card" href="#/key/${cropId}/${p.id}">
            <span class="row-ico" aria-hidden="true">${partIcon(p.id)}</span>
            <span class="grow"><span class="row-title">${esc(pick(p))}</span></span>
            <span class="chev" aria-hidden="true">›</span></a>`).join('')}
      </div>
    </div>`;
  }

  diag.crop = cropId; diag.part = partId;
  const part = PART_BY_ID[partId] || PARTS[0];
  const candidates = entriesFor(cropId).filter((e) => e.parts.includes(partId));
  const tagIds = [...new Set(candidates.flatMap((e) => e.tags))];
  const tagList = tagIds.map((id) => TAG_BY_ID[id]).filter(Boolean);
  const results = rank(cropId, partId, [...diag.tags]);
  const sep = separation(results);

  return `<div class="stack fade">
    <a class="btn btn-ghost" href="#/key/${cropId}" style="align-self:flex-start">${LANG==='ar'?'→':'←'} ${esc(t('back'))}</a>
    <div class="steps"><i class="step-dot on"></i><i class="step-dot on"></i><i class="step-dot ${diag.tags.size ? 'on' : ''}"></i></div>
    <div class="row-between">
      <h1 style="margin:0">${esc(pick(c))}</h1>
      <span class="badge b-eg">${esc(pick(part))}</span>
    </div>

    <section class="stack">
      <h2>${esc(t('pickSigns'))}</h2>
      <div class="chips" id="tags">
        ${tagList.map((tg) => `<button type="button" class="chip" data-tag="${tg.id}" aria-pressed="${diag.tags.has(tg.id) ? 'true' : 'false'}">${esc(pick(tg))}</button>`).join('')}
      </div>
    </section>

    <section class="stack" id="results">
      <h2>${esc(t('resultsTitle'))}</h2>
      ${sepCallout(sep)}
      ${!diag.tags.size ? `<div class="empty">${esc(t('noSigns'))}</div>` :
        (!results.length ? `<div class="empty">${esc(t('noMatch'))}</div>` :
          results.slice(0, 6).map((r) => `
            <article class="result">
              <div class="row-between" style="align-items:flex-start">
                <div class="grow">
                  <h3>${esc(entryName(r.e))}</h3>
                  <div class="sci">${esc(r.e.sci)}</div>
                </div>
                ${kindBadge(r.e.k)}
              </div>
              <div class="match" aria-hidden="true"><i style="width:${Math.round(r.s * 100)}%"></i></div>
              <div class="small muted">${esc(t('match'))}: ${Math.round(r.s * 100)}%</div>
              <div class="why" style="margin-top:8px">
                <b class="ok">✔ ${esc(t('matched'))}:</b> ${r.hit.map((id) => esc(pick(TAG_BY_ID[id]))).join(' · ')}
              </div>
              ${r.rest.length ? `<div class="why"><b class="no">＋ ${esc(t('expect'))}:</b> ${r.rest.map((id) => esc(pick(TAG_BY_ID[id]))).join(' · ')}</div>` : ''}
              <div class="why" style="margin-top:6px"><b>${esc(t('conditions'))}:</b> ${esc(pick(r.e.cond))}</div>
              <a class="btn btn-light btn-block" style="margin-top:12px" href="#/entry/${r.e.id}">${esc(t('openEntry'))}</a>
            </article>`).join(''))
      }
    </section>

    <div class="callout callout-info small">${esc(t('keyDisclaimer'))}</div>
  </div>`;
}

function viewPhotoDiag(cropId, partId) {
  if (!cam.photo) {
    return `<div class="stack fade">
      <h1>${esc(t('photoDiag'))}</h1>
      <div class="empty">${esc(t('photoNone'))}</div>
      <a class="btn btn-primary btn-block" href="#/camera">${esc(t('camTitle'))}</a>
    </div>`;
  }

  const shot = `
    <div class="shot-strip"><img src="${cam.photo}" alt="${esc(t('photoDiag'))}"></div>
    <div class="tiny muted">${esc(t('photoNote'))}</div>`;

  const head = `<h1>${esc(t('photoDiag'))}</h1>`;

  if (!cropId) {
    const groups = GROUPS.map((g) => {
      const crops = CROPS.filter((c) => c.group === g.id && entriesFor(c.id).length);
      if (!crops.length) return '';
      return `<section class="stack"><h2>${esc(pick(g))}</h2>
        <div class="crop-grid">${crops.map((c) => `
          <a class="crop-tile" href="#/photo/${c.id}">
            <span class="crop-ico">${icon(c.id)}</span>
            <span class="crop-name">${esc(pick(c))}</span>
          </a>`).join('')}</div></section>`;
    }).join('');
    return `<div class="stack fade">
      <a class="btn btn-ghost" href="#/camera" style="align-self:flex-start">${LANG === 'ar' ? '→' : '←'} ${esc(t('camTitle'))}</a>
      ${head}
      <p class="lede">${esc(t('photoDiagIntro'))}</p>
      ${shot}
      <div class="steps"><i class="step-dot on"></i><i class="step-dot"></i><i class="step-dot"></i></div>
      <h2>${esc(t('stepCrop'))}</h2>
      ${groups}
    </div>`;
  }

  const c = CROP_BY_ID[cropId];
  if (!partId) {
    diag.crop = cropId; diag.part = null; diag.tags = new Set();
    return `<div class="stack fade">
      <a class="btn btn-ghost" href="#/photo" style="align-self:flex-start">${LANG === 'ar' ? '→' : '←'} ${esc(t('back'))}</a>
      ${shot}
      <div class="steps"><i class="step-dot on"></i><i class="step-dot"></i><i class="step-dot"></i></div>
      <div class="row-between"><h1 style="margin:0">${esc(pick(c))}</h1></div>
      <h2>${esc(t('stepPart'))}</h2>
      <div class="rows">
        ${PARTS.map((p) => `<a class="row-card" href="#/photo/${cropId}/${p.id}">
            <span class="row-ico" aria-hidden="true">${partIcon(p.id)}</span>
            <span class="grow"><span class="row-title">${esc(pick(p))}</span></span>
            <span class="chev" aria-hidden="true">›</span></a>`).join('')}
      </div>
    </div>`;
  }

  diag.crop = cropId; diag.part = partId;
  const part = PART_BY_ID[partId] || PARTS[0];
  const candidates = entriesFor(cropId).filter((e) => e.parts.includes(partId));
  const tagIds = [...new Set(candidates.flatMap((e) => e.tags))];
  const tagList = tagIds.map((id) => TAG_BY_ID[id]).filter(Boolean);
  const results = rank(cropId, partId, [...diag.tags]).slice(0, 3);
  const sep = separation(results);

  return `<div class="stack fade">
    <a class="btn btn-ghost" href="#/photo/${cropId}" style="align-self:flex-start">${LANG === 'ar' ? '→' : '←'} ${esc(t('back'))}</a>
    ${shot}
    <div class="steps"><i class="step-dot on"></i><i class="step-dot on"></i><i class="step-dot ${diag.tags.size ? 'on' : ''}"></i></div>
    <div class="row-between">
      <h1 style="margin:0">${esc(pick(c))}</h1>
      <span class="badge b-eg">${esc(pick(part))}</span>
    </div>

    <section class="stack">
      <h2>${esc(t('stepSigns'))}</h2>
      <div class="chips" id="tags">
        ${tagList.map((tg) => `<button type="button" class="chip" data-tag="${tg.id}" aria-pressed="${diag.tags.has(tg.id) ? 'true' : 'false'}">${esc(pick(tg))}</button>`).join('')}
      </div>
    </section>

    <section class="stack" id="results">
      <h2>${esc(t('resultsTitle'))}</h2>
      ${sepCallout(sep)}
      ${!diag.tags.size ? `<div class="empty">${esc(t('noSigns'))}</div>` :
        (!results.length ? `<div class="empty">${esc(t('noMatch'))}</div>` :
          results.map((r, i) => `
            <article class="result">
              <div class="row-between" style="align-items:flex-start">
                <div class="grow">
                  ${i === 0 && !sep ? `<div class="tiny muted">${esc(t('likely'))}</div>` : ''}
                  <h3>${esc(entryName(r.e))}</h3>
                  <div class="sci">${esc(r.e.sci)}</div>
                </div>
                ${kindBadge(r.e.k)}
              </div>
              <div class="match" aria-hidden="true"><i style="width:${Math.round(r.s * 100)}%"></i></div>
              <div class="small muted">${esc(t('match'))}: ${Math.round(r.s * 100)}%</div>
              <div class="why" style="margin-top:8px">
                <b class="ok">✔ ${esc(t('matched'))}:</b> ${r.hit.map((id) => esc(pick(TAG_BY_ID[id]))).join(' · ')}
              </div>
              ${r.rest.length ? `<div class="why"><b class="no">＋ ${esc(t('expect'))}:</b> ${r.rest.map((id) => esc(pick(TAG_BY_ID[id]))).join(' · ')}</div>` : ''}
              <div class="why" style="margin-top:6px"><b>${esc(t('conditions'))}:</b> ${esc(pick(r.e.cond))}</div>
              <div class="why" style="margin-top:6px"><b>${esc(t('confirmWhat'))}:</b> ${esc(t('confirmBody'))}</div>
              <a class="btn btn-light btn-block" style="margin-top:12px" href="#/entry/${r.e.id}">${esc(t('openEntry'))}</a>
            </article>`).join(''))
      }
    </section>

    <div class="callout callout-info small">${esc(t('keyDisclaimer'))}</div>
  </div>`;
}

function viewEntry(id) {
  const e = ENTRY_BY_ID[id];
  if (!e) return viewHome();
  const c = CROP_BY_ID[e.c] || {};
  return `<div class="stack fade">
    <a class="btn btn-ghost" href="#/crop/${e.c}" style="align-self:flex-start">${LANG==='ar'?'→':'←'} ${esc(c.ar ? pick(c) : t('back'))}</a>

    <div class="entry-head">
      <h1 style="margin:0">${esc(entryName(e))}</h1>
      ${e.sci ? `<div class="sci">${esc(e.sci)}</div>` : ''}
      <div class="chips" style="margin-top:4px">${kindBadge(e.k)}${egBadge(e.eg)}<span class="badge b-eg">${esc(pick(c))}</span>${e.book ? `<span class="badge b-partial">${esc(t('fromBook'))}</span>` : ''}</div>
    </div>

    <section class="fact">
      <div class="k">${esc(t('symptoms'))}</div>
      ${(e.book && ((LANG === 'ar' ? e.sym.ar : e.sym.en) || []).length) ? `<div class="tiny muted" style="margin-bottom:6px">${esc(t('ocrNote'))}</div>` : ''}
      ${(((LANG === 'ar' ? e.sym.ar : (e.sym.en && e.sym.en.length ? e.sym.en : e.sym.ar)) || []).length)
        ? `<ul>${(LANG === 'ar' ? e.sym.ar : (e.sym.en && e.sym.en.length ? e.sym.en : e.sym.ar)).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`
        : `<div class="small muted">${esc(t('notInBook'))}</div>`}
    </section>

    <section class="fact">
      <div class="k">${esc(t('conditions'))}</div>
      <div>${esc(pick(e.cond))}</div>
    </section>

    ${(e.act && e.act.length) ? `<section class="stack">
      <div class="row-between"><h2>${esc(t('actives'))}</h2></div>
      <div class="actives">
        ${(e.act || []).map(([en, ar]) => `
          <div class="active">
            <div class="grow">
              <div class="an">${esc(LANG === 'ar' ? (ar || en) : en)}</div>
              ${(LANG === 'ar' ? en : ar) ? `<div class="aen">${esc(LANG === 'ar' ? en : ar)}</div>` : ''}
            </div>
            ${isRegEg(en) ? `<span class="badge b-eg">${esc(t('registeredEg'))}</span>` : ''}
          </div>`).join('')}
      </div>
      ${(e.book && e.prods) ? `<div class="small muted">${esc(t('bookProducts'))}: ${e.prods}</div>` : ''}
      <div class="callout callout-warn small"><b>${esc(t('disclaimer'))}:</b> ${esc(t('activesNote'))}</div>
    </section>` : ''}

    ${(!(e.act && e.act.length) && e.book) ? `<section class="fact">
      <div class="k">${esc(t('actives'))}</div>
      <div class="small muted">${esc(t('actNotRead'))}</div>
    </section>` : ''}

    ${(e.book && e.ref && ENTRY_BY_ID[e.ref]) ? `<a class="btn btn-primary btn-block" href="#/entry/${e.ref}">${esc(t('readFull'))}: ${esc(entryName(ENTRY_BY_ID[e.ref]))}</a>` : ''}
    ${e.eg === 'intl' ? `<div class="callout callout-red small">${esc(t('egIntlNote'))}</div>` : ''}
    ${e.eg === 'partial' ? `<div class="callout callout-warn small">${esc(t('egPartialNote'))}</div>` : ''}

    <section class="fact">
      <div class="k">${esc(t('sources'))}</div>
      <ul class="list-plain small">${srcList(e.src)}</ul>
    </section>

    <div class="footnote">${esc(t('disclaimerBody'))}</div>
  </div>`;
}

function viewCamera() {
  const secure = window.isSecureContext;
  return `<div class="stack fade">
    <h1>${esc(t('camTitle'))}</h1>
    <p class="lede">${esc(t('camIntro'))}</p>

    <div class="cam-frame ${cam.photo ? '' : 'is-empty'}" id="camFrame">
      ${cam.photo ? `<img id="shot" src="${cam.photo}" alt="${esc(t('camTitle'))}">` : `<div style="text-align:center"><div style="color:#7E9A86">${ICONS.camera}</div><div class="small" style="margin-top:10px;color:#9CB3A2">${esc(t('camEmpty'))}</div></div>`}
    </div>

    <div class="cam-actions">
      <label class="btn btn-primary btn-block" for="fileCam">${esc(t('camOpen'))}</label>
      <input id="fileCam" type="file" accept="image/*" capture="environment" hidden>
      <label class="btn btn-light btn-block" for="fileGal">${esc(t('camChoose'))}</label>
      <input id="fileGal" type="file" accept="image/*" hidden>
      ${secure ? `<button type="button" class="btn btn-ghost btn-block" id="liveBtn">${esc(t('camLive'))}</button>` : `<div class="callout callout-info small">${esc(t('camHttps'))}</div>`}
      ${cam.photo ? `
        <a class="btn btn-primary btn-block" href="#/photo">${esc(t('photoDiag'))}</a>
        <button type="button" class="btn btn-light btn-block" id="sendBtn">${esc(t('camSend'))}</button>
        <div class="row" style="gap:10px">
          <button type="button" class="btn btn-light grow" id="saveBtn">${cam.saved ? '✓ ' + esc(t('camSaved')) : esc(t('camSave'))}</button>
          <button type="button" class="btn btn-ghost grow" id="retakeBtn">${esc(t('camRetake'))}</button>
        </div>` : ''}
    </div>

    <section class="callout callout-info">
      <b>${esc(t('camWhat'))}</b><br>${esc(t('camWhatBody'))}
    </section>
    <div id="shareNote"></div>
  </div>`;
}

function viewCases(items) {
  return `<div class="stack fade">
    <h1>${esc(t('casesTitle'))}</h1>
    ${!items.length ? `<div class="empty">${esc(t('casesEmpty'))}</div>` : `
      <div class="rows">
        ${items.map((it) => `
          <div class="case">
            <img src="${it.thumb}" alt="">
            <div class="cmeta">
              <div class="cname">${esc(it.cropName || t('camPending'))}</div>
              <div class="cdate">${new Date(it.ts).toLocaleString(LANG === 'ar' ? 'ar-EG' : 'en-GB')}</div>
              <div class="tiny muted">${esc(t('camPending'))}</div>
            </div>
            <button type="button" class="chip-btn" data-del="${it.id}">${esc(t('casesDelete'))}</button>
          </div>`).join('')}
      </div>`}
  </div>`;
}

function viewAbout() {
  const counts = {
    crops: CROPS.filter((c) => entriesFor(c.id).length).length,
    entries: ENTRIES.length,
    eg: ENTRIES.filter((e) => e.eg === 'eg').length,
    partial: ENTRIES.filter((e) => e.eg === 'partial').length,
    intl: ENTRIES.filter((e) => e.eg === 'intl').length
  };
  return `<div class="stack fade">
    <h1>${esc(t('aboutTitle'))}</h1>
    <p class="lede">${esc(t('aboutBody'))}</p>

    <div class="card">
      <div class="row wrap" style="gap:8px">
        <span class="badge b-eg">${counts.crops} ${esc(t('cropCount'))}</span>
        <span class="badge b-eg">${counts.entries} ${esc(t('entryCount'))}</span>
        <span class="badge b-eg">${counts.eg} ${esc(t('egVerified'))}</span>
        <span class="badge b-partial">${counts.partial} ${esc(t('egPartial'))}</span>
        <span class="badge b-intl">${counts.intl} ${esc(t('egIntl'))}</span>
      </div>
      <div class="divider"></div>
      <h3>${esc(t('aboutScope'))}</h3>
      <p class="small" style="margin-top:6px">${esc(t('aboutScopeBody'))}</p>
      <div class="divider"></div>
      <h3>${esc(t('aboutLimits'))}</h3>
      <p class="small" style="margin-top:6px">${esc(t('aboutLimitsBody'))}</p>
      <div class="divider"></div>
      <h3>${esc(t('aboutInstall'))}</h3>
      <p class="small" style="margin-top:6px">${esc(t('aboutInstallBody'))}</p>
      <div class="divider"></div>
      <h3>${esc(t('aboutOffline'))}</h3>
      <p class="small" style="margin-top:6px">${esc(t('aboutOfflineBody'))}</p>
    </div>

    <div class="callout callout-warn"><b>${esc(t('disclaimer'))}:</b> ${esc(t('disclaimerBody'))}</div>

    <section class="stack">
      <h2>${esc(t('aboutSources'))}</h2>
      <ul class="list-plain small">${srcList(Object.keys(SOURCES).filter((k) => k !== 'intl'))}</ul>
      <ul class="list-plain small">${srcList(['intl'])}</ul>
    </section>
  </div>`;
}

/* ---------- render ---------- */
let CASES = [];

function setLang(l) {
  LANG = l;
  try { localStorage.setItem('haqel-lang', l); } catch (e) {}
  document.documentElement.lang = l === 'ar' ? 'ar' : 'en';
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  const b = $('#langBtn');
  if (b) b.textContent = l === 'ar' ? 'EN' : 'ع';
  render();
}

function render() {
  const main = $('#main');
  const h = location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = h.split('?');
  const seg = pathPart.split('/').filter(Boolean);

  let html = '';
  if (!seg.length || seg[0] === '') html = viewHome();
  else if (seg[0] === 'search') html = viewSearch(new URLSearchParams(queryPart || '').get('q') || '');
  else if (seg[0] === 'crop') html = viewCrop(seg[1]);
  else if (seg[0] === 'key') {
    if (seg[1] && seg[2]) {
      diag.crop = seg[1]; diag.part = seg[2];
      const tq = new URLSearchParams(queryPart || '').get('t');
      if (tq !== null) diag.tags = new Set(tq.split(',').filter((x) => TAG_BY_ID[x]));
    }
    html = viewKey(seg[1], seg[2]);
  }
  else if (seg[0] === 'entry') html = viewEntry(seg[1]);
  else if (seg[0] === 'camera') html = viewCamera();
  else if (seg[0] === 'photo') {
    if (seg[1] && seg[2]) {
      diag.crop = seg[1]; diag.part = seg[2];
      const tq = new URLSearchParams(queryPart || '').get('t');
      if (tq !== null) diag.tags = new Set(tq.split(',').filter((x) => TAG_BY_ID[x]));
    }
    html = viewPhotoDiag(seg[1], seg[2]);
  }
  else if (seg[0] === 'cases') html = viewCases(CASES);
  else if (seg[0] === 'about') html = viewAbout();
  else html = viewHome();

  main.innerHTML = html;
  main.classList.remove('fade'); void main.offsetWidth; main.classList.add('fade');
  window.scrollTo(0, 0);

  // tabs
  document.querySelectorAll('.tabbar a').forEach((a) => {
    const k = a.dataset.tab;
    const on = (k === 'home' && (!seg.length || seg[0] === '' || seg[0] === 'crop' || seg[0] === 'entry' || seg[0] === 'search'))
      || (k === 'key' && seg[0] === 'key')
      || (k === 'camera' && (seg[0] === 'camera' || seg[0] === 'photo'))
      || (k === 'about' && (seg[0] === 'about' || seg[0] === 'cases'));
    a.classList.toggle('active', on);
  });

  wire();
}

/* ---------- wiring ---------- */
function wire() {
  const q = $('#q');
  if (q) {
    q.addEventListener('input', () => {
      const v = q.value.trim();
      const target = v ? `#/search?q=${encodeURIComponent(v)}` : '#/';
      if (location.hash !== target) history.replaceState(null, '', target);
      const main = $('#main');
      main.innerHTML = v ? viewSearch(v) : viewHome();
      wire();
      const q2 = $('#q');
      if (q2) { q2.focus(); q2.setSelectionRange(q2.value.length, q2.value.length); }
    });
  }

  document.querySelectorAll('#tags [data-tag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.tag;
      if (diag.tags.has(id)) diag.tags.delete(id); else diag.tags.add(id);
      render();
      const r = $('#results');
      if (r && diag.tags.size) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  for (const id of ['fileCam', 'fileGal']) {
    const inp = $('#' + id);
    if (!inp) continue;
    inp.addEventListener('change', async () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      cam.photo = await downscale(f);
      cam.saved = false;
      render();
    });
  }

  const liveBtn = $('#liveBtn');
  if (liveBtn) {
    liveBtn.addEventListener('click', async () => {
      if (cam.stream) { stopStream(); return; }
      try {
        const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        cam.stream = s;
        const frame = $('#camFrame');
        frame.innerHTML = `<video id="vid" playsinline autoplay muted></video>`;
        $('#vid').srcObject = s;
        liveBtn.textContent = '⏹ ' + t('camStop');
        const shotBtn = document.createElement('button');
        shotBtn.type = 'button';
        shotBtn.className = 'btn btn-amber btn-block';
        shotBtn.textContent = '◉ ' + t('camOpen');
        shotBtn.onclick = () => {
          const v = $('#vid');
          const cv = document.createElement('canvas');
          cv.width = v.videoWidth; cv.height = v.videoHeight;
          cv.getContext('2d').drawImage(v, 0, 0);
          cam.photo = cv.toDataURL('image/jpeg', 0.85);
          cam.saved = false;
          stopStream();
          render();
        };
        liveBtn.after(shotBtn);
      } catch (e) {
        const note = $('#shareNote');
        if (note) note.innerHTML = `<div class="callout callout-warn small">${esc(t('camHttps'))}</div>`;
      }
    });
  }

  const sendBtn = $('#sendBtn');
  if (sendBtn) {
    sendBtn.addEventListener('click', async () => {
      const note = $('#shareNote');
      try {
        const blob = await (await fetch(cam.photo)).blob();
        const file = new File([blob], 'haqel-photo.jpg', { type: 'image/jpeg' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], text: t('camCaption') });
          return;
        }
        throw new Error('no-share');
      } catch (e) {
        if (note) note.innerHTML = `<div class="callout callout-warn small">${esc(t('camNoShare'))}</div>`;
        savePhoto();
      }
    });
  }

  const saveBtn = $('#saveBtn');
  if (saveBtn) saveBtn.addEventListener('click', savePhoto);

  const retakeBtn = $('#retakeBtn');
  if (retakeBtn) retakeBtn.addEventListener('click', () => { cam.photo = null; cam.saved = false; render(); });

  document.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', async () => {
      await caseDel(b.dataset.del);
      CASES = await caseAll();
      render();
    });
  });
}

function stopStream() {
  if (cam.stream) { cam.stream.getTracks().forEach((x) => x.stop()); cam.stream = null; }
}

async function savePhoto() {
  if (!cam.photo) return;
  const item = { id: 'c' + Date.now(), ts: Date.now(), photo: cam.photo, thumb: cam.photo, cropName: '' };
  try {
    await caseAdd(item);
    cam.saved = true;
    CASES = await caseAll();
    const b = $('#saveBtn');
    if (b) b.textContent = '✓ ' + t('camSaved');
  } catch (e) { /* storage may be unavailable */ }
}

function downscale(file, max = 1400, quality = 0.85) {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * scale);
      cv.height = Math.round(img.height * scale);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      resolve(cv.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(''); };
    img.src = url;
  });
}

/* ---------- boot ---------- */
(function boot() {
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (urlLang === 'en' || urlLang === 'ar') LANG = urlLang;
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  const b = $('#langBtn');
  if (b) { b.textContent = LANG === 'ar' ? 'EN' : 'ع'; b.addEventListener('click', () => setLang(LANG === 'ar' ? 'en' : 'ar')); }
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
  window.addEventListener('hashchange', render);
  render();
  caseAll().then((items) => { CASES = items; if (location.hash.includes('cases')) render(); }).catch(() => {});
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
