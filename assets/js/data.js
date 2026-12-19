// بيانات احتياطية: يعرضها الموقع إذا لم تُربط قاعدة البيانات (Supabase) بعد.
// بعد الربط تُدار كل البيانات من لوحة الإدارة admin.html.
const STORE_DATA = {
  "settings": {
    "whatsapp": "963989815272",
    "phone": "0989815272",
    "currency": "$",
    "address": "دمشق، البحصة، مقابل فرن مرحبا",
    "hours": "",
    "map_query": "البحصة، دمشق، سوريا"
  },
  "products": [
    {
      "id": "g0",
      "type": "game",
      "title": "God of War Ragnarök",
      "platform": "PS5",
      "price": 15,
      "genre": "أكشن ومغامرة",
      "desc": "رحلة سينمائية مليئة بالقتال والاستكشاف وقصة تشدّك حتى النهاية.",
      "hue": 205,
      "img": ""
    },
    {
      "id": "g1",
      "type": "game",
      "title": "Spider-Man 2",
      "platform": "PS5",
      "price": 15,
      "genre": "أكشن",
      "desc": "قتال سريع ومشاهد مكثّفة وقصة قوية.",
      "hue": 350,
      "img": ""
    },
    {
      "id": "g2",
      "type": "game",
      "title": "EA Sports FC 25",
      "platform": "PS5",
      "price": 12,
      "genre": "رياضة",
      "desc": "مباريات واقعية وفرق ولاعبون محدّثون ولعب فردي وجماعي.",
      "hue": 140,
      "img": ""
    },
    {
      "id": "g3",
      "type": "game",
      "title": "Hogwarts Legacy",
      "platform": "PS5",
      "price": 14,
      "genre": "عالم مفتوح",
      "desc": "عالم واسع حر الاستكشاف مع مهام جانبية كثيرة.",
      "hue": 270,
      "img": ""
    },
    {
      "id": "g4",
      "type": "game",
      "title": "The Last of Us Part I",
      "platform": "PS4",
      "price": 10,
      "genre": "أكشن",
      "desc": "قتال سريع ومشاهد مكثّفة وقصة قوية.",
      "hue": 25,
      "img": ""
    },
    {
      "id": "g5",
      "type": "game",
      "title": "Red Dead Redemption 2",
      "platform": "PS4",
      "price": 8,
      "genre": "عالم مفتوح",
      "desc": "عالم واسع حر الاستكشاف مع مهام جانبية كثيرة.",
      "hue": 10,
      "img": ""
    },
    {
      "id": "g6",
      "type": "game",
      "title": "Grand Theft Auto V",
      "platform": "PS4",
      "price": 6,
      "genre": "عالم مفتوح",
      "desc": "عالم واسع حر الاستكشاف مع مهام جانبية كثيرة.",
      "hue": 95,
      "img": ""
    },
    {
      "id": "g7",
      "type": "game",
      "title": "Mortal Kombat 11",
      "platform": "PS4",
      "price": 6,
      "genre": "قتال",
      "desc": "نزالات حماسية وشخصيات متعددة وحركات خاصة.",
      "hue": 0,
      "img": ""
    },
    {
      "id": "g8",
      "type": "game",
      "title": "Uncharted 4",
      "platform": "PS4",
      "price": 7,
      "genre": "مغامرة",
      "desc": "استكشاف وألغاز ومشاهد حركة على طريقة الأفلام.",
      "hue": 38,
      "img": ""
    },
    {
      "id": "g9",
      "type": "game",
      "title": "God of War III",
      "platform": "PS3",
      "price": 4,
      "genre": "أكشن",
      "desc": "قتال سريع ومشاهد مكثّفة وقصة قوية.",
      "hue": 215,
      "img": ""
    },
    {
      "id": "g10",
      "type": "game",
      "title": "Grand Theft Auto V",
      "platform": "PS3",
      "price": 4,
      "genre": "عالم مفتوح",
      "desc": "عالم واسع حر الاستكشاف مع مهام جانبية كثيرة.",
      "hue": 95,
      "img": ""
    },
    {
      "id": "g11",
      "type": "game",
      "title": "FIFA 14",
      "platform": "PS3",
      "price": 3,
      "genre": "رياضة",
      "desc": "مباريات واقعية وفرق ولاعبون محدّثون ولعب فردي وجماعي.",
      "hue": 150,
      "img": ""
    },
    {
      "id": "g12",
      "type": "game",
      "title": "Cyberpunk 2077",
      "platform": "PC",
      "price": 9,
      "genre": "تقمّص أدوار",
      "desc": "طوّر شخصيتك واختر قراراتك واكتشف عالماً غنياً بالقصص.",
      "hue": 55,
      "img": ""
    },
    {
      "id": "g13",
      "type": "game",
      "title": "Elden Ring",
      "platform": "PC",
      "price": 12,
      "genre": "تقمّص أدوار",
      "desc": "طوّر شخصيتك واختر قراراتك واكتشف عالماً غنياً بالقصص.",
      "hue": 42,
      "img": ""
    },
    {
      "id": "g14",
      "type": "game",
      "title": "Forza Horizon 5",
      "platform": "PC",
      "price": 10,
      "genre": "سباق",
      "desc": "سيارات سريعة وحلبات متنوعة وسباقات ضد اللاعبين أو الحاسوب.",
      "hue": 180,
      "img": ""
    },
    {
      "id": "g15",
      "type": "game",
      "title": "Resident Evil 4",
      "platform": "PC",
      "price": 10,
      "genre": "رعب",
      "desc": "أجواء مرعبة وتوتر متواصل وقصة مظلمة.",
      "hue": 330,
      "img": ""
    },
    {
      "id": "i0",
      "type": "device",
      "title": "جهاز PlayStation 5 (قرص)",
      "platform": "PS5",
      "price": 520,
      "genre": "جهاز",
      "desc": "جهاز PS5 مع قارئ أقراص ويد DualSense. السعر تقريبي، اسألنا عن التوفر.",
      "hue": 205,
      "img": ""
    },
    {
      "id": "i1",
      "type": "device",
      "title": "جهاز PlayStation 5 Digital",
      "platform": "PS5",
      "price": 460,
      "genre": "جهاز",
      "desc": "نسخة رقمية بدون قارئ أقراص، مناسبة للألعاب المحمّلة.",
      "hue": 215,
      "img": ""
    },
    {
      "id": "i2",
      "type": "device",
      "title": "جهاز PlayStation 4 Slim",
      "platform": "PS4",
      "price": 260,
      "genre": "جهاز",
      "desc": "جهاز PS4 Slim مع يد تحكم. خيار اقتصادي لمكتبة ألعاب ضخمة.",
      "hue": 225,
      "img": ""
    },
    {
      "id": "i3",
      "type": "accessory",
      "title": "يد DualSense لـ PS5",
      "platform": "PS5",
      "price": 75,
      "genre": "إكسسوار",
      "desc": "يد التحكم الأصلية مع اهتزاز لمسي وأزرار تكيّفية.",
      "hue": 190,
      "img": ""
    },
    {
      "id": "i4",
      "type": "accessory",
      "title": "يد DualShock 4 لـ PS4",
      "platform": "PS4",
      "price": 48,
      "genre": "إكسسوار",
      "desc": "يد التحكم الأصلية لجهاز PS4 وتعمل أيضاً مع PC.",
      "hue": 200,
      "img": ""
    },
    {
      "id": "i5",
      "type": "accessory",
      "title": "سماعة Pulse 3D اللاسلكية",
      "platform": "PS5",
      "price": 90,
      "genre": "إكسسوار",
      "desc": "صوت ثلاثي الأبعاد وميكروفون مدمج.",
      "hue": 260,
      "img": ""
    },
    {
      "id": "i6",
      "type": "accessory",
      "title": "قاعدة شحن لعدّة أيدي",
      "platform": "PS5",
      "price": 25,
      "genre": "إكسسوار",
      "desc": "اشحن يدّين معاً دون كابلات.",
      "hue": 170,
      "img": ""
    },
    {
      "id": "i7",
      "type": "accessory",
      "title": "كابل HDMI 2.1",
      "platform": "PS5",
      "price": 10,
      "genre": "إكسسوار",
      "desc": "لعرض 4K بمعدل 120 إطاراً في الثانية.",
      "hue": 120,
      "img": ""
    },
    {
      "id": "i8",
      "type": "accessory",
      "title": "قرص SSD خارجي 1TB",
      "platform": "PS4",
      "price": 85,
      "genre": "إكسسوار",
      "desc": "مساحة إضافية لتخزين الألعاب.",
      "hue": 40,
      "img": ""
    },
    {
      "id": "l0",
      "type": "laptop",
      "title": "لابتوب للدراسة والعمل (مثال)",
      "platform": "PC",
      "price": 350,
      "genre": "لابتوب",
      "desc": "لابتوب عملي للدراسة والعمل المكتبي والتصفح.",
      "specs": "المعالج: Core i5\nالذاكرة: 8GB RAM\nالتخزين: 256GB SSD\nالشاشة: 15.6 بوصة",
      "hue": 215,
      "img": ""
    },
    {
      "id": "l1",
      "type": "laptop",
      "title": "لابتوب للألعاب (مثال)",
      "platform": "PC",
      "price": 750,
      "genre": "لابتوب",
      "desc": "لابتوب قوي لتشغيل الألعاب الحديثة والتصميم.",
      "specs": "المعالج: Core i7\nكرت الشاشة: RTX 4050\nالذاكرة: 16GB RAM\nالتخزين: 512GB SSD\nالشاشة: 15.6 بوصة 144Hz",
      "hue": 265,
      "img": ""
    },
    {
      "id": "l2",
      "type": "laptop",
      "title": "لابتوب خفيف للأعمال (مثال)",
      "platform": "PC",
      "price": 480,
      "genre": "لابتوب",
      "desc": "خفيف الوزن وبطارية تدوم طويلاً للتنقل.",
      "specs": "المعالج: Core i5\nالذاكرة: 16GB RAM\nالتخزين: 512GB SSD\nالشاشة: 14 بوصة",
      "hue": 190,
      "img": ""
    }
  ],
  "offers": [],
  "services": [
    {
      "id": "s0",
      "title": "صيانة الكمبيوتر واللابتوب",
      "description": "فحص الأعطال وإصلاحها وتغيير القطع التالفة.",
      "price_text": "يُحدَّد بعد الفحص",
      "sort": 1
    },
    {
      "id": "s1",
      "title": "صيانة أجهزة PlayStation",
      "description": "إصلاح أعطال التشغيل والحرارة والأيدي وفتحات القرص.",
      "price_text": "يُحدَّد بعد الفحص",
      "sort": 2
    },
    {
      "id": "s2",
      "title": "تثبيت الويندوز والبرامج",
      "description": "تنصيب نظام نظيف وتعريفات وبرامج أساسية.",
      "price_text": "اسألنا عن السعر",
      "sort": 3
    },
    {
      "id": "s3",
      "title": "ترقية القطع",
      "description": "إضافة رام أو SSD أو تغيير قطع لرفع أداء جهازك.",
      "price_text": "حسب القطعة",
      "sort": 4
    },
    {
      "id": "s4",
      "title": "تنظيف الأجهزة وتغيير المعجون الحراري",
      "description": "تنظيف الغبار وتحسين التبريد لتقليل السخونة.",
      "price_text": "اسألنا عن السعر",
      "sort": 5
    }
  ]
};
