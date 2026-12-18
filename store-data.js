// ★ ZIGZOO CENTRAL PRODUCT DATABASE ★
const ZIGZOO_STORE = {
  hero: {
    title: "Iphonee Duo",
    price: 349999,
    img: "image-1.png",
    category: "FLAGSHIP // MOBILES",
    rating: "★ 5.0",
    desc: "Dual-display foldable OLED flagship with aerospace titanium hinge & pro studio camera array."
  },

  topDeals: [
    {
      discount: "-29% OFF",
      rating: "★ 4.6",
      title: "Sony WH-1000XM5 ANC Headphones",
      desc: "Industry-leading noise cancellation with 8 mics, 30-hr battery & LDAC Hi-Res wireless audio.",
      price: 24999,
      oldPrice: 34990,
      bg: "#FFFFFF",
      img: "https://rukminim2.flixcart.com/image/1551/1551/xif0q/headphone/v/d/g/-original-imahgr295uvptwq7.jpeg?q=90"
    },
    {
      discount: "-15% OFF",
      rating: "★ 4.6",
      title: "Canon EOS 200D II DSLR Camera (18-55mm)",
      desc: "24.1MP APS-C CMOS sensor, Dual Pixel CMOS AF, 4K video recording & vari-angle touchscreen LCD.",
      price: 58990,
      oldPrice: 69395,
      bg: "#FFFFFF",
      img: "https://rukminim2.flixcart.com/image/312/312/xif0q/dslr-camera/n/p/t/eos-r50-24-2-r50-canon-enriched-transparent-original-imagngc7syac8pfd.png?q=70"
    },
    {
      discount: "-46% OFF",
      rating: "★ 4.4",
      title: "Ambrane MagSafe 10,000mAh Power Bank",
      desc: "15W Qi wireless magnetic snap + 22.5W wired PD fast charging with foldable metal stand.",
      price: 1899,
      oldPrice: 3499,
      bg: "#FFFFFF",
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/power-bank/h/y/f/-enriched-transparent-original-imah439zhgxtxqh7.png?q=70"
    },
    {
      discount: "-55% OFF",
      rating: "★ 4.4",
      title: "Wipro Garnet 6W LED Table Lamp",
      desc: "3-grade touch dimming, warm-to-cool CCT modes & flexible gooseneck for eye-strain-free study.",
      price: 899,
      oldPrice: 1999,
      bg: "#FFFFFF",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo-D1hZWHvtu6j1_M3gH3B40JGzwsfrVuP_FyTOeCJGQ&s=10"
    },
    {
      discount: "-50% OFF",
      rating: "★ 4.4",
      title: "Vincent Chase Polarized Wayfarers",
      desc: "Handcrafted Italian acetate frame with 100% UV400 polarized glare-free lenses by Lenskart.",
      price: 999,
      oldPrice: 1999,
      bg: "#FFFFFF",
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sunglass/3/o/2/l-148974-vincent-chase-original-imahpefk6jb5vgnu.jpeg?q=70"
    }
  ],

  spotlights: {
    tall: {
      badge: "COFFEE & BREW",
      location: "CHIKMAGALUR, KA",
      title: "Blue Tokai Attikan Estate & Pour-Over Kit",
      desc: "100% Arabica medium-dark roasted specialty beans paired with a ceramic V60 dripper for rich cafe brews.",
      pricePrefix: "From ",
      price: 540,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71EBnz+t4YL._AC_UL640_FMwebp_QL65_.jpg",
      btnText: "ADD TO BAG →"
    },
    rightTop: {
      badge: "WORKSPACE EDIT",
      title: "Dyazo Plus 2-in-1 Laptop & Mobile Stand",
      desc: "Dual cooling fan ventilated silent carbon steel laptop stand with adjustable height.",
      price: 1499,
      img: "https://rukminim2.flixcart.com/image/1551/1551/xif0q/laptop-stand/g/v/a/1180-dz9696-dyazo-original-imahpzd3m3jwenge.jpeg?q=90",
      btnText: "+ ADD TO BAG"
    },
    rightBottom: {
      badge: "SKINCARE",
      title: "Minimalist SPF 50 PA++++ Niacinamide Sunscreen",
      desc: "Photostable multi-vitamin lightweight sunscreen with zero white cast for daily Indian sun protection.",
      price: 399,
      img: "https://rukminim2.flixcart.com/image/1551/1551/xif0q/sunscreen/f/k/x/50-lightweight-niacinamide-broad-spectrum-suncream-no-white-cast-original-imahzn67guwpffvh.jpeg?q=90",
      btnText: "+ ADD TO BAG"
    }
  },

  winterSale: {
    bundleTitle: "Amazon & Flipkart Winter Comfort Hamper (4 Items)",
    bundlePrice: 1899,
    items: [
      {
        emoji: "🧣",
        title: "Monte Carlo Pure Merino Wool Muffler",
        sub: "Soft breathable Himalayan wool winter weave",
        price: 799
      },
      {
        emoji: "🫖",
        title: "Vahdam Darjeeling Autumnal Black Tea",
        sub: "200g loose-leaf vacuum-sealed fresh caddy",
        price: 549
      },
      {
        emoji: "🕯️",
        title: "Miniso Cedarwood & Vanilla Soy Candle",
        sub: "35-hour clean burn in frosted amber glass",
        price: 399
      },
      {
        emoji: "🧦",
        title: "Jockey Thermal Merino Crew Socks",
        sub: "Cushioned terry-lined winter warmth (Pack of 2)",
        price: 379
      }
    ]
  },

  gamersZone: [
    {
      category: "GRAPHICS CARDS",
      title: "NVIDIA GeForce RTX 5090 32GB GDDR7",
      desc: "Blackwell architecture, 32GB GDDR7 memory, 512-bit interface & DLSS Multi Frame Generation.",
      price: 1026999,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71-gK950-SL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      category: "PERIPHERALS",
      title: "Logitech G502 HERO High-Performance Gaming Mouse",
      desc: "HERO 25K optical sensor, 11 programmable buttons, adjustable weights & LIGHTSYNC RGB.",
      price: 4495,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51JE6p4PpSL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      category: "AUDIO",
      title: "HyperX Cloud II Wired Gaming Headset",
      desc: "7.1 virtual surround sound, memory foam ear cushions & detachable noise-cancelling mic.",
      price: 6990,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51CQq94oyjL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      category: "KEYBOARDS",
      title: "EvoFox Ronin X75 Tri-Mode Wireless Mechanical Keyboard",
      desc: "Gasket mount, 5-layer sound dampening, hot-swappable GTMX yellow linear switches & RGB.",
      price: 4599,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61dNKlTGxuL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      category: "CONSOLES",
      title: "SONY PS5 Console (Disc Edition)",
      desc: "Ultra-high-speed SSD, ray tracing, 4K-TV gaming & DualSense haptic wireless controller.",
      price: 69990,
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/gamingconsole/q/m/b/-original-imahpdv6z68vydnx.jpeg?q=70"
    },
    {
      category: "FURNITURE",
      title: "Green Soul Monster Ultimate Series T Gaming Chair",
      desc: "Ergonomic 4D armrests, breathable spandex fabric, lumbar pillow & 180° recline.",
      price: 19990,
      img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71J6YzvwxbL._AC_UL640_FMwebp_QL65_.jpg"
    }
  ],

  bookshelf: [
    {
      genre: "BEHAVIORAL SCIENCE",
      specs: "320 PAGES // PAPERBACK",
      author: "JAMES CLEAR",
      title: "Atomic Habits",
      synopsis:
        "Tiny changes, remarkable results—a practical framework for building good habits and breaking bad ones.",
      quote: "“You do not rise to the level of your goals. You fall to the level of your systems.”",
      price: 499,
      cover:
        "https://rukminim2.flixcart.com/image/612/612/xif0q/book/m/a/k/atomic-habits-original-imahghgc2ycfec9a.jpeg?q=70"
    },
    {
      genre: "PURPOSE & LONGEVITY",
      specs: "320 PAGES // PAPERBACK",
      author: "HECTOR GARCIA & FRANCESC MIRALLES",
      title: "Ikigai: The Japanese Secret to a Long and Happy Life",
      synopsis:
        "Discover how finding your purpose, staying active, and nurturing community lead to longevity and joy.",
      quote: "“Only staying active will make you want to live a hundred years.”",
      price: 350,
      cover:
        "https://rukminim2.flixcart.com/image/612/612/xif0q/book/j/y/b/ikigai-original-imagwfmjuge5zw3m.jpeg?q=70"
    },
    {
      genre: "PERSONAL FINANCE",
      specs: "336 PAGES // PAPERBACK",
      author: "ROBERT T. KIYOSAKI",
      title: "Rich Dad Poor Dad",
      synopsis:
        "What the rich teach their kids about money that the poor and middle class do not—a primer on assets and financial literacy.",
      quote: "“The poor and the middle class work for money. The rich have money work for them.”",
      price: 399,
      cover:
        "https://rukminim2.flixcart.com/image/612/612/xif0q/book/r/p/x/rich-dad-poor-dad-enriched-transparent-original-imahksm7y2stjd4h.png?q=70"
    },
    {
      genre: "LEADERSHIP & EFFECTIVENESS",
      specs: "432 PAGES // PAPERBACK",
      author: "STEPHEN R. COVEY",
      title: "The 7 Habits of Highly Effective People",
      synopsis:
        "A principle-centered framework for personal integrity, proactive thinking, and meaningful collaboration.",
      quote: "“Begin with the end in mind.”",
      price: 450,
      cover:
        "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81qgEPE6k1L._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      genre: "SELF-DISCOVERY",
      specs: "208 PAGES // PAPERBACK",
      author: "PAULO COELHO",
      title: "The Alchemist",
      synopsis:
        "A fable about following your dreams, listening to your heart, and recognizing opportunity along your journey.",
      quote:
        "“And, when you want something, all the universe conspires in helping you to achieve it.”",
      price: 325,
      cover:
        "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/617lxveUjYL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      genre: "MINDSET & WEALTH",
      specs: "256 PAGES // PAPERBACK",
      author: "MORGAN HOUSEL",
      title: "The Psychology of Money",
      synopsis:
        "Timeless lessons on wealth, greed, and happiness—exploring how human behavior shapes financial success.",
      quote:
        "“Doing well with money has a little to do with how smart you are and a lot to do with how you behave.”",
      price: 399,
      cover:
        "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71XEsXS5RlL._AC_UY436_FMwebp_QL65_.jpg"
    }
  ],

  categories: {
    Electronics: {
      title: "AUDIO & ANALOG TECH",
      desc: "Bestselling wireless ANC headphones, DSLR cameras & mechanical keyboards from Amazon & Flipkart.",
      items: [
        {
          badge: "AUDIO",
          title: "Sony WH-1000XM5 ANC Headphones",
          desc: "30-hour battery, 8-mic crystal call quality & Auto NC Optimizer.",
          price: 24999,
          img: "https://rukminim2.flixcart.com/image/612/612/xif0q/headphone/v/d/g/-original-imahgr295uvptwq7.jpeg?q=70"
        },
        {
          badge: "DSLR",
          title: "Canon EOS 200D II DSLR Camera (18-55mm)",
          desc: "24.1MP APS-C CMOS sensor, Dual Pixel CMOS AF, 4K video recording & vari-angle LCD.",
          price: 58990,
          img: "https://rukminim2.flixcart.com/image/312/312/xif0q/dslr-camera/n/p/t/eos-r50-24-2-r50-canon-enriched-transparent-original-imagngc7syac8pfd.png?q=70"
        },
        {
          badge: "KEYBOARDS",
          title: "EvoFox Ronin X75 Tri-Mode Wireless Mechanical Keyboard",
          desc: "Gasket mount, 5-layer sound dampening, hot-swappable GTMX yellow linear switches.",
          price: 4599,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61dNKlTGxuL._AC_UY436_FMwebp_QL65_.jpg"
        }
      ]
    },
    Mobiles: {
      title: "FLAGSHIPS & MAGSAFE GEAR",
      desc: "Top-rated smartphones, magnetic power packs, and ultra-thin aramid cases.",
      items: [
        {
          badge: "FOLDABLE",
          title: "Iphonee Duo",
          desc: "Dual-display foldable OLED flagship with aerospace titanium hinge & pro studio camera array.",
          price: 349999,
          img: "image-1.png"
        },
        {
          badge: "FLAGSHIP",
          title: "Apple iPhone 16 Pro Max (256 GB)",
          desc: "6.9-inch Super Retina XDR display, A18 Pro chip & Camera Control.",
          price: 134900,
          img: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/f/r/h/-resized-original-imahft6chdhxfwhj.jpeg?q=70"
        },
        {
          badge: "NEW LAUNCH",
          title: "vivo X500 Pro Max",
          desc: 'Dimensity 9600 Pro (2nm), 6.85" 2K 144Hz LTPO AMOLED, 200MP ZEISS APO periscope camera & 7800mAh.',
          price: 164999,
          img: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/q/4/t/-original-imahtghyaxygaznz.jpeg?q=70"
        }
      ]
    },
    Laptops: {
      title: "LAPTOPS & WORKSTATIONS",
      desc: "Apple Silicon ultrabooks and Thunderbolt hubs ready for same-day dispatch.",
      items: [
        {
          badge: "MACBOOK",
          title: "Apple MacBook Air M5 (13-inch, 16GB/256GB)",
          desc: "Liquid Retina display, 18-hour battery life & fanless aluminum body.",
          price: 104990,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71kKQjKzW1L._AC_UY436_FMwebp_QL65_.jpg"
        },
        {
          badge: "WINDOWS",
          title: "ASUS Zenbook A14 OLED (Core Ultra 7)",
          desc: "1.2kg ultra-light 120Hz 3K OLED touchscreen creator laptop.",
          price: 96990,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61wUVRWATpL._AC_UY436_FMwebp_QL65_.jpg"
        },
        {
          badge: "HUB",
          title: "Anker 555 8-in-1 USB-C Hub",
          desc: "4K 60Hz HDMI, 100W PD pass-through, 1Gbps Ethernet & SD card slots.",
          price: 4299,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61616AOQjqL._AC_UY436_FMwebp_QL65_.jpg"
        }
      ]
    },
    Utilities: {
      title: "LIGHTING, BREW & DAILY UTILITIES",
      desc: "Eye-care LED study lamps, specialty Chikmagalur pour-over kits, and cooling laptop risers.",
      items: [
        {
          badge: "LIGHTING",
          title: "Wipro Garnet 6W LED Table Lamp",
          desc: "3-grade touch dimming with warm, neutral & cool white modes.",
          price: 899,
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo-D1hZWHvtu6j1_M3gH3B40JGzwsfrVuP_FyTOeCJGQ&s=10"
        },
        {
          badge: "COFFEE",
          title: "Blue Tokai Attikan Estate Pour-Over Kit",
          desc: "Medium-dark roasted 100% Arabica beans with ceramic dripper.",
          price: 540,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71EBnz+t4YL._AC_UL640_FMwebp_QL65_.jpg"
        },
        {
          badge: "WORKSPACE",
          title: "Dyazo Plus 2-in-1 Laptop & Mobile Stand",
          desc: "Dual cooling fan ventilated silent carbon steel laptop stand.",
          price: 1499,
          img: "https://rukminim2.flixcart.com/image/1551/1551/xif0q/laptop-stand/g/v/a/1180-dz9696-dyazo-original-imahpzd3m3jwenge.jpeg?q=90"
        }
      ]
    },
    Fashion: {
      title: "EVERYDAY CARRY & APPAREL",
      desc: "Polarized acetate eyewear, pure merino winter mufflers, and thermal crew socks.",
      items: [
        {
          badge: "EYEWEAR",
          title: "Vincent Chase Polarized Wayfarers",
          desc: "100% UV400 polarized lenses in lightweight Italian acetate.",
          price: 999,
          img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sunglass/3/o/2/l-148974-vincent-chase-original-imahpefk6jb5vgnu.jpeg?q=70"
        },
        {
          badge: "WINTER",
          title: "Monte Carlo Pure Merino Wool Muffler",
          desc: "Classic woven Himalayan wool scarf for crisp winter mornings.",
          price: 799,
          img: "https://m.media-amazon.com/images/I/61WIX4tK3TL._AC_UL640_FMwebp_QL65_.jpg"
        },
        {
          badge: "PREMIUM",
          title: "Pure Cashmere Ribbed Watch Cap",
          desc: "100% Grade-A Mongolian cashmere with double-layer warmth.",
          price: 2499,
          img: "https://m.media-amazon.com/images/I/71eG3VKjgnL._AC_UL640_FMwebp_QL65_.jpg"
        }
      ]
    },
    Beauty: {
      title: "DERMATOLOGIST-TESTED CARE",
      desc: "Bestselling Minimalist sunscreens, bamboo oral care kits, and gentle botanical cleansers.",
      items: [
        {
          badge: "SUNSCREEN",
          title: "Minimalist SPF 50 PA++++ Sunscreen",
          desc: "Multi-vitamin lightweight daily sunscreen with zero white cast.",
          price: 399,
          img: "https://rukminim2.flixcart.com/image/1551/1551/xif0q/sunscreen/f/k/x/50-lightweight-niacinamide-broad-spectrum-suncream-no-white-cast-original-imahzn67guwpffvh.jpeg?q=90"
        },
        {
          badge: "ORAL CARE",
          title: "Rusabl Organic Bamboo Toothbrush Kit",
          desc: "Charcoal-infused soft bristles with copper tongue cleaner.",
          price: 349,
          img: "https://m.media-amazon.com/images/I/71vrpja6qBL._AC_UL640_FMwebp_QL65_.jpg"
        },
        {
          badge: "CLEANSER",
          title: "Cetaphil Gentle Skin Cleanser (250ml)",
          desc: "Soap-free hydrating face wash for dry to normal sensitive skin.",
          price: 575,
          img: "https://m.media-amazon.com/images/I/71O+4es6W3L._AC_UL640_FMwebp_QL65_.jpg"
        }
      ]
    },
    Books: {
      title: "THE READING ROOM ARCHIVE",
      desc: "Amazon & Flipkart top-rated books on habits, wealth, and personal mastery.",
      items: [
        {
          badge: "HABITS",
          title: "Atomic Habits — James Clear",
          desc: "An easy & proven way to build good habits and break bad ones.",
          price: 499,
          img: "https://rukminim2.flixcart.com/image/612/612/xif0q/book/m/a/k/atomic-habits-original-imahghgc2ycfec9a.jpeg?q=70"
        },
        {
          badge: "LONGEVITY",
          title: "Ikigai: The Japanese Secret to a Long and Happy Life",
          desc: "Discover how finding your purpose leads to longevity and joy.",
          price: 350,
          img: "https://rukminim2.flixcart.com/image/612/612/xif0q/book/j/y/b/ikigai-original-imagwfmjuge5zw3m.jpeg?q=70"
        },
        {
          badge: "FINANCE",
          title: "The Psychology of Money — Morgan Housel",
          desc: "Timeless lessons on wealth, greed, and happiness.",
          price: 399,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71XEsXS5RlL._AC_UY436_FMwebp_QL65_.jpg"
        }
      ]
    },
    Furniture: {
      title: "STUDIO SEATING & GAMING CHAIRS",
      desc: "Ergonomic gaming chairs, IKEA birch stools, and modular storage cubes.",
      items: [
        {
          badge: "GAMING",
          title: "Green Soul Monster Ultimate Series T Gaming Chair",
          desc: "Ergonomic 4D armrests, breathable spandex fabric & 180° recline.",
          price: 19990,
          img: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71J6YzvwxbL._AC_UL640_FMwebp_QL65_.jpg"
        },
        {
          badge: "SEATING",
          title: "IKEA KYRRE Birch Plywood Stool",
          desc: "Stackable 3-legged Scandinavian bent-birch stool.",
          price: 1490,
          img: "https://m.media-amazon.com/images/I/61VeRcKVtAL._AC_UL640_FMwebp_QL65_.jpg"
        },
        {
          badge: "STORAGE",
          title: "Solimo Engineered Wood Cube Shelf",
          desc: "Modular 3-tier open bookcase & vinyl record organizer.",
          price: 2499,
          img: "https://m.media-amazon.com/images/I/51DFYdrbxRL._AC_UL640_FMwebp_QL65_.jpg"
        }
      ]
    }
  }
};

// Product list with approximate price
const REAL_PRODUCTS = {
  Electronics: [
    [
      "boAt",
      "boAt Stone 352 10W Bluetooth Speaker",
      "IPX7 water resistant, TWS pairing, Type-C charging.",
      1299,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81Dl7qzd40L._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "JBL",
      "JBL Go 3 Portable Bluetooth Speaker",
      "Compact waterproof speaker with punchy JBL sound.",
      2999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61dqzNpSZXL._AC_UY327_FMwebp_QL65_.jpg"
    ],
    [
      "Amazon",
      "Amazon Echo Dot (5th Gen) Smart Speaker",
      "Alexa smart speaker with improved bass and temperature sensor.",
      5499,
      "https://m.media-amazon.com/images/I/61MbLLagiVL._AC_SL1000_.jpg"
    ],
    [
      "Amazon",
      "Amazon Fire TV Stick 4K",
      "Streaming stick with Alexa Voice Remote.",
      5999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51l2sExcJzL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "boAt",
      "boAt Airdopes 141 True Wireless Earbuds",
      "42-hour playback, ENx noise reduction, low-latency mode.",
      1299,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71RFdy6y6LL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Noise",
      "Noise ColorFit Pulse 3 Smartwatch",
      "1.96-inch display with Bluetooth calling.",
      1799,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61DEUVd9PwL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Amazon",
      "Kindle (11th Gen) 16GB E-reader",
      "6-inch glare-free 300 ppi display with adjustable front light.",
      10999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61t4Jy1ZMcL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Fujifilm",
      "Fujifilm Instax Mini 12 Instant Camera",
      "Instant film camera with automatic exposure.",
      6999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61erc7ly+ZL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Anker",
      "Anker Soundcore Life Q30 ANC Headphones",
      "Hybrid active noise cancelling, 40-hour battery.",
      7999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51V2SOMrpXL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Realme",
      "realme Buds T110 Wireless Earbuds",
      "AI ENC calls and 38-hour total playback.",
      1299,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61LKTD-YnrL._AC_UY327_FMwebp_QL65_.jpg"
    ],
    [
      "Zebronics",
      "Zebronics Juke Bar 9100 Pro Dolby Soundbar",
      "200W soundbar with wireless subwoofer.",
      8999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71r-bf42LqL._AC_UY327_FMwebp_QL65_.jpg"
    ],
    [
      "Mi",
      "Mi Smart Speaker with Google Assistant",
      "Voice-controlled smart speaker for music and home control.",
      3999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81wYKP3G7AL._AC_UY327_FMwebp_QL65_.jpg"
    ]
  ],
  Mobiles: [
    [
      "Samsung",
      "Samsung Galaxy M15 5G (6GB/128GB)",
      "6000mAh battery and 6.5-inch sAMOLED display.",
      12999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81h7H0YyfLL._AC_UY327_FMwebp_QL65_.jpg"
    ],
    [
      "Redmi",
      "Redmi 13 5G (6GB/128GB)",
      "Snapdragon 4 Gen 2 AE with 108MP camera.",
      12999,
      "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/j/0/h/-original-imahgkgxzhenmsyt.jpeg?q=70"
    ],
    [
      "OnePlus",
      "OnePlus Nord CE 6 Lite 5G (8GB/128GB)",
      "5500mAh battery with 80W SUPERVOOC charging and 120Hz AMOLED display.",
      19999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61T18EfkX0L._AC_UY327_FMwebp_QL65_.jpg"
    ],
    [
      "Realme",
      "realme NARZO 70 Turbo 5G (8GB/128GB)",
      "50MP Sony IMX890 OIS camera and 67W SUPERVOOC charge.",
      18999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71kIK8UyA3L._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "iQOO",
      "iQOO Z9x 5G (6GB/128GB)",
      "Snapdragon 6 Gen 1 processor with 6000mAh ultra-slim battery.",
      14499,
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_DARg3tjSIWeVXe5mPniLpfvO-9AC9KqzH9Quk3ZKxw&s=10"
    ],
    [
      "Samsung",
      "Samsung Galaxy S25 Ultra 5G (12GB/256GB)",
      "6.9-inch Dynamic AMOLED 2X, Snapdragon 8 Elite, 200MP quad camera with S Pen.",
      129999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/7114RlvzXnL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Apple",
      "Apple iPhone 17 Pro Max (256GB)",
      "A19 Pro chip, 6.9-inch OLED ProMotion display, and triple 48MP rear cameras.",
      145900,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71lm2VKd5pL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Google",
      "Google Pixel 10 Pro (16GB/256GB)",
      "Google Tensor G5 chip, 6.3-inch Super Actua OLED, and triple pro camera system.",
      109999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51z5Z0u9bQL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "OnePlus",
      "OnePlus 15 5G (12GB/256GB)",
      "Snapdragon 8 Elite Gen 5, 165Hz LTPO AMOLED, and 7300mAh battery with 120W charging.",
      89899,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/616kkUbRg4L._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Xiaomi",
      "Xiaomi 17 Ultra (16GB/512GB)",
      "1-inch Sony LYT-900 Leica quad camera with 200MP periscope telephoto and Snapdragon 8 Elite.",
      139999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71KfhNgK6qL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Samsung",
      "Samsung Galaxy S26 Ultra 5G (16GB/1TB)",
      "6.9-inch Dynamic LTPO AMOLED 2X with Privacy Display, Snapdragon 8 Elite Gen 5 for Galaxy, and 200MP quad camera.",
      174999,
      "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/t/d/o/-resized-original-imahgfmztybfugwr.jpeg?q=70"
    ],
    [
      "Samsung",
      "Samsung Galaxy Z TriFold (16GB/512GB)",
      "10-inch tri-fold Dynamic LTPO AMOLED 2X display, Snapdragon 8 Elite, 200MP triple camera, and 5600mAh battery.",
      399999,
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF_bJoxjI9L2gRiAX15FAbHXdTD2dogBWrg4jGSRJe4A&s"
    ]
  ],
  Laptops: [
    [
      "Logitech",
      "Logitech MX Master 3S Wireless Performance Mouse",
      "8000 DPI sensor, quiet clicks, and MagSpeed scrolling.",
      6694,
      "https://m.media-amazon.com/images/I/31HdDbfMBrL._SY300_SX300_QL70_FMwebp_AIweblab1392912,T1_.jpg"
    ],
    [
      "Keychron",
      "Keychron K2 Pro QMK/VIA Wireless Mechanical Keyboard",
      "Hot-swappable RGB mechanical keyboard with multi-device Bluetooth.",
      13499,
      "https://m.media-amazon.com/images/I/71sZo6v1LUL._SX425_AIweblab1392912,T1_.jpg"
    ],
    [
      "Samsung",
      "Samsung T7 Shield 1TB Portable SSD",
      "IP65 rugged USB 3.2 Gen 2 SSD with 1050 MB/s read speed.",
      11199,
      "https://m.media-amazon.com/images/I/21P9OQ39DRL._SX300_SY300_QL70_FMwebp_AIweblab1392912,T1_.jpg"
    ],
    [
      "LG",
      "LG UltraGear 24GS60F 23.8-inch FHD Gaming Monitor",
      "180Hz IPS panel, 1ms response time, HDR10 and FreeSync.",
      9999,
      "https://m.media-amazon.com/images/I/51tdro4drML._SY300_SX300_QL70_FMwebp_AIweblab1392912,T1_.jpg"
    ],
    [
      "Logitech",
      "Logitech Brio 100 Full HD 1080p Webcam",
      "Auto-light balance webcam with built-in privacy shutter.",
      3995,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/41aggNRfuYL._AC_UY218_.jpg"
    ],
    [
      "KLIM",
      "KLIM Wind Laptop Cooling Pad",
      "Four high-speed silent fans for 11 to 16-inch laptops.",
      3999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81XBV-I61xL._AC_UY218_.jpg"
    ],
    [
      "TP-Link",
      "TP-Link Archer TX20U Plus AX1800 Wi-Fi 6 Adapter",
      "Dual-band high-gain USB 3.0 Wi-Fi 6 adapter.",
      2499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/41JIi1KdxnL._AC_UY218_.jpg"
    ],
    [
      "Western Digital",
      "WD My Passport 2TB Portable External Hard Drive",
      "USB 3.2 Gen 1 drive with hardware encryption.",
      7499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/510+J06fz0L._AC_UY218_.jpg"
    ],
    [
      "Dell",
      "Dell KM7321W Premier Multi-Device Wireless Combo",
      "4000 DPI mouse and full-size keyboard with 36-month battery.",
      5499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71bjej3ZelL._AC_UY218_.jpg"
    ],
    [
      "Brother",
      "Brother DCP-T525W All-in-One Ink Tank Wi-Fi Printer",
      "High-yield wireless colour print, scan, and copy.",
      13999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61a2ix7-rZL._AC_UY218_.jpg"
    ],
    [
      "tomtoc",
      "tomtoc 360 Protective 15.6-inch Laptop Sleeve",
      "CornerArmor shockproof sleeve with YKK zippers.",
      2499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/91DvQBniLeL._AC_UY218_.jpg"
    ],
    [
      "Dyazo",
      "Dyazo 6-Angle Adjustable Aluminum Laptop Riser Stand",
      "Ventilated ergonomic foldable aluminum stand.",
      351,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61kBmC8NfGL._AC_UY218_.jpg"
    ]
  ],
  Utilities: [
    [
      "Stanley",
      "Stanley Quencher H2.0 FlowState Tumbler 1.18L",
      "Recycled stainless steel vacuum-insulated tumbler with straw.",
      4299,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51M9tu3lpIL._AC_UL320_.jpg"
    ],
    [
      "Philips",
      "Philips HD9306/06 1.5L Cordless Electric Kettle",
      "Food-grade stainless steel kettle with steam sensor auto shut-off.",
      1399,
      "https://rukminim2.flixcart.com/image/612/612/xif0q/electric-kettle/9/u/o/hd9373-00-1-5-liter-kettle-with-25-thicker-body-for-longer-life-original-imah8gfftkfez4hh.jpeg?q=70"
    ],
    [
      "Bosch",
      "Bosch GLM 40 Professional Laser Distance Measure",
      "40m digital laser measure with IP54 dust and splash protection.",
      3699,
      "https://rukminim2.flixcart.com/image/612/612/xif0q/level/v/0/g/-original-imahpyjyfcyqkgwp.jpeg?q=70"
    ],
    [
      "Wipro",
      "Wipro Garnet 9W Smart Wi-Fi LED Bulb (Pack of 4)",
      "16 million colours with Alexa and Google Assistant support.",
      1799,
      "https://rukminim2.flixcart.com/image/612/612/l0bbonk0/smart-lighting/y/m/o/10-ns9400-9-watt-b22-wifi-smart-led-bulb-with-music-sync-original-imagc4whvu3jdmku.jpeg?q=70"
    ],
    [
      "Borosil",
      "Borosil Klip-N-Store Glass Lunch Box Set of 3",
      "Borosilicate microwave-safe containers with insulated bag.",
      1199,
      "https://rukminim2.flixcart.com/image/612/612/xif0q/minutes_enrichment_original/-enriched-original-LBXF96HA3YBHJWXC_0.jpg?q=70"
    ],
    [
      "Scotch-Brite",
      "Scotch-Brite Twin Bucket 360 Spin Mop",
      "Microfiber spin mop with stainless steel wringer.",
      1499,
      "https://m.media-amazon.com/images/I/6112hgdobqL._AC_UL640_FMwebp_QL65_.jpg"
    ],
    [
      "Panasonic",
      "Panasonic Eneloop Pro AA Rechargeable Batteries (4 Pack)",
      "High-capacity 2550mAh Ni-MH rechargeable cells.",
      1599,
      "https://m.media-amazon.com/images/I/71IJnxJOz7L._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Bosch",
      "Bosch 46-Piece Precision Screwdriver & Ratchet Set",
      "Magnetic bit holder with chrome-vanadium steel bits.",
      1199,
      "https://m.media-amazon.com/images/I/71n1r8cjMeL._AC_UL640_FMwebp_QL65_.jpg"
    ],
    [
      "Echo",
      "Amazon Echo Spot (2024 Release) Smart Alarm Clock",
      "Compact smart display clock with Alexa and rich sound.",
      8999,
      "https://m.media-amazon.com/images/I/61AYmtvX5ML._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Milton",
      "Milton Aura 1000 Thermosteel Vacuum Bottle 1L",
      "Copper-coated 24-hour hot and cold stainless steel flask.",
      999,
      "https://m.media-amazon.com/images/I/61j4sZw8IbL._SX679_.jpg"
    ],
    [
      "Belkin",
      "Belkin 6-Socket Surge Protector Power Strip",
      "2-metre heavy-duty cord with 650-Joule surge protection.",
      1499,
      "https://rukminim2.flixcart.com/image/612/612/xif0q/electrical-socket/i/8/i/1-f9e400zb15mgry-belkin-original-imahnkfhhcukngs7.jpeg?q=70"
    ],
    [
      "IKEA",
      "IKEA KUGGIS Storage Box with Lid Set",
      "Durable stackable recycled PET desk and closet organizers.",
      1299,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61OBQz7qQUL._AC_UL320_.jpg"
    ]
  ],
  Fashion: [
    [
      "Levi's",
      "Levi's 512 Slim Taper Fit Men's Stretch Jeans",
      "Tapered leg stretch denim for everyday comfort.",
      2799,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51MotPK9ZyL._AC_UL320_.jpg"
    ],
    [
      "Uniqlo",
      "Uniqlo Supima Cotton Crew Neck T-Shirt",
      "100% long-staple Supima cotton breathable tee.",
      990,
      "https://m.media-amazon.com/images/I/61O-MJT+FrL._SX679_AIweblab1392912,T1_.jpg"
    ],
    [
      "Nike",
      "Nike Court Vision Low Next Nature Sneakers",
      "Crisp synthetic leather retro basketball-inspired sneakers.",
      4995,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61rK8Op7t+L._AC_UL320_.jpg"
    ],
    [
      "Levi's",
      "Levi's Men's 511 Slim Fit Mid Rise Jeans",
      "Classic slim-fit cotton-stretch denim tailored to sit below the waist.",
      3299,
      "https://m.media-amazon.com/images/I/51u7lXu3VsL._AC_UL640_FMwebp_QL65_.jpg"
    ],
    [
      "Safari",
      "Safari Omega 30L Spacious Laptop Backpack with Raincover",
      "Water-resistant 3-compartment laptop and college backpack.",
      733,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61ZERX1dg1L._AC_UY218_.jpg"
    ],
    [
      "Casio",
      "Casio G-Shock GA-2100-1A1DR Carbon Core Watch",
      "Shock-resistant octagonal analog-digital watch.",
      9195,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61vWUDuAeZL._AC_UL320_.jpg"
    ],
    [
      "Oakley",
      "Oakley Holbrook Prizm Polarized Sunglasses",
      "Lightweight O-Matter frame with Prizm contrast lenses.",
      11490,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/515mRo9XYfL._AC_UL320_.jpg"
    ],
    [
      "Tommy Hilfiger",
      "Tommy Hilfiger Men's Genuine Leather RFID Wallet",
      "Slim bi-fold leather wallet with card slots.",
      1799,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61EoPAMQ+-L._AC_UL320_.jpg"
    ],
    [
      "Allen Solly",
      "Allen Solly Men's Slim Fit Stretch Formal Shirt",
      "Wrinkle-resistant cotton-spandex formal shirt.",
      1499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/712SFXW-cXL._AC_UL320_.jpg"
    ],
    [
      "Samsonite",
      "Samsonite Octolite 55cm Hard-Sided Cabin Spinner",
      "Lightweight polypropylene shell with TSA lock and double wheels.",
      9499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61Zhl5vLRyL._AC_UL320_.jpg"
    ],
    [
      "New Era",
      "New Era 9FORTY Adjustable Cotton Cap",
      "Structured crown curved-visor cotton cap.",
      1999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61UyFEGq8oL._AC_UL320_.jpg"
    ],
    [
      "ASICS",
      "ASICS Gel-Nimbus 26 Men's Running Shoes",
      "FF BLAST PLUS ECO cushioning with PureGEL technology.",
      13999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51C4wpnTDyL._AC_UL320_.jpg"
    ]
  ],
  Beauty: [
    [
      "Kérastase",
      "Kérastase Nutritive Bain Satin Hydrating Shampoo 250ml",
      "Nourishing shampoo for dry and sensitized hair.",
      2600,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61n7MBtTpQL._AC_UL320_.jpg"
    ],
    [
      "Olaplex",
      "Olaplex No.4 Bond Maintenance Shampoo 250ml",
      "Patented bond-building formula to repair split ends and frizz.",
      2950,
      "https://m.media-amazon.com/images/I/61jhF4XwP-L._SX522_.jpg"
    ],
    [
      "CeraVe",
      "CeraVe Moisturizing Cream with Ceramides 340g",
      "Dermatologist-developed barrier cream with 3 essential ceramides.",
      1499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51yOrKT3waL._AC_UL320_.jpg"
    ],
    [
      "L'Oréal Paris",
      "L'Oréal Paris Telescopic Lift Washable Mascara",
      "Double-hook bristle brush for instant lash length and lift.",
      999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51jPLQjqKIL._AC_UL320_.jpg"
    ],
    [
      "La Roche-Posay",
      "La Roche-Posay Effaclar Purifying Foaming Gel 200ml",
      "Gentle soap-free cleanser for oily and acne-prone skin.",
      1650,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61YsFnKxijL._AC_UL320_.jpg"
    ],
    [
      "Beauty of Joseon",
      "Beauty of Joseon Red Bean Water Gel 100ml",
      "Lightweight peptide and red bean gel for oil-moisture balance.",
      1190,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51kcAhsZxKL._AC_UL320_.jpg"
    ],
    [
      "Laneige",
      "Laneige Lip Sleeping Mask Berry 20g",
      "Overnight vitamin C and Berry Fruit Complex lip mask.",
      1420,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61y3VCbYqeL._AC_UL320_.jpg"
    ],
    [
      "Minimalist",
      "Minimalist Maleic Bond Repair Complex 5% Hair Serum",
      "Amino acid and ceramide treatment for damaged hair.",
      599,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61o8mL5AANL._AC_UL320_.jpg"
    ],
    [
      "Dyson",
      "Dyson Supersonic Hair Dryer",
      "Intelligent heat control motor for fast drying without heat damage.",
      36900,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/41ZEV3FwlVL._AC_UL320_.jpg"
    ],
    [
      "Bioderma",
      "Bioderma Sensibio H2O Micellar Water 250ml",
      "Fragrance-free dermatological makeup remover for sensitive skin.",
      1149,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/518+DqlKZAL._AC_UL320_.jpg"
    ],
    [
      "ETUDE",
      "ETUDE SoonJung 2x Barrier Intensive Cream 60ml",
      "Panthenol and madecassoside pH-balanced barrier cream.",
      1530,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/41u3PBr3bTL._AC_UL320_.jpg"
    ],
    [
      "Neutrogena",
      "Neutrogena Norwegian Formula Body Emulsion 250ml",
      "Glycerin-rich intensive moisture lotion for dry skin.",
      599,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/41JSAHqgL-L._AC_UL320_.jpg"
    ]
  ],
  Books: [
    [
      "Mel Robbins",
      "The Let Them Theory",
      "By Mel Robbins. Mindset framework for reclaiming peace and focus.",
      499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/91NZ4IWva-L._AC_UY218_.jpg"
    ],
    [
      "Cal Newport",
      "Slow Productivity",
      "By Cal Newport. Accomplishing meaningful work without burnout.",
      550,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51EzroJs09L._AC_UY218_.jpg"
    ],
    [
      "Morgan Housel",
      "Same as Ever",
      "By Morgan Housel. Timeless lessons on risk, opportunity, and human behaviour.",
      399,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/616ayioUd6L._AC_UY218_.jpg"
    ],
    [
      "Yuval Noah Harari",
      "Nexus: A Brief History of Information Networks",
      "By Yuval Noah Harari. How information shaped human power and AI.",
      699,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/31crlfRLRZL._AC_UY218_.jpg"
    ],
    [
      "Arundhati Roy",
      "Mother Mary Comes to Me",
      "By Arundhati Roy. Acclaimed memoir on family, art, and resilience.",
      599,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51EaqBT+ywL._AC_UY218_.jpg"
    ],
    [
      "Mustafa Suleyman",
      "The Coming Wave",
      "By Mustafa Suleyman. AI, synthetic biology, and the future of containment.",
      599,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81whppfypOL._AC_UY218_.jpg"
    ],
    [
      "Ankur Warikoo",
      "Do Epic Shit",
      "By Ankur Warikoo.",
      299,
      "https://m.media-amazon.com/images/I/61kRkfsIMUL._AC_UY436_FMwebp_QL65_.jpg"
    ],
    [
      "Kiran Desai",
      "The Loneliness of Sonia and Sunny",
      "By Kiran Desai. Sweeping novel spanning continents and generations.",
      699,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81QDh7DgZgL._AC_UY218_.jpg"
    ],
    [
      "Carlo Rovelli",
      "Seven Brief Lessons on Physics",
      "By Carlo Rovelli. Accessible guide to modern physics and relativity.",
      350,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/817qa-aY0AL._AC_UY218_.jpg"
    ],
    [
      "Ichiro Kishimi",
      "The Courage to Be Disliked",
      "By Ichiro Kishimi and Fumitake Koga. Adlerian psychology guide.",
      399,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81bI2vfQ7oL._AC_UY218_.jpg"
    ],
    [
      "Banu Mushtaq",
      "Heart Lamp: Selected Stories",
      "By Banu Mushtaq, translated by Deepa Bhasthi.",
      450,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81RZcbuw5UL._AC_UY218_.jpg"
    ],
    [
      "Cal Newport",
      "Deep Work: Rules for Focused Success in a Distracted World",
      "By Cal Newport. A practical guide to focused, distraction-free work.",
      399,
      "https://m.media-amazon.com/images/I/61zt25yYrCL._AC_UY436_FMwebp_QL65_.jpg"
    ]
  ],
  Furniture: [
    [
      "Herman Miller",
      "Herman Miller Aeron Ergonomic Office Chair",
      "PostureFit SL lumbar support with breathable 8Z Pellicle mesh.",
      115000,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71zxTr4jqNL._AC_UL320_.jpg"
    ],
    [
      "Featherlite",
      "Featherlite Liberate High Back Mesh Ergonomic Chair",
      "Multi-lock synchro tilt mechanism with adjustable lumbar support.",
      16999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71BZcOcMUJL._AC_UL320_.jpg"
    ],
    [
      "Nilkamal",
      "Nilkamal Mystique High Back Plastic Chair",
      "Weather-resistant ergonomic resin chair for indoor and patio use.",
      2199,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71g39mlzhKL._AC_UL320_.jpg"
    ],
    [
      "Sleepyhead",
      "Sleepyhead Original 3-Layered Orthopedic Memory Foam Mattress",
      "Single-size breathable orthopedic foam mattress.",
      7999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71NQerz-k0L._AC_UL320_.jpg"
    ],
    [
      "IKEA",
      "IKEA KYRRE Birch Plywood Stool",
      "Stackable three-legged bentwood stool.",
      1490,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/31uAE5SgUsL._AC_UL320_.jpg"
    ],
    [
      "Jin Office",
      "Jin Office Dual Motor Electric Height Adjustable Standing Desk",
      "Programmable memory keypad standing desk frame and tabletop.",
      24999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81yARAzSrqL._AC_UL320_.jpg"
    ],
    [
      "Urban Ladder",
      "Urban Ladder Albie Solid Wood Folding Chair",
      "Compact rubberwood folding chair with cushioned seat.",
      2999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61wzUDyLWTL._AC_UL320_.jpg"
    ],
    [
      "Wakefit",
      "Wakefit Athena Engineered Wood Study Desk",
      "Spacious workstation desk with integrated storage shelves.",
      6499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81jhFQTBQYL._AC_UL320_.jpg"
    ],
    [
      "DeckUp",
      "DeckUp Cove 4-Tier Engineered Wood Shoe Rack",
      "Closed-door ventilated shoe cabinet.",
      3499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71Z3zsvWqdL._AC_SX208_CB1169409_QL70_.jpg"
    ],
    [
      "Philips",
      "Philips Hue White and Color Ambiance Signe Floor Lamp",
      "Smart gradient floor lamp with app and voice control.",
      24999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51a-P0T8dbL._AC_UL320_.jpg"
    ],
    [
      "Umbra",
      "Umbra Hubba Modern Round Wall Mirror",
      "24-inch metallic-rimmed decorative wall mirror.",
      4999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/617wvuvjEsL._AC_UL320_.jpg"
    ],
    [
      "DeckUp",
      "DeckUp Plank 5-Shelf Engineered Wood Bookcase",
      "Tall open-shelf display and book organizer.",
      3999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71Gl-tJZ-hL._AC_UL320_.jpg"
    ]
  ],
  Pantry: [
    [
      "Vahdam",
      "Vahdam India Himalayan Green Tea Leaves 200g",
      "Vacuum-sealed whole-leaf Darjeeling and Himalayan green tea.",
      499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61o0AMr6Q2L._AC_UL320_.jpg"
    ],
    [
      "Twinings",
      "Twinings English Breakfast Black Tea 100g",
      "Rich full-bodied Assam and Kenyan black tea blend.",
      449,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61Yka8iQlnL._AC_UL320_.jpg"
    ],
    [
      "Davidoff",
      "Davidoff Rich Aroma 100% Arabica Instant Coffee 100g",
      "Freeze-dried South American and East African Arabica coffee.",
      599,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61z6sxsPwFL._AC_UL320_.jpg"
    ],
    [
      "Blue Tokai",
      "Blue Tokai Attikan Estate Roasted Coffee Beans 250g",
      "Freshly roasted medium-dark specialty Indian Arabica coffee.",
      540,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81XsxZryx0L._AC_UL320_.jpg"
    ],
    [
      "Farmley",
      "Farmley Premium California Almonds 500g",
      "Handpicked crunchy non-pareil whole almonds.",
      479,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71U1nOr35qL._AC_UL320_.jpg"
    ],
    [
      "Farmley",
      "Farmley Select W240 Whole Cashews 500g",
      "Jumbo grade-A whole white cashews.",
      579,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71aYh6ArUdL._AC_UL320_.jpg"
    ],
    [
      "Dabur",
      "Dabur Organic Forest Honey 500g",
      "NPOP-certified pure organic honey.",
      299,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71HnZPt3CZL._AC_UL320_.jpg"
    ],
    [
      "True Elements",
      "True Elements Steel Cut Oats 1kg",
      "100% wholegrain high-fiber steel-cut oats.",
      269,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71TDNgqLfkL._AC_UL320_.jpg"
    ],
    [
      "Bagrry's",
      "Bagrry's Crunchy Muesli No Added Sugar 750g",
      "Multigrain oats and bran cereal with almonds and raisins.",
      425,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71Xq-70JDUL._AC_UL320_.jpg"
    ],
    [
      "Catch",
      "Catch Shahi Garam Masala 100g",
      "Low-temperature ground whole aromatic spices.",
      105,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71F5t572b5L._AC_UL320_.jpg"
    ],
    [
      "Aashirvaad",
      "Aashirvaad Select 100% MP Sharbati Atta 5kg",
      "Premium single-origin Sharbati whole wheat flour.",
      345,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71OHjU9KxdL._AC_UL320_.jpg"
    ],
    [
      "Borges",
      "Borges Extra Virgin Olive Oil 1L",
      "First cold-pressed Mediterranean olive oil.",
      1399,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/615iT17EmCL._AC_SX208_CB1169409_QL70_.jpg"
    ],
    [
      "Lindt",
      "Lindt Hazelnut Spread 200g",
      "Smooth Swiss chocolate and roasted Piedmont hazelnut spread.",
      699,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81V7wDCm3aL._AC_UL320_.jpg"
    ],
    [
      "The Whole Truth",
      "The Whole Truth Unsweetened Creamy Peanut Butter 925g",
      "100% roasted peanuts with zero added sugar or palm oil.",
      499,
      "https://m.media-amazon.com/images/I/81-JesowAYL._SX679_AIweblab1392912,T1_.jpg"
    ],
    [
      "Tata Sampann",
      "Tata Sampann Organic Unpolished Toor Dal 1kg",
      "100% organic protein-rich unpolished pigeon peas.",
      239,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71iBPhVAfkL._AC_UL320_.jpg"
    ]
  ],
  Care: [
    [
      "Sensodyne",
      "Sensodyne Pronamel Gentle Whitening Toothpaste 100g",
      "Enamel-strengthening fluoride toothpaste.",
      260,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/613sr42ECJL._AC_UL320_.jpg"
    ],
    [
      "Marvis",
      "Marvis Classic Strong Mint Toothpaste 85ml",
      "Rich creamy Italian mint toothpaste.",
      850,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81GGN8uOIwL._AC_UL320_.jpg"
    ],
    [
      "Oral-B",
      "Oral-B Vitality Pro Electric Rechargeable Toothbrush",
      "2D oscillating-rotating action with 3 brushing modes.",
      1999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/41V--fPledL._AC_SR250,250_QL65_.jpg"
    ],
    [
      "Sebamed",
      "Sebamed Cleansing Bar pH 5.5 150g",
      "100% soap-free dermatological skin cleansing bar.",
      420,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51fTfWAWj7L._AC_UL320_.jpg"
    ],
    [
      "Dettol",
      "Dettol Skincare Moisturising Liquid Handwash Refill 1.5L",
      "pH-balanced antibacterial liquid handwash.",
      249,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51WCgO0DS8L._AC_UL320_.jpg"
    ],
    [
      "Dove",
      "Dove Deeply Nourishing Body Wash 800ml",
      "Sulfate-free NutriumMoisture body cleanser.",
      449,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51Jd+S+tkjL._AC_UL320_.jpg"
    ],
    [
      "Aveeno",
      "Aveeno Daily Moisturizing Body Lotion 354ml",
      "Colloidal oatmeal fragrance-free 24-hour hydrating lotion.",
      1050,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/41E5nL4kRyL._AC_UL320_.jpg"
    ],
    [
      "Kama Ayurveda",
      "Kama Ayurveda Extra Virgin Organic Coconut Oil 200ml",
      "Cold-pressed pure organic coconut oil for hair and skin.",
      795,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51MoyGVgrJL._AC_UL320_.jpg"
    ],
    [
      "Bioderma",
      "Bioderma Nodé DS+ Anti-Dandruff Intense Shampoo 125ml",
      "Dermatological soothing shampoo for persistent dandruff.",
      1599,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51hhW5YyOiL._AC_UL320_.jpg"
    ],
    [
      "Listerine",
      "Listerine Total Care Zero Alcohol Mouthwash 500ml",
      "6-in-1 fluoride mouthwash without alcohol burn.",
      330,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51MXt2KlU8L._AC_UL320_.jpg"
    ],
    [
      "Himalaya",
      "Himalaya Complete Care Herbal Toothpaste 150g",
      "Pomegranate and neem gum-strengthening toothpaste.",
      115,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61KizhjArXL._AC_UL320_.jpg"
    ],
    [
      "Cetaphil",
      "Cetaphil Gentle Skin Cleanser 250ml",
      "Niacinamide and panthenol hydrating face and body wash.",
      649,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61auyKGwckL._AC_UL320_.jpg"
    ],
    [
      "Mustela",
      "Mustela Hydra Bébé Organic Avocado Body Lotion 300ml",
      "Hypoallergenic plant-based moisturizing milk.",
      1150,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51dPVnL88JL._AC_UL320_.jpg"
    ],
    [
      "Savlon",
      "Savlon Surface & Disinfectant Antiseptic Liquid 1L",
      "Multi-purpose antiseptic hygiene liquid.",
      385,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51YElLIsmML._AC_UL320_.jpg"
    ],
    [
      "Nivea",
      "Nivea Men Deep Impact Freshness Deodorant 150ml",
      "Black carbon 48-hour antibacterial deodorant.",
      235,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51kZ0bEXlYL._AC_UL320_.jpg"
    ]
  ],
  "Study & Work": [
    [
      "Leuchtturm1917",
      "Leuchtturm1917 Medium A5 Hardcover Dotted Notebook",
      "251 numbered 80gsm fountain-pen-friendly pages with index.",
      2199,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61lv6bZsDwL._AC_UL320_.jpg"
    ],
    [
      "Rhodia",
      "Rhodia Webnotebook A5 Dot Grid 192 Pages",
      "90gsm Clairefontaine brushed vellum paper notebook.",
      1899,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/613cCIa4euL._AC_UL320_.jpg"
    ],
    [
      "Pilot",
      "Pilot G2 0.7mm Retractable Gel Ink Pens (Pack of 6)",
      "Smooth archival-quality gel pens with cushioned grip.",
      599,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/811e7q2s0jL._AC_UL320_.jpg"
    ],
    [
      "Lamy",
      "Lamy Safari Fountain Pen Fine Nib",
      "Ergonomic ABS body German fountain pen with chromium nib.",
      2650,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61E-gXEtxwL._AC_UL320_.jpg"
    ],
    [
      "Faber-Castell",
      "Faber-Castell Castell 9000 Graphite Pencils (Pack of 12)",
      "Break-resistant artist and drafting pencils.",
      650,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81hxYJObf2L._AC_UL320_.jpg"
    ],
    [
      "Tombow",
      " TombowMono 100 Precision Graphite Pencils (Pack of 12)",
      "Ultra-dense dark lead pencils for writing and sketching.",
      1499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51Y1wC6zv9L._AC_UL320_.jpg"
    ],
    [
      "3M",
      "Post-it Super Sticky Notes 3x3 inch (Pack of 6)",
      "2X sticking power recyclable adhesive notes.",
      549,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71W1h8GTqQL._AC_UL320_.jpg"
    ],
    [
      "Casio",
      "Casio FX-991CW ClassWiz Scientific Calculator",
      "High-definition 4-gradation display with 540+ functions.",
      1595,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61rHPXzwAKL._AC_UY218_.jpg"
    ],
    [
      "Muji",
      "Muji Polycarbonate Windowed Highlighters (Pack of 5)",
      "Twin-tip chisel highlighters with clear view window.",
      499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71hJq32b6aL._AC_UL320_.jpg"
    ],
    [
      "Prismacolor",
      "Prismacolor Premier Soft Core Colored Pencils (48 Count)",
      "Richly pigmented artist-grade blending pencils.",
      4999,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/815uOs2+mhL._AC_UL320_.jpg"
    ],
    [
      "Uni-ball",
      "Uni-ball Jetstream SXN-210 Retractable Rollerball Pens (Pack of 3)",
      "Low-viscosity hybrid ink for ultra-fast writing.",
      390,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61bYOHbV9lL._AC_UL320_.jpg"
    ],
    [
      "Kangaro",
      "Kangaro No.10-1M Heavy Duty Stapler",
      "All-metal compact stapler with built-in staple remover.",
      145,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71lqPzHQTXL._AC_UL320_.jpg"
    ],
    [
      "Staedtler",
      "Staedtler Mars Comfort 552 Geometry Compass Set",
      "Precision metal bow compass with extension bar.",
      899,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/91XEjTyCUTL._AC_UL320_.jpg"
    ],
    [
      "3M",
      "Scotch Magic Greener Invisible Tape with Dispenser",
      "Matte-finish writable tape made from plant-based materials.",
      199,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71Q5qxl4MxL._AC_UL320_.jpg"
    ],
    [
      "Pentel",
      "Pentel EnerGel RTX 0.7mm Retractable Gel Pens (Pack of 12)",
      "Quick-drying smudge-free liquid gel pens.",
      1199,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71tsWjuv6PL._AC_UL320_.jpg"
    ]
  ],
  "Healthy Bites": [
    [
      "The Whole Truth",
      "The Whole Truth Protein Bars Assorted Pack of 6",
      "12g clean whey and nut protein with zero added sugar.",
      660,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71tcz5cILbL._AC_UL320_.jpg"
    ],
    [
      "Yoga Bar",
      "Yoga Bar 20g Protein Bars Chocolate Brownie (Pack of 6)",
      "High-protein whey and almond bars with prebiotic fiber.",
      599,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71QJQ1Yn1NL._AC_UL320_.jpg"
    ],
    [
      "True Elements",
      "True Elements 7-in-1 Roasted Super Seeds Mix 250g",
      "Pumpkin, sunflower, watermelon, flax, chia, sesame, and soy.",
      275,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/711JJsEMUPL._AC_UL320_.jpg"
    ],
    [
      "Bagrry's",
      "Bagrry's White Rolled Oats 1kg",
      "100% wholegrain high-beta-glucan rolled oats.",
      229,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71teGug1giL._AC_UL320_.jpg"
    ],
    [
      "Farmley",
      "Farmley Roasted Peri Peri Makhana 90g",
      "Olive-oil roasted crunchy fox nuts.",
      169,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71tydQwOa0L._AC_UL320_.jpg"
    ],
    [
      "The Whole Truth",
      "The Whole Truth Fruit & Nut Muesli 750g",
      "100% whole grains, nuts, and berries sweetened only with dates.",
      499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61dO+OT06CL._AC_UL320_.jpg"
    ],
    [
      "Lindt",
      "Lindt Excellence 85% Cocoa Dark Chocolate 100g",
      "Intense full-bodied Swiss dark chocolate bar.",
      499,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61HM67palmL._AC_UL320_.jpg"
    ],
    [
      "Amul",
      "Amul Single Origin 75% Bitter Dark Chocolate 150g",
      "Rich Indian single-origin cacao dark chocolate.",
      200,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61flzUqzoxL._AC_UL320_.jpg"
    ],
    [
      "Slurrp Farm",
      "Slurrp Farm Ragi Millet Chocolate Cookies 150g",
      "Baked supergrain millet cookies with zero maida or palm oil.",
      175,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71VfsFJGzbL._AC_UL320_.jpg"
    ],
    [
      "Organic India",
      "Organic India Tulsi Green Tea Classic (25 Infusion Bags)",
      "Certified organic adaptogenic holy basil green tea.",
      210,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51XzWEz911L._AC_UL320_.jpg"
    ],
    [
      "Eat Better Co",
      "Eat Better Co Vanilla Cacao Millet Trail Mix 200g",
      "Roasted seeds, nuts, berries, and crunchy jowar puffs.",
      299,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71L1P9A9SCL._AC_UL320_.jpg"
    ],
    [
      "Pintola",
      "Pintola High Protein Dark Chocolate Peanut Butter 510g",
      "30g protein per 100g with Belgian dark chocolate.",
      349,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61U0jDpqDgL._AC_UL320_.jpg"
    ],
    [
      "Raw Pressery",
      "Raw Pressery Valencia Orange Cold Pressed Juice 200ml (Pack of 6)",
      "100% pure cold-pressed juice with no added sugar.",
      360,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/511rhmVNrPL._AC_UL320_.jpg"
    ],
    [
      "Happilo",
      "Happilo International Trail Mix Superfoods 500g",
      "Cranberries, blueberries, almonds, cashews, and pumpkin seeds.",
      599,
      "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61aWcvuEIgL._AC_UL320_.jpg"
    ],
    [
      "RiteBite",
      "RiteBite Max Protein Choco Almond Cookies (Pack of 6)",
      "10g protein fiber-rich baked cookies.",
      330,
      "https://m.media-amazon.com/images/I/61Z3297spJL._AC_UL640_FMwebp_QL65_.jpg"
    ]
  ]
};

const ESSENTIAL_META = {
  Pantry: {
    title: "CHIKMAGALUR ROAST & NUTS",
    desc: "Everyday tea, coffee, nuts, oils and staples from brands you know."
  },
  Care: {
    title: "GENTLE CLEAN & BAMBOO KIT",
    desc: "Oral care, bath and daily hygiene from trusted brands."
  },
  "Study & Work": {
    title: "120GSM DOTTED SKETCHBOOKS",
    desc: "Notebooks, pens and desk stationery for study and work."
  },
  "Healthy Bites": {
    title: "ROASTED MAKHANA & 70% CACAO",
    desc: "Protein bars, seeds, makhana and dark chocolate."
  }
};

Object.entries(REAL_PRODUCTS).forEach(([name, rows]) => {
  const items = rows.map(([brand, title, desc, price, img]) => ({
    badge: brand.toUpperCase(),
    title,
    desc,
    price,
    img: img || ""
  }));
  if (ESSENTIAL_META[name]) ZIGZOO_STORE.categories[name] = { ...ESSENTIAL_META[name], items };
  else ZIGZOO_STORE.categories[name].items.push(...items);
});

// TRUE SIZE RANGE - dimensions in millimetres (SAMPLE values: measure yours)
// Each outline is drawn in a 100 x 100 box that is stretched to width x height,
// so the drawing's edges are exactly the product's real edges.
const rr = (x, y, w, h, r = 0, ry = r) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + ry}V${y + h - ry}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - ry}V${y + ry}Q${x} ${y} ${x + r} ${y}Z`;
const oval = (cx, cy, rx, ry) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
const keys = () => {
  let d = "";
  for (let row = 0; row < 5; row++)
    for (let col = 0; col < 14; col++) d += rr(3 + col * 6.8, 8 + row * 17.2, 5.6, 13, 1, 2);
  return d;
};

const TRUE_SIZE = [
  {
    key: "laptop14",
    badge: "LAPTOP",
    title: "Studio Laptop 14-inch",
    desc: "Slim 14-inch notebook, shown from above with the lid closed.",
    price: 89990,
    w: 312.6,
    h: 221.2,
    d: 15.5,
    flat: true,
    outline: rr(0, 0, 100, 100, 4, 5.5),
    details: rr(3, 4, 94, 92, 2, 3) + oval(50, 50, 5, 7) + "M38 0V3H62V0"
  },
  {
    key: "laptop16",
    badge: "LAPTOP",
    title: "Studio Laptop 16-inch",
    desc: "Roomier 16-inch notebook, shown from above with the lid closed.",
    price: 129990,
    w: 355.7,
    h: 248.1,
    d: 16.8,
    flat: true,
    outline: rr(0, 0, 100, 100, 3.5, 5),
    details: rr(3, 4, 94, 92, 2, 3) + oval(50, 50, 5, 7) + "M38 0V3H62V0"
  },
  {
    key: "backpack",
    badge: "BAG",
    title: "Everyday Commute Backpack",
    desc: "Upright daypack with front organiser pocket.",
    price: 3499,
    w: 300,
    h: 450,
    d: 150,
    outline: "M0 32Q0 7 28 6H36Q37 0 50 0T64 6H72Q100 7 100 32V94Q100 100 91 100H9Q0 100 0 94Z",
    details: rr(13, 56, 74, 36, 7, 5) + "M13 66H87M42 7Q50 3 58 7M8 38Q50 20 92 38"
  },
  {
    key: "aviator",
    badge: "EYEWEAR",
    title: "Classic Aviator Sunglasses",
    desc: "Metal frame aviators, front view.",
    price: 1999,
    w: 142,
    h: 52,
    d: 150,
    outline:
      "M0 6Q22 -6.93 44 8Q50 2 56 8Q78 -6.93 100 6V22L95 24Q93 100 73 100Q57 98 54 28Q50 18 46 28Q43 98 27 100Q7 100 5 24L0 22Z",
    details:
      "M9 18Q25 8 43 20Q40 88 27 90Q12 88 9 18ZM91 18Q75 8 57 20Q60 88 73 90Q88 88 91 18ZM44 11H56"
  },
  {
    key: "keyboard",
    badge: "KEYBOARD",
    title: "Minimalist 75% Mechanical Keyboard",
    desc: "Compact wireless board, top view.",
    price: 4599,
    w: 322,
    h: 140,
    d: 38,
    flat: true,
    outline: rr(0, 0, 100, 100, 3, 7),
    details: keys()
  },
  {
    key: "flask",
    badge: "FLASK",
    title: "Insulated Steel Flask 750ml",
    desc: "Double-wall bottle with screw cap.",
    price: 1199,
    w: 73,
    h: 265,
    d: 73,
    outline:
      "M27 0H73Q77 0 77 3V13Q100 17 100 27V96Q100 100 88 100H12Q0 100 0 96V27Q0 17 23 13V3Q23 0 27 0Z",
    details: "M23 13H77M0 34H100M0 82H100"
  },
  {
    key: "sleeve",
    badge: "SLEEVE",
    title: "Felt Tablet Sleeve 11-inch",
    desc: "Padded sleeve with accessory pocket.",
    price: 899,
    w: 265,
    h: 195,
    d: 20,
    flat: true,
    outline: rr(0, 0, 100, 100, 6, 8),
    details: "M0 30Q50 46 100 30" + rr(62, 58, 30, 30, 3, 4)
  },
  {
    key: "headphones",
    badge: "AUDIO",
    title: "Over-Ear Studio Headphones",
    desc: "Closed-back headphones, front view.",
    price: 6990,
    w: 170,
    h: 200,
    d: 80,
    outline:
      "M0 62Q0 0 50 0T100 62V68Q100 70 100 72V90Q100 100 88 100H80Q74 100 74 92V60Q74 52 84 52H90Q86 11 50 11T10 52H16Q26 52 26 60V92Q26 100 20 100H12Q0 100 0 90Z",
    details: "M8 60V92M92 60V92M30 6Q50 2 70 6"
  }
];

function outlineArt(p) {
  const pad = 6;
  const k = 100 / Math.max(p.w, p.h);
  const w = p.w * k,
    h = p.h * k;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}" fill="none" stroke="#111111" stroke-linejoin="round"><svg width="${w}" height="${h}" viewBox="0 0 100 100" preserveAspectRatio="none" overflow="visible"><path d="${p.outline}" fill="#BAE6FD" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="${p.details}" stroke-width="1" vector-effect="non-scaling-stroke"/></svg></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
TRUE_SIZE.forEach((p) => {
  p.img = outlineArt(p);
  p.category = p.badge;
});

ZIGZOO_STORE.categories["True Size"] = {
  title: "CHECK IT AT REAL SIZE",
  desc: "Overlay each product at 1:1 scale using any bank or ID card as your ruler.",
  items: TRUE_SIZE
};
