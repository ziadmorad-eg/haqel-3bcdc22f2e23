/* حقل — بنود الفاكهة والزراعة المحمية */

const E_FRUIT = [
  /* ===== الموالح ===== */
  {
    id: 'citrus-fruit-fly', c: 'citrus', k: 'pest',
    ar: 'ذبابة الفاكهة (ذبابة البحر المتوسط)', en: 'Mediterranean fruit fly',
    sci: 'Ceratitis capitata',
    parts: ['fruit'],
    tags: ['fruit-bore-hole', 'fruit-rot-soft', 'fruit-drop'],
    sym: {
      ar: ['ثقب صغير دقيق في قشرة الثمرة تحيط به هالة بنية، وقد يظهر صمغ', 'الثمار المصابة تتعفن من الداخل وتسقط قبل النضج، واليرقات بيضاء داخل اللب'],
      en: ['A tiny puncture in the rind with a brown halo, sometimes with gum', 'Infested fruit rots inside and drops before ripening; white larvae inside the flesh']
    },
    cond: { ar: 'من أخطر آفات الموالح في مصر؛ يبدأ النشاط مع دفء الجو من الربيع ويشتد في الصيف والخريف مع نضج الثمار', en: 'A key citrus pest in Egypt; activity starts with spring warmth and peaks in summer and autumn as fruit ripens' },
    act: [['Lambda-cyhalothrin', 'لامبدا سيهالوثرين'], ['Malathion', 'ملاثيون'], ['Dimethoate', 'دايميثوات'], ['Protein hydrolysate bait + insecticide', 'طُعم بروتيني مع مبيد']],
    src: ['citrus', 'apc', 'citrusNem'], eg: 'eg'
  },
  {
    id: 'citrus-red-scale', c: 'citrus', k: 'pest',
    ar: 'الحشرة القشرية الحمراء', en: 'California red scale',
    sci: 'Aonidiella aurantii',
    parts: ['stem', 'fruit', 'leaf'],
    tags: ['scale-insects', 'yellowing-lower', 'leaf-drop', 'fruit-spots-sunken'],
    sym: {
      ar: ['قشور دائرية برتقالية إلى بنية محمرة على الأفرع والثمار والأوراق', 'اصفرار الأوراق وتساقطها، ونقاط خضراء أو صفراء على الثمار تقلل قيمتها التسويقية'],
      en: ['Round orange to reddish-brown scales on twigs, fruit and leaves', 'Leaf yellowing and drop; green or yellow spots on fruit cut its market value']
    },
    cond: { ar: 'جو دافئ جاف، وأشجار مزدحمة سيئة التهوية والتقليم، وتأخر الرش عن موعد الفقس', en: 'Warm dry weather, crowded unpruned trees, and missing the crawler stage' },
    act: [['Mineral oil', 'زيت معدني'], ['Malathion', 'ملاثيون'], ['Chlorpyrifos', 'كلوربيريفوس'], ['Buprofezin', 'بيوبروفيزين']],
    src: ['citrusScale', 'citrus', 'apc'], eg: 'eg'
  },
  {
    id: 'citrus-leafminer', c: 'citrus', k: 'pest',
    ar: 'صانعة أنفاق أوراق الموالح', en: 'Citrus leafminer',
    sci: 'Phyllocnistis citrella',
    parts: ['leaf'],
    tags: ['leaf-mines', 'leaf-curl', 'stunting'],
    sym: {
      ar: ['أنفاق رفيعة فضية لامعة على الأوراق الغضة تلتف معها حافة الورقة', 'الأوراق الحديثة تتجعد وتتشوه، والأنفاق مدخل لمرض السرطان البكتيري في بعض المناطق'],
      en: ['Thin silvery mines on young leaves with the leaf edge curling over', 'New leaves twist and deform; mines can open the way to citrus canker where it occurs']
    },
    cond: { ar: 'دفعات النمو الحديث (الربيع والصيف)، ويشتد في المشاتل والأشجار الصغيرة', en: 'Flushes of new growth in spring and summer; worst in nurseries and young trees' },
    act: [['Mineral oil', 'زيت معدني'], ['Abamectin', 'أبامكتين'], ['Imidacloprid', 'إيميداكلوبريد'], ['Dimethoate', 'دايميثوات']],
    src: ['citrus', 'apc'], eg: 'eg'
  },
  {
    id: 'citrus-aphid-sooty', c: 'citrus', k: 'pest',
    ar: 'المن والعفن الهبابي', en: 'Citrus aphids and sooty mould',
    sci: 'Aphis gossypii / Aphis spiraecola',
    parts: ['leaf', 'stem'],
    tags: ['aphid-colonies', 'honeydew-sooty', 'leaf-curl'],
    sym: {
      ar: ['تجمعات منّ على الأوراق والقمم الغضة مع إفرازات لزجة', 'طبقة سوداء (عفن هبابي) تغطي الأوراق والثمار، وتجعد الأوراق الحديثة'],
      en: ['Aphid colonies on young leaves and shoots with honeydew', 'A black sooty coating on leaves and fruit, and curled new growth']
    },
    cond: { ar: 'دفعات النمو الربيعية، وجو معتدل رطب، ووجود نمل يحمي المن', en: 'Spring growth flushes, mild humid weather, and ants that protect the aphids' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Pymetrozine', 'بيمتروزين'], ['Mineral oil', 'زيت معدني']],
    src: ['citrus', 'apc'], eg: 'eg'
  },
  {
    id: 'citrus-gummosis', c: 'citrus', k: 'oomycete',
    ar: 'تصمغ الموالح (عفن التاج)', en: 'Citrus gummosis (foot and crown rot)',
    sci: 'Phytophthora citrophthora / P. parasitica',
    parts: ['stem', 'root', 'plant'],
    tags: ['canker', 'root-rot', 'yellowing-lower', 'leaf-drop'],
    sym: {
      ar: ['إفراز صمغي من قاعدة الساق مع تقرح بني داكن في اللحاء عند سطح التربة', 'اصفرار الأوراق وتقزم الشجرة وسقوطها التدريجي'],
      en: ['Gum oozing from the trunk base with a dark brown canker in the bark at soil level', 'Leaf yellowing, tree stunting and gradual decline']
    },
    cond: { ar: 'مياه الري تلامس قاعدة الساق، وسوء الصرف، وتلال ترابية مرتفعة حول الشتلة', en: 'Irrigation water hitting the trunk base, poor drainage and soil piled against the trunk' },
    act: [['Metalaxyl-M', 'ميتالاكسيل-إم'], ['Fosetyl-Al', 'فوسيتيل ألومنيوم'], ['Copper oxychloride', 'أوكسيكلوريد النحاس']],
    src: ['citrus', 'apc'], eg: 'partial'
  },

  /* ===== المانجو ===== */
  {
    id: 'mango-malformation', c: 'mango', k: 'fungal',
    ar: 'التشوه الزهري (تشوه الأزهار)', en: 'Mango malformation',
    sci: 'Fusarium mangiferae',
    parts: ['plant', 'stem'],
    tags: ['shoot-malformation', 'stunting'],
    sym: {
      ar: ['شماريخ زهرية متضخمة كثيفة لا تعقد ثماراً، تبقى على الشجرة وقتاً أطول من الطبيعي', 'تشوه النموات الخضرية (أوراق صغيرة كثيفة) وتقزم القمم'],
      en: ['Thickened, densely clustered panicles that set no fruit and stay on the tree too long', 'Malformed vegetative growth with small crowded leaves and stunted tips']
    },
    cond: { ar: 'أشجار مصابة من المشتل، وتقليم غير مطهر، وحرارة معتدلة في بداية التزهير', en: 'Infested nursery trees, unclean pruning tools, and mild temperatures at flowering' },
    act: [['Difenoconazole', 'دايفينوكونازول'], ['Thiophanate-methyl', 'ثيوفانات-ميثيل'], ['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['mango', 'apc'], eg: 'eg'
  },
  {
    id: 'mango-anthracnose', c: 'mango', k: 'fungal',
    ar: 'الأنثراكنوز', en: 'Anthracnose',
    sci: 'Colletotrichum gloeosporioides',
    parts: ['fruit', 'leaf', 'plant'],
    tags: ['fruit-spots-sunken', 'fruit-rot-soft', 'leaf-drop', 'shoot-malformation'],
    sym: {
      ar: ['بقع سوداء غائرة على الثمار تزداد بعد القطف وتسبب تعفناً طرياً', 'بقع بنية على الأوراق والشماريخ الزهرية وتساقط الأزهار'],
      en: ['Sunken black spots on fruit that enlarge after harvest into soft rot', 'Brown lesions on leaves and panicles with flower drop']
    },
    cond: { ar: 'رطوبة عالية وأمطار أو ندى أثناء التزهير والنضج، وحرارة 25–30°م', en: 'High humidity, rain or dew at flowering and ripening, and 25–30 °C' },
    act: [['Mancozeb', 'مانكوزيب'], ['Chlorothalonil', 'كلوروثالونيل'], ['Difenoconazole', 'دايفينوكونازول'], ['Copper hydroxide', 'هيدروكسيد النحاس']],
    src: ['mango', 'apc'], eg: 'eg'
  },
  {
    id: 'mango-powdery-mildew', c: 'mango', k: 'fungal',
    ar: 'البياض الدقيقي', en: 'Powdery mildew of mango',
    sci: 'Erysiphe (Oidium) mangiferae',
    parts: ['plant', 'leaf', 'fruit'],
    tags: ['white-powder', 'fruit-drop', 'shoot-malformation'],
    sym: {
      ar: ['نمو أبيض دقيقي على الشماريخ الزهرية والأوراق الغضة', 'تساقط الأزهار والعقد الصغير، وتشوه الثمار أو بقاء أثر أبيض عليها'],
      en: ['White powdery growth on panicles and young leaves', 'Flower and young fruit drop; fruit may be distorted or carry white marks']
    },
    cond: { ar: 'حرارة معتدلة (15–25°م) ورطوبة عالية أثناء التزهير، مع ندى ليلي', en: 'Mild temperatures (15–25 °C) and high humidity at flowering, with night dew' },
    act: [['Sulfur', 'كبريت'], ['Penconazole', 'بنكونازول'], ['Difenoconazole', 'دايفينوكونازول'], ['Kresoxim-methyl', 'كريسوكسيم-ميثيل']],
    src: ['mango', 'apc'], eg: 'eg'
  },
  {
    id: 'mango-scale', c: 'mango', k: 'pest',
    ar: 'الحشرات القشرية والبقات الدقيقية', en: 'Mango scale and mealybug',
    sci: 'Kilifia acuminata / Rastrococcus invadens',
    parts: ['stem', 'leaf', 'fruit'],
    tags: ['scale-insects', 'mealybug', 'honeydew-sooty', 'ants-climbing'],
    sym: {
      ar: ['قشور مسطحة أو كتل قطنية بيضاء على الأفرع والأوراق وحوامل الثمار', 'إفرازات لزجة وعفن هبابي أسود، ونمل متسلق على الشجرة'],
      en: ['Flat scales or white cottony masses on branches, leaves and fruit stalks', 'Honeydew, black sooty mould and ants climbing the tree']
    },
    cond: { ar: 'أشجار مزدحمة غير مقلمة، وجو دافئ جاف، والإفراط في النيتروجين', en: 'Crowded unpruned trees, warm dry weather and heavy nitrogen' },
    act: [['Mineral oil', 'زيت معدني'], ['Malathion', 'ملاثيون'], ['Buprofezin', 'بيوبروفيزين'], ['Imidacloprid', 'إيميداكلوبريد']],
    src: ['mango', 'apc'], eg: 'partial'
  },

  /* ===== العنب ===== */
  {
    id: 'grape-downy-mildew', c: 'grape', k: 'oomycete',
    ar: 'البياض الزغبي', en: 'Grape downy mildew',
    sci: 'Plasmopara viticola',
    parts: ['leaf', 'fruit'],
    tags: ['yellow-top-white-under', 'white-fuzz-underside', 'fruit-rot-soft', 'leaf-drop'],
    sym: {
      ar: ['بقع صفراء زيتية على السطح العلوي للأوراق يقابلها زغب أبيض على السطح السفلي', 'العناقيد المصابة يتحول حبها إلى لون بني رمادي وتجف'],
      en: ['Oily yellow spots on the upper leaf with white down beneath', 'Infected berries turn brownish-grey and dry up']
    },
    cond: { ar: 'رطوبة عالية وأمطار أو ندى غزير وحرارة 20–25°م؛ أخطر أمراض العنب في مصر', en: 'High humidity, rain or heavy dew and 20–25 °C; the most serious grape disease in Egypt' },
    act: [['Metalaxyl-M + Mancozeb', 'ميتالاكسيل-إم + مانكوزيب'], ['Cymoxanil', 'سيموكسانيل'], ['Dimethomorph', 'دايميثومورف'], ['Copper hydroxide', 'هيدروكسيد النحاس'], ['Fosetyl-Al', 'فوسيتيل ألومنيوم']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'grape-powdery-mildew', c: 'grape', k: 'fungal',
    ar: 'البياض الدقيقي', en: 'Grape powdery mildew',
    sci: 'Erysiphe necator',
    parts: ['leaf', 'fruit'],
    tags: ['white-powder', 'fruit-spots-sunken', 'leaf-curl'],
    sym: {
      ar: ['طبقة رمادية بيضاء دقيقية على الأوراق والعناقيد', 'الحبوب المصابة تتشقق وتتصلب أو تبقى صغيرة، وأحياناً تظهر بقع شبكية بنية'],
      en: ['Grey-white powdery coating on leaves and bunches', 'Infected berries crack, harden or stay small, sometimes with a brown net-like pattern']
    },
    cond: { ar: 'حرارة 20–27°م ورطوبة معتدلة، وظل كثيف داخل العناقيد', en: '20–27 °C with moderate humidity and dense shade inside the canopy' },
    act: [['Sulfur', 'كبريت'], ['Penconazole', 'بنكونازول'], ['Difenoconazole', 'دايفينوكونازول'], ['Myclobutanil', 'مايكلوبوتانيل'], ['Kresoxim-methyl', 'كريسوكسيم-ميثيل']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'grape-botrytis', c: 'grape', k: 'fungal',
    ar: 'العفن الرمادي', en: 'Botrytis bunch rot',
    sci: 'Botrytis cinerea',
    parts: ['fruit', 'leaf'],
    tags: ['fruit-rot-soft', 'leaf-drop'],
    sym: {
      ar: ['تعفن طري بني في الحبوب يغطيه نمو رمادي، ويبدأ من الحبوب المتزاحمة أو المجروحة', 'جفاف العناقيد في الرطوبة العالية'],
      en: ['Soft brown rot on berries covered with grey mould, starting where berries are tight or damaged', 'Bunches dry out under high humidity']
    },
    cond: { ar: 'رطوبة عالية وبرودة نسبية في مرحلة النضج، وعناقيد كثيفة وتهوية ضعيفة', en: 'High humidity and cooler weather at ripening, with dense bunches and poor airflow' },
    act: [['Captan', 'كابتان'], ['Boscalid', 'بوسكاليد'], ['Fludioxonil', 'فلوديوكسونيل'], ['Chlorothalonil', 'كلوروثالونيل']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'grape-berry-moth', c: 'grape', k: 'pest',
    ar: 'دودة ثمار العنب (فراشة العنب)', en: 'Grape berry moth',
    sci: 'Lobesia botrana',
    parts: ['fruit', 'plant'],
    tags: ['caterpillar-frass', 'fruit-rot-soft', 'fruit-bore-hole'],
    sym: {
      ar: ['خيوط حريرية تربط الحبوب مع فضلات ويرقات صغيرة داخل العنقود', 'الحبوب المصابة تتعفن وتتساقط، والإصابة في الأجيال المتتالية'],
      en: ['Silk threads binding berries together with frass and small larvae inside the bunch', 'Infested berries rot and drop; generations follow one another']
    },
    cond: { ar: 'ربيع دافئ، وعناقيد كثيفة، وتأخر المكافحة عن موعد الجيل الأول', en: 'Warm spring, dense bunches, and late control of the first generation' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Bacillus thuringiensis', 'باسيلوس ثورينجينسيس'], ['Methoxyfenozide', 'ميثوكسي فينوزايد']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== نخيل البلح ===== */
  {
    id: 'palm-red-weevil', c: 'palm', k: 'pest',
    ar: 'سوسة النخيل الحمراء', en: 'Red palm weevil',
    sci: 'Rhynchophorus ferrugineus',
    parts: ['stem', 'plant'],
    tags: ['canker', 'stem-hollow', 'yellowing-lower', 'dead-heart'],
    sym: {
      ar: ['إفراز سائل بني كريه الرائحة من جذع النخلة مع نشارة خشبية', 'ذبول الجريد الأوسط واصفراره، وفي المراحل المتقدمة موت القلب وسقوط النخلة'],
      en: ['Brown foul-smelling sap oozing from the trunk with sawdust-like frass', 'Yellowing and wilting of the middle fronds; in advanced cases the crown dies and the palm collapses']
    },
    cond: { ar: 'من أخطر آفات النخيل في مصر؛ تدخل الحشرة من الجروح وأماكن الفسائل المقطوعة، وتنتقل بالفسائل المصابة وبالآلات', en: 'One of the most serious palm pests in Egypt; the weevil enters through wounds and cut offshoot sites, and spreads with infested offshoots and tools' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Chlorpyrifos', 'كلوربيريفوس'], ['Emamectin benzoate', 'إيمامكتين بنزوات']],
    src: ['rpw', 'apc'], eg: 'eg'
  },
  {
    id: 'palm-dubas', c: 'palm', k: 'pest',
    ar: 'دوباس النخيل', en: 'Dubas bug',
    sci: 'Ommatissus lybicus',
    parts: ['leaf', 'plant'],
    tags: ['honeydew-sooty', 'yellowing-lower', 'stunting'],
    sym: {
      ar: ['إفرازات لزجة غزيرة على الجريد والفسائل مع طبقة سوداء من العفن الهبابي', 'اصفرار الجريد وضعف التمر في العام التالي'],
      en: ['Heavy honeydew on fronds and offshoots with a black sooty mould', 'Fronds yellow and the next season\'s dates are poor']
    },
    cond: { ar: 'جو دافئ جاف في الربيع، ويتكاثر على النخيل المهمل والفسائل الكثيفة', en: 'Warm dry spring weather; builds up on neglected palms and dense offshoots' },
    act: [['Malathion', 'ملاثيون'], ['Dimethoate', 'دايميثوات'], ['Mineral oil', 'زيت معدني']],
    src: ['rpw', 'apc'], eg: 'partial'
  },
  {
    id: 'palm-fruit-rot', c: 'palm', k: 'fungal',
    ar: 'تعفن ثمار البلح', en: 'Date fruit rot',
    sci: 'Alternaria alternata / Aspergillus spp.',
    parts: ['fruit'],
    tags: ['fruit-rot-soft', 'fruit-spots-sunken'],
    sym: {
      ar: ['بقع بنية داكنة على التمر تتحول إلى تعفن طري أو جاف', 'نمو فطري على الشماريخ الرطبة وتلتصق الثمار ببعضها'],
      en: ['Dark brown patches on dates turning into soft or dry rot', 'Fungal growth on wet strands with dates sticking together']
    },
    cond: { ar: 'رطوبة عالية وأمطار أو رش في مرحلة النضج، وتزاحم الشماريخ وضعف التهوية', en: 'High humidity, rain or spraying at ripening, crowded strands and poor airflow' },
    act: [['Mancozeb', 'مانكوزيب'], ['Chlorothalonil', 'كلوروثالونيل'], ['Copper oxychloride', 'أوكسيكلوريد النحاس']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الموز ===== */
  {
    id: 'banana-sigatoka', c: 'banana', k: 'fungal',
    ar: 'تبقع أوراق الموز (سيكاتوكا)', en: 'Sigatoka leaf spot',
    sci: 'Pseudocercospora musae (Mycosphaerella musicola)',
    parts: ['leaf'],
    tags: ['small-round-spots', 'yellowing-lower', 'leaf-drop'],
    sym: {
      ar: ['خطوط صفراء باهتة تتحول إلى بقع بنية داكنة بمركز رمادي وحافة صفراء', 'جفاف مساحة كبيرة من الأوراق وضعف العنقود'],
      en: ['Pale yellow streaks becoming dark brown spots with grey centres and yellow halos', 'Large leaf areas dry and bunches stay small']
    },
    cond: { ar: 'رطوبة عالية وندى غزير وحرارة 25–30°م، وزراعات كثيفة سيئة التهوية', en: 'High humidity, heavy dew, 25–30 °C and dense unventilated stands' },
    act: [['Mancozeb', 'مانكوزيب'], ['Chlorothalonil', 'كلوروثالونيل'], ['Difenoconazole', 'دايفينوكونازول'], ['Mineral oil', 'زيت معدني']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'banana-weevil', c: 'banana', k: 'pest',
    ar: 'سوسة الموز (ثاقبة الساق)', en: 'Banana weevil borer',
    sci: 'Cosmopolites sordidus',
    parts: ['stem', 'root'],
    tags: ['stem-hollow', 'yellowing-lower', 'lodging'],
    sym: {
      ar: ['أنفاق في قاعدة الساق (الكورمة) مع نشارة سوداء، وضعف النبات', 'النباتات تنكسر عند الرياح وترق النباتات المصابة'],
      en: ['Tunnels in the corm base with dark frass, and weak growth', 'Plants snap in wind and suckers are lost']
    },
    cond: { ar: 'أراضٍ ملوثة وفسائل مصابة، وزراعة موز متكررة، وتجمع المياه', en: 'Infested soil, infected suckers, repeated banana cropping and waterlogging' },
    act: [['Chlorpyrifos', 'كلوربيريفوس'], ['Imidacloprid', 'إيميداكلوبريد']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'banana-panama', c: 'banana', k: 'fungal',
    ar: 'مرض بنما (الذبول الفيوزاريومي)', en: 'Panama disease',
    sci: 'Fusarium oxysporum f. sp. cubense',
    parts: ['plant', 'stem'],
    tags: ['wilt-midday', 'yellowing-lower', 'stem-hollow'],
    sym: {
      ar: ['اصفرار الأوراق السفلية من الحافة ثم جفافها، وتشقق قاعدة الساق', 'عند شق الساق تظهر خطوط بنية حمراء في الأنسجة'],
      en: ['Lower leaves yellow from the margin and dry, with a split at the stem base', 'A split stem shows reddish-brown streaks in the vascular tissue']
    },
    cond: { ar: 'أراضٍ ملوثة يبقى فيها الفطر سنوات، وفسائل مصابة، وزراعة موز متكررة', en: 'Contaminated soil where the fungus survives for years, infected suckers and repeated cropping' },
    act: [['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['intl'], eg: 'intl'
  },

  /* ===== التفاح ===== */
  {
    id: 'apple-scab', c: 'apple', k: 'fungal',
    ar: 'جرب التفاح', en: 'Apple scab',
    sci: 'Venturia inaequalis',
    parts: ['leaf', 'fruit'],
    tags: ['small-round-spots', 'fruit-spots-sunken', 'leaf-drop'],
    sym: {
      ar: ['بقع زيتونية إلى سوداء مخملية على الأوراق والسطح العلوي', 'بقع فلينية خشنة على الثمار تتشقق وتشوهها'],
      en: ['Olive-green to black velvety spots on leaves', 'Corky scabby patches on fruit that crack and deform it']
    },
    cond: { ar: 'ربيع رطب مع أمطار وندى وحرارة 15–20°م', en: 'Wet spring with rain and dew at 15–20 °C' },
    act: [['Difenoconazole', 'دايفينوكونازول'], ['Mancozeb', 'مانكوزيب'], ['Myclobutanil', 'مايكلوبوتانيل'], ['Captan', 'كابتان']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'apple-powdery-mildew', c: 'apple', k: 'fungal',
    ar: 'البياض الدقيقي', en: 'Powdery mildew of apple',
    sci: 'Podosphaera leucotricha',
    parts: ['leaf', 'plant'],
    tags: ['white-powder', 'leaf-curl', 'shoot-malformation'],
    sym: {
      ar: ['طبقة بيضاء دقيقية على الأوراق والقمم الغضة', 'الأوراق تتجعد وتصبح ضيقة، والنموات المصابة تتشوه'],
      en: ['White powdery coating on leaves and young shoots', 'Leaves curl and narrow; infected shoots are distorted']
    },
    cond: { ar: 'حرارة معتدلة ورطوبة ليلية عالية في الربيع', en: 'Mild temperatures and humid spring nights' },
    act: [['Sulfur', 'كبريت'], ['Penconazole', 'بنكونازول'], ['Myclobutanil', 'مايكلوبوتانيل'], ['Kresoxim-methyl', 'كريسوكسيم-ميثيل']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'apple-codling-moth', c: 'apple', k: 'pest',
    ar: 'دودة ثمار التفاح', en: 'Codling moth',
    sci: 'Cydia pomonella',
    parts: ['fruit'],
    tags: ['fruit-bore-hole', 'caterpillar-frass', 'fruit-rot-soft'],
    sym: {
      ar: ['ثقب في الثمرة مع فضلات بنية تشبه نشارة الخشب عند موضع الدخول', 'أنفاق إلى القلب وفقدان الثمرة لقيمتها'],
      en: ['A hole in the fruit with brown sawdust-like frass at the entry point', 'Tunnels into the core; the fruit is unmarketable']
    },
    cond: { ar: 'حرارة دافئة في الربيع والصيف؛ الجيل الأول يبدأ بعد التزهير', en: 'Warm spring and summer; the first generation starts after flowering' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Methoxyfenozide', 'ميثوكسي فينوزايد'], ['Bacillus thuringiensis', 'باسيلوس ثورينجينسيس'], ['Lambda-cyhalothrin', 'لامبدا سيهالوثرين']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الخوخ ===== */
  {
    id: 'peach-leaf-curl', c: 'peach', k: 'fungal',
    ar: 'تجعد أوراق الخوخ', en: 'Peach leaf curl',
    sci: 'Taphrina deformans',
    parts: ['leaf', 'plant'],
    tags: ['leaf-curl', 'yellowing-lower', 'leaf-drop'],
    sym: {
      ar: ['أوراق ربيعية متضخمة مجعدة بلون أحمر أو أصفر وردي، ثم تجف وتسقط', 'الأفرع المصابة تتضخم وتضعف، وقد تظهر أعراض على الثمار'],
      en: ['Thickened, blistered spring leaves in red or pink-yellow, then drying and dropping', 'Infected shoots swell and weaken; fruit may be affected']
    },
    cond: { ar: 'برودة ورطوبة في وقت تفتح البراعم (عدوى في الشتاء وبداية الربيع)', en: 'Cool wet weather as buds open; infection happens in winter and early spring' },
    act: [['Copper hydroxide', 'هيدروكسيد النحاس'], ['Copper oxychloride', 'أوكسيكلوريد النحاس'], ['Difenoconazole', 'دايفينوكونازول']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'peach-brown-rot', c: 'peach', k: 'fungal',
    ar: 'العفن البني', en: 'Brown rot',
    sci: 'Monilinia fructicola / M. laxa',
    parts: ['fruit', 'plant'],
    tags: ['fruit-rot-soft', 'fruit-spots-sunken', 'leaf-drop'],
    sym: {
      ar: ['بقع بنية مستديرة سريعة النمو على الثمار تتحول إلى تعفن طري', 'ظهور نمو رمادي بني على الثمار المتعفنة وبقائها معلقة أو سقوطها'],
      en: ['Fast-growing brown circular spots on fruit turning into soft rot', 'Greyish-brown mould on rotted fruit, which may hang on the tree or drop']
    },
    cond: { ar: 'رطوبة عالية وأمطار في مرحلة النضج وحرارة معتدلة', en: 'High humidity, rain at ripening and mild temperatures' },
    act: [['Fludioxonil', 'فلوديوكسونيل'], ['Boscalid', 'بوسكاليد'], ['Captan', 'كابتان'], ['Difenoconazole', 'دايفينوكونازول']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'peach-fruit-fly', c: 'peach', k: 'pest',
    ar: 'ذبابة فاكهة الخوخ (ذبابة قنا)', en: 'Peach fruit fly',
    sci: 'Bactrocera zonata',
    parts: ['fruit'],
    tags: ['fruit-bore-hole', 'fruit-rot-soft', 'fruit-drop'],
    sym: {
      ar: ['ثقوب صغيرة في الثمار مع تعفن سريع وسقوط', 'يرقات بيضاء داخل اللب، والثمار المصابة تتلون قبل موعدها'],
      en: ['Small punctures in fruit with rapid rot and drop', 'White larvae in the flesh; fruit colours prematurely']
    },
    cond: { ar: 'جو دافئ من الربيع وحتى الخريف، ونضج الثمار، وبقاء الثمار المتساقطة في البستان', en: 'Warm weather from spring to autumn, ripening fruit, and fallen fruit left in the orchard' },
    act: [['Lambda-cyhalothrin', 'لامبدا سيهالوثرين'], ['Malathion', 'ملاثيون'], ['Protein hydrolysate bait + insecticide', 'طُعم بروتيني مع مبيد']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الزيتون ===== */
  {
    id: 'olive-peacock-spot', c: 'olive', k: 'fungal',
    ar: 'عين الطاووس (تبقع أوراق الزيتون)', en: 'Peacock spot (olive leaf spot)',
    sci: 'Spilocaea oleaginea (Venturia oleaginea)',
    parts: ['leaf'],
    tags: ['small-round-spots', 'leaf-drop', 'yellowing-lower'],
    sym: {
      ar: ['بقع دائرية بنية داكنة أو رمادية على الأوراق لها هالة صفراء تشبه عين الطاووس', 'تساقط الأوراق مبكراً وضعف النمو والمحصول'],
      en: ['Round dark brown or grey spots on leaves with a yellow halo, like a peacock eye', 'Premature leaf drop and weak growth and yield']
    },
    cond: { ar: 'شتاء رطب وبارد مع أمطار وندى، وأشجار كثيفة سيئة التهوية', en: 'Wet cool winters with rain and dew, and dense unventilated trees' },
    act: [['Copper hydroxide', 'هيدروكسيد النحاس'], ['Copper oxychloride', 'أوكسيكلوريد النحاس'], ['Mancozeb', 'مانكوزيب']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'olive-fruit-fly', c: 'olive', k: 'pest',
    ar: 'ذبابة ثمار الزيتون', en: 'Olive fruit fly',
    sci: 'Bactrocera oleae',
    parts: ['fruit'],
    tags: ['fruit-bore-hole', 'fruit-rot-soft', 'fruit-drop'],
    sym: {
      ar: ['ثقب دقيق في الثمرة مع بقعة بنفسجية حوله، واليرقة داخل اللب', 'تساقط الثمار وضعف جودة الزيت وارتفاع حموضته'],
      en: ['A tiny puncture with a purple spot around it and a larva inside', 'Fruit drop and poorer oil quality with higher acidity']
    },
    cond: { ar: 'صيف وخريف دافئان ورطوبة معتدلة، وأصناف كبيرة الثمرة', en: 'Warm summer and autumn with moderate humidity, and large-fruited varieties' },
    act: [['Lambda-cyhalothrin', 'لامبدا سيهالوثرين'], ['Dimethoate', 'دايميثوات'], ['Protein hydrolysate bait + insecticide', 'طُعم بروتيني مع مبيد']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'olive-psyllid', c: 'olive', k: 'pest',
    ar: 'بسيلا الزيتون', en: 'Olive psyllid',
    sci: 'Euphyllura olivina',
    parts: ['plant', 'leaf'],
    tags: ['white-powder', 'honeydew-sooty', 'fruit-drop'],
    sym: {
      ar: ['كتل قطنية بيضاء على النورات والأفرع الغضة في الربيع', 'تساقط الأزهار والعقد الصغير وإفرازات لزجة'],
      en: ['White cottony masses on spring inflorescences and young shoots', 'Flower and young fruit drop with honeydew']
    },
    cond: { ar: 'ربيع دافئ بعد شتاء رطب، وأشجار كثيفة', en: 'Warm spring after a wet winter, and dense trees' },
    act: [['Dimethoate', 'دايميثوات'], ['Malathion', 'ملاثيون'], ['Mineral oil', 'زيت معدني']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الزراعة المحمية ===== */
  {
    id: 'prot-whitefly', c: 'protected', k: 'pest',
    ar: 'الذبابة البيضاء في الصوب والأنفاق', en: 'Whitefly in greenhouses and tunnels',
    sci: 'Bemisia tabaci / Trialeurodes vaporariorum',
    parts: ['leaf', 'plant'],
    tags: ['whitefly-cloud', 'honeydew-sooty', 'mosaic', 'leaf-curl'],
    sym: {
      ar: ['حشرات بيضاء كثيفة على السطح السفلي للأوراق، وتطير عند تحريك النبات', 'إفرازات لزجة وعفن هبابي أسود، واصفرار وتبرقش مع نقل الفيروسات (تجعد الأوراق الأصفر)'],
      en: ['Dense whiteflies on leaf undersides flying up when plants are disturbed', 'Honeydew and black sooty mould, yellowing and mosaic, and virus transmission (TYLCV)'],
    },
    cond: { ar: 'صوب مغلقة قليلة التهوية، وحرارة مرتفعة، وعدم وجود شبك حشري على الفتحات، وزراعة متداخلة', en: 'Closed poorly ventilated houses, high temperatures, no insect screens on vents and overlapping plantings' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Acetamiprid', 'أسيتامبريد'], ['Pyriproxyfen', 'بيريبروكسيفين'], ['Buprofezin', 'بيوبروفيزين'], ['Mineral oil', 'زيت معدني']],
    src: ['apc', 'verconTomato'], eg: 'eg'
  },
  {
    id: 'prot-thrips', c: 'protected', k: 'pest',
    ar: 'التربس في الصوب', en: 'Thrips in greenhouses',
    sci: 'Thrips tabaci / Frankliniella occidentalis',
    parts: ['leaf', 'fruit'],
    tags: ['silver-scarring', 'leaf-curl', 'fruit-spots-sunken'],
    sym: {
      ar: ['بقع فضية وخطوط على الأوراق والأزهار مع براز أسود دقيق', 'تشوه الثمار وحلقات بنية عليها، وقلة العقد'],
      en: ['Silvery patches and streaks on leaves and flowers with tiny black frass', 'Distorted fruit with brown scarring and poor fruit set'],
    },
    cond: { ar: 'جو دافئ جاف داخل الصوبة، وعدم تركيب شبك حشري، وأزهار مفتوحة باستمرار', en: 'Warm dry air inside the house, no insect screens and continuous open flowers' },
    act: [['Spinosad', 'سبينوساد'], ['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Mineral oil', 'زيت معدني']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'prot-spider-mite', c: 'protected', k: 'pest',
    ar: 'العنكبوت الأحمر في الصوب', en: 'Spider mites in greenhouses',
    sci: 'Tetranychus urticae',
    parts: ['leaf'],
    tags: ['mite-webbing', 'yellowing-lower', 'leaf-drop'],
    sym: {
      ar: ['نقاط صفراء دقيقة وخيوط رقيقة على السطح السفلي للأوراق', 'تلون برونزي للأوراق ثم جفافها وسقوطها'],
      en: ['Fine yellow stippling and webbing beneath leaves', 'Leaves turn bronzed then dry and drop'],
    },
    cond: { ar: 'حرارة مرتفعة وجو جاف داخل الصوبة، وإفراط في المبيدات التي تقتل الأعداء الحيوية', en: 'High temperatures and dry air inside the house, and overuse of sprays that kill natural enemies' },
    act: [['Abamectin', 'أبامكتين'], ['Hexythiazox', 'هيكسيثيازوكس'], ['Etoxazole', 'إيتوكسازول'], ['Spiromesifen', 'سبيروميسيفين'], ['Sulfur', 'كبريت']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'prot-downy-mildew', c: 'protected', k: 'oomycete',
    ar: 'البياض الزغبي في الخيار المحمي', en: 'Downy mildew in greenhouse cucumber',
    sci: 'Pseudoperonospora cubensis',
    parts: ['leaf'],
    tags: ['yellow-top-white-under', 'yellow-specks', 'leaf-drop'],
    sym: {
      ar: ['بقع صفراء زاوية محددة بالعروق، وزغب رمادي على السطح السفلي في الصباح', 'جفاف الأوراق وتقصفها وسقوطها السريع'],
      en: ['Angular yellow spots limited by veins with grey down beneath in the morning', 'Leaves dry, become brittle and drop fast'],
    },
    cond: { ar: 'رطوبة عالية داخل الصوبة (أعلى من 85%) وندى وحرارة 15–25°م وسوء تهوية', en: 'High humidity inside the house (above 85%), dew, 15–25 °C and poor ventilation' },
    act: [['Metalaxyl-M + Mancozeb', 'ميتالاكسيل-إم + مانكوزيب'], ['Cymoxanil', 'سيموكسانيل'], ['Dimethomorph', 'دايميثومورف'], ['Chlorothalonil', 'كلوروثالونيل']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'prot-damping-off', c: 'protected', k: 'fungal',
    ar: 'موت البادرات وأعفان الجذور في المشتل', en: 'Damping-off and root rot in the nursery',
    sci: 'Pythium spp. / Rhizoctonia solani / Fusarium spp.',
    parts: ['root', 'plant'],
    tags: ['damping-off', 'root-rot', 'seed-rot', 'yellow-patches-field', 'stunting'],
    sym: {
      ar: ['شتلات تسقط عند سطح التربة وتظهر عليها خيط رفيع بني في الساق', 'بقع غائبة في المشتل وشتلات متبقية متقزمة بجذور بنية'],
      en: ['Seedlings collapsing at soil level with a thin brown lesion on the stem', 'Bare patches in the nursery and surviving stunted seedlings with brown roots'],
    },
    cond: { ar: 'تربة مشبعة بالري الزائد، وصواني غير مطهرة، وسماد بلدي غير متحلل، وحرارة معتدلة', en: 'Saturated soil from overwatering, unsanitised trays, undecomposed manure and mild temperatures' },
    act: [['Metalaxyl-M', 'ميتالاكسيل-إم'], ['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل'], ['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['apc', 'verconTomato'], eg: 'eg'
  }
];
