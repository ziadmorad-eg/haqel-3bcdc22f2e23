/* حقل — البيانات الأساسية: المصادر، مفردات الأعراض، المحاصيل */

const SOURCES = {
  apc: {
    ar: 'لجنة مبيدات الآفات الزراعية — وزارة الزراعة: كتاب التوصيات المعتمدة لمكافحة الآفات الزراعية (طبعة 2018، والطبعة الحالية 2026)',
    en: 'Agricultural Pesticides Committee, Ministry of Agriculture — Approved Recommendations for Agricultural Pest Control (2018 edition; current edition 2026)',
    url: 'https://agricultureegypt.com/uploads/Committees/PDF/Recommendations_2018.pdf',
    note: { ar: 'الطبعة الأحدث 2026 منشورة على apc.gov.eg', en: 'The current 2026 edition is published on apc.gov.eg' }
  },
  reg: {
    ar: 'كشف مبيدات الآفات الزراعية المسجلة في مصر حتى أول مايو 2023 (لجنة المبيدات)',
    en: 'Register of agricultural pesticides registered in Egypt up to 1 May 2023 (Agricultural Pesticides Committee)',
    url: 'https://agricultureegypt.com/uploads/mobedat%20mayo.pdf',
    note: { ar: 'استُخدم للتأكد أن المادة الفعالة مسجلة في مصر', en: 'Used to check that an active ingredient is registered in Egypt' }
  },
  arcwheat: {
    ar: 'معهد بحوث أمراض النباتات — مركز البحوث الزراعية: النشرة الإرشادية لأهم أمراض القمح في مصر (2019)',
    en: 'Plant Pathology Research Institute, Agricultural Research Center — Extension bulletin on the main wheat diseases in Egypt (2019)',
    url: 'https://alfallahalyoum.news/%D8%A7%D9%84%D9%81%D9%84%D8%A7%D8%AD-%D8%A7%D9%84%D9%8A%D9%88%D9%85-%D9%8A%D9%86%D8%B4%D8%B1-%D8%A7%D9%84%D9%86%D8%B4%D8%B1%D8%A9-%D8%A7%D9%84%D8%A5%D8%B1%D8%B4%D8%A7%D8%AF%D9%8A%D8%A9-%D9%84.html/'
  },
  arcwheat2: {
    ar: 'معهد بحوث أمراض النباتات — توصيات مزارعي القمح قبل الموسم',
    en: 'Plant Pathology Research Institute — pre-season recommendations to wheat growers',
    url: 'https://www.agricultureegypt.com/News/39745/%D9%85%D8%B9%D9%87%D8%AF_%D8%A3%D9%85%D8%B1%D8%A7%D8%B6_%D8%A7%D9%84%D9%86%D8%A8%D8%A7%D8%AA%D8%A7%D8%AA_%D9%8A%D8%B5%D8%AF%D8%B1_6_%D8%AA%D9%88%D8%B5%D9%8A%D8%A7%D8%AA_%D9%87%D8%A7%D9%85%D8%A9_%D9%84%D9%85%D8%B2%D8%A7%D8%B1%D8%B9%D9%8A_%D8%A7%D9%84%D9%82%D9%85%D8%AD/'
  },
  rust9: {
    ar: 'لجنة المبيدات (طبعة 2023): الصدأ الأصفر المخطط في القمح — مظاهر الإصابة والمبيدات المعتمدة',
    en: 'Agricultural Pesticides Committee (2023 edition): yellow stripe rust of wheat — symptoms and approved pesticides',
    url: 'https://agricultureegypt.com/News/40057/%D8%A7%D9%84%D8%B5%D8%AF%D8%A3_%D8%A7%D9%84%D8%A3%D8%B5%D9%81%D8%B1_%D8%A7%D9%84%D9%85%D8%AE%D8%B7%D8%B7_%D9%81%D9%8A_%D8%A7%D9%84%D9%82%D9%85%D8%AD.._%D8%A7%D9%84%D8%B2%D8%B1%D8%A7%D8%B9%D8%A9_%D8%AA%D9%88%D8%B5%D9%8A_%D8%A8%D9%809_%D9%85%D8%A8%D9%8A%D8%AF%D8%A7%D8%AA_%D9%84%D9%85%D9%83%D8%A7%D9%81%D8%AD%D8%AA%D9%87/'
  },
  verconTomato: {
    ar: 'وزارة الزراعة — مشروع الربط بين الإرشاد والبحوث (فيركون): نشرة زراعة وإنتاج الطماطم رقم 408/1998',
    en: 'Ministry of Agriculture — VERCON extension bulletin: tomato production, no. 408/1998',
    url: 'http://www.vercon.sci.eg/extpub/Tomato/TOMATO.htm'
  },
  vercon: {
    ar: 'وزارة الزراعة — مشروع فيركون: فهرس النشرات الإرشادية للمحاصيل',
    en: 'Ministry of Agriculture — VERCON index of crop extension bulletins',
    url: 'http://www.vercon.sci.eg/extpub/main.asp'
  },
  tuta: {
    ar: 'لجنة المبيدات (طبعة 2023): توتا أبسولوتا في الطماطم — مظاهر الإصابة و36 مركباً معتمداً',
    en: 'Agricultural Pesticides Committee (2023 edition): Tuta absoluta on tomato — symptoms and 36 approved products',
    url: 'https://www.agricultureegypt.com/News/41471/%D8%A7%D9%84%D8%B2%D8%B1%D8%A7%D8%B9%D8%A9_%D8%AA%D8%AD%D8%AF%D8%AF_36_%D9%85%D8%A8%D9%8A%D8%AF%D8%A7_%D9%84%D9%85%D9%83%D8%A7%D9%81%D8%AD%D8%A9_36_%D9%85%D8%A8%D9%8A%D8%AF%D8%A7_%D9%84%D9%85%D9%83%D8%A7%D9%81%D8%AD%D8%A9__%D8%AA%D9%88%D8%AA%D8%A7_%D8%A7%D8%A8%D8%B3%D9%84%D9%8A%D9%88%D8%AA%D8%A7_%D9%81%D9%89_%D8%A7%D9%84%D8%B7%D9%85%D8%A7%D8%B7%D9%85/'
  },
  potato: {
    ar: 'بوابة الزراعة المصرية: الأمراض الشائعة التي تصيب البطاطس',
    en: 'Egyptian agriculture portal: common diseases of potato',
    url: 'https://www.agricultureegypt.com/uploads/amrad.pdf'
  },
  potatoBul: {
    ar: 'بوابة مصر الزراعية: نشرة زراعة وإنتاج البطاطس',
    en: 'Egypt agriculture portal: potato production bulletin',
    url: 'https://misrelzraea.com/wp-content/uploads/2024/03/%D8%A7%D9%84%D8%A8%D8%B7%D8%A7%D8%B7%D8%B3_compressed.pdf'
  },
  rice: {
    ar: 'بوابة الزراعة المصرية: أهم الأمراض التي تصيب محصول الأرز',
    en: 'Egyptian agriculture portal: the main diseases of rice',
    url: 'https://www.agricultureegypt.com/uploads/orz.pdf'
  },
  citrus: {
    ar: 'بوابة مصر الزراعية: نشرة الموالح',
    en: 'Egypt agriculture portal: citrus bulletin',
    url: 'https://misrelzraea.com/wp-content/uploads/2024/03/%D8%A7%D9%84%D9%85%D9%88%D8%A7%D9%84%D8%AD_compressed.pdf'
  },
  citrusScale: {
    ar: 'لجنة المبيدات (طبعة 2023): الحشرات القشرية في الموالح — 30 مبيداً معتمداً',
    en: 'Agricultural Pesticides Committee (2023 edition): scale insects on citrus — 30 approved products',
    url: 'https://www.agricultureegypt.com/News/40103/%D8%A7%D9%84%D8%AD%D8%B4%D8%B1%D8%A7%D8%AA_%D8%A7%D9%84%D9%82%D8%B4%D8%B1%D9%8A%D8%A9_%D9%81%D9%8A_%D8%A7%D9%84%D9%85%D9%88%D8%A7%D9%84%D8%AD_..30_%D9%85%D8%A8%D9%8A%D8%AF_%D9%85%D8%B9%D8%AA%D9%85%D8%AF_%D9%84%D9%85%D9%83%D8%A7%D9%81%D8%AD%D8%AA%D9%87%D8%A7_/'
  },
  mango: {
    ar: 'بوابة مصر الزراعية: نشرة المانجو',
    en: 'Egypt agriculture portal: mango bulletin',
    url: 'https://misrelzraea.com/wp-content/uploads/2024/03/%D9%86%D8%B4%D8%B1%D8%A9-%D8%A7%D9%84%D9%85%D8%A7%D9%86%D8%AC%D9%88-%D8%B7%D8%A8%D8%B9_compressed.pdf'
  },
  rpw: {
    ar: 'موقع الأهرام التعاوني والزراعي: سوسة النخيل الحمراء والاتجاهات الحديثة لمكافحتها',
    en: 'Ahram agricultural portal: red palm weevil and current control approaches',
    url: 'https://agri.ahram.org.eg/News/134895.aspx'
  },
  lateWilt: {
    ar: 'المجلة المصرية لأمراض النبات: مقاومة الذبول المتأخر (Magnaporthiopsis maydis) في هجن الذرة المصرية',
    en: 'Egyptian Journal of Phytopathology: resistance to late wilt (Magnaporthiopsis maydis) in Egyptian maize hybrids',
    url: 'https://doi.org/10.21608/ejp.2023.210777.1093'
  },
  lateWilt2: {
    ar: 'المجلة المصرية لأمراض النبات: أثر الذبول المتأخر على محصول الذرة',
    en: 'Egyptian Journal of Phytopathology: impact of late wilt on maize yield',
    url: 'https://doi.org/10.21608/ejp.2014.95629'
  },
  citrusNem: {
    ar: 'المجلة المصرية لعلم النيماتودا: إدارة الآفات ومسببات الأمراض في الموالح بمصر',
    en: 'Egyptian Journal of Agronematology: management of pests and pathogens of citrus in Egypt',
    url: 'https://doi.org/10.21608/ejaj.2021.183231'
  },
  arcPPI: {
    ar: 'معهد بحوث وقاية النباتات — مركز البحوث الزراعية (الصفحة الرسمية)',
    en: 'Plant Protection Research Institute, Agricultural Research Center (official page)',
    url: 'https://www.arc.sci.eg/affiliate/24/%D9%85%D8%B9%D9%87%D8%AF-%D8%A8%D8%AD%D9%88%D8%AB-%D9%88%D9%82%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D9%86%D8%A8%D8%A7%D8%AA%D8%A7%D8%AA'
  },
  intl: {
    ar: 'مراجع وقاية النبات الدولية (وصف المسبب والأعراض) — ليست مرجعاً مصرياً',
    en: 'International crop-protection references (pathogen and symptom description) — not an Egyptian source',
    url: '',
    note: { ar: 'يحتاج تأكيداً من الإرشاد المصري', en: 'Needs confirmation from Egyptian extension material' }
  }
};

/* مفردات الأعراض — يختار منها المهندس ما يراه في الحقل */
const TAGS = [
  { id: 'yellow-specks',      ar: 'بقع صفراء صغيرة',                    en: 'Small yellow spots',              part: 'leaf' },
  { id: 'yellow-stripes',     ar: 'خطوط صفراء طولية',                   en: 'Yellow stripes along the leaf',   part: 'leaf' },
  { id: 'orange-pustules',    ar: 'بثرات برتقالية مسحوقية',             en: 'Orange powdery pustules',         part: 'leaf' },
  { id: 'brown-pustules',     ar: 'بثرات بنية مسحوقية',                 en: 'Brown powdery pustules',          part: 'leaf' },
  { id: 'dark-pustules-stem', ar: 'بثرات داكنة على الساق',              en: 'Dark pustules on the stem',       part: 'stem' },
  { id: 'white-powder',       ar: 'طبقة بيضاء دقيقية على السطح',        en: 'White powdery coating',           part: 'leaf' },
  { id: 'yellow-top-white-under', ar: 'بقع صفراء أعلى الورقة وزغب أبيض أسفلها', en: 'Yellow on top, white down beneath', part: 'leaf' },
  { id: 'white-fuzz-underside', ar: 'زغب أبيض على السطح السفلي',        en: 'White downy growth underneath',   part: 'leaf' },
  { id: 'water-soaked',       ar: 'بقع مائية داكنة غير منتظمة',         en: 'Water-soaked dark lesions',       part: 'leaf' },
  { id: 'concentric-spots',   ar: 'بقع بنية بحلقات متداخلة',            en: 'Brown spots with concentric rings', part: 'leaf' },
  { id: 'small-round-spots',  ar: 'بقع صغيرة مستديرة',                  en: 'Small round spots',               part: 'leaf' },
  { id: 'purple-blotch',      ar: 'بقع بنفسجية أو أرجوانية',            en: 'Purplish blotches',               part: 'leaf' },
  { id: 'leaf-mines',         ar: 'أنفاق متعرجة داخل نصل الورقة',       en: 'Serpentine mines inside the leaf', part: 'leaf' },
  { id: 'leaf-holes',         ar: 'ثقوب في الأوراق',                    en: 'Holes eaten in the leaves',       part: 'leaf' },
  { id: 'leaf-curl',          ar: 'تجعد وتبرقش الأوراق',                en: 'Curling and mottling',            part: 'leaf' },
  { id: 'mosaic',             ar: 'تبرقش واصفرار متباين',               en: 'Mosaic mottle',                   part: 'leaf' },
  { id: 'yellowing-lower',    ar: 'اصفرار الأوراق السفلية',             en: 'Yellowing of lower leaves',       part: 'leaf' },
  { id: 'leaf-drop',          ar: 'تساقط الأوراق',                      en: 'Leaf drop',                       part: 'leaf' },
  { id: 'stunting',           ar: 'تقزم وضعف عام في النمو',             en: 'Stunting and weak growth',        part: 'plant' },
  { id: 'yellow-patches-field', ar: 'بقع صفراء متفرقة في الحقل',        en: 'Scattered yellow patches in the field', part: 'plant' },
  { id: 'wilt-midday',        ar: 'ذبول وقت الظهيرة يتحسن ليلاً',        en: 'Wilting at midday, recovering at night', part: 'plant' },
  { id: 'wilt-sudden-green',  ar: 'ذبول مفاجئ والأوراق خضراء',          en: 'Sudden wilt with leaves still green', part: 'plant' },
  { id: 'stem-hollow',        ar: 'تجويف وتآكل الساق من الداخل',        en: 'Hollow, rotted stem inside',      part: 'stem' },
  { id: 'dead-heart',         ar: 'موت القلب أو القمة النامية',         en: 'Dead heart',                      part: 'stem' },
  { id: 'lodging',            ar: 'رقاد النباتات',                      en: 'Lodging',                         part: 'plant' },
  { id: 'canker',             ar: 'تقرحات على الساق أو الفرع',          en: 'Cankers on stem or branch',       part: 'stem' },
  { id: 'damping-off',        ar: 'موت البادرات عند سطح التربة',        en: 'Seedling collapse at soil level',  part: 'root' },
  { id: 'root-galls',         ar: 'عقد على الجذور',                     en: 'Galls on the roots',              part: 'root' },
  { id: 'root-rot',           ar: 'تعفن الجذور أو التاج',               en: 'Root or crown rot',               part: 'root' },
  { id: 'honeydew-sooty',     ar: 'إفرازات لزجة وطبقة سوداء',           en: 'Sticky honeydew and sooty mould', part: 'leaf' },
  { id: 'whitefly-cloud',     ar: 'حشرات بيضاء تتطاير عند لمس النبات',  en: 'Whiteflies rising when disturbed', part: 'leaf' },
  { id: 'aphid-colonies',     ar: 'تجمعات منّ على القمم والأوراق',      en: 'Aphid colonies on shoots',        part: 'leaf' },
  { id: 'silver-scarring',    ar: 'بقع فضية وخطوط مع براز أسود',        en: 'Silvery patches with black frass', part: 'leaf' },
  { id: 'mite-webbing',       ar: 'خيوط دقيقة وحبيبات على السطح السفلي', en: 'Fine webbing and stippling beneath', part: 'leaf' },
  { id: 'caterpillar-frass',  ar: 'يرقات وفضلات بين الأوراق',           en: 'Caterpillars and frass',          part: 'leaf' },
  { id: 'fruit-bore-hole',    ar: 'ثقب في الثمرة مع فضلات',             en: 'Bore hole in the fruit with frass', part: 'fruit' },
  { id: 'boll-rot',           ar: 'تعفن اللوز',                          en: 'Rotten bolls',                    part: 'fruit' },
  { id: 'root-grub',          ar: 'يرقات في التربة تقطع الجذور',        en: 'Soil grubs cutting roots',        part: 'root' },
  { id: 'scale-insects',      ar: 'قشور مستديرة على الأفرع والثمار',    en: 'Scales on twigs and fruit',       part: 'stem' },
  { id: 'mealybug',           ar: 'كتل قطنية بيضاء على الأفرع',         en: 'White cottony mealybugs',         part: 'stem' },
  { id: 'ants-climbing',      ar: 'نمل متسلق على النبات',               en: 'Ants climbing the plant',         part: 'stem' },
  { id: 'shoot-malformation', ar: 'تشوه الأفرع والأزهار',               en: 'Malformed shoots and panicles',   part: 'plant' },
  { id: 'fruit-rot-soft',     ar: 'تعفن طري على الثمار',                en: 'Soft rot on fruit',               part: 'fruit' },
  { id: 'fruit-spots-sunken', ar: 'بقع غائرة على الثمار',               en: 'Sunken spots on fruit',           part: 'fruit' },
  { id: 'fruit-drop',         ar: 'تساقط الثمار الصغيرة',               en: 'Young fruit drop',                part: 'fruit' },
  { id: 'panicle-neck-rot',   ar: 'تعفن رقبة السنبلة',                  en: 'Rot at the panicle neck',         part: 'plant' },
  { id: 'smut-mass',          ar: 'كتلة مسحوقية سوداء مكان الحبوب',     en: 'Black powdery mass replacing grain', part: 'plant' },
  { id: 'ear-discolour',      ar: 'تلون السنابل',                       en: 'Discoloured ears',                part: 'plant' },
  { id: 'white-rot-bulb',     ar: 'تعفن أبيض للبصلة مع أفلام سوداء',    en: 'White rot of the bulb with black films', part: 'root' },
  { id: 'bulb-soft-rot',      ar: 'تعفن طري للبصلة',                    en: 'Soft rot of the bulb',            part: 'root' },
  { id: 'tuber-rot',          ar: 'تعفن الدرنات',                       en: 'Rotten tubers',                   part: 'root' },
  { id: 'tuber-mines',        ar: 'أنفاق داخل الدرنات',                 en: 'Mines inside tubers',             part: 'root' },
  { id: 'seed-rot',           ar: 'تعفن التقاوي قبل الإنبات',           en: 'Seed rotting before emergence',   part: 'root' }
];

const PARTS = [
  { id: 'leaf',  ar: 'الأوراق',       en: 'Leaves' },
  { id: 'stem',  ar: 'الساق والفرع',  en: 'Stem or branch' },
  { id: 'fruit', ar: 'الثمار والقرون', en: 'Fruit and pods' },
  { id: 'root',  ar: 'الجذور والبصلة والدرنة', en: 'Roots, bulbs, tubers' },
  { id: 'plant', ar: 'النبات كله',    en: 'The whole plant' }
];

const CROPS = [
  { id: 'wheat',    ar: 'القمح',        en: 'Wheat',        icon: '🌾', group: 'field' },
  { id: 'maize',    ar: 'الذرة الشامية', en: 'Maize',        icon: '🌽', group: 'field' },
  { id: 'rice',     ar: 'الأرز',        en: 'Rice',         icon: '🍚', group: 'field' },
  { id: 'cotton',   ar: 'القطن',        en: 'Cotton',       icon: '🧵', group: 'field' },
  { id: 'beet',     ar: 'بنجر السكر',   en: 'Sugar beet',   icon: '🍠', group: 'field' },
  { id: 'faba',     ar: 'الفول البلدي', en: 'Faba bean',    icon: '🫘', group: 'field' },
  { id: 'clover',   ar: 'البرسيم المصري', en: 'Egyptian clover', icon: '🍀', group: 'field' },
  { id: 'sesame',   ar: 'السمسم',       en: 'Sesame',       icon: '🌱', group: 'field' },
  { id: 'peanut',   ar: 'الفول السوداني', en: 'Peanut',     icon: '🥜', group: 'field' },
  { id: 'sugarcane',ar: 'قصب السكر',    en: 'Sugarcane',    icon: '🎋', group: 'field' },
  { id: 'tomato',   ar: 'الطماطم',      en: 'Tomato',       icon: '🍅', group: 'veg' },
  { id: 'potato',   ar: 'البطاطس',      en: 'Potato',       icon: '🥔', group: 'veg' },
  { id: 'onion',    ar: 'البصل',        en: 'Onion',        icon: '🧅', group: 'veg' },
  { id: 'garlic',   ar: 'الثوم',        en: 'Garlic',       icon: '🧄', group: 'veg' },
  { id: 'cucumber', ar: 'الخيار',       en: 'Cucumber',     icon: '🥒', group: 'veg' },
  { id: 'pepper',   ar: 'الفلفل',       en: 'Pepper',       icon: '🌶️', group: 'veg' },
  { id: 'eggplant', ar: 'الباذنجان',    en: 'Eggplant',     icon: '🍆', group: 'veg' },
  { id: 'okra',     ar: 'البامية',      en: 'Okra',         icon: '🌿', group: 'veg' },
  { id: 'strawberry', ar: 'الفراولة',   en: 'Strawberry',   icon: '🍓', group: 'veg' },
  { id: 'bean',     ar: 'الفاصوليا',    en: 'Green bean',   icon: '🫛', group: 'veg' },
  { id: 'cabbage',  ar: 'الكرنب',       en: 'Cabbage',      icon: '🥬', group: 'veg' },
  { id: 'citrus',   ar: 'الموالح (البرتقال)', en: 'Citrus', icon: '🍊', group: 'fruit' },
  { id: 'mango',    ar: 'المانجو',      en: 'Mango',        icon: '🥭', group: 'fruit' },
  { id: 'grape',    ar: 'العنب',        en: 'Grape',        icon: '🍇', group: 'fruit' },
  { id: 'palm',     ar: 'نخيل البلح',   en: 'Date palm',    icon: '🌴', group: 'fruit' },
  { id: 'banana',   ar: 'الموز',        en: 'Banana',       icon: '🍌', group: 'fruit' },
  { id: 'apple',    ar: 'التفاح',       en: 'Apple',        icon: '🍎', group: 'fruit' },
  { id: 'peach',    ar: 'الخوخ',        en: 'Peach',        icon: '🍑', group: 'fruit' },
  { id: 'olive',    ar: 'الزيتون',      en: 'Olive',        icon: '🫒', group: 'fruit' },
  { id: 'soybean', ar: 'فول الصويا', en: 'Soybean', icon: '🌱', group: 'field' },
  { id: 'squash', ar: 'الكوسة', en: 'Squash', icon: '🥒', group: 'veg' },
  { id: 'watermelon', ar: 'البطيخ', en: 'Watermelon', icon: '🍉', group: 'veg' },
  { id: 'melon', ar: 'الشمام', en: 'Melon', icon: '🍈', group: 'veg' },
  { id: 'cantaloupe', ar: 'الكانتالوب', en: 'Cantaloupe', icon: '🍈', group: 'veg' },
  { id: 'pea', ar: 'البسلة', en: 'Pea', icon: '🫛', group: 'veg' },
  { id: 'cowpea', ar: 'اللوبيا', en: 'Cowpea', icon: '🫘', group: 'veg' },
  { id: 'guava', ar: 'الجوافة', en: 'Guava', icon: '🍐', group: 'fruit' },
  { id: 'pear', ar: 'الكمثرى', en: 'Pear', icon: '🍐', group: 'fruit' },
  { id: 'plum', ar: 'البرقوق', en: 'Plum', icon: '🍑', group: 'fruit' },
  { id: 'apricot', ar: 'المشمش', en: 'Apricot', icon: '🍑', group: 'fruit' },
  { id: 'stored', ar: 'الحاصلات المخزونة', en: 'Stored produce', icon: '🌾', group: 'field' },
  { id: 'protected',ar: 'الزراعة المحمية (صوب وأنفاق)', en: 'Protected cultivation (greenhouses and tunnels)', icon: '🏠', group: 'protected' }
];

const GROUPS = [
  { id: 'field',     ar: 'محاصيل حقلية', en: 'Field crops' },
  { id: 'veg',       ar: 'خضر',          en: 'Vegetables' },
  { id: 'fruit',     ar: 'فاكهة',        en: 'Fruit' },
  { id: 'soybean', ar: 'فول الصويا', en: 'Soybean', icon: '🌱', group: 'field' },
  { id: 'squash', ar: 'الكوسة', en: 'Squash', icon: '🥒', group: 'veg' },
  { id: 'watermelon', ar: 'البطيخ', en: 'Watermelon', icon: '🍉', group: 'veg' },
  { id: 'melon', ar: 'الشمام', en: 'Melon', icon: '🍈', group: 'veg' },
  { id: 'cantaloupe', ar: 'الكانتالوب', en: 'Cantaloupe', icon: '🍈', group: 'veg' },
  { id: 'pea', ar: 'البسلة', en: 'Pea', icon: '🫛', group: 'veg' },
  { id: 'cowpea', ar: 'اللوبيا', en: 'Cowpea', icon: '🫘', group: 'veg' },
  { id: 'guava', ar: 'الجوافة', en: 'Guava', icon: '🍐', group: 'fruit' },
  { id: 'pear', ar: 'الكمثرى', en: 'Pear', icon: '🍐', group: 'fruit' },
  { id: 'plum', ar: 'البرقوق', en: 'Plum', icon: '🍑', group: 'fruit' },
  { id: 'apricot', ar: 'المشمش', en: 'Apricot', icon: '🍑', group: 'fruit' },
  { id: 'stored', ar: 'الحاصلات المخزونة', en: 'Stored produce', icon: '🌾', group: 'field' },
  { id: 'protected', ar: 'زراعة محمية',  en: 'Protected cultivation' }
];
