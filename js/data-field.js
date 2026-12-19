/* حقل — بنود المحاصيل الحقلية */

const E_FIELD = [
  /* ===== القمح ===== */
  {
    id: 'wheat-yellow-rust', c: 'wheat', k: 'fungal',
    ar: 'الصدأ الأصفر (المخطط)', en: 'Yellow (stripe) rust',
    sci: 'Puccinia striiformis f. sp. tritici',
    parts: ['leaf', 'plant'],
    tags: ['yellow-stripes', 'yellow-specks', 'ear-discolour'],
    sym: {
      ar: ['بثرات صفراء صغيرة مسحوقية مرتبة في خطوط طولية موازية لمحور الورقة، تترك أثراً أصفر على اليد عند مسحها', 'تظهر البثرات على الأوراق والسيقان وأغماد الأوراق وداخل سنابل بعض الأصناف'],
      en: ['Small yellow powdery pustules in long stripes parallel to the leaf vein; they leave a yellow smear on your hand', 'Pustules appear on leaves, stems, leaf sheaths and inside the ears of susceptible varieties']
    },
    cond: { ar: 'حرارة منخفضة (6–12°م ليلاً و12–18°م نهاراً) مع رطوبة عالية وفرق كبير بين حرارة الليل والنهار؛ يبدأ عادة من أواخر يناير ويكتمل في مارس وأبريل، وأشد في شمال ووسط الدلتا', en: 'Cool nights (6–12 °C) and mild days (12–18 °C) with high humidity and a wide day–night gap; starts late January and develops through March–April' },
    act: [['Tebuconazole', 'تيبوكونازول'], ['Propiconazole', 'بروبيكونازول'], ['Cyproconazole', 'سيبروكونازول'], ['Azoxystrobin', 'أزوكسيستروبين'], ['Triadimenol', 'ترياديمينول']],
    src: ['arcwheat', 'rust9', 'apc'], eg: 'eg'
  },
  {
    id: 'wheat-leaf-rust', c: 'wheat', k: 'fungal',
    ar: 'الصدأ البرتقالي (صدأ الأوراق)', en: 'Leaf (orange) rust',
    sci: 'Puccinia triticina',
    parts: ['leaf'],
    tags: ['orange-pustules', 'yellow-specks'],
    sym: {
      ar: ['بثرات مستديرة إلى بيضاوية برتقالية مبعثرة على السطح العلوي للورقة، لا تلتحم مع بعضها، وتترك مسحوقاً بنياً فاتحاً على اليد', 'في نهاية الموسم تتحول البثرات إلى بثرات سوداء غير منفجرة'],
      en: ['Round to oval orange pustules scattered on the upper leaf surface, not merging, leaving light brown powder on the hand', 'Late in the season the pustules turn into black, non-erupting telia']
    },
    cond: { ar: 'حرارة متوسطة (15–20°م ليلاً و20–30°م نهاراً) ورطوبة عالية؛ يظهر من فبراير وينتشر في الدلتا ويقل جنوباً', en: 'Moderate temperatures (15–20 °C at night, 20–30 °C by day) and high humidity; appears in February, worse in the Delta' },
    act: [['Tebuconazole', 'تيبوكونازول'], ['Propiconazole', 'بروبيكونازول'], ['Cyproconazole', 'سيبروكونازول'], ['Azoxystrobin', 'أزوكسيستروبين']],
    src: ['arcwheat', 'apc'], eg: 'eg'
  },
  {
    id: 'wheat-stem-rust', c: 'wheat', k: 'fungal',
    ar: 'الصدأ الأسود (صدأ الساق)', en: 'Stem (black) rust',
    sci: 'Puccinia graminis f. sp. tritici',
    parts: ['stem', 'leaf', 'plant'],
    tags: ['dark-pustules-stem', 'brown-pustules', 'lodging'],
    sym: {
      ar: ['بثرات بنية داكنة إلى سوداء مستطيلة على الساق وأغماد الأوراق وحامل السنبلة، جلدها ممزق عند نضج البثرات', 'الإصابة الشديدة تهتك الأنسجة وتؤدي إلى رقاد النباتات'],
      en: ['Dark brown to black elongated pustules on stems, sheaths and the ear stalk, with torn epidermis', 'Severe attacks destroy tissue and lodge the crop']
    },
    cond: { ar: 'حرارة معتدلة إلى مرتفعة (15–24°م ليلاً و20–35°م نهاراً) مع رطوبة عالية؛ يظهر من أواخر مارس', en: 'Mild to warm nights (15–24 °C) and warm days (20–35 °C) with high humidity; appears from late March' },
    act: [['Propiconazole', 'بروبيكونازول'], ['Tebuconazole', 'تيبوكونازول'], ['Cyproconazole', 'سيبروكونازول'], ['Azoxystrobin', 'أزوكسيستروبين']],
    src: ['arcwheat', 'apc'], eg: 'eg'
  },
  {
    id: 'wheat-loose-smut', c: 'wheat', k: 'fungal',
    ar: 'التفحم السائب', en: 'Loose smut',
    sci: 'Ustilago tritici',
    parts: ['plant'],
    tags: ['smut-mass', 'ear-discolour'],
    sym: {
      ar: ['السنبلة كلها تتحول إلى كتلة مسحوقية سوداء من جراثيم الفطر، ولا يبقى منها إلا المحور', 'السنابل المصابة تخرج قبل السليمة ببضعة أيام'],
      en: ['The whole ear turns into a black powdery mass of spores, leaving only the rachis', 'Infected ears emerge a few days ahead of healthy ones']
    },
    cond: { ar: 'العدوى محمولة داخل التقاوي (عدوى داخلية)؛ الرطوبة والحرارة المعتدلة أثناء التزهير تزيد الإصابة في الموسم التالي، والزراعة بتقاوي غير معتمدة هي المدخل الأساسي', en: 'Seed-borne (internal infection); the next crop is infected at flowering, and farm-saved seed is the main entry route' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل'], ['Thiophanate-methyl', 'ثيوفانات-ميثيل'], ['Tebuconazole', 'تيبوكونازول']],
    src: ['arcwheat', 'apc'], eg: 'eg'
  },
  {
    id: 'wheat-powdery-mildew', c: 'wheat', k: 'fungal',
    ar: 'البياض الدقيقي', en: 'Powdery mildew',
    sci: 'Blumeria graminis f. sp. tritici',
    parts: ['leaf', 'stem'],
    tags: ['white-powder', 'yellowing-lower'],
    sym: {
      ar: ['بقع رمادية بيضاء باهتة على الأوراق يتكون فوقها المظهر الدقيقي الأبيض على السطح العلوي، ثم ينتقل إلى السطح السفلي', 'عند اشتداد الإصابة تظهر أجسام سوداء صغيرة (الأجسام الثمرية)'],
      en: ['Pale grey-white patches on the leaves with a white powdery growth on the upper surface, later spreading beneath', 'Under heavy infection small black fruiting bodies appear']
    },
    cond: { ar: 'من أواخر فبراير وبداية مارس؛ حرارة معتدلة ورطوبة عالية مع كثافة نباتية كبيرة وتسميد نيتروجيني زائد', en: 'From late February into March; mild weather, high humidity, dense stands and heavy nitrogen' },
    act: [['Sulfur', 'كبريت'], ['Penconazole', 'بنكونازول'], ['Tebuconazole', 'تيبوكونازول'], ['Triadimenol', 'ترياديمينول']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'wheat-aphid', c: 'wheat', k: 'pest',
    ar: 'المن (من القمح الأخضر)', en: 'Wheat aphids (greenbug)',
    sci: 'Schizaphis graminum / Rhopalosiphum padi',
    parts: ['leaf', 'plant'],
    tags: ['aphid-colonies', 'yellowing-lower', 'stunting'],
    sym: {
      ar: ['بقع حمراء ذات مراكز سوداء على نصل الأوراق القريبة من سطح الأرض، ثم تدمير المساحة الخضراء وموت الأوراق المصابة', 'تجمعات المن على الأوراق والسنابل، وإفرازات لزجة عند اشتداد الإصابة'],
      en: ['Reddish patches with dark centres on leaves near the soil, then loss of green tissue and leaf death', 'Aphid colonies on leaves and ears, with honeydew under heavy infestation']
    },
    cond: { ar: 'أجواء دافئة جافة بعد الشتاء، وزيادة التسميد النيتروجيني، وتأخر الرشة عن موعد الفحص', en: 'Warm dry weather after winter, heavy nitrogen, and delayed monitoring' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Dimethoate', 'دايميثوات'], ['Malathion', 'ملاثيون'], ['Pymetrozine', 'بيمتروزين']],
    src: ['apc'], eg: 'eg'
  },

  /* ===== الذرة الشامية ===== */
  {
    id: 'maize-late-wilt', c: 'maize', k: 'fungal',
    ar: 'الذبول المتأخر', en: 'Late wilt',
    sci: 'Magnaporthiopsis maydis (syn. Harpophora maydis, Cephalosporium maydis)',
    parts: ['plant', 'stem', 'root'],
    tags: ['wilt-midday', 'stem-hollow', 'yellowing-lower', 'lodging'],
    sym: {
      ar: ['ذبول مفاجئ يبدأ بعد التزهير (حوالي 60–70 يوماً من الزراعة)، الأوراق السفلية تصفر وتجف من الطرف ثم يعم الذبول النبات كله', 'عند شق الساق طولياً تظهر خطوط بنية في الأنسجة الوعائية وتجويف وتآكل داخلي، وقد تنكسر الساق'],
      en: ['Sudden wilting starting after tasselling (about 60–70 days from sowing); lower leaves yellow and dry from the tip, then the whole plant wilts', 'A split stem shows brown vascular streaks and a hollow, rotted interior; stems may snap']
    },
    cond: { ar: 'مرض مصري المنشأ ومن أخطر أمراض الذرة في مصر؛ يفضله الجو الحار الجاف بعد التزهير، والأراضي الخفيفة، والزراعة المتكررة للذرة في نفس الأرض، والتقاوي غير المقاومة', en: 'A disease first described in Egypt and among the most damaging to Egyptian maize; favoured by hot dry weather after tasselling, light soils, repeated maize cropping and susceptible seed' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل'], ['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['lateWilt', 'lateWilt2', 'apc'], eg: 'eg'
  },
  {
    id: 'maize-downy-mildew', c: 'maize', k: 'fungal',
    ar: 'البياض الزغبي', en: 'Downy mildew',
    sci: 'Peronosclerospora sorghi',
    parts: ['leaf', 'plant'],
    tags: ['yellow-stripes', 'white-fuzz-underside', 'stunting'],
    sym: {
      ar: ['خطوط صفراء باهتة طويلة موازية للأوراق، وعليها زغب أبيض على السطح السفلي في الصباح الرطب', 'النباتات المصابة تقزم وتخرج لها أفرع جانبية وتسنبل مبكراً'],
      en: ['Long pale yellow stripes parallel to the veins with white downy growth beneath in humid mornings', 'Infected plants are stunted, tiller excessively and tassel early']
    },
    cond: { ar: 'رطوبة عالية وندى غزير وحرارة 20–28°م في أول 3–4 أسابيع من عمر النبات؛ التربة المشبعة والزراعة المتأخرة تزيدها', en: 'High humidity, heavy dew and 20–28 °C in the first 3–4 weeks; waterlogged soil and late sowing worsen it' },
    act: [['Metalaxyl-M', 'ميتالاكسيل-إم'], ['Mancozeb', 'مانكوزيب'], ['Fosetyl-Al', 'فوسيتيل ألومنيوم']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'maize-fall-armyworm', c: 'maize', k: 'pest',
    ar: 'دودة الحشد الخريفية', en: 'Fall armyworm',
    sci: 'Spodoptera frugiperda',
    parts: ['leaf', 'plant'],
    tags: ['leaf-holes', 'caterpillar-frass', 'dead-heart'],
    sym: {
      ar: ['ثقوب وتمزق في الأوراق الغضة مع فضلات ناعمة تشبه نشارة الخشب في قلب النبات', 'اليرقة الكبيرة تحمل شرائط طولية وعلامة Y مقلوبة على الرأس، وتتغذى على القلب فتموت القمة'],
      en: ['Ragged holes in young leaves with sawdust-like frass in the whorl', 'Older larvae have lengthwise stripes and an inverted Y on the head; feeding in the whorl kills the growing point']
    },
    cond: { ar: 'حرارة دافئة (أعلى من 20°م) وزراعة متأخرة؛ الحشرة وصلت إلى مصر عام 2019 وتهاجم الذرة في الصيف، والفراشات نشطة ليلاً', en: 'Warm weather (above 20 °C) and late planting; the pest reached Egypt in 2019 and attacks summer maize' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Spinosad', 'سبينوساد'], ['Bacillus thuringiensis', 'باسيلوس ثورينجينسيس'], ['Methomyl', 'ميثوميل']],
    src: ['apc', 'arcPPI'], eg: 'partial'
  },
  {
    id: 'maize-stem-borer', c: 'maize', k: 'pest',
    ar: 'ثاقبات الساق (الدودة القرمزية)', en: 'Pink stem borer and corn borer',
    sci: 'Sesamia cretica / Ostrinia nubilalis',
    parts: ['stem', 'plant'],
    tags: ['dead-heart', 'stem-hollow', 'lodging'],
    sym: {
      ar: ['موت القلب في النباتات الصغيرة وذبول الأوراق المركزية، ثم ثقوب دخول وخروج في الساق', 'عند شق الساق تظهر أنفاق داخلية ويرقات وردية أو كريمية، والنبات قد ينكسر عند الرياح'],
      en: ['Dead heart in young plants and wilting of the central leaves, then entry and exit holes in the stalk', 'A split stalk shows tunnels with pinkish or cream larvae; plants snap in wind']
    },
    cond: { ar: 'من أخطر آفات الذرة في مصر؛ يزيدها تأخر الزراعة وتواجد بقايا المحصول السابق والزراعات المجاورة', en: 'One of the key maize pests in Egypt; late sowing and crop residues increase it' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Methomyl', 'ميثوميل'], ['Teflubenzuron', 'تيفلوبنزورون']],
    src: ['apc', 'arcPPI'], eg: 'eg'
  },
  {
    id: 'maize-common-smut', c: 'maize', k: 'fungal',
    ar: 'التفحم العادي', en: 'Common smut',
    sci: 'Ustilago maydis',
    parts: ['plant', 'fruit'],
    tags: ['smut-mass', 'ear-discolour'],
    sym: {
      ar: ['أورام كروية كبيرة على الكيزان أو الساق أو الأوراق تبدأ فضية ثم تنفجر إلى كتلة مسحوقية سوداء', 'النباتات المصابة تبقى أحياناً وتضعف الكيزان'],
      en: ['Large galls on the ears, stalk or leaves that start silvery and burst into a black powdery mass', 'Infected plants survive but ears are spoiled']
    },
    cond: { ar: 'جروح ميكانيكية أو حشرية في الأنسجة الغضة مع حرارة معتدلة ورطوبة، وزيادة التسميد النيتروجيني', en: 'Wounds in young tissue, mild humid weather and excess nitrogen' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الأرز ===== */
  {
    id: 'rice-blast', c: 'rice', k: 'fungal',
    ar: 'لفحة الأرز (البياض) — بما فيها لفحة الرقبة', en: 'Rice blast, including neck blast',
    sci: 'Magnaporthe oryzae (Pyricularia oryzae)',
    parts: ['leaf', 'plant'],
    tags: ['small-round-spots', 'panicle-neck-rot', 'ear-discolour'],
    sym: {
      ar: ['بقع مغزلية الشكل (تشبه العين) رمادية المركز بحدود بنية على الأوراق', 'في لفحة الرقبة يسودّ الجزء الذي تحمله السنبلة وتنكسر فتصبح السنبلة فارغة أو فارغة جزئياً'],
      en: ['Spindle-shaped spots with grey centres and brown margins on the leaves', 'In neck blast the neck blackens and breaks, leaving the panicle empty or partly filled']
    },
    cond: { ar: 'رطوبة عالية وندى طويل وحرارة 24–28°م، مع تسميد نيتروجيني زائد؛ تظهر عند التزهير وبداية تكوين الحبوب', en: 'High humidity, long dew periods, 24–28 °C and heavy nitrogen; appears at heading and grain filling' },
    act: [['Tricyclazole', 'ترايسيكلازول'], ['Isoprothiolane', 'أيزوبروثيولان'], ['Kasugamycin', 'كاسوجاميسين'], ['Azoxystrobin', 'أزوكسيستروبين'], ['Propiconazole', 'بروبيكونازول']],
    src: ['rice', 'apc'], eg: 'eg'
  },
  {
    id: 'rice-bakanae', c: 'rice', k: 'fungal',
    ar: 'التفحم الخنجري (البكانا)', en: 'Bakanae (foot rot)',
    sci: 'Fusarium fujikuroi (Gibberella fujikuroi)',
    parts: ['plant'],
    tags: ['stunting', 'yellowing-lower', 'yellow-patches-field'],
    sym: {
      ar: ['شتلات أطول من الطبيعي وأنحف ولونها أخضر باهت في المشتل، ثم تصفر وتموت', 'في الحقل تظهر نباتات طويلة جداً أو قصيرة، وقدم الساق بنية متعفنة'],
      en: ['Seedlings taller than normal, thin and pale in the nursery, later yellowing and dying', 'In the field, plants are either very tall or very short with a brown rotted foot']
    },
    cond: { ar: 'مرض محمول بالتقاوي؛ يزيد مع غمر التقاوي وعدم معاملتها، وحرارة دافئة في المشتل', en: 'Seed-borne; worsened by unprimed seed, soaking and warm nursery conditions' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل'], ['Thiophanate-methyl', 'ثيوفانات-ميثيل']],
    src: ['rice', 'apc'], eg: 'eg'
  },
  {
    id: 'rice-stem-borer', c: 'rice', k: 'pest',
    ar: 'ثاقبة ساق الأرز', en: 'Rice stem borer',
    sci: 'Chilo agamemnon',
    parts: ['stem', 'plant'],
    tags: ['dead-heart', 'panicle-neck-rot', 'stunting'],
    sym: {
      ar: ['قلوب ميتة (موت القمة) في مرحلة النمو الخضري، وسنابل بيضاء فارغة عند الإصابة المتأخرة', 'ثقوب دخول وخروج في الساق وأنفاق داخلية مع يرقات'],
      en: ['Dead hearts during vegetative growth and white empty panicles after heading', 'Entry holes and internal tunnels with larvae inside the stem']
    },
    cond: { ar: 'فراشات الجيل الأول مع بداية الزراعة، ويزيد مع بقايا القش والزراعة المتأخرة', en: 'First-generation moths at crop establishment; crop residue and late planting raise the risk' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Methomyl', 'ميثوميل'], ['Teflubenzuron', 'تيفلوبنزورون']],
    src: ['rice', 'apc'], eg: 'eg'
  },
  {
    id: 'rice-sheath-blight', c: 'rice', k: 'fungal',
    ar: 'لفحة الغمد', en: 'Sheath blight',
    sci: 'Rhizoctonia solani',
    parts: ['leaf', 'stem'],
    tags: ['water-soaked', 'concentric-spots', 'lodging'],
    sym: {
      ar: ['بقع بيضاوية كبيرة مائية على غمد الورقة قرب سطح الماء، مركزها رمادي بحدود بنية', 'تمتد الإصابة إلى الأوراق العلوية وقد ترقد النباتات'],
      en: ['Large oval water-soaked lesions on the sheath near the water line, grey centres with brown margins', 'Lesions spread to upper leaves and the crop may lodge']
    },
    cond: { ar: 'كثافة نباتية عالية ورطوبة مستمرة وتسميد نيتروجيني زائد، ودرجات حرارة 28–32°م', en: 'Dense stands, continuous humidity, heavy nitrogen and 28–32 °C' },
    act: [['Azoxystrobin', 'أزوكسيستروبين'], ['Propiconazole', 'بروبيكونازول'], ['Thiophanate-methyl', 'ثيوفانات-ميثيل']],
    src: ['rice', 'apc'], eg: 'partial'
  },

  /* ===== القطن ===== */
  {
    id: 'cotton-leafworm', c: 'cotton', k: 'pest',
    ar: 'دودة ورق القطن', en: 'Cotton leafworm',
    sci: 'Spodoptera littoralis',
    parts: ['leaf', 'fruit', 'plant'],
    tags: ['leaf-holes', 'caterpillar-frass', 'boll-rot'],
    sym: {
      ar: ['يرقات صغيرة تتغذى على الأوراق الفلقية ثم الأوراق الحقيقية والبراعم وسوق البادرات فتموت الجور المصابة', 'اليرقات الكبيرة تأكل الأوراق وتقرض البراعم واللوز، وتترك فضلات بين الأوراق'],
      en: ['Young larvae feed on cotyledons then on true leaves, buds and seedling stems, killing infected hills', 'Older larvae strip leaves and bore into squares and bolls, leaving frass']
    },
    cond: { ar: 'من أخطر آفات القطن المصري؛ تشتد الإصابة على العروتين المبكرتين، وتكثر في حقول البرسيم والذرة والبنجر المجاورة', en: 'A key pest of Egyptian cotton; worse on early plantings and where clover, maize or beet fields sit nearby' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Lufenuron', 'لوفينورون'], ['Spinosad', 'سبينوساد'], ['Bacillus thuringiensis', 'باسيلوس ثورينجينسيس'], ['Methomyl', 'ميثوميل']],
    src: ['apc', 'arcPPI'], eg: 'eg'
  },
  {
    id: 'cotton-pink-bollworm', c: 'cotton', k: 'pest',
    ar: 'دودة اللوز القرنفلية', en: 'Pink bollworm',
    sci: 'Pectinophora gossypiella',
    parts: ['fruit', 'plant'],
    tags: ['fruit-bore-hole', 'boll-rot', 'leaf-holes'],
    sym: {
      ar: ['ثقب صغير في اللوز مع تعفن داخلي وتلون اليرقة بالوردي، واللوز المصاب لا يتفتح جيداً', 'تظهر الإصابة في البراعم الزهرية أولاً ثم في اللوز'],
      en: ['A small hole in the boll with internal rot and pink larvae; infected bolls fail to open properly', 'Flower buds are attacked first, then bolls']
    },
    cond: { ar: 'حرارة مرتفعة في يوليو وأغسطس، ويزيدها تأخر جمع المحصول وترك اللوز في الحقل', en: 'Hot July–August weather; late harvest and bolls left in the field increase it' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Lambda-cyhalothrin', 'لامبدا سيهالوثرين'], ['Methomyl', 'ميثوميل']],
    src: ['apc', 'arcPPI'], eg: 'eg'
  },
  {
    id: 'cotton-whitefly', c: 'cotton', k: 'pest',
    ar: 'الذبابة البيضاء', en: 'Cotton whitefly',
    sci: 'Bemisia tabaci',
    parts: ['leaf', 'plant'],
    tags: ['whitefly-cloud', 'honeydew-sooty', 'yellowing-lower'],
    sym: {
      ar: ['حشرات بيضاء صغيرة تتطاير عند لمس النبات، وتجمعات على السطح السفلي للأوراق', 'إفرازات لزجة ينتج عنها طبقة سوداء (العفن الهبابي) على الأوراق واللوز'],
      en: ['Tiny whiteflies rise when the plant is touched, clustering on leaf undersides', 'Honeydew leads to a black sooty mould on leaves and bolls']
    },
    cond: { ar: 'جو حار جاف، وزراعات متجاورة من الخضر (الطماطم والخيار) تنقل الحشرة والفيروسات', en: 'Hot dry weather; nearby vegetable crops (tomato, cucumber) carry the insect and the viruses it transmits' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Acetamiprid', 'أسيتامبريد'], ['Pyriproxyfen', 'بيريبروكسيفين'], ['Buprofezin', 'بيوبروفيزين'], ['Spirotetramat', 'سيروتترامات']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'cotton-aphid', c: 'cotton', k: 'pest',
    ar: 'من القطن', en: 'Cotton aphid',
    sci: 'Aphis gossypii',
    parts: ['leaf', 'plant'],
    tags: ['aphid-colonies', 'leaf-curl', 'honeydew-sooty'],
    sym: {
      ar: ['تجمعات منّ أخضر مصفر على القمم النامية والسطح السفلي للأوراق', 'تجعد الأوراق وتقزم القمم مع إفرازات لزجة'],
      en: ['Yellow-green aphid colonies on growing tips and leaf undersides', 'Curled leaves, stunted tips and honeydew']
    },
    cond: { ar: 'جو دافئ جاف بعد رية غزيرة، وزيادة النيتروجين؛ الحشرة ناقلة لفيروسات', en: 'Warm dry spells and heavy nitrogen; the aphid also transmits viruses' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Pymetrozine', 'بيمتروزين'], ['Dimethoate', 'دايميثوات']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'cotton-fusarium-wilt', c: 'cotton', k: 'fungal',
    ar: 'الذبول الفيوزاريومي', en: 'Fusarium wilt',
    sci: 'Fusarium oxysporum f. sp. vasinfectum',
    parts: ['plant', 'stem', 'root'],
    tags: ['wilt-midday', 'yellowing-lower', 'root-rot'],
    sym: {
      ar: ['ذبول النباتات في بقع متفرقة، اصفرار الأوراق السفلية ثم جفافها وتساقطها', 'عند شق الساق يظهر تلون بني في الأنسجة الوعائية'],
      en: ['Wilting in scattered patches, lower leaves yellow then dry and drop', 'A split stem shows brown vascular discolouration']
    },
    cond: { ar: 'أراضي ملوثة بالفطر، وأراضٍ ثقيلة سيئة الصرف، ونيماتودا عقد الجذور تزيد الإصابة', en: 'Contaminated soils, heavy poorly drained land; root-knot nematodes make it worse' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل'], ['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'cotton-bacterial-blight', c: 'cotton', k: 'bacterial',
    ar: 'التبقع الزاوي البكتيري (اللفحة البكتيرية)', en: 'Bacterial blight (angular leaf spot)',
    sci: 'Xanthomonas citri pv. malvacearum',
    parts: ['leaf', 'fruit'],
    tags: ['water-soaked', 'small-round-spots', 'boll-rot'],
    sym: {
      ar: ['بقع زاوية مائية على الأوراق تتحول إلى بنية داكنة محددة بالعروق', 'على اللوز تظهر بقع سوداء غائرة تسبب تعفنه'],
      en: ['Angular water-soaked leaf spots turning dark brown and limited by veins', 'Sunken black spots on bolls that rot them']
    },
    cond: { ar: 'جو دافئ رطب ورياح وأمطار أو رش غزير، وتقاوي ملوثة', en: 'Warm humid weather, wind and rain or heavy sprinkler irrigation; infected seed' },
    act: [['Copper hydroxide', 'هيدروكسيد النحاس'], ['Copper oxychloride', 'أوكسيكلوريد النحاس']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== بنجر السكر ===== */
  {
    id: 'beet-cercospora', c: 'beet', k: 'fungal',
    ar: 'تبقع الأوراق (سيركوسبورا)', en: 'Cercospora leaf spot',
    sci: 'Cercospora beticola',
    parts: ['leaf'],
    tags: ['small-round-spots', 'concentric-spots', 'yellowing-lower'],
    sym: {
      ar: ['بقع صغيرة مستديرة رمادية المركز بحافة بنفسجية داكنة على الأوراق المسنة', 'البقع تتحد وتجف الأوراق فيصفر الحقل ويقل السكر'],
      en: ['Small round spots with grey centres and dark purple margins on older leaves', 'Spots merge, leaves die and sugar content falls']
    },
    cond: { ar: 'حرارة 25–30°م ورطوبة عالية وندى طويل؛ يشتد في أغسطس وسبتمبر مع الري بالرش', en: '25–30 °C with high humidity and long dew; worst in August–September, especially with sprinkler irrigation' },
    act: [['Difenoconazole', 'دايفينوكونازول'], ['Propiconazole', 'بروبيكونازول'], ['Tebuconazole', 'تيبوكونازول'], ['Mancozeb', 'مانكوزيب'], ['Copper oxychloride', 'أوكسيكلوريد النحاس']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'beet-powdery-mildew', c: 'beet', k: 'fungal',
    ar: 'البياض الدقيقي', en: 'Powdery mildew of beet',
    sci: 'Erysiphe betae',
    parts: ['leaf'],
    tags: ['white-powder', 'yellowing-lower'],
    sym: {
      ar: ['طبقة بيضاء دقيقية على سطح الأوراق تبدأ على الأوراق السفلية ثم تعم الحقل', 'الأوراق المصابة تصفر وتجف مبكراً'],
      en: ['White powdery coating starting on lower leaves and spreading across the field', 'Infected leaves yellow and die early']
    },
    cond: { ar: 'جو دافئ جاف نهاراً مع رطوبة ليلية عالية، ويشتد في أواخر الصيف', en: 'Warm dry days with humid nights, worst in late summer' },
    act: [['Sulfur', 'كبريت'], ['Penconazole', 'بنكونازول'], ['Tebuconazole', 'تيبوكونازول'], ['Difenoconazole', 'دايفينوكونازول']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'beet-fly', c: 'beet', k: 'pest',
    ar: 'ذبابة أوراق البنجر', en: 'Beet leaf miner',
    sci: 'Pegomya mixta (P. betae)',
    parts: ['leaf'],
    tags: ['leaf-mines', 'yellowing-lower'],
    sym: {
      ar: ['أنفاق متداخلة داخل نصل الورقة تظهر في صورة بقع فاتحة', 'الأوراق المصابة تذبل وتجف، ويضعف النبات في المراحل المبكرة'],
      en: ['Overlapping mines inside the leaf blade that look like pale blotches', 'Mined leaves wilt and dry, weakening young plants']
    },
    cond: { ar: 'ربيع دافئ ورطب؛ الإصابة أشد في الزراعة المتأخرة وفي الحقول المجاورة للبنجر القديم', en: 'Warm humid spring; worse in late plantings and near older beet fields' },
    act: [['Dimethoate', 'دايميثوات'], ['Lambda-cyhalothrin', 'لامبدا سيهالوثرين'], ['Cypermethrin', 'سيبرمثرين']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'beet-root-rot', c: 'beet', k: 'fungal',
    ar: 'عفن الجذور', en: 'Root rot',
    sci: 'Rhizoctonia solani / Sclerotium rolfsii',
    parts: ['root', 'plant'],
    tags: ['root-rot', 'wilt-midday', 'yellowing-lower'],
    sym: {
      ar: ['ذبول النباتات في بقع مع تعفن بني عند عنق الجذر', 'عند قلع الجذر يظهر تعفن طري أو جاف مع نمو أبيض أو بني على السطح'],
      en: ['Patches of wilting plants with brown rot at the root neck', 'Pulled roots show soft or dry rot with white or brown growth']
    },
    cond: { ar: 'أراضي ثقيلة سيئة الصرف، وري زائد، وحرارة معتدلة إلى مرتفعة', en: 'Heavy poorly drained soil, over-irrigation and warm weather' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل'], ['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الفول البلدي ===== */
  {
    id: 'faba-chocolate-spot', c: 'faba', k: 'fungal',
    ar: 'التبقع الشوكولاتي', en: 'Chocolate spot',
    sci: 'Botrytis fabae',
    parts: ['leaf', 'stem', 'fruit'],
    tags: ['small-round-spots', 'purple-blotch', 'leaf-drop'],
    sym: {
      ar: ['بقع بنية صغيرة بنفسجية الحافة على الأوراق تشبه رشات الشوكولاتة، تتحد وتصبح داكنة', 'عند اشتداد الإصابة تجف الأوراق وتسقط، وتظهر بقع على الساق والقرون'],
      en: ['Small chocolate-brown spots with purple margins on leaves that merge and darken', 'Heavy infection dries and drops leaves; spots appear on stems and pods']
    },
    cond: { ar: 'جو معتدل رطب (15–22°م) مع ندى أو أمطار ورطوبة عالية، وزراعة كثيفة وتسميد نيتروجيني زائد', en: 'Mild humid weather (15–22 °C) with dew or rain, dense stands and heavy nitrogen' },
    act: [['Chlorothalonil', 'كلوروثالونيل'], ['Mancozeb', 'مانكوزيب'], ['Thiophanate-methyl', 'ثيوفانات-ميثيل'], ['Difenoconazole', 'دايفينوكونازول'], ['Boscalid', 'بوسكاليد']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'faba-rust', c: 'faba', k: 'fungal',
    ar: 'صدأ الفول', en: 'Faba bean rust',
    sci: 'Uromyces viciae-fabae',
    parts: ['leaf', 'stem'],
    tags: ['brown-pustules', 'orange-pustules', 'leaf-drop'],
    sym: {
      ar: ['بثرات بنية محمرّة بارزة على السطح السفلي للأوراق وأعناقها', 'تساقط الأوراق المصابة مبكراً وضعف امتلاء القرون'],
      en: ['Reddish-brown raised pustules, mainly on leaf undersides and petioles', 'Infected leaves drop early and pods fill poorly']
    },
    cond: { ar: 'ربيع دافئ رطب مع ندى صباحي؛ يظهر عادة من فبراير حتى أبريل', en: 'Warm humid spring with morning dew; usually February to April' },
    act: [['Tebuconazole', 'تيبوكونازول'], ['Propiconazole', 'بروبيكونازول'], ['Mancozeb', 'مانكوزيب'], ['Sulfur', 'كبريت']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'faba-broomrape', c: 'faba', k: 'weed',
    ar: 'الهالوك', en: 'Broomrape',
    sci: 'Orobanche crenata',
    parts: ['plant', 'root'],
    tags: ['stunting', 'yellow-patches-field', 'yellowing-lower'],
    sym: {
      ar: ['نباتات قصيرة باهتة في بقع بالحقل بلا سبب ظاهر في الأوراق', 'تخرج شماريخ الهالوك البنية من التربة حول سوق الفول قبل ظهور الأزهار'],
      en: ['Short pale plants in patches with nothing obviously wrong on the leaves', 'Brown broomrape spikes emerge from the soil around faba stems before flowering']
    },
    cond: { ar: 'أرض ملوثة ببذور الهالوك، وزراعة الفول المتكررة في نفس الأرض، ودرجات حرارة التربة المعتدلة عند الإنبات', en: 'Soil infested with broomrape seed, repeated faba cropping and mild soil temperatures at emergence' },
    act: [['Glyphosate (low-rate, on tolerant varieties)', 'جليفوسيت بجرعة منخفضة على الأصناف المتحملة']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'faba-aphid', c: 'faba', k: 'pest',
    ar: 'من الفول (من الباقلاء الأسود)', en: 'Black bean aphid',
    sci: 'Aphis fabae',
    parts: ['leaf', 'plant'],
    tags: ['aphid-colonies', 'leaf-curl', 'honeydew-sooty'],
    sym: {
      ar: ['تجمعات كثيفة منّ أسود على القمم النامية والساق والأوراق السفلية', 'تجعد القمم وتوقف النمو مع إفرازات لزجة وعفن هبابي'],
      en: ['Dense black aphid colonies on growing tips, stems and lower leaves', 'Curled tips, stopped growth, honeydew and sooty mould']
    },
    cond: { ar: 'جو دافئ جاف في فبراير ومارس، وتأخر الرش عن موعد الفحص', en: 'Warm dry spells in February–March and late intervention' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Pymetrozine', 'بيمتروزين'], ['Dimethoate', 'دايميثوات']],
    src: ['apc'], eg: 'eg'
  },

  /* ===== البرسيم ===== */
  {
    id: 'clover-dodder', c: 'clover', k: 'weed',
    ar: 'الحامول', en: 'Dodder',
    sci: 'Cuscuta spp.',
    parts: ['plant'],
    tags: ['stunting', 'yellow-patches-field', 'yellowing-lower'],
    sym: {
      ar: ['خيوط صفراء برتقالية متشابكة تلتف حول سوق وأوراق البرسيم في بقع متفرقة', 'النباتات المتطفل عليها تصفر وتضعف، والحش في هذه البقع يلوث العلائق'],
      en: ['Tangled yellow-orange threads winding around clover stems in patches', 'Attacked plants yellow and weaken, and hay from those patches is contaminated']
    },
    cond: { ar: 'بذور الحامول في التربة أو في التقاوي غير النظيفة، وتنتشر بالآلات وحيوانات الحقل', en: 'Dodder seed in the soil or in uncleaned seed; spread by machinery and animals' },
    act: [['Glyphosate (spot treatment before cutting)', 'جليفوسيت موضعي قبل الحش']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'clover-mole-cricket', c: 'clover', k: 'pest',
    ar: 'الحفار (الكلب)', en: 'Mole cricket',
    sci: 'Gryllotalpa gryllotalpa',
    parts: ['root', 'plant'],
    tags: ['root-grub', 'yellow-patches-field', 'damping-off'],
    sym: {
      ar: ['أنفاق سطحية متعرجة في التربة وجور مقطوعة الجذور تذبل ثم تموت', 'الحشرة بنية مخملية بأرجل أمامية تحفر، وتنشط ليلاً'],
      en: ['Shallow winding tunnels and hills with cut roots that wilt and die', 'A velvety brown insect with digging forelegs, active at night']
    },
    cond: { ar: 'تربة رطبة وسماد بلدي غير متحلل، وتكثر في الأراضي الطينية والمواضع الرطبة؛ تشتد في الربيع والخريف', en: 'Moist soil and undecomposed manure, especially in heavy clay and damp spots; worst in spring and autumn' },
    act: [['Chlorpyrifos', 'كلوربيريفوس'], ['Malathion', 'ملاثيون']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'clover-cutworm', c: 'clover', k: 'pest',
    ar: 'الدودة القارضة', en: 'Cutworm',
    sci: 'Agrotis ipsilon',
    parts: ['plant', 'root'],
    tags: ['root-grub', 'yellow-patches-field', 'leaf-holes'],
    sym: {
      ar: ['بادرات مقروضة عند سطح التربة وتسقط على الأرض', 'يرقات رمادية داكنة تلتف على نفسها عند لمسها وتختبئ في التربة نهاراً'],
      en: ['Seedlings cut at soil level and lying on the ground', 'Dark grey larvae curl up when touched and hide in the soil by day']
    },
    cond: { ar: 'بعد رية أو مطر، وتربة رطبة، وحقول كان بها برسيم قديم أو حشائش', en: 'After irrigation or rain, moist soil, fields with old clover or weeds' },
    act: [['Chlorpyrifos', 'كلوربيريفوس'], ['Lambda-cyhalothrin', 'لامبدا سيهالوثرين'], ['Methomyl', 'ميثوميل']],
    src: ['apc'], eg: 'eg'
  },

  /* ===== السمسم ===== */
  {
    id: 'sesame-fusarium-wilt', c: 'sesame', k: 'fungal',
    ar: 'الذبول الفيوزاريومي', en: 'Fusarium wilt of sesame',
    sci: 'Fusarium oxysporum f. sp. sesami',
    parts: ['plant', 'stem'],
    tags: ['wilt-midday', 'yellowing-lower', 'stem-hollow'],
    sym: {
      ar: ['ذبول النباتات في بقع مع اصفرار الأوراق السفلية وسقوطها', 'عند شق الساق يظهر تلون بني إلى أسود في الأنسجة الوعائية'],
      en: ['Wilting in patches with lower leaves yellowing and dropping', 'A split stem shows brown to black vascular discolouration']
    },
    cond: { ar: 'أرض ملوثة، وزراعة سمسم متكررة، وحرارة مرتفعة مع رطوبة متقلبة', en: 'Infested soil, repeated sesame cropping and hot weather with uneven moisture' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل'], ['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'sesame-charcoal-rot', c: 'sesame', k: 'fungal',
    ar: 'العفن الفحمي', en: 'Charcoal rot',
    sci: 'Macrophomina phaseolina',
    parts: ['stem', 'root', 'plant'],
    tags: ['wilt-midday', 'stem-hollow', 'root-rot'],
    sym: {
      ar: ['ذبول مفاجئ في نهاية الموسم وساق رمادية باهتة', 'عند شق الساق تظهر بقع سوداء دقيقة تشبه الفحم في الأنسجة'],
      en: ['Sudden wilting late in the season with a pale grey stem', 'A split stem shows tiny black charcoal-like specks in the tissue']
    },
    cond: { ar: 'إجهاد مائي وحرارة مرتفعة (أعلى من 35°م) وتربة فقيرة؛ يشتد في الزراعة الصيفية', en: 'Moisture stress, high temperatures (above 35 °C) and poor soils' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'sesame-webworm', c: 'sesame', k: 'pest',
    ar: 'دودة السمسم (الحفار الأخضر)', en: 'Sesame webworm',
    sci: 'Antigastra catalaunalis',
    parts: ['leaf', 'plant', 'fruit'],
    tags: ['leaf-holes', 'caterpillar-frass', 'dead-heart'],
    sym: {
      ar: ['قمم نامية ملتفة بخيوط حريرية مع يرقات خضراء صغيرة بداخلها', 'ثقوب في القرون واليرقات تتغذى على البذور داخل القرن'],
      en: ['Growing tips webbed together with small green larvae inside', 'Holes in pods with larvae feeding on the seed']
    },
    cond: { ar: 'حرارة مرتفعة في يوليو وأغسطس، وزراعة متأخرة', en: 'Hot July–August weather and late sowing' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Methomyl', 'ميثوميل']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الفول السوداني ===== */
  {
    id: 'peanut-leaf-spot', c: 'peanut', k: 'fungal',
    ar: 'تبقع الأوراق (سيركوسبورا)', en: 'Early leaf spot',
    sci: 'Cercospora arachidicola / Phaeoisariopsis personata',
    parts: ['leaf'],
    tags: ['small-round-spots', 'concentric-spots', 'leaf-drop'],
    sym: {
      ar: ['بقع بنية داكنة مستديرة على السطح العلوي للأوراق بحافة صفراء', 'تساقط الأوراق مبكراً فيقل المحصول'],
      en: ['Dark brown round spots on upper leaves with a yellow halo', 'Premature leaf drop reduces yield']
    },
    cond: { ar: 'رطوبة عالية وندى غزير وحرارة 25–30°م في يوليو وأغسطس', en: 'High humidity, heavy dew and 25–30 °C in July–August' },
    act: [['Chlorothalonil', 'كلوروثالونيل'], ['Mancozeb', 'مانكوزيب'], ['Difenoconazole', 'دايفينوكونازول'], ['Tebuconazole', 'تيبوكونازول']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'peanut-rust', c: 'peanut', k: 'fungal',
    ar: 'صدأ الفول السوداني', en: 'Peanut rust',
    sci: 'Puccinia arachidis',
    parts: ['leaf'],
    tags: ['orange-pustules', 'brown-pustules', 'leaf-drop'],
    sym: {
      ar: ['بثرات برتقالية بنية على السطح السفلي للأوراق تظهر في صورة مسحوق عند لمسها', 'اشتداد الإصابة يسبب جفاف الأوراق وسقوطها'],
      en: ['Orange-brown pustules on leaf undersides that rub off as powder', 'Severe infection dries and drops the leaves']
    },
    cond: { ar: 'حرارة 25–30°م ورطوبة عالية وندى طويل', en: '25–30 °C with high humidity and long dew' },
    act: [['Tebuconazole', 'تيبوكونازول'], ['Propiconazole', 'بروبيكونازول'], ['Mancozeb', 'مانكوزيب']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'peanut-sclerotium', c: 'peanut', k: 'fungal',
    ar: 'العفن الجنوبي (تعفن القاعدة)', en: 'Southern blight',
    sci: 'Sclerotium rolfsii',
    parts: ['root', 'stem', 'plant'],
    tags: ['root-rot', 'wilt-midday', 'yellow-patches-field'],
    sym: {
      ar: ['ذبول مفاجئ للنباتات في بقع، وتعفن بني عند قاعدة الساق', 'نمو أبيض قطني على سطح التربة حول القاعدة مع حبيبات بنية صغيرة تشبه حبة الخردل'],
      en: ['Sudden wilting in patches with brown rot at the stem base', 'White cottony growth on the soil surface with small mustard-like brown bodies']
    },
    cond: { ar: 'حرارة مرتفعة (أعلى من 30°م) ورطوبة عالية وسماد بلدي غير متحلل', en: 'High temperatures (above 30 °C), high humidity and undecomposed manure' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل'], ['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== قصب السكر ===== */
  {
    id: 'sugarcane-borer', c: 'sugarcane', k: 'pest',
    ar: 'ثاقبة القصب (الدودة القرمزية)', en: 'Sugarcane stem borer',
    sci: 'Sesamia cretica',
    parts: ['stem', 'plant'],
    tags: ['dead-heart', 'stem-hollow', 'lodging'],
    sym: {
      ar: ['موت القمم النامية (القلب الميت) في العمر الصغير، وثقوب في العيدان', 'أنفاق داخلية ويرقات وردية، وقد تنكسر العيدان المصابة'],
      en: ['Dead hearts in young cane and holes in the stalks', 'Internal tunnels with pink larvae; infected stalks break']
    },
    cond: { ar: 'زراعات القصب المتجاورة والذرة، وتأخر مقاومة الجيل الأول', en: 'Nearby sugarcane and maize, and delayed control of the first generation' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Methomyl', 'ميثوميل']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'sugarcane-smut', c: 'sugarcane', k: 'fungal',
    ar: 'تفحم القصب', en: 'Sugarcane smut',
    sci: 'Sporisorium scitamineum',
    parts: ['plant', 'stem'],
    tags: ['smut-mass', 'stunting', 'stem-hollow'],
    sym: {
      ar: ['خيط أسود طويل ملتوٍ يخرج من قمة العود المصاب', 'العيدان المصابة رفيعة وقصيرة ونموها ضعيف'],
      en: ['A long black whip-like shoot from the growing point of an infected cane', 'Infected stalks are thin, short and weak']
    },
    cond: { ar: 'تقاوي ملوثة وأراضٍ بها الفطر، وحرارة دافئة ورطوبة، وزراعة أصناف قابلة للإصابة', en: 'Infected seed cane, contaminated soil, warm humid weather and susceptible varieties' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل']],
    src: ['apc'], eg: 'partial'
  }
];
