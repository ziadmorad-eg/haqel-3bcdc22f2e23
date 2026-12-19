/* حقل — بنود الخضر */

const E_VEG = [
  /* ===== الطماطم ===== */
  {
    id: 'tomato-late-blight', c: 'tomato', k: 'oomycete',
    ar: 'اللفحة المتأخرة', en: 'Late blight',
    sci: 'Phytophthora infestans',
    parts: ['leaf', 'stem', 'fruit'],
    tags: ['water-soaked', 'white-fuzz-underside', 'fruit-rot-soft', 'stem-hollow'],
    sym: {
      ar: ['بقع مائية داكنة غير منتظمة تبدأ من أطراف الأوراق السفلية وتتسع بسرعة', 'زغب أبيض على السطح السفلي في الصباح الرطب، وسيقان مسودة', 'بقع بنية صلبة على الثمار الخضراء تتحول إلى تعفن طري'],
      en: ['Irregular water-soaked dark lesions starting at the edge of lower leaves and spreading fast', 'White downy growth beneath in humid mornings, and blackened stems', 'Firm brown patches on green fruit that turn into soft rot']
    },
    cond: { ar: 'جو بارد رطب (15–22°م) مع رطوبة نسبية عالية أو أمطار وندى، ويشتد في العروة الشتوية والنيلية', en: 'Cool humid weather (15–22 °C) with high humidity, rain or heavy dew; worst in the winter and Nile plantings' },
    act: [['Mancozeb', 'مانكوزيب'], ['Chlorothalonil', 'كلوروثالونيل'], ['Metalaxyl-M + Mancozeb', 'ميتالاكسيل-إم + مانكوزيب'], ['Cymoxanil', 'سيموكسانيل'], ['Dimethomorph', 'دايميثومورف'], ['Azoxystrobin', 'أزوكسيستروبين']],
    src: ['apc', 'verconTomato', 'potato'], eg: 'eg'
  },
  {
    id: 'tomato-early-blight', c: 'tomato', k: 'fungal',
    ar: 'اللفحة المبكرة (التبقع البني)', en: 'Early blight',
    sci: 'Alternaria solani',
    parts: ['leaf', 'stem', 'fruit'],
    tags: ['concentric-spots', 'yellowing-lower', 'leaf-drop', 'fruit-spots-sunken'],
    sym: {
      ar: ['بقع بنية داكنة ذات حلقات متداخلة تشبه هدف الرماية، تبدأ على الأوراق المسنة السفلية', 'اصفرار حول البقع وتساقط الأوراق السفلية، وبقع غائرة على عنق الثمرة'],
      en: ['Dark brown target-like spots with concentric rings, starting on older lower leaves', 'Yellowing around spots, lower leaves drop, and sunken spots at the fruit shoulder']
    },
    cond: { ar: 'جو دافئ رطب (24–29°م) مع تذبذب بين رطوبة وندى، وإجهاد النبات ونقص التسميد', en: 'Warm humid weather (24–29 °C) alternating with dry spells, plus plant stress and poor nutrition' },
    act: [['Mancozeb', 'مانكوزيب'], ['Chlorothalonil', 'كلوروثالونيل'], ['Difenoconazole', 'دايفينوكونازول'], ['Azoxystrobin', 'أزوكسيستروبين'], ['Boscalid', 'بوسكاليد']],
    src: ['apc', 'verconTomato'], eg: 'eg'
  },
  {
    id: 'tomato-tylcv', c: 'tomato', k: 'viral',
    ar: 'تجعد واصفرار أوراق الطماطم (فيروس التويل)', en: 'Tomato yellow leaf curl virus',
    sci: 'Tomato yellow leaf curl virus (TYLCV) — transmitted by Bemisia tabaci',
    parts: ['leaf', 'plant'],
    tags: ['leaf-curl', 'stunting', 'whitefly-cloud', 'yellowing-lower'],
    sym: {
      ar: ['أوراق صغيرة مجعدة تنحني لأعلى واصفرار الحواف، والنبات متقزم بشدة', 'تساقط الأزهار وقلة العقد؛ الأعراض لا تظهر على الشتلة الصغيرة في البداية'],
      en: ['Small curled leaves that cup upwards with yellow margins, and severe stunting', 'Flower drop and poor fruit set; symptoms may not show on young transplants at first']
    },
    cond: { ar: 'وجود الذبابة البيضاء بكثافة، وزراعات طماطم متداخلة العروات، وحرارة مرتفعة؛ الفيروس محمول بالحشرة وليس بالبذرة', en: 'Dense whitefly populations, overlapping tomato plantings and hot weather; the virus is carried by the insect, not the seed' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Acetamiprid', 'أسيتامبريد'], ['Pyriproxyfen', 'بيريبروكسيفين'], ['Buprofezin', 'بيوبروفيزين'], ['Mineral oil', 'زيت معدني']],
    src: ['verconTomato', 'apc'], eg: 'eg'
  },
  {
    id: 'tomato-tuta', c: 'tomato', k: 'pest',
    ar: 'حافرة أوراق الطماطم (توتا أبسولوتا)', en: 'Tomato leafminer (Tuta absoluta)',
    sci: 'Phthorimaea absoluta (syn. Tuta absoluta)',
    parts: ['leaf', 'fruit', 'stem'],
    tags: ['leaf-mines', 'fruit-bore-hole', 'caterpillar-frass'],
    sym: {
      ar: ['أنفاق فضية داخل الأوراق تتحول إلى بقع بنية، وتُرى اليرقة الخضراء بداخلها', 'ثقوب صغيرة في الثمار مع أنفاق داخلية وفضلات، وتعفن ثانوي'],
      en: ['Silvery mines inside leaves turning into brown patches with a small green larva inside', 'Small holes in fruit with internal tunnels, frass and secondary rot']
    },
    cond: { ar: 'حرارة دافئة؛ في العروة الصيفية من أبريل وفي النيلية من سبتمبر، وتشتد في الصوب والأماكن المحمية', en: 'Warm weather; from April in the summer planting and from September in the Nile planting, worst in greenhouses' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Indoxacarb', 'إندوكساكارب'], ['Spinosad', 'سبينوساد'], ['Bacillus thuringiensis', 'باسيلوس ثورينجينسيس'], ['Methoxyfenozide', 'ميثوكسي فينوزايد']],
    src: ['tuta', 'apc'], eg: 'eg'
  },
  {
    id: 'tomato-fusarium-wilt', c: 'tomato', k: 'fungal',
    ar: 'الذبول الفيوزاريومي', en: 'Fusarium wilt',
    sci: 'Fusarium oxysporum f. sp. lycopersici',
    parts: ['plant', 'stem', 'root'],
    tags: ['wilt-midday', 'yellowing-lower', 'stem-hollow'],
    sym: {
      ar: ['اصفرار الأوراق السفلية من ناحية واحدة ثم ذبولها، والنبات يذبل وقت الظهيرة ويتعافى ليلاً في البداية', 'عند شق الساق يظهر خط بني في الأنسجة الوعائية'],
      en: ['One-sided yellowing of lower leaves, then wilting at midday with night recovery at first', 'A split stem shows a brown streak in the vascular tissue']
    },
    cond: { ar: 'أرض ملوثة، وزراعة طماطم متكررة، وحرارة مرتفعة للتربة، وأصناف غير مقاومة', en: 'Infested soil, repeated tomato cropping, warm soil and susceptible varieties' },
    act: [['Carboxin', 'كاربوكسين'], ['Fludioxonil', 'فلوديوكسونيل'], ['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['verconTomato', 'apc'], eg: 'eg'
  },
  {
    id: 'tomato-bacterial-wilt', c: 'tomato', k: 'bacterial',
    ar: 'الذبول البكتيري', en: 'Bacterial wilt',
    sci: 'Ralstonia solanacearum',
    parts: ['plant', 'stem'],
    tags: ['wilt-sudden-green', 'stem-hollow', 'yellowing-lower'],
    sym: {
      ar: ['ذبول مفاجئ والنبات ما زال أخضر، ثم يجف ويموت دون اصفرار تدريجي', 'عند قطع الساق ووضعها في ماء تخرج خيوط لبنية من البكتيريا، ولب الساق بني رخو'],
      en: ['Sudden wilt while the plant is still green, then drying and death without gradual yellowing', 'A cut stem in water streams milky bacterial ooze; the pith is brown and mushy']
    },
    cond: { ar: 'أراضٍ ملوثة ومياه ري ملوثة، وحرارة مرتفعة للتربة، وأراضٍ ثقيلة سيئة الصرف', en: 'Contaminated soil and irrigation water, warm soil and heavy poorly drained land' },
    act: [['Copper hydroxide', 'هيدروكسيد النحاس']],
    src: ['verconTomato'], eg: 'partial'
  },
  {
    id: 'tomato-powdery-mildew', c: 'tomato', k: 'fungal',
    ar: 'البياض الدقيقي', en: 'Powdery mildew of tomato',
    sci: 'Leveillula taurica / Oidium neolycopersici',
    parts: ['leaf'],
    tags: ['white-powder', 'yellow-top-white-under', 'yellowing-lower'],
    sym: {
      ar: ['بقع صفراء زاهية على السطح العلوي يقابلها نمو أبيض أو رمادي دقيق على السطح السفلي', 'اشتداد الإصابة يحول البقع إلى بني وتجف الأوراق'],
      en: ['Bright yellow patches on the upper surface with white or pale grey powdery growth beneath', 'Heavy infection turns patches brown and dries the leaves']
    },
    cond: { ar: 'جو دافئ جاف نهاراً مع رطوبة ليلية، ويظهر عادة بعد شهرين من الزراعة حسب العروة', en: 'Warm dry days with humid nights; usually about two months after planting, depending on the season' },
    act: [['Sulfur', 'كبريت'], ['Penconazole', 'بنكونازول'], ['Difenoconazole', 'دايفينوكونازول'], ['Myclobutanil', 'مايكلوبوتانيل'], ['Kresoxim-methyl', 'كريسوكسيم-ميثيل']],
    src: ['apc', 'verconTomato'], eg: 'eg'
  },
  {
    id: 'tomato-root-knot', c: 'tomato', k: 'pest',
    ar: 'نيماتودا تعقد الجذور', en: 'Root-knot nematode',
    sci: 'Meloidogyne incognita / M. javanica',
    parts: ['root', 'plant'],
    tags: ['root-galls', 'stunting', 'wilt-midday', 'yellowing-lower'],
    sym: {
      ar: ['عقد صغيرة إلى كبيرة على الجذور عند قلع النبات المصاب، وتفرع جذري غير طبيعي', 'نباتات متقزمة تصفر وتذبل وقت الظهيرة وتتحسن ليلاً، والإصابة في بقع بالحقل'],
      en: ['Small to large galls on the roots when an infected plant is pulled out, with abnormal root branching', 'Stunted plants that yellow and wilt at midday, recovering at night, in patches across the field']
    },
    cond: { ar: 'أراضٍ رملية خفيفة وزراعة طماطم متكررة، وحرارة تربة 25–30°م؛ تنتشر بالآلات والشتلات المصابة', en: 'Light sandy soils, repeated tomato cropping and soil at 25–30 °C; spread by machinery and infected transplants' },
    act: [['Oxamyl', 'أوكساميل'], ['Cadusafos', 'كادوسافوس'], ['Abamectin', 'أبامكتين'], ['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'tomato-spider-mite', c: 'tomato', k: 'pest',
    ar: 'العنكبوت الأحمر', en: 'Two-spotted spider mite',
    sci: 'Tetranychus urticae',
    parts: ['leaf'],
    tags: ['mite-webbing', 'yellowing-lower', 'leaf-drop'],
    sym: {
      ar: ['نقاط صفراء دقيقة على السطح العلوي للورقة، وعند قلبها تظهر حبيبات ترابية وخيوط دقيقة على السطح السفلي', 'الأوراق المصابة تصفر وتجف وتسقط، ويشتد في الجو الحار الجاف'],
      en: ['Fine yellow stippling on the upper leaf; turning the leaf over shows dust-like specks and fine webbing', 'Attacked leaves yellow, dry and drop; worst in hot dry weather']
    },
    cond: { ar: 'حرارة مرتفعة وجو جاف، وزراعات محمية سيئة التهوية، وإفراط في استخدام المبيدات الحشرية العريضة', en: 'High temperatures and dry air, poorly ventilated greenhouses, and overuse of broad-spectrum insecticides' },
    act: [['Abamectin', 'أبامكتين'], ['Hexythiazox', 'هيكسيثيازوكس'], ['Fenpyroximate', 'فينبيروكسيميت'], ['Etoxazole', 'إيتوكسازول'], ['Spiromesifen', 'سبيروميسيفين'], ['Sulfur', 'كبريت']],
    src: ['apc'], eg: 'eg'
  },

  /* ===== البطاطس ===== */
  {
    id: 'potato-late-blight', c: 'potato', k: 'oomycete',
    ar: 'اللفحة المتأخرة', en: 'Late blight',
    sci: 'Phytophthora infestans',
    parts: ['leaf', 'stem', 'root'],
    tags: ['water-soaked', 'white-fuzz-underside', 'tuber-rot', 'stem-hollow'],
    sym: {
      ar: ['بقع مائية داكنة على أطراف الأوراق تتسع بسرعة مع زغب أبيض على السطح السفلي في الصباح', 'رائحة عفن مميزة في الحقل، وتعفن بني محمر جاف في الدرنات'],
      en: ['Water-soaked dark lesions at leaf edges spreading fast, with white down beneath in the morning', 'A characteristic rot smell in the field and reddish-brown dry rot in tubers']
    },
    cond: { ar: 'حرارة 15–22°م ورطوبة عالية أو أمطار وندى؛ أخطر أمراض البطاطس في العروة الشتوية والنيلية', en: '15–22 °C with high humidity, rain or dew; the most damaging potato disease in the winter and Nile plantings' },
    act: [['Mancozeb', 'مانكوزيب'], ['Chlorothalonil', 'كلوروثالونيل'], ['Metalaxyl-M + Mancozeb', 'ميتالاكسيل-إم + مانكوزيب'], ['Cymoxanil', 'سيموكسانيل'], ['Dimethomorph', 'دايميثومورف'], ['Propamocarb', 'بروباموكارب']],
    src: ['potato', 'potatoBul', 'apc'], eg: 'eg'
  },
  {
    id: 'potato-early-blight', c: 'potato', k: 'fungal',
    ar: 'اللفحة المبكرة (عين الديك)', en: 'Early blight (target spot)',
    sci: 'Alternaria solani',
    parts: ['leaf', 'stem'],
    tags: ['concentric-spots', 'yellowing-lower', 'small-round-spots'],
    sym: {
      ar: ['بقع بنية صغيرة تتسع بحلقات متداخلة تشبه عين الطاووس أو هدف الرماية على الأوراق المسنة', 'اصفرار الأوراق السفلية وجفافها قبل نهاية الموسم'],
      en: ['Small brown spots enlarging into concentric rings on older leaves', 'Lower leaves yellow and dry before the season ends']
    },
    cond: { ar: 'جو دافئ (24–29°م) مع تذبذب رطوبة، ونقص التسميد أو إجهاد النبات', en: 'Warm weather (24–29 °C) with alternating wet and dry spells, and plant stress or poor nutrition' },
    act: [['Mancozeb', 'مانكوزيب'], ['Chlorothalonil', 'كلوروثالونيل'], ['Difenoconazole', 'دايفينوكونازول'], ['Azoxystrobin', 'أزوكسيستروبين']],
    src: ['potato', 'apc'], eg: 'eg'
  },
  {
    id: 'potato-brown-rot', c: 'potato', k: 'bacterial',
    ar: 'العفن البني (الذبول البكتيري)', en: 'Brown rot (bacterial wilt)',
    sci: 'Ralstonia solanacearum',
    parts: ['plant', 'root', 'stem'],
    tags: ['wilt-sudden-green', 'tuber-rot', 'stem-hollow'],
    sym: {
      ar: ['ذبول أفرع مفاجئ والنبات أخضر، مع اصفرار الأوراق العلوية في بعض النباتات', 'عند قطع درنة مصابة يظهر حلقة بنية ويتحول اللب إلى كتلة رخوة، وقد تخرج إفرازات لبنية'],
      en: ['Sudden wilting of shoots while the plant is still green', 'A cut tuber shows a brown ring and mushy flesh, sometimes with milky ooze']
    },
    cond: { ar: 'تقاوي ملوثة، وأراضٍ ومياه ري ملوثة، وحرارة مرتفعة للتربة (أعلى من 25°م)', en: 'Infected seed tubers, contaminated soil and water, and warm soil (above 25 °C)' },
    act: [['Copper hydroxide', 'هيدروكسيد النحاس']],
    src: ['potato', 'potatoBul'], eg: 'partial'
  },
  {
    id: 'potato-tuber-moth', c: 'potato', k: 'pest',
    ar: 'عثة درنات البطاطس', en: 'Potato tuber moth',
    sci: 'Phthorimaea operculella',
    parts: ['leaf', 'root'],
    tags: ['leaf-mines', 'tuber-mines', 'tuber-rot'],
    sym: {
      ar: ['أنفاق رفيعة في الأوراق والسيقان، ويرقات صغيرة رمادية', 'في المخزن أو الحقل تظهر أنفاق سوداء تحت جلد الدرنة مع فضلات، وتفتح باباً لتعفن ثانوي'],
      en: ['Narrow mines in leaves and stems with small grey larvae', 'In store or in the field, dark tunnels under the tuber skin with frass, opening the way to secondary rot']
    },
    cond: { ar: 'جو دافئ جاف؛ الإصابة في الحقل تنتقل إلى المخزن، والتخزين في طبقات سميكة يزيدها', en: 'Warm dry weather; field infestation carries into store, and thick storage layers make it worse' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Bacillus thuringiensis', 'باسيلوس ثورينجينسيس']],
    src: ['potato', 'apc'], eg: 'partial'
  },
  {
    id: 'potato-aphid', c: 'potato', k: 'pest',
    ar: 'من البطاطس (من الخوخ الأخضر)', en: 'Potato aphid',
    sci: 'Myzus persicae',
    parts: ['leaf', 'plant'],
    tags: ['aphid-colonies', 'leaf-curl', 'honeydew-sooty'],
    sym: {
      ar: ['تجمعات منّ على السطح السفلي للأوراق والقمم النامية', 'تجعد الأوراق وتبرقش، وإفرازات لزجة؛ الحشرة ناقلة لفيروسات البطاطس (فيروس Y والتفاف الأوراق)'],
      en: ['Aphid colonies on leaf undersides and growing tips', 'Curling and mottling with honeydew; the aphid transmits potato viruses (PVY and leaf roll)']
    },
    cond: { ar: 'جو معتدل، وزراعات بجوار خضر أو بطاطس قديمة، وتأخر مقاومة الأجيال الأولى', en: 'Mild weather, neighbouring vegetables or old potato crops, and late control of early generations' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Pymetrozine', 'بيمتروزين'], ['Dimethoate', 'دايميثوات']],
    src: ['potatoBul', 'apc'], eg: 'eg'
  },

  /* ===== البصل ===== */
  {
    id: 'onion-downy-mildew', c: 'onion', k: 'oomycete',
    ar: 'البياض الزغبي', en: 'Onion downy mildew',
    sci: 'Peronospora destructor',
    parts: ['leaf'],
    tags: ['purple-blotch', 'white-fuzz-underside', 'yellowing-lower'],
    sym: {
      ar: ['بقع بيضاوية أو مطاولة شاحبة إلى أخضر باهت على الأوراق، تتغطى بزغب بنفسجي رمادي في الصباح الرطب', 'الأوراق المصابة تنثني وتجف من القمة'],
      en: ['Oval pale green to whitish lesions on the leaves, covered with greyish-violet down in humid mornings', 'Infected leaves bend over and die from the tip']
    },
    cond: { ar: 'حرارة 15–22°م ورطوبة عالية وندى طويل، وزراعة كثيفة؛ يشتد في الشتاء والربيع', en: '15–22 °C with high humidity and long dew, dense stands; worst in winter and spring' },
    act: [['Mancozeb', 'مانكوزيب'], ['Metalaxyl-M', 'ميتالاكسيل-إم'], ['Chlorothalonil', 'كلوروثالونيل'], ['Cymoxanil', 'سيموكسانيل']],
    src: ['apc', 'vercon'], eg: 'eg'
  },
  {
    id: 'onion-purple-blotch', c: 'onion', k: 'fungal',
    ar: 'التبقع البنفسجي', en: 'Purple blotch',
    sci: 'Alternaria porri',
    parts: ['leaf', 'root'],
    tags: ['purple-blotch', 'water-soaked', 'bulb-soft-rot'],
    sym: {
      ar: ['بقع بنفسجية مغطاة بحلقات متداخلة على الأوراق، مركزها باهت وحافتها بنفسجية داكنة', 'الأوراق المصابة تنكسر وتجف، وقد تنتقل الإصابة إلى رقبة البصلة'],
      en: ['Purplish lesions with concentric rings on the leaves, pale centre and dark violet margin', 'Infected leaves break and dry; the rot can reach the bulb neck']
    },
    cond: { ar: 'جو دافئ رطب (25–30°م) مع رطوبة عالية أو ري بالرش', en: 'Warm humid weather (25–30 °C) with high humidity or sprinkler irrigation' },
    act: [['Mancozeb', 'مانكوزيب'], ['Chlorothalonil', 'كلوروثالونيل'], ['Difenoconazole', 'دايفينوكونازول'], ['Boscalid', 'بوسكاليد']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'onion-white-rot', c: 'onion', k: 'fungal',
    ar: 'العفن الأبيض', en: 'White rot',
    sci: 'Sclerotium cepivorum',
    parts: ['root', 'plant'],
    tags: ['white-rot-bulb', 'yellowing-lower', 'yellow-patches-field', 'root-rot'],
    sym: {
      ar: ['نباتات مصابة في بقع متناثرة، اصفرار ثم ذبول وموت الأوراق من القمة لأسفل ومن الأوراق الخارجية للداخلية', 'نمو أبيض قطني على قاعدة البصلة مع حبيبات سوداء صغيرة تشبه حبة الخردل'],
      en: ['Scattered patches of plants yellowing, wilting and dying from leaf tip inward', 'White cottony growth at the bulb base with small black mustard-like bodies']
    },
    cond: { ar: 'أرض ملوثة بالحبيبات السوداء التي تبقى سنوات، وحرارة تربة 15–20°م ورطوبة عالية', en: 'Soil infested with sclerotia that survive for years, soil at 15–20 °C and high moisture' },
    act: [['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'onion-thrips', c: 'onion', k: 'pest',
    ar: 'التربس (هوامش البصل)', en: 'Onion thrips',
    sci: 'Thrips tabaci',
    parts: ['leaf'],
    tags: ['silver-scarring', 'leaf-curl', 'yellowing-lower'],
    sym: {
      ar: ['بقع فضية وخطوط طولية على الأوراق مع براز أسود دقيق، والحشرات صغيرة طويلة تسكن قلب الورقة', 'الأوراق تتجعد وتلتف وتجف القمم، وضعف حجم البصلة'],
      en: ['Silvery patches and lengthwise streaks with tiny black frass; small slender insects sit in the leaf axil', 'Leaves twist and curl, tips dry and bulbs stay small']
    },
    cond: { ar: 'جو حار جاف، ويشتد من مارس حتى يونيو؛ التربس ناقل لفيروسات مثل فيروس التفاف الأوراق', en: 'Hot dry weather, worst March to June; thrips also transmit viruses such as iris yellow spot' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Acetamiprid', 'أسيتامبريد'], ['Spinosad', 'سبينوساد'], ['Mineral oil', 'زيت معدني']],
    src: ['apc'], eg: 'eg'
  },

  /* ===== الثوم ===== */
  {
    id: 'garlic-white-rot', c: 'garlic', k: 'fungal',
    ar: 'العفن الأبيض', en: 'White rot of garlic',
    sci: 'Sclerotium cepivorum',
    parts: ['root', 'plant'],
    tags: ['white-rot-bulb', 'yellowing-lower', 'root-rot', 'yellow-patches-field'],
    sym: {
      ar: ['اصفرار وذبول النباتات في بقع، وضعف النمو', 'على قاعدة الفص نمو أبيض قطني وحبيبات سوداء دقيقة'],
      en: ['Yellowing and wilting in patches with weak growth', 'White cottony growth and tiny black bodies at the base of the clove']
    },
    cond: { ar: 'أرض ملوثة، وزراعة ثوم متكررة، وحرارة تربة معتدلة ورطوبة عالية', en: 'Infested soil, repeated garlic cropping, mild soil temperature and high moisture' },
    act: [['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'garlic-thrips', c: 'garlic', k: 'pest',
    ar: 'التربس', en: 'Thrips on garlic',
    sci: 'Thrips tabaci',
    parts: ['leaf'],
    tags: ['silver-scarring', 'leaf-curl', 'yellowing-lower'],
    sym: {
      ar: ['خطوط فضية على الأوراق مع براز أسود، والأوراق تلتف وتجف من القمة', 'ضعف حجم الرؤوس في نهاية الموسم'],
      en: ['Silvery streaks with black frass; leaves twist and dry from the tip', 'Bulb size falls by the end of the season']
    },
    cond: { ar: 'جو دافئ جاف في مارس وأبريل', en: 'Warm dry weather in March and April' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Spinosad', 'سبينوساد'], ['Mineral oil', 'زيت معدني']],
    src: ['apc'], eg: 'eg'
  },

  /* ===== الخيار ===== */
  {
    id: 'cucumber-downy-mildew', c: 'cucumber', k: 'oomycete',
    ar: 'البياض الزغبي', en: 'Downy mildew of cucumber',
    sci: 'Pseudoperonospora cubensis',
    parts: ['leaf'],
    tags: ['yellow-top-white-under', 'yellow-specks', 'leaf-drop'],
    sym: {
      ar: ['بقع صفراء زاوية محددة بالعروق على السطح العلوي، يقابلها زغب رمادي بنفسجي على السطح السفلي في الصباح', 'الأوراق المصابة تجف وتتقصف ويسقط معظمها سريعاً'],
      en: ['Angular yellow spots bounded by veins on the upper surface, with grey-violet down beneath in the morning', 'Infected leaves dry, become brittle and drop quickly']
    },
    cond: { ar: 'رطوبة عالية وندى ودرجات حرارة 15–25°م؛ أخطر أمراض الخيار في الصوب والأنفاق', en: 'High humidity, dew and 15–25 °C; the worst cucumber disease in greenhouses and tunnels' },
    act: [['Metalaxyl-M + Mancozeb', 'ميتالاكسيل-إم + مانكوزيب'], ['Cymoxanil', 'سيموكسانيل'], ['Dimethomorph', 'دايميثومورف'], ['Chlorothalonil', 'كلوروثالونيل'], ['Mancozeb', 'مانكوزيب']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'cucumber-powdery-mildew', c: 'cucumber', k: 'fungal',
    ar: 'البياض الدقيقي', en: 'Powdery mildew of cucumber',
    sci: 'Podosphaera xanthii',
    parts: ['leaf', 'stem'],
    tags: ['white-powder', 'yellowing-lower', 'leaf-drop'],
    sym: {
      ar: ['بقع بيضاء دقيقية مستديرة على السطحين تنتشر حتى تغطي الورقة كلها', 'الأوراق تصفر وتجف، وتضعف النباتات وتقل الإنتاجية'],
      en: ['Round white powdery spots on both leaf surfaces spreading to cover the leaf', 'Leaves yellow and dry; plants weaken and yield falls']
    },
    cond: { ar: 'جو دافئ جاف نهاراً مع رطوبة ليلية، وصوب سيئة التهوية، ونباتات مزدحمة', en: 'Warm dry days with humid nights, poorly ventilated greenhouses and crowded plants' },
    act: [['Sulfur', 'كبريت'], ['Penconazole', 'بنكونازول'], ['Difenoconazole', 'دايفينوكونازول'], ['Kresoxim-methyl', 'كريسوكسيم-ميثيل'], ['Trifloxystrobin', 'تريفلوكسيستروبين']],
    src: ['apc'], eg: 'eg'
  },
  {
    id: 'cucumber-virus', c: 'cucumber', k: 'viral',
    ar: 'فيروسات الخيار (موزاييك واصفرار)', en: 'Cucumber mosaic and yellowing viruses',
    sci: 'Cucumber mosaic virus (CMV) / Zucchini yellow mosaic virus (ZYMV)',
    parts: ['leaf', 'fruit', 'plant'],
    tags: ['mosaic', 'leaf-curl', 'stunting', 'aphid-colonies'],
    sym: {
      ar: ['تبرقش أخضر فاتح وأخضر داكن مع تجعد وتشوه الأوراق الحديثة', 'الثمار تتشوه وتصبح متعرجة بلون متباين ونتوءات، والنبات متقزم'],
      en: ['Light and dark green mosaic with curling and distortion of new leaves', 'Fruit is distorted, crooked and mottled; plants are stunted']
    },
    cond: { ar: 'انتقال بالمنّ (CMV) أو بالبذرة والحشرات، وزراعات خضر متجاورة، ووجود حشائش عائل', en: 'Spread by aphids (CMV) or seed and insects; nearby cucurbit crops and weed hosts' },
    act: [['Mineral oil', 'زيت معدني'], ['Imidacloprid', 'إيميداكلوبريد'], ['Pymetrozine', 'بيمتروزين']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'cucumber-root-knot', c: 'cucumber', k: 'pest',
    ar: 'نيماتودا تعقد الجذور', en: 'Root-knot nematode on cucumber',
    sci: 'Meloidogyne spp.',
    parts: ['root', 'plant'],
    tags: ['root-galls', 'stunting', 'wilt-midday', 'yellowing-lower'],
    sym: {
      ar: ['عقد على الجذور وتفرع غزير، والجذور تفقد كفاءتها في الامتصاص', 'نباتات قصيرة باهتة تذبل نهاراً وتثمر أقل، والإصابة في بقع بالصوبة'],
      en: ['Root galls with heavy branching; roots lose their uptake capacity', 'Short pale plants that wilt by day and yield less, in patches in the house']
    },
    cond: { ar: 'أراضٍ رملية وزراعة خيار متكررة في نفس الصوبة، وحرارة تربة مرتفعة', en: 'Sandy soils, repeated cucumber in the same house, and warm soil' },
    act: [['Oxamyl', 'أوكساميل'], ['Cadusafos', 'كادوسافوس'], ['Abamectin', 'أبامكتين'], ['Trichoderma (biofungicide)', 'تريكوديرما (مكافحة حيوية)']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'cucumber-spider-mite', c: 'cucumber', k: 'pest',
    ar: 'العنكبوت الأحمر', en: 'Spider mite on cucumber',
    sci: 'Tetranychus urticae',
    parts: ['leaf'],
    tags: ['mite-webbing', 'yellowing-lower', 'leaf-drop'],
    sym: {
      ar: ['نقاط صفراء دقيقة وخيوط رقيقة على السطح السفلي، والأوراق تتلون ببرونزية ثم تجف', 'يشتد في الصوب ذات التهوية الضعيفة'],
      en: ['Fine yellow stippling and webbing beneath leaves that turn bronzed then dry', 'Worst in poorly ventilated greenhouses']
    },
    cond: { ar: 'حرارة مرتفعة وجو جاف، وإفراط في المبيدات العريضة التي تقتل الأعداء الحيوية', en: 'High temperature and dry air, and overuse of broad-spectrum sprays that kill natural enemies' },
    act: [['Abamectin', 'أبامكتين'], ['Hexythiazox', 'هيكسيثيازوكس'], ['Fenpyroximate', 'فينبيروكسيميت'], ['Etoxazole', 'إيتوكسازول'], ['Sulfur', 'كبريت']],
    src: ['apc'], eg: 'eg'
  },

  /* ===== الفلفل ===== */
  {
    id: 'pepper-powdery-mildew', c: 'pepper', k: 'fungal',
    ar: 'البياض الدقيقي', en: 'Powdery mildew of pepper',
    sci: 'Leveillula taurica',
    parts: ['leaf'],
    tags: ['white-powder', 'yellow-top-white-under', 'leaf-drop'],
    sym: {
      ar: ['بقع صفراء باهتة على السطح العلوي مع نمو أبيض دقيقي على السطح السفلي', 'تساقط الأوراق المصابة وتعرض الثمار للشمس'],
      en: ['Pale yellow patches on the upper surface with white powdery growth beneath', 'Infected leaves drop, exposing fruit to sunburn']
    },
    cond: { ar: 'جو دافئ جاف نهاراً ورطوبة ليلية، وصوب سيئة التهوية', en: 'Warm dry days, humid nights and poor greenhouse ventilation' },
    act: [['Sulfur', 'كبريت'], ['Penconazole', 'بنكونازول'], ['Myclobutanil', 'مايكلوبوتانيل'], ['Difenoconazole', 'دايفينوكونازول']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'pepper-phytophthora', c: 'pepper', k: 'oomycete',
    ar: 'لفحة الفلفل (فيتوفثورا)', en: 'Phytophthora blight of pepper',
    sci: 'Phytophthora capsici',
    parts: ['stem', 'plant', 'fruit'],
    tags: ['water-soaked', 'wilt-sudden-green', 'stem-hollow', 'fruit-rot-soft'],
    sym: {
      ar: ['بقع مائية داكنة على الساق عند سطح التربة تؤدي إلى ذبول مفاجئ وسقوط النبات', 'بقع مائية كبيرة على الثمار تتحول إلى تعفن طري مع نمو أبيض'],
      en: ['Dark water-soaked lesions on the stem near the soil causing sudden wilt and collapse', 'Large water-soaked patches on fruit turning into soft rot with white growth']
    },
    cond: { ar: 'ري زائد أو تجمع مياه، وحرارة 25–30°م ورطوبة عالية؛ ينتشر بسرعة في الأراضي الثقيلة', en: 'Over-irrigation or standing water, 25–30 °C and high humidity; spreads fast in heavy soils' },
    act: [['Metalaxyl-M', 'ميتالاكسيل-إم'], ['Dimethomorph', 'دايميثومورف'], ['Fosetyl-Al', 'فوسيتيل ألومنيوم'], ['Propamocarb', 'بروباموكارب']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'pepper-thrips', c: 'pepper', k: 'pest',
    ar: 'التربس', en: 'Thrips on pepper',
    sci: 'Thrips tabaci / Frankliniella occidentalis',
    parts: ['leaf', 'fruit'],
    tags: ['silver-scarring', 'leaf-curl', 'fruit-spots-sunken'],
    sym: {
      ar: ['بقع فضية وخطوط على الأوراق والأزهار مع براز أسود دقيق', 'تشوه الثمار وحلقات بنية عليها، وتأثير على العقد'],
      en: ['Silvery patches and streaks on leaves and flowers with tiny black frass', 'Distorted fruit with brown scarring, and poor fruit set']
    },
    cond: { ar: 'جو دافئ جاف في الصوب؛ التربس ناقل لفيروسات منها فيروس الذبول المتبقع', en: 'Warm dry greenhouse conditions; thrips also transmit viruses such as tomato spotted wilt' },
    act: [['Spinosad', 'سبينوساد'], ['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Mineral oil', 'زيت معدني']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الباذنجان ===== */
  {
    id: 'eggplant-shoot-borer', c: 'eggplant', k: 'pest',
    ar: 'دودة ثمار الباذنجان (الحفار)', en: 'Eggplant shoot and fruit borer',
    sci: 'Leucinodes orbonalis',
    parts: ['stem', 'fruit', 'leaf'],
    tags: ['dead-heart', 'fruit-bore-hole', 'caterpillar-frass'],
    sym: {
      ar: ['قمم نامية ذابلة تموت من الداخل مع ثقب دخول ويرقة وردية بداخلها', 'ثقوب في الثمار مع فضلات وتعفن داخلي يجعلها غير صالحة'],
      en: ['Drooping growing tips that die from inside with an entry hole and a pinkish larva', 'Holes in fruit with frass and internal rot that ruins them']
    },
    cond: { ar: 'حرارة دافئة ورطوبة معتدلة، وزراعات باذنجان متداخلة، وعدم جمع الثمار المصابة', en: 'Warm humid weather, overlapping plantings and leaving infested fruit on the plants' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Methomyl', 'ميثوميل'], ['Bacillus thuringiensis', 'باسيلوس ثورينجينسيس']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'eggplant-spider-mite', c: 'eggplant', k: 'pest',
    ar: 'العنكبوت الأحمر', en: 'Spider mite on eggplant',
    sci: 'Tetranychus urticae',
    parts: ['leaf'],
    tags: ['mite-webbing', 'yellowing-lower', 'leaf-drop'],
    sym: {
      ar: ['نقاط صفراء دقيقة وخيوط على السطح السفلي، والأوراق تصفر ثم تجف', 'يشتد في الجو الحار الجاف وفي الصوب'],
      en: ['Fine yellow stippling and webbing beneath leaves that yellow then dry', 'Worst in hot dry weather and in greenhouses']
    },
    cond: { ar: 'حرارة مرتفعة وجو جاف، وإفراط في المبيدات العريضة', en: 'High temperature, dry air and overuse of broad-spectrum sprays' },
    act: [['Abamectin', 'أبامكتين'], ['Hexythiazox', 'هيكسيثيازوكس'], ['Fenpyroximate', 'فينبيروكسيميت'], ['Sulfur', 'كبريت']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== البامية ===== */
  {
    id: 'okra-leaf-curl', c: 'okra', k: 'viral',
    ar: 'تجعد أوراق البامية (فيروس)', en: 'Okra leaf curl virus',
    sci: 'Okra enation leaf curl virus complex — transmitted by Bemisia tabaci',
    parts: ['leaf', 'plant'],
    tags: ['leaf-curl', 'stunting', 'whitefly-cloud', 'mosaic'],
    sym: {
      ar: ['أوراق مجعدة صغيرة ذات عروق بارزة وأوراق مشوهة، والنبات متقزم', 'نموات زائدة على العروق السفلية في بعض الأصناف، وقلة العقد'],
      en: ['Small crinkled leaves with thickened veins and distorted shape; stunted plants', 'Vein enations beneath in some varieties, and poor pod set']
    },
    cond: { ar: 'كثافة عالية من الذبابة البيضاء وحرارة مرتفعة، وزراعات بامية متجاورة', en: 'High whitefly populations, hot weather and neighbouring okra crops' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Acetamiprid', 'أسيتامبريد'], ['Mineral oil', 'زيت معدني']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'okra-fruit-borer', c: 'okra', k: 'pest',
    ar: 'دودة القرون الشوكية (دودة اللوز الشوكية)', en: 'Spiny bollworm',
    sci: 'Earias insulana',
    parts: ['fruit', 'leaf'],
    tags: ['fruit-bore-hole', 'caterpillar-frass', 'leaf-holes'],
    sym: {
      ar: ['ثقوب في القرون مع فضلات ويرقات ذات شعيرات ظهرية', 'أوراق وقمم مثقوبة، والقرون المصابة تتشوه وتتعفن'],
      en: ['Holes in pods with frass and larvae carrying dorsal spines', 'Punctured leaves and tips; infested pods are deformed and rot']
    },
    cond: { ar: 'حرارة مرتفعة في الصيف، وزراعات بامية وقطن متجاورة', en: 'Hot summer weather, and okra near cotton' },
    act: [['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Methomyl', 'ميثوميل'], ['Lambda-cyhalothrin', 'لامبدا سيهالوثرين']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الفراولة ===== */
  {
    id: 'strawberry-botrytis', c: 'strawberry', k: 'fungal',
    ar: 'العفن الرمادي', en: 'Grey mould (Botrytis)',
    sci: 'Botrytis cinerea',
    parts: ['fruit', 'leaf'],
    tags: ['fruit-rot-soft', 'leaf-drop', 'fruit-spots-sunken'],
    sym: {
      ar: ['تعفن طري بني على الثمار يغطيه نمو رمادي دقيقي', 'بقع بنية على الأوراق والأزهار، وتعفن عند قاعدة الثمرة'],
      en: ['Soft brown rot on fruit covered with grey powdery mould', 'Brown lesions on leaves and flowers, and rot at the fruit base']
    },
    cond: { ar: 'جو بارد رطب مع رطوبة نسبية عالية وصوب سيئة التهوية؛ يشتد في العروة الشتوية', en: 'Cool humid weather with high relative humidity and poor ventilation; worst in the winter season' },
    act: [['Captan', 'كابتان'], ['Boscalid', 'بوسكاليد'], ['Chlorothalonil', 'كلوروثالونيل'], ['Fludioxonil', 'فلوديوكسونيل']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'strawberry-powdery-mildew', c: 'strawberry', k: 'fungal',
    ar: 'البياض الدقيقي', en: 'Powdery mildew of strawberry',
    sci: 'Podosphaera aphanis',
    parts: ['leaf', 'fruit'],
    tags: ['white-powder', 'leaf-curl', 'fruit-spots-sunken'],
    sym: {
      ar: ['طبقة بيضاء دقيقية على السطح السفلي للأوراق وتلتف حواف الأوراق لأعلى', 'نمو أبيض على الأزهار والثمار، والثمار تتشوه ولا تنضج'],
      en: ['White powdery growth on leaf undersides with edges curling upwards', 'White growth on flowers and fruit; fruit is distorted and fails to ripen']
    },
    cond: { ar: 'صوب سيئة التهوية وحرارة معتدلة مع رطوبة، وأصناف قابلة للإصابة', en: 'Poorly ventilated greenhouses, mild humid weather and susceptible varieties' },
    act: [['Sulfur', 'كبريت'], ['Penconazole', 'بنكونازول'], ['Myclobutanil', 'مايكلوبوتانيل'], ['Kresoxim-methyl', 'كريسوكسيم-ميثيل']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'strawberry-mite', c: 'strawberry', k: 'pest',
    ar: 'العنكبوت الأحمر', en: 'Spider mite on strawberry',
    sci: 'Tetranychus urticae',
    parts: ['leaf'],
    tags: ['mite-webbing', 'yellowing-lower', 'leaf-drop'],
    sym: {
      ar: ['نقاط صفراء دقيقة وخيوط على السطح السفلي للأوراق، وتلون بنفسجي بني', 'توقف النمو وضعف العقد في الصوب'],
      en: ['Fine yellow stippling and webbing beneath leaves that turn purple-brown', 'Growth stops and fruit set falls in the greenhouse']
    },
    cond: { ar: 'حرارة مرتفعة وجو جاف في الصوب، وإفراط في المبيدات العريضة', en: 'High greenhouse temperatures, dry air and overuse of broad-spectrum sprays' },
    act: [['Abamectin', 'أبامكتين'], ['Hexythiazox', 'هيكسيثيازوكس'], ['Etoxazole', 'إيتوكسازول'], ['Spiromesifen', 'سبيروميسيفين']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الفاصوليا ===== */
  {
    id: 'bean-whitefly', c: 'bean', k: 'pest',
    ar: 'الذبابة البيضاء', en: 'Whitefly on bean',
    sci: 'Bemisia tabaci',
    parts: ['leaf', 'plant'],
    tags: ['whitefly-cloud', 'honeydew-sooty', 'mosaic', 'yellowing-lower'],
    sym: {
      ar: ['حشرات بيضاء تتطاير عند لمس النبات مع تجمعات على السطح السفلي', 'إفرازات لزجة وعفن هبابي، واصفرار وتبرقش مع نقل فيروسات'],
      en: ['Whiteflies rise when the plant is disturbed, clustering beneath leaves', 'Honeydew, sooty mould and yellow mottling; the insect also transmits viruses']
    },
    cond: { ar: 'جو حار جاف، وزراعات خضر متجاورة', en: 'Hot dry weather and neighbouring vegetable crops' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Acetamiprid', 'أسيتامبريد'], ['Buprofezin', 'بيوبروفيزين']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'bean-rust', c: 'bean', k: 'fungal',
    ar: 'صدأ الفاصوليا', en: 'Bean rust',
    sci: 'Uromyces appendiculatus',
    parts: ['leaf'],
    tags: ['brown-pustules', 'small-round-spots', 'leaf-drop'],
    sym: {
      ar: ['بثرات بنية محمرّة بارزة على السطح السفلي للأوراق تحيط بها هالة صفراء', 'تساقط الأوراق مبكراً وضعف القرون'],
      en: ['Reddish-brown raised pustules beneath the leaves with a yellow halo', 'Early leaf drop and poorly filled pods']
    },
    cond: { ar: 'رطوبة عالية وندى وحرارة 17–25°م', en: 'High humidity, dew and 17–25 °C' },
    act: [['Tebuconazole', 'تيبوكونازول'], ['Propiconazole', 'بروبيكونازول'], ['Mancozeb', 'مانكوزيب'], ['Sulfur', 'كبريت']],
    src: ['apc'], eg: 'partial'
  },

  /* ===== الكرنب ===== */
  {
    id: 'cabbage-diamondback', c: 'cabbage', k: 'pest',
    ar: 'فراشة الكرنب الخلفية (دودة الكرنب)', en: 'Diamondback moth',
    sci: 'Plutella xylostella',
    parts: ['leaf'],
    tags: ['leaf-holes', 'caterpillar-frass', 'leaf-mines'],
    sym: {
      ar: ['ثقوب صغيرة كثيرة في الأوراق مع يرقات خضراء صغيرة تتحرك بسرعة عند لمسها', 'تتغذى على الأوراق الداخلية في الرؤوس فتصبح غير صالحة للتسويق'],
      en: ['Many small holes with tiny green larvae that wriggle fast when touched', 'Feeding inside the head ruins marketability']
    },
    cond: { ar: 'حرارة معتدلة إلى دافئة، والحشرة سريعة المقاومة للمبيدات؛ تشتد في العروات المتتالية', en: 'Mild to warm weather; the insect develops resistance quickly, worst in successive plantings' },
    act: [['Bacillus thuringiensis', 'باسيلوس ثورينجينسيس'], ['Chlorantraniliprole', 'كلورانترانيليبرول'], ['Emamectin benzoate', 'إيمامكتين بنزوات'], ['Spinosad', 'سبينوساد'], ['Indoxacarb', 'إندوكساكارب']],
    src: ['apc'], eg: 'partial'
  },
  {
    id: 'cabbage-aphid', c: 'cabbage', k: 'pest',
    ar: 'من الكرنب', en: 'Cabbage aphid',
    sci: 'Brevicoryne brassicae',
    parts: ['leaf'],
    tags: ['aphid-colonies', 'leaf-curl', 'honeydew-sooty'],
    sym: {
      ar: ['تجمعات كثيفة منّ رمادية مخضرّة مغطاة بمسحوق شمعي على السطح السفلي والأوراق الداخلية', 'تجعد الأوراق وتوقف النمو مع إفرازات لزجة'],
      en: ['Dense grey-green aphid colonies dusted with wax on undersides and inner leaves', 'Curled leaves, stopped growth and honeydew']
    },
    cond: { ar: 'جو معتدل إلى بارد نسبياً، ويشتد في الخريف والشتاء', en: 'Cool to mild weather, worst in autumn and winter' },
    act: [['Imidacloprid', 'إيميداكلوبريد'], ['Thiamethoxam', 'ثياميثوكسام'], ['Pymetrozine', 'بيمتروزين'], ['Dimethoate', 'دايميثوات']],
    src: ['apc'], eg: 'partial'
  }
];
