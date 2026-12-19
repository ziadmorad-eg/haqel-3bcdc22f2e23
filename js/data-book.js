/* حقل — دليل المبيدات: بنود مستخرجة من كتاب التوصيات المعتمدة (لجنة المبيدات) */
const E_BOOK = [
  {
    id: 'bk-wheat-0', c: 'wheat', k: 'fungal', book: true,
    ar: "التفحم السائب في القمح", en: "Loose smut", sci: "Ustilago tritici",
    parts: ["plant"], tags: ["smut-mass", "ear-discolour"],
    sym: { ar: ["يظهر على جميع أجزاء السنبلة عدا محور السنبلة ويحولها إلى كتلة مسحوقية سوداء من جراثيم الفطر الداكنة."], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Metalaxyl-M", "ميتالاكسيل-إم"], ["Tebuconazole", "تيبوكونازول"], ["Triticonazole", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-wheat-1', c: 'wheat', k: 'fungal', book: true,
    ar: "الصدأ الأصفر المخطط", en: "Rust", sci: "Puccinia / Uromyces spp.",
    parts: ["leaf"], tags: ["orange-pustules", "brown-pustules"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Azoxystrobin", "أزوكسيستروبين"], ["Cyproconazole", "سيبروكونازول"], ["Epoxiconazole", ""], ["Propiconazole", "بروبيكونازول"], ["Tetraconazole", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-wheat-2', c: 'wheat', k: 'fungal', book: true,
    ar: "أمراض الفيوزاريوم", en: "Fusarium diseases", sci: "Fusarium spp.",
    parts: ["plant", "root"], tags: ["wilt-midday", "root-rot"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Fludioxonil", "فلوديوكسونيل"], ["Thiamethoxam", "ثياميثوكسام"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-faba-3', c: 'faba', k: 'fungal', book: true,
    ar: "التبقع البني", en: "Early blight", sci: "Alternaria solani",
    parts: ["leaf", "stem", "fruit"], tags: ["concentric-spots", "yellowing-lower", "leaf-drop", "fruit-spots-sunken"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Mancozeb", "مانكوزيب"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-onion-4', c: 'onion', k: 'fungal', book: true,
    ar: "اللطعة الأرجوانية (التبقع البنفسجي)", en: "Purple blotch", sci: "Alternaria porri",
    parts: ["leaf"], tags: ["purple-blotch", "water-soaked"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Cyprodinil - Fludioxonil", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-beet-5', c: 'beet', k: 'pest', book: true,
    ar: "دودة ورق القطن", en: "", sci: "",
    parts: ["leaf", "fruit", "plant"], tags: ["leaf-holes", "caterpillar-frass", "boll-rot"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin", "أبامكتين"], ["Chlorantraniliprole", "كلورانترانيليبرول"], ["Chlorfenapyr", ""], ["Chromafenozide", ""], ["Diflubenzuron", ""], ["Imidacloprid", "إيميداكلوبريد"], ["Indoxacarb", "إندوكساكارب"], ["Lufenuron", "لوفينورون"]],
    prods: 0, ref: "cotton-leafworm", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-beet-6', c: 'beet', k: 'fungal', book: true,
    ar: "تبقع الأوراق", en: "Early leaf spot", sci: "Cercospora arachidicola / Phaeoisariopsis personata",
    parts: ["leaf"], tags: ["small-round-spots", "concentric-spots", "leaf-drop"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Difenoconazole", "دايفينوكونازول"], ["Epoxiconazole", ""], ["Kasugamycin", "كاسوجاميسين"], ["Propiconazole", "بروبيكونازول"], ["Tetraconazole", ""], ["Thiophanate-methyl", "ثيوفانات-ميثيل"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cotton-7', c: 'cotton', k: 'pest', book: true,
    ar: "الدودة القارضة", en: "Cutworm", sci: "Agrotis ipsilon",
    parts: ["plant", "root"], tags: ["root-grub", "yellow-patches-field", "leaf-holes"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Buprofezin", "بيوبروفيزين"], ["Imidacloprid", "إيميداكلوبريد"], ["Thiamethoxam", "ثياميثوكسام"]],
    prods: 0, ref: "clover-cutworm", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cotton-8', c: 'cotton', k: 'pest', book: true,
    ar: "المن", en: "Aphids", sci: "",
    parts: ["leaf", "plant"], tags: ["aphid-colonies", "yellowing-lower", "stunting"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Imidacloprid", "إيميداكلوبريد"], ["Spinetoram", ""], ["Spinosad", "سبينوساد"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cotton-9', c: 'cotton', k: 'pest', book: true,
    ar: "ديدان اللوز القرنفلية والشوكية", en: "Pink and spiny bollworms", sci: "Pectinophora gossypiella / Earias insulana",
    parts: ["fruit"], tags: ["fruit-bore-hole", "boll-rot"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Acetamiprid", "أسيتامبريد"], ["Alpha-Cypermethrin", ""], ["Beta-Cyfluthrin", ""], ["Chlorpyrifos", "كلوربيريفوس"], ["Cypermethrin", "سيبرمثرين"], ["Deltamethrin", ""], ["Esfenvalerate", ""], ["Gamma-cyhalothrin", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cotton-10', c: 'cotton', k: 'pest', book: true,
    ar: "العنكبوت الأحمر", en: "Spider mites", sci: "",
    parts: ["leaf"], tags: ["mite-webbing", "yellowing-lower", "leaf-drop"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin", "أبامكتين"], ["Chlorfenapyr", ""], ["Fenpyroximate", "فينبيروكسيميت"]],
    prods: 0, ref: "tomato-spider-mite", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cotton-11', c: 'cotton', k: 'fungal', book: true,
    ar: "أعفان الجذور وموت البادرات", en: "Root rots and damping-off", sci: "Pythium / Rhizoctonia / Fusarium spp.",
    parts: ["root", "plant"], tags: ["root-rot", "damping-off"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Flutolanil", ""], ["Pencycuron", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-rice-12', c: 'rice', k: 'fungal', book: true,
    ar: "التفحم الكاذب", en: "False smut", sci: "Ustilaginoidea virens",
    parts: ["plant"], tags: ["smut-mass", "ear-discolour"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-maize-13', c: 'maize', k: 'pest', book: true,
    ar: "المن", en: "Aphids", sci: "",
    parts: ["leaf", "plant"], tags: ["aphid-colonies", "yellowing-lower", "stunting"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Fenitrothion", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-maize-14', c: 'maize', k: 'pest', book: true,
    ar: "دودة ورق القطن", en: "", sci: "",
    parts: ["leaf", "fruit", "plant"], tags: ["leaf-holes", "caterpillar-frass", "boll-rot"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Chlorpyrifos", "كلوربيريفوس"]],
    prods: 0, ref: "cotton-leafworm", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-maize-15', c: 'maize', k: 'pest', book: true,
    ar: "ثاقبات الذرة", en: "Maize stem borers", sci: "Sesamia cretica / Ostrinia nubilalis",
    parts: ["stem"], tags: ["dead-heart", "stem-hollow"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Fludioxonil - Tebuconazole", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-peanut-16', c: 'peanut', k: 'fungal', book: true,
    ar: "أعفان الجذور وموت البادرات", en: "Root rots and damping-off", sci: "Pythium / Rhizoctonia / Fusarium spp.",
    parts: ["root", "plant"], tags: ["root-rot", "damping-off"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Tolclofos-methyl", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-peanut-17', c: 'peanut', k: 'fungal', book: true,
    ar: "تبقع الأوراق", en: "Leaf spot", sci: "Cercospora / Alternaria spp.",
    parts: ["leaf"], tags: ["small-round-spots", "concentric-spots"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Difenoconazole", "دايفينوكونازول"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-peanut-18', c: 'peanut', k: 'fungal', book: true,
    ar: "أعفان الثمار", en: "Fruit rots", sci: "Botrytis / Alternaria / Penicillium spp.",
    parts: ["fruit"], tags: ["fruit-rot-soft", "fruit-spots-sunken"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Chlorothalonil", "كلوروثالونيل"], ["Flutolanil", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-soybean-19', c: 'soybean', k: 'pest', book: true,
    ar: "صانعات الأنفاق", en: "Leaf miners", sci: "Liriomyza spp. / Phyllocnistis citrella",
    parts: ["leaf"], tags: ["leaf-mines"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Methomyl", "ميثوميل"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-soybean-20', c: 'soybean', k: 'pest', book: true,
    ar: "العنكبوت الأحمر", en: "Spider mites", sci: "",
    parts: ["leaf"], tags: ["mite-webbing", "yellowing-lower", "leaf-drop"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin", "أبامكتين"], ["Cyflumetofen", ""], ["Fenpyroximate", "فينبيروكسيميت"], ["Pyridaben", ""]],
    prods: 0, ref: "tomato-spider-mite", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-tomato-21', c: 'tomato', k: 'pest', book: true,
    ar: "الذبابة البيضاء", en: "Whitefly on bean", sci: "Bemisia tabaci",
    parts: ["leaf", "plant"], tags: ["whitefly-cloud", "honeydew-sooty", "mosaic", "yellowing-lower"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin - Thiamethoxam", ""], ["Acetamiprid", "أسيتامبريد"], ["Cyantraniliprole", ""], ["Etofenprox", ""], ["Imidacloprid", "إيميداكلوبريد"], ["Pymetrozine", "بيمتروزين"], ["Spirotetramat", "سيروتترامات"], ["Sulfoxaflor", ""]],
    prods: 0, ref: "cotton-whitefly", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-tomato-22', c: 'tomato', k: 'pest', book: true,
    ar: "المن", en: "Aphids", sci: "",
    parts: ["leaf", "plant"], tags: ["aphid-colonies", "yellowing-lower", "stunting"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Acetamiprid", "أسيتامبريد"], ["Imidacloprid", "إيميداكلوبريد"], ["Pyrazosulfuron-ethyl", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-tomato-23', c: 'tomato', k: 'pest', book: true,
    ar: "دودة ورق القطن", en: "Cotton leafworm", sci: "",
    parts: ["leaf", "fruit", "plant"], tags: ["leaf-holes", "caterpillar-frass", "boll-rot"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [],
    prods: 0, ref: "cotton-leafworm", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-tomato-24', c: 'tomato', k: 'pest', book: true,
    ar: "ديدان ثمار الطماطم", en: "Tomato fruit worms", sci: "Helicoverpa armigera / Spodoptera spp.",
    parts: ["fruit", "leaf"], tags: ["fruit-bore-hole", "caterpillar-frass"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Indoxacarb", "إندوكساكارب"], ["Novaluron", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-tomato-25', c: 'tomato', k: 'pest', book: true,
    ar: "صانعات الأنفاق (جنس ليرومايزا)", en: "Leaf miners", sci: "Liriomyza spp. / Phyllocnistis citrella",
    parts: ["leaf"], tags: ["leaf-mines"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin", "أبامكتين"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-tomato-26', c: 'tomato', k: 'fungal', book: true,
    ar: "أعفان الجذور وموت البادرات", en: "Root rots and damping-off", sci: "Pythium / Rhizoctonia / Fusarium spp.",
    parts: ["root", "plant"], tags: ["root-rot", "damping-off"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Flutolanil", ""], ["Hymexazole", ""], ["Tebuconazole", "تيبوكونازول"], ["methyl", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-tomato-27', c: 'tomato', k: 'fungal', book: true,
    ar: "الندوة المبكرة (البدرية)", en: "Early blight", sci: "Alternaria solani",
    parts: ["leaf"], tags: ["concentric-spots", "yellowing-lower"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Azoxystrobin", "أزوكسيستروبين"], ["Benalaxyl", ""], ["Chlorothalonil", "كلوروثالونيل"], ["Cymoxanil - Famoxadone", ""], ["Difenoconazole", "دايفينوكونازول"], ["Dimethomorph - Metalaxyl", ""], ["Mancozeb", "مانكوزيب"], ["Mancozeb - Dimethomorph", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-tomato-28', c: 'tomato', k: 'oomycete', book: true,
    ar: "الندوة المتأخرة", en: "Late blight", sci: "Phytophthora infestans",
    parts: ["leaf", "fruit"], tags: ["water-soaked", "white-fuzz-underside"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Benalaxyl", ""], ["Chlorothalonil", "كلوروثالونيل"], ["Cymoxanil", "سيموكسانيل"], ["Dimethomorph", "دايميثومورف"], ["Mancozeb", "مانكوزيب"], ["Mancozeb - Cymoxanil", ""], ["Mancozeb - Dimethomorph", ""], ["Mancozeb - Fenamidone", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-potato-29', c: 'potato', k: 'pest', book: true,
    ar: "الدودة القارضة", en: "Cutworm", sci: "Agrotis ipsilon",
    parts: ["plant", "root"], tags: ["root-grub", "yellow-patches-field", "leaf-holes"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Chlorpyrifos", "كلوربيريفوس"], ["Deltamethrin", ""], ["Gamma-cyhalothrin", ""], ["Lambda-Cyhalothrin", ""], ["Profenofos", ""], ["Thiamethoxam", "ثياميثوكسام"]],
    prods: 0, ref: "clover-cutworm", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-potato-30', c: 'potato', k: 'pest', book: true,
    ar: "المن", en: "Aphids", sci: "",
    parts: ["leaf", "plant"], tags: ["aphid-colonies", "yellowing-lower", "stunting"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin - Thiamethoxam", ""], ["Flonicamid", ""], ["Fludioxonil", "فلوديوكسونيل"], ["Imidacloprid", "إيميداكلوبريد"], ["Pymetrozine", "بيمتروزين"], ["Sulfoxaflor", ""], ["Thiacloprid", ""], ["Thiamethoxam", "ثياميثوكسام"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-potato-31', c: 'potato', k: 'pest', book: true,
    ar: "دودة درنات البطاطس", en: "Potato tuber moth", sci: "Phthorimaea operculella",
    parts: ["leaf", "root"], tags: ["leaf-mines", "tuber-mines"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Chlorantraniliprole", "كلورانترانيليبرول"], ["Fenitrothion", ""], ["Indoxacarb", "إندوكساكارب"], ["Lufenuron", "لوفينورون"], ["Methomyl", "ميثوميل"], ["Novaluron", ""], ["Spinosad", "سبينوساد"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-potato-32', c: 'potato', k: 'pest', book: true,
    ar: "دودة ورق القطن", en: "Cotton leafworm", sci: "",
    parts: ["leaf", "fruit", "plant"], tags: ["leaf-holes", "caterpillar-frass", "boll-rot"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Lufenuron", "لوفينورون"], ["Methomyl", "ميثوميل"], ["Teflubenzuron", "تيفلوبنزورون"]],
    prods: 0, ref: "cotton-leafworm", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-potato-33', c: 'potato', k: 'pest', book: true,
    ar: "العنكبوت الأحمر", en: "Spider mites", sci: "",
    parts: ["leaf"], tags: ["mite-webbing", "yellowing-lower", "leaf-drop"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Fludioxonil - Tebuconazole", ""]],
    prods: 0, ref: "tomato-spider-mite", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-potato-34', c: 'potato', k: 'fungal', book: true,
    ar: "الندوة المبكرة (البدرية)", en: "Early blight", sci: "Alternaria solani",
    parts: ["leaf"], tags: ["concentric-spots", "yellowing-lower"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Cymoxanil - Chlorothalonil", ""], ["Cymoxanil - Famoxadone", ""], ["Difenoconazole", "دايفينوكونازول"], ["Dimethomorph - Metalaxyl", ""], ["Mancozeb", "مانكوزيب"], ["Mancozeb - Cymoxanil", ""], ["Mancozeb - Metalaxyl", ""], ["Mancozeb - Tebuconazole", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-potato-35', c: 'potato', k: 'oomycete', book: true,
    ar: "الندوة المتأخرة", en: "Late blight", sci: "Phytophthora infestans",
    parts: ["leaf", "fruit"], tags: ["water-soaked", "white-fuzz-underside"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin", "أبامكتين"], ["Ametoctradin", ""], ["Azoxystrobin", "أزوكسيستروبين"], ["Benalaxyl", ""], ["Benthiavalicarb-isopropyl", ""], ["Chlorothalonil", "كلوروثالونيل"], ["Cyazofamid", ""], ["Cymoxanil - Famoxadone", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cucumber-36', c: 'cucumber', k: 'pest', book: true,
    ar: "المن", en: "Aphids", sci: "",
    parts: ["leaf", "plant"], tags: ["aphid-colonies", "yellowing-lower", "stunting"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Acetamiprid", "أسيتامبريد"], ["Imidacloprid", "إيميداكلوبريد"], ["Pymetrozine", "بيمتروزين"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cucumber-37', c: 'cucumber', k: 'pest', book: true,
    ar: "صانعات الأنفاق", en: "Leaf miners", sci: "Liriomyza spp. / Phyllocnistis citrella",
    parts: ["leaf"], tags: ["leaf-mines"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin", "أبامكتين"], ["Thiamethoxam", "ثياميثوكسام"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cucumber-38', c: 'cucumber', k: 'fungal', book: true,
    ar: "أعفان الجذور وموت البادرات", en: "Root rots and damping-off", sci: "Pythium / Rhizoctonia / Fusarium spp.",
    parts: ["root", "plant"], tags: ["root-rot", "damping-off"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Hymexazole", ""], ["Thiophanate-methyl", "ثيوفانات-ميثيل"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-watermelon-39', c: 'watermelon', k: 'pest', book: true,
    ar: "العنكبوت الأحمر", en: "Spider mites", sci: "",
    parts: ["leaf"], tags: ["mite-webbing", "yellowing-lower", "leaf-drop"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [],
    prods: 0, ref: "tomato-spider-mite", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-watermelon-40', c: 'watermelon', k: 'fungal', book: true,
    ar: "البياض الدقيقي", en: "Powdery mildew", sci: "Erysiphe spp.",
    parts: ["leaf"], tags: ["white-powder"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Dimethomorph", "دايميثومورف"], ["Sulfur", "كبريت"], ["Tetraconazole", ""], ["prochloraz", ""]],
    prods: 0, ref: "wheat-powdery-mildew", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-watermelon-41', c: 'watermelon', k: 'fungal', book: true,
    ar: "لفحة الساق الصمغية", en: "Gummy stem blight", sci: "Didymella bryoniae",
    parts: ["stem"], tags: ["water-soaked", "canker"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Chlorothalonil", "كلوروثالونيل"], ["Cymoxanil - Chlorothalonil", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cantaloupe-42', c: 'cantaloupe', k: 'pest', book: true,
    ar: "ذبابة المقات (صانعة أنفاق الكنتالوب)", en: "Cantaloupe fly (leaf miner)", sci: "Liriomyza spp.",
    parts: ["leaf"], tags: ["leaf-mines"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cantaloupe-43', c: 'cantaloupe', k: 'fungal', book: true,
    ar: "البياض الدقيقي", en: "Powdery mildew", sci: "Erysiphe spp.",
    parts: ["leaf"], tags: ["white-powder"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Penconazole", "بنكونازول"], ["Sulfur", "كبريت"]],
    prods: 0, ref: "wheat-powdery-mildew", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cantaloupe-44', c: 'cantaloupe', k: 'oomycete', book: true,
    ar: "البياض الزغبي", en: "Downy mildew", sci: "Peronospora / Pseudoperonospora spp.",
    parts: ["leaf"], tags: ["yellow-top-white-under", "white-fuzz-underside"],
    sym: { ar: ["يسبب المرض موت سريع للنباتات الصغيرة إذا ما أصيبت السويقة الجنينية أو الأوراق الفلقية."], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin", "أبامكتين"], ["Chlorothalonil", "كلوروثالونيل"], ["Difenoconazole", "دايفينوكونازول"], ["Mandipropamid", ""]],
    prods: 0, ref: "maize-downy-mildew", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-bean-45', c: 'bean', k: 'pest', book: true,
    ar: "صانعات الأنفاق", en: "Leaf miners", sci: "Liriomyza spp. / Phyllocnistis citrella",
    parts: ["leaf"], tags: ["leaf-mines"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Cyromazine", ""], ["Etoxazole", "إيتوكسازول"], ["Hexythiazox", "هيكسيثيازوكس"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-bean-46', c: 'bean', k: 'fungal', book: true,
    ar: "الصدأ", en: "Rust", sci: "",
    parts: ["leaf", "plant"], tags: ["yellow-stripes", "yellow-specks", "ear-discolour"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Difenoconazole", "دايفينوكونازول"], ["Tetraconazole", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-pea-47', c: 'pea', k: 'fungal', book: true,
    ar: "البياض الدقيقي", en: "Powdery mildew", sci: "Erysiphe spp.",
    parts: ["leaf"], tags: ["white-powder"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Penconazole", "بنكونازول"]],
    prods: 0, ref: "wheat-powdery-mildew", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-pea-48', c: 'pea', k: 'fungal', book: true,
    ar: "الصدأ", en: "Rust", sci: "",
    parts: ["leaf", "plant"], tags: ["yellow-stripes", "yellow-specks", "ear-discolour"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Difenoconazole", "دايفينوكونازول"], ["Mancozeb", "مانكوزيب"], ["Sulfur", "كبريت"], ["Thiabendazole", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-citrus-49', c: 'citrus', k: 'pest', book: true,
    ar: "الحشرات القشرية", en: "Scale insects", sci: "",
    parts: ["stem", "leaf", "fruit"], tags: ["scale-insects", "mealybug", "honeydew-sooty", "ants-climbing"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Imidacloprid", "إيميداكلوبريد"], ["Pyriproxyfen", "بيريبروكسيفين"], ["Spirotetramat", "سيروتترامات"], ["Sulfoxaflor", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-citrus-50', c: 'citrus', k: 'pest', book: true,
    ar: "ذباب الفاكهة", en: "Fruit flies", sci: "Ceratitis capitata / Bactrocera spp.",
    parts: ["fruit"], tags: ["fruit-bore-hole", "fruit-rot-soft"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Dimethoate", "دايميثوات"], ["Malathion", "ملاثيون"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-citrus-51', c: 'citrus', k: 'pest', book: true,
    ar: "صانعات الأنفاق", en: "Leaf miners", sci: "Liriomyza spp. / Phyllocnistis citrella",
    parts: ["leaf"], tags: ["leaf-mines"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin", "أبامكتين"], ["Acetamiprid", "أسيتامبريد"], ["Imidacloprid", "إيميداكلوبريد"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-citrus-52', c: 'citrus', k: 'pest', book: true,
    ar: "أكاروس الموالح الأحمر", en: "Citrus red mite", sci: "Panonychus citri",
    parts: ["leaf"], tags: ["mite-webbing"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-citrus-53', c: 'citrus', k: 'pest', book: true,
    ar: "أكاروس صدأ الموالح", en: "Citrus rust mite", sci: "Phyllocoptruta oleivora",
    parts: ["fruit", "leaf"], tags: ["fruit-spots-sunken", "leaf-drop"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Thiabendazole", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-citrus-54', c: 'citrus', k: 'other', book: true,
    ar: "الأشنات", en: "Lichens", sci: "Lichens (algae and fungi on bark)",
    parts: ["stem"], tags: ["canker"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Fosetyl-Aluminium", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-citrus-55', c: 'citrus', k: 'oomycete', book: true,
    ar: "التصمغ", en: "Gummosis", sci: "Phytophthora spp.",
    parts: ["stem"], tags: ["canker", "root-rot"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Cadusafos", "كادوسافوس"], ["Fenamiphos", ""], ["Oxamyl", "أوكساميل"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-citrus-56', c: 'citrus', k: 'pest', book: true,
    ar: "نيماتودا التدهور البطيء", en: "Slow decline nematode", sci: "Tylenchulus semipenetrans",
    parts: ["root"], tags: ["root-rot", "stunting"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Fenamiphos", ""], ["Oxamyl", "أوكساميل"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-mango-57', c: 'mango', k: 'pest', book: true,
    ar: "الحشرات القشرية", en: "Mango scale and mealybug", sci: "Kilifia acuminata / Rastrococcus invadens",
    parts: ["stem", "leaf", "fruit"], tags: ["scale-insects", "mealybug", "honeydew-sooty", "ants-climbing"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Dimethoate", "دايميثوات"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-mango-58', c: 'mango', k: 'pest', book: true,
    ar: "ذباب الفاكهة", en: "Fruit flies", sci: "Ceratitis capitata / Bactrocera spp.",
    parts: ["fruit"], tags: ["fruit-bore-hole", "fruit-rot-soft"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Azoxystrobin", "أزوكسيستروبين"], ["Difenoconazole", "دايفينوكونازول"], ["Penconazole", "بنكونازول"], ["Propiconazole", "بروبيكونازول"], ["Sulfur", "كبريت"], ["Thiophanate-methyl", "ثيوفانات-ميثيل"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-grape-59', c: 'grape', k: 'pest', book: true,
    ar: "دودة ثمار العنب", en: "Grape berry moth", sci: "Lobesia botrana",
    parts: ["fruit", "plant"], tags: ["caterpillar-frass", "fruit-rot-soft", "fruit-bore-hole"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Indoxacarb", "إندوكساكارب"], ["Lufenuron", "لوفينورون"], ["Spinetoram", ""], ["Spinosad", "سبينوساد"], ["Triflumuron", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-grape-60', c: 'grape', k: 'fungal', book: true,
    ar: "اعفان الثمار", en: "Fruit rots", sci: "Botrytis / Alternaria / Penicillium spp.",
    parts: ["fruit"], tags: ["fruit-rot-soft", "fruit-spots-sunken"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Azadirachtin", ""], ["Boscalid", "بوسكاليد"], ["Captan", "كابتان"], ["Cyprodinil - Fludioxonil", ""], ["Fenhexamid", ""], ["Fenpyrazmine", ""], ["Pyraclostrobin - Boscalid", ""], ["Sulfur", "كبريت"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-grape-61', c: 'grape', k: 'pest', book: true,
    ar: "نيماتودا تعقد الجذور", en: "Root-knot nematode", sci: "Meloidogyne spp.",
    parts: ["root"], tags: ["root-galls", "stunting"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Ethoprophos", ""], ["Fenamiphos", ""], ["Fosthiazate", ""], ["Oxamyl", "أوكساميل"]],
    prods: 0, ref: "tomato-root-knot", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-guava-62', c: 'guava', k: 'pest', book: true,
    ar: "ذباب الفاكهة", en: "Fruit flies", sci: "Ceratitis capitata / Bactrocera spp.",
    parts: ["fruit"], tags: ["fruit-bore-hole", "fruit-rot-soft"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Dimethoate", "دايميثوات"], ["Malathion", "ملاثيون"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-apple-63', c: 'apple', k: 'pest', book: true,
    ar: "الأكاروس الأحمر الأوروبي", en: "European red mite", sci: "Panonychus ulmi",
    parts: ["leaf"], tags: ["mite-webbing"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin - Clofentezine", ""], ["Chlorfenapyr", ""], ["Cyflumetofen", ""], ["Pyridaben", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-apple-64', c: 'apple', k: 'pest', book: true,
    ar: "العنكبوت الأحمر", en: "Spider mites", sci: "",
    parts: ["leaf"], tags: ["mite-webbing", "yellowing-lower", "leaf-drop"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Kresoxim-methyl", "كريسوكسيم-ميثيل"], ["Propiconazole", "بروبيكونازول"], ["Pyraclostrobin - Boscalid", ""], ["Sulfur", "كبريت"], ["Triflumizole", ""]],
    prods: 0, ref: "tomato-spider-mite", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-apple-65', c: 'apple', k: 'fungal', book: true,
    ar: "الجرب (جرب التفاح)", en: "Scab", sci: "Venturia inaequalis",
    parts: ["leaf", "fruit"], tags: ["small-round-spots", "fruit-spots-sunken"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Captan", "كابتان"], ["Difenoconazole", "دايفينوكونازول"], ["Dodine", ""], ["Kresoxim-methyl", "كريسوكسيم-ميثيل"], ["Thiophanate-methyl", "ثيوفانات-ميثيل"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-peach-66', c: 'peach', k: 'pest', book: true,
    ar: "العنكبوت الأحمر", en: "Spider mites", sci: "",
    parts: ["leaf"], tags: ["mite-webbing", "yellowing-lower", "leaf-drop"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Penconazole", "بنكونازول"], ["prochloraz", ""]],
    prods: 0, ref: "tomato-spider-mite", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-peach-67', c: 'peach', k: 'fungal', book: true,
    ar: "صدأ الخوخ", en: "Peach rust", sci: "Tranzschelia pruni-spinosae",
    parts: ["leaf"], tags: ["brown-pustules"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Myclobutanil", "مايكلوبوتانيل"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-squash-68', c: 'squash', k: 'fungal', book: true,
    ar: "البياض الدقيقي", en: "Powdery mildew", sci: "Erysiphe spp.",
    parts: ["leaf"], tags: ["white-powder"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Penconazole", "بنكونازول"], ["Sulfur", "كبريت"]],
    prods: 0, ref: "wheat-powdery-mildew", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-melon-69', c: 'melon', k: 'pest', book: true,
    ar: "العنكبوت الأحمر", en: "Spider mites", sci: "",
    parts: ["leaf"], tags: ["mite-webbing", "yellowing-lower", "leaf-drop"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Abamectin", "أبامكتين"]],
    prods: 0, ref: "tomato-spider-mite", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-pea-70', c: 'pea', k: 'pest', book: true,
    ar: "المن", en: "Aphids", sci: "",
    parts: ["leaf", "plant"], tags: ["aphid-colonies", "yellowing-lower", "stunting"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Lufenuron", "لوفينورون"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cowpea-71', c: 'cowpea', k: 'pest', book: true,
    ar: "العنكبوت الأحمر", en: "Spider mites", sci: "",
    parts: ["leaf"], tags: ["mite-webbing", "yellowing-lower", "leaf-drop"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Spinetoram", ""]],
    prods: 0, ref: "tomato-spider-mite", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-guava-72', c: 'guava', k: 'pest', book: true,
    ar: "الحشرة القشرية الرخوة (البولفيناريا)", en: "Scale insects", sci: "Aonidiella / Kilifia spp.",
    parts: ["stem", "fruit"], tags: ["scale-insects", "honeydew-sooty"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Dimethoate", "دايميثوات"], ["Malathion", "ملاثيون"]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-pear-73', c: 'pear', k: 'pest', book: true,
    ar: "الحشرات القشرية", en: "Scale insects", sci: "",
    parts: ["stem", "leaf", "fruit"], tags: ["scale-insects", "mealybug", "honeydew-sooty", "ants-climbing"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-pear-74', c: 'pear', k: 'other', book: true,
    ar: "الأشنات", en: "Lichens", sci: "Lichens (algae and fungi on bark)",
    parts: ["stem"], tags: ["canker"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-plum-75', c: 'plum', k: 'pest', book: true,
    ar: "ذباب الفاكهة", en: "Fruit flies", sci: "Ceratitis capitata / Bactrocera spp.",
    parts: ["fruit"], tags: ["fruit-bore-hole", "fruit-rot-soft"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-apricot-76', c: 'apricot', k: 'fungal', book: true,
    ar: "البياض الدقيقي", en: "Powdery mildew", sci: "Erysiphe spp.",
    parts: ["leaf"], tags: ["white-powder"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Penconazole", "بنكونازول"], ["Tetraconazole", ""]],
    prods: 0, ref: "wheat-powdery-mildew", src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-apricot-77', c: 'apricot', k: 'fungal', book: true,
    ar: "أعفان الثمار", en: "Fruit rots", sci: "Botrytis / Alternaria / Penicillium spp.",
    parts: ["fruit"], tags: ["fruit-rot-soft", "fruit-spots-sunken"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Thiabendazole", ""]],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-stored-78', c: 'stored', k: 'pest', book: true,
    ar: "حشرات الحبوب المخزونة", en: "Stored-product insects", sci: "",
    parts: ["leaf", "plant"], tags: ["leaf-holes"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [],
    prods: 0, ref: null, src: ['apc','reg'], eg: 'eg'
  },
  {
    id: 'bk-cowpea-79', c: 'cowpea', k: 'pest', book: true,
    ar: "دودة ورق القطن", en: "Cotton leafworm", sci: "",
    parts: ["leaf", "fruit", "plant"], tags: ["leaf-holes", "caterpillar-frass", "boll-rot"],
    sym: { ar: [], en: [] },
    cond: { ar: 'غير مذكور في الدليل', en: 'Not stated in the book' },
    act: [["Spinetoram", ""]],
    prods: 0, ref: "cotton-leafworm", src: ['apc','reg'], eg: 'eg'
  }
];
