// ============================================================================
//  ★ ZIGZOO CENTRAL PRODUCT DATABASE ★
// ============================================================================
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
      { emoji: "🧣", title: "Monte Carlo Pure Merino Wool Muffler", sub: "Soft breathable Himalayan wool winter weave", price: 799 },
      { emoji: "🫖", title: "Vahdam Darjeeling Autumnal Black Tea", sub: "200g loose-leaf vacuum-sealed fresh caddy", price: 549 },
      { emoji: "🕯️", title: "Miniso Cedarwood & Vanilla Soy Candle", sub: "35-hour clean burn in frosted amber glass", price: 399 },
      { emoji: "🧦", title: "Jockey Thermal Merino Crew Socks", sub: "Cushioned terry-lined winter warmth (Pack of 2)", price: 379 }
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
      synopsis: "Tiny changes, remarkable results—a practical framework for building good habits and breaking bad ones.",
      quote: "“You do not rise to the level of your goals. You fall to the level of your systems.”",
      price: 499,
      cover: "https://rukminim2.flixcart.com/image/612/612/xif0q/book/m/a/k/atomic-habits-original-imahghgc2ycfec9a.jpeg?q=70"
    },
    {
      genre: "PURPOSE & LONGEVITY",
      specs: "320 PAGES // PAPERBACK",
      author: "HECTOR GARCIA & FRANCESC MIRALLES",
      title: "Ikigai: The Japanese Secret to a Long and Happy Life",
      synopsis: "Discover how finding your purpose, staying active, and nurturing community lead to longevity and joy.",
      quote: "“Only staying active will make you want to live a hundred years.”",
      price: 350,
      cover: "https://rukminim2.flixcart.com/image/612/612/xif0q/book/j/y/b/ikigai-original-imagwfmjuge5zw3m.jpeg?q=70"
    },
    {
      genre: "PERSONAL FINANCE",
      specs: "336 PAGES // PAPERBACK",
      author: "ROBERT T. KIYOSAKI",
      title: "Rich Dad Poor Dad",
      synopsis: "What the rich teach their kids about money that the poor and middle class do not—a primer on assets and financial literacy.",
      quote: "“The poor and the middle class work for money. The rich have money work for them.”",
      price: 399,
      cover: "https://rukminim2.flixcart.com/image/612/612/xif0q/book/r/p/x/rich-dad-poor-dad-enriched-transparent-original-imahksm7y2stjd4h.png?q=70"
    },
    {
      genre: "LEADERSHIP & EFFECTIVENESS",
      specs: "432 PAGES // PAPERBACK",
      author: "STEPHEN R. COVEY",
      title: "The 7 Habits of Highly Effective People",
      synopsis: "A principle-centered framework for personal integrity, proactive thinking, and meaningful collaboration.",
      quote: "“Begin with the end in mind.”",
      price: 450,
      cover: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81qgEPE6k1L._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      genre: "SELF-DISCOVERY",
      specs: "208 PAGES // PAPERBACK",
      author: "PAULO COELHO",
      title: "The Alchemist",
      synopsis: "A fable about following your dreams, listening to your heart, and recognizing opportunity along your journey.",
      quote: "“And, when you want something, all the universe conspires in helping you to achieve it.”",
      price: 325,
      cover: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/617lxveUjYL._AC_UY436_FMwebp_QL65_.jpg"
    },
    {
      genre: "MINDSET & WEALTH",
      specs: "256 PAGES // PAPERBACK",
      author: "MORGAN HOUSEL",
      title: "The Psychology of Money",
      synopsis: "Timeless lessons on wealth, greed, and happiness—exploring how human behavior shapes financial success.",
      quote: "“Doing well with money has a little to do with how smart you are and a lot to do with how you behave.”",
      price: 399,
      cover: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71XEsXS5RlL._AC_UY436_FMwebp_QL65_.jpg"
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
          desc: "Dimensity 9600 Pro (2nm), 6.85\" 2K 144Hz LTPO AMOLED, 200MP ZEISS APO periscope camera & 7800mAh.",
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
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Wool_scarf_folded.jpg/600px-Wool_scarf_folded.jpg"
        },
        {
          badge: "ESSENTIAL",
          title: "Jockey Thermal Merino Crew Socks (2-Pack)",
          desc: "Stay-dry brushed cotton-wool blend with reinforced heel.",
          price: 379,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Wool_socks.jpg/600px-Wool_socks.jpg"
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
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Bamboo_toothbrushes.jpg/600px-Bamboo_toothbrushes.jpg"
        },
        {
          badge: "CLEANSER",
          title: "Cetaphil Gentle Skin Cleanser (250ml)",
          desc: "Soap-free hydrating face wash for dry to normal sensitive skin.",
          price: 575,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Facial_cleanser_pump_bottle.jpg/600px-Facial_cleanser_pump_bottle.jpg"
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
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Wooden_three-legged_stool.jpg/600px-Wooden_three-legged_stool.jpg"
        },
        {
          badge: "STORAGE",
          title: "Solimo Engineered Wood Cube Shelf",
          desc: "Modular 3-tier open bookcase & vinyl record organizer.",
          price: 2499,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Wooden_bookshelf_cube.jpg/600px-Wooden_bookshelf_cube.jpg"
        }
      ]
    }
  }
};

// ============================================================================
//  REAL PRODUCTS: well-known brands that are sold on Flipkart / Amazon.in.
//  Prices are approximate and change often - confirm them on the store pages.
//  Format: [brand, title, description, price in INR, image address]
//  Put the image address inside the last "" of each row, e.g. "https://.../photo.jpg".
//  Images: left blank on purpose. Products with an empty image show no picture.
// ============================================================================
const REAL_PRODUCTS = {
 "Electronics": [
  ["boAt", "boAt Stone 352 10W Bluetooth Speaker", "IPX7 water resistant, TWS pairing, Type-C charging.", 1299, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81Dl7qzd40L._AC_UY436_FMwebp_QL65_.jpg"],
  ["JBL", "JBL Go 3 Portable Bluetooth Speaker", "Compact waterproof speaker with punchy JBL sound.", 2999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61dqzNpSZXL._AC_UY327_FMwebp_QL65_.jpg"],
  ["Amazon", "Amazon Echo Dot (5th Gen) Smart Speaker", "Alexa smart speaker with improved bass and temperature sensor.", 5499, "https://m.media-amazon.com/images/I/61MbLLagiVL._AC_SL1000_.jpg"],
  ["Amazon", "Amazon Fire TV Stick 4K", "Streaming stick with Alexa Voice Remote.", 5999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51l2sExcJzL._AC_UY436_FMwebp_QL65_.jpg"],
  ["boAt", "boAt Airdopes 141 True Wireless Earbuds", "42-hour playback, ENx noise reduction, low-latency mode.", 1299, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71RFdy6y6LL._AC_UY436_FMwebp_QL65_.jpg"],
  ["Noise", "Noise ColorFit Pulse 3 Smartwatch", "1.96-inch display with Bluetooth calling.", 1799, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61DEUVd9PwL._AC_UY436_FMwebp_QL65_.jpg"],
  ["Amazon", "Kindle (11th Gen) 16GB E-reader", "6-inch glare-free 300 ppi display with adjustable front light.", 10999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61t4Jy1ZMcL._AC_UY436_FMwebp_QL65_.jpg"],
  ["Fujifilm", "Fujifilm Instax Mini 12 Instant Camera", "Instant film camera with automatic exposure.", 6999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61erc7ly+ZL._AC_UY436_FMwebp_QL65_.jpg"],
  ["Anker", "Anker Soundcore Life Q30 ANC Headphones", "Hybrid active noise cancelling, 40-hour battery.", 7999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51V2SOMrpXL._AC_UY436_FMwebp_QL65_.jpg"],
  ["Realme", "realme Buds T110 Wireless Earbuds", "AI ENC calls and 38-hour total playback.", 1299, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61LKTD-YnrL._AC_UY327_FMwebp_QL65_.jpg"],
  ["Zebronics", "Zebronics Juke Bar 9100 Pro Dolby Soundbar", "200W soundbar with wireless subwoofer.", 8999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71r-bf42LqL._AC_UY327_FMwebp_QL65_.jpg"],
  ["Mi", "Mi Smart Speaker with Google Assistant", "Voice-controlled smart speaker for music and home control.", 3999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81wYKP3G7AL._AC_UY327_FMwebp_QL65_.jpg"]
],
 "Mobiles": [
  ["Samsung", "Samsung Galaxy M15 5G (6GB/128GB)", "6000mAh battery and 6.5-inch sAMOLED display.", 12999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81h7H0YyfLL._AC_UY327_FMwebp_QL65_.jpg"],
  ["Redmi", "Redmi 13 5G (6GB/128GB)", "Snapdragon 4 Gen 2 AE with 108MP camera.", 12999, "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/j/0/h/-original-imahgkgxzhenmsyt.jpeg?q=70"],
  ["OnePlus", "OnePlus Nord CE 6 Lite 5G (8GB/128GB)", "5500mAh battery with 80W SUPERVOOC charging and 120Hz AMOLED display.", 19999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61T18EfkX0L._AC_UY327_FMwebp_QL65_.jpg"],
  ["Realme", "realme NARZO 70 Turbo 5G (8GB/128GB)", "50MP Sony IMX890 OIS camera and 67W SUPERVOOC charge.", 18999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71kIK8UyA3L._AC_UY436_FMwebp_QL65_.jpg"],
  ["iQOO", "iQOO Z9x 5G (6GB/128GB)", "Snapdragon 6 Gen 1 processor with 6000mAh ultra-slim battery.", 14499, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_DARg3tjSIWeVXe5mPniLpfvO-9AC9KqzH9Quk3ZKxw&s=10"],
  ["Samsung", "Samsung Galaxy S25 Ultra 5G (12GB/256GB)", "6.9-inch Dynamic AMOLED 2X, Snapdragon 8 Elite, 200MP quad camera with S Pen.", 129999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/7114RlvzXnL._AC_UY436_FMwebp_QL65_.jpg"],
  ["Apple", "Apple iPhone 17 Pro Max (256GB)", "A19 Pro chip, 6.9-inch OLED ProMotion display, and triple 48MP rear cameras.", 145900, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71lm2VKd5pL._AC_UY436_FMwebp_QL65_.jpg"],
  ["Google", "Google Pixel 10 Pro (16GB/256GB)", "Google Tensor G5 chip, 6.3-inch Super Actua OLED, and triple pro camera system.", 109999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/51z5Z0u9bQL._AC_UY436_FMwebp_QL65_.jpg"],
  ["OnePlus", "OnePlus 15 5G (12GB/256GB)", "Snapdragon 8 Elite Gen 5, 165Hz LTPO AMOLED, and 7300mAh battery with 120W charging.", 89899, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/616kkUbRg4L._AC_UY436_FMwebp_QL65_.jpg"],
  ["Xiaomi", "Xiaomi 17 Ultra (16GB/512GB)", "1-inch Sony LYT-900 Leica quad camera with 200MP periscope telephoto and Snapdragon 8 Elite.", 139999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71KfhNgK6qL._AC_UY436_FMwebp_QL65_.jpg"],
  ["Samsung", "Samsung Galaxy S26 Ultra 5G (16GB/1TB)", "6.9-inch Dynamic LTPO AMOLED 2X with Privacy Display, Snapdragon 8 Elite Gen 5 for Galaxy, and 200MP quad camera.", 174999, "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/t/d/o/-resized-original-imahgfmztybfugwr.jpeg?q=70"],
  ["Samsung", "Samsung Galaxy Z TriFold (16GB/512GB)", "10-inch tri-fold Dynamic LTPO AMOLED 2X display, Snapdragon 8 Elite, 200MP triple camera, and 5600mAh battery.", 399999, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF_bJoxjI9L2gRiAX15FAbHXdTD2dogBWrg4jGSRJe4A&s"],
 ],
 "Laptops": [
  ["Logitech", "Logitech MX Master 3S Wireless Performance Mouse", "8000 DPI sensor, quiet clicks, and MagSpeed scrolling.", 6694, "https://m.media-amazon.com/images/I/31HdDbfMBrL._SY300_SX300_QL70_FMwebp_AIweblab1392912,T1_.jpg"],
  ["Keychron", "Keychron K2 Pro QMK/VIA Wireless Mechanical Keyboard", "Hot-swappable RGB mechanical keyboard with multi-device Bluetooth.", 13499, "https://m.media-amazon.com/images/I/71sZo6v1LUL._SX425_AIweblab1392912,T1_.jpg"],
  ["Samsung", "Samsung T7 Shield 1TB Portable SSD", "IP65 rugged USB 3.2 Gen 2 SSD with 1050 MB/s read speed.", 11199, "https://m.media-amazon.com/images/I/21P9OQ39DRL._SX300_SY300_QL70_FMwebp_AIweblab1392912,T1_.jpg"],
  ["LG", "LG UltraGear 24GS60F 23.8-inch FHD Gaming Monitor", "180Hz IPS panel, 1ms response time, HDR10 and FreeSync.", 9999, "https://m.media-amazon.com/images/I/51tdro4drML._SY300_SX300_QL70_FMwebp_AIweblab1392912,T1_.jpg"],
  ["Logitech", "Logitech Brio 100 Full HD 1080p Webcam", "Auto-light balance webcam with built-in privacy shutter.", 3995, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/41aggNRfuYL._AC_UY218_.jpg"],
  ["KLIM", "KLIM Wind Laptop Cooling Pad", "Four high-speed silent fans for 11 to 16-inch laptops.", 3999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81XBV-I61xL._AC_UY218_.jpg"],
  ["TP-Link", "TP-Link Archer TX20U Plus AX1800 Wi-Fi 6 Adapter", "Dual-band high-gain USB 3.0 Wi-Fi 6 adapter.", 2499, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/41JIi1KdxnL._AC_UY218_.jpg"],
  ["Western Digital", "WD My Passport 2TB Portable External Hard Drive", "USB 3.2 Gen 1 drive with hardware encryption.", 7499, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/510+J06fz0L._AC_UY218_.jpg"],
  ["Dell", "Dell KM7321W Premier Multi-Device Wireless Combo", "4000 DPI mouse and full-size keyboard with 36-month battery.", 5499, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71bjej3ZelL._AC_UY218_.jpg"],
  ["Brother", "Brother DCP-T525W All-in-One Ink Tank Wi-Fi Printer", "High-yield wireless colour print, scan, and copy.", 13999, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61a2ix7-rZL._AC_UY218_.jpg"],
  ["tomtoc", "tomtoc 360 Protective 15.6-inch Laptop Sleeve", "CornerArmor shockproof sleeve with YKK zippers.", 2499, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/91DvQBniLeL._AC_UY218_.jpg"],
  ["Dyazo", "Dyazo 6-Angle Adjustable Aluminum Laptop Riser Stand", "Ventilated ergonomic foldable aluminum stand.", 351, "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61kBmC8NfGL._AC_UY218_.jpg"]
 ],
 "Utilities": [
  ["Milton", "Milton Thermosteel Flip Lid Flask 1000ml", "Double-wall steel flask keeps drinks hot or cold.", 899, ""],
  ["Pigeon", "Pigeon Amaze Plus 1.5L Electric Kettle", "Stainless steel body with auto cut-off.", 699, ""],
  ["Stanley", "Stanley Powerlock 5m Measuring Tape", "Metric and inch markings with lock.", 349, ""],
  ["Philips", "Philips 9W LED Bulb (Pack of 4)", "Cool daylight B22 LED bulbs.", 449, ""],
  ["Milton", "Milton Executive Lunch Box with 3 Containers", "Insulated lunch box with steel containers.", 649, ""],
  ["Gala", "Gala Quick Spin Mop with Bucket", "Spin mop with refill and bucket.", 1099, ""],
  ["Duracell", "Duracell Ultra AA Alkaline Batteries (10 pack)", "Long-lasting alkaline cells.", 499, ""],
  ["Taparia", "Taparia Screwdriver Set (Pack of 6)", "Basic repair screwdriver set.", 349, ""],
  ["Casio", "Casio TQ-141 Table Alarm Clock", "Analog clock with alarm.", 599, ""],
  ["Borosil", "Borosil Hydra Stainless Steel Bottle 1L", "Leak-proof steel water bottle.", 499, ""],
  ["Amazon", "AmazonBasics 4-Socket Extension Board", "Surge-protected extension board.", 599, ""],
  ["Cello", "Cello Plastic Storage Basket Set", "Stackable multipurpose storage baskets.", 549, ""]
 ],
 "Fashion": [
  ["Levis", "Levi's 511 Slim Fit Men's Jeans", "Slim fit stretch denim.", 2499, ""],
  ["Jockey", "Jockey Men's Cotton Round Neck T-Shirt", "Soft combed-cotton tee.", 599, ""],
  ["Puma", "Puma Smash v2 Sneakers", "Classic low-top court sneakers.", 2999, ""],
  ["Adidas", "Adidas Adilette Shower Slides", "Lightweight cushioned slides.", 1499, ""],
  ["Skybags", "Skybags Brat 1 Laptop Backpack", "Padded backpack with laptop compartment.", 1299, ""],
  ["Casio", "Casio F-91W Digital Watch", "Classic digital watch with alarm and stopwatch.", 1295, ""],
  ["Ray-Ban", "Ray-Ban Aviator RB3025 Sunglasses", "Classic metal aviator frame.", 8500, ""],
  ["WildHorn", "WildHorn Genuine Leather Men's Wallet", "Bi-fold wallet with RFID protection.", 699, ""],
  ["Van Heusen", "Van Heusen Men's Regular Fit Formal Shirt", "Cotton-blend formal shirt.", 1299, ""],
  ["American Tourister", "American Tourister Ivy 55cm Cabin Trolley", "Hard-shell cabin luggage.", 3999, ""],
  ["Puma", "Puma Essential Baseball Cap", "Adjustable cotton cap.", 799, ""],
  ["Campus", "Campus Oxyfit Men's Running Shoes", "Lightweight running shoes.", 1299, ""]
 ],
 "Beauty": [
  ["Dove", "Dove Intense Repair Shampoo 650ml", "Repairing shampoo for damaged hair.", 520, ""],
  ["TRESemme", "TRESemme Keratin Smooth Shampoo 580ml", "Smoothing shampoo with keratin.", 575, ""],
  ["Nivea", "Nivea Soft Light Moisturiser Cream 300ml", "Light cream for face, hands and body.", 350, ""],
  ["Maybelline", "Maybelline Colossal Kajal", "Smudge-proof black kajal.", 240, ""],
  ["Himalaya", "Himalaya Purifying Neem Face Wash 150ml", "Neem and turmeric face wash.", 190, ""],
  ["Plum", "Plum Green Tea Oil-Free Moisturizer", "Light gel moisturiser for oily skin.", 380, ""],
  ["Vaseline", "Vaseline Lip Therapy Rosy Lips", "Moisturising lip balm.", 140, ""],
  ["Mamaearth", "Mamaearth Onion Shampoo 400ml", "Onion and plant keratin shampoo.", 499, ""],
  ["Havells", "Havells HD3151 Hair Dryer", "1200W hair dryer with cool shot.", 899, ""],
  ["Garnier", "Garnier Micellar Cleansing Water 125ml", "Removes makeup and impurities.", 199, ""],
  ["Neutrogena", "Neutrogena Hydro Boost Water Gel 50g", "Hyaluronic acid hydrating gel.", 799, ""],
  ["Biotique", "Biotique Bio Almond Oil Soothing Body Lotion", "Almond-based body lotion.", 275, ""]
 ],
 "Books": [
  ["Mark Manson", "The Subtle Art of Not Giving a F*ck", "By Mark Manson. Counterintuitive approach to living well.", 399, ""],
  ["Cal Newport", "Deep Work", "By Cal Newport. Rules for focused success.", 450, ""],
  ["Napoleon Hill", "Think and Grow Rich", "By Napoleon Hill. Classic on success and wealth.", 199, ""],
  ["Yuval Noah Harari", "Sapiens: A Brief History of Humankind", "By Yuval Noah Harari.", 499, ""],
  ["A.P.J. Abdul Kalam", "Wings of Fire", "By A.P.J. Abdul Kalam. An autobiography.", 250, ""],
  ["Peter Thiel", "Zero to One", "By Peter Thiel. Notes on startups.", 399, ""],
  ["Robin Sharma", "The Monk Who Sold His Ferrari", "By Robin Sharma. A fable about fulfilling dreams.", 199, ""],
  ["J.K. Rowling", "Harry Potter and the Philosopher's Stone", "By J.K. Rowling.", 499, ""],
  ["J.R.R. Tolkien", "The Hobbit", "By J.R.R. Tolkien.", 399, ""],
  ["Stephen Hawking", "A Brief History of Time", "By Stephen Hawking.", 399, ""],
  ["Viktor Frankl", "Man's Search for Meaning", "By Viktor E. Frankl.", 250, ""],
  ["Khaled Hosseini", "The Kite Runner", "By Khaled Hosseini.", 399, ""]
 ],
 "Furniture": [
  ["Green Soul", "Green Soul Beast Ergonomic Office Chair", "Mesh back office chair with lumbar support.", 12999, ""],
  ["CELLBELL", "CELLBELL C104 Ergonomic Mesh Office Chair", "Adjustable mesh chair with headrest.", 6499, ""],
  ["Nilkamal", "Nilkamal Novella 18 Plastic Chair", "Durable armchair for home and office.", 1599, ""],
  ["Wakefit", "Wakefit Orthopedic Memory Foam Mattress", "Single-size memory foam mattress.", 8999, ""],
  ["Nilkamal", "Nilkamal Crusoe Plastic Stool", "Stackable multipurpose stool.", 499, ""],
  ["Amazon", "Amazon Basics Foldable Study Table", "Portable foldable table.", 1999, ""],
  ["Solimo", "Solimo Folding Chair", "Lightweight foldable chair.", 1799, ""],
  ["Wakefit", "Wakefit Study Table with Drawer", "Compact engineered wood desk.", 5999, ""],
  ["Nilkamal", "Nilkamal Spiro Shoe Rack", "Multi-tier shoe rack.", 1299, ""],
  ["Philips", "Philips Wiz LED Floor Lamp", "Smart LED floor lamp.", 3499, ""],
  ["Amazon", "Amazon Basics Wall Mirror", "Round wall-mounted mirror.", 1299, ""],
  ["Solimo", "Solimo Engineered Wood Bookshelf", "Open bookshelf for books and decor.", 3299, ""]
 ],
 "Pantry": [
  ["Tata Tea", "Tata Tea Gold 1kg", "Blend of Assam leaf and long-leaf tea.", 585, ""],
  ["Brooke Bond", "Brooke Bond Red Label Tea 1kg", "Strong Indian chai blend.", 525, ""],
  ["Nescafe", "Nescafe Classic Instant Coffee 200g", "100% pure instant coffee.", 649, ""],
  ["Bru", "Bru Gold Instant Coffee 100g", "Freeze-dried instant coffee.", 345, ""],
  ["Happilo", "Happilo Premium California Almonds 500g", "Natural whole almonds.", 499, ""],
  ["Happilo", "Happilo Premium Whole Cashews 500g", "W320 whole cashew nuts.", 549, ""],
  ["Dabur", "Dabur Honey 500g", "100% pure honey.", 199, ""],
  ["Quaker", "Quaker Oats 1kg", "Whole grain rolled oats.", 209, ""],
  ["Kelloggs", "Kellogg's Corn Flakes Original 875g", "Crunchy breakfast cereal.", 379, ""],
  ["Everest", "Everest Garam Masala 100g", "Blended spice mix.", 99, ""],
  ["Aashirvaad", "Aashirvaad Shudh Chakki Atta 5kg", "Whole wheat flour.", 289, ""],
  ["Saffola", "Saffola Gold Edible Oil 1L", "Blended rice bran and sunflower oil.", 199, ""],
  ["Nutella", "Nutella Hazelnut Spread with Cocoa 350g", "Hazelnut and cocoa spread.", 399, ""],
  ["Pintola", "Pintola All Natural Peanut Butter Crunchy 1kg", "Unsweetened crunchy peanut butter.", 449, ""],
  ["Tata Sampann", "Tata Sampann Unpolished Toor Dal 1kg", "Unpolished pulses.", 179, ""]
 ],
 "Care": [
  ["Colgate", "Colgate Strong Teeth Toothpaste 200g", "Cavity protection toothpaste.", 115, ""],
  ["Sensodyne", "Sensodyne Repair and Protect Toothpaste 100g", "Sensitivity toothpaste.", 235, ""],
  ["Oral-B", "Oral-B Cross Action Toothbrush (Pack of 4)", "Medium bristle toothbrushes.", 220, ""],
  ["Dettol", "Dettol Original Soap 125g (Pack of 4)", "Antibacterial bathing soap.", 190, ""],
  ["Lifebuoy", "Lifebuoy Total 10 Handwash 750ml", "Germ-protection handwash refill.", 140, ""],
  ["Dove", "Dove Cream Beauty Bathing Bar 100g (Pack of 3)", "Moisturising beauty bar.", 180, ""],
  ["Vaseline", "Vaseline Intensive Care Body Lotion 400ml", "Deep moisture body lotion.", 299, ""],
  ["Parachute", "Parachute 100% Pure Coconut Oil 600ml", "Edible grade coconut oil.", 299, ""],
  ["Head & Shoulders", "Head & Shoulders Cool Menthol Shampoo 650ml", "Anti-dandruff shampoo.", 550, ""],
  ["Listerine", "Listerine Cool Mint Mouthwash 500ml", "Antiseptic mouthwash.", 285, ""],
  ["Dabur", "Dabur Red Toothpaste 200g", "Ayurvedic toothpaste.", 120, ""],
  ["Pears", "Pears Pure and Gentle Soap 125g (Pack of 3)", "Glycerine soap.", 210, ""],
  ["Johnsons", "Johnson's Baby Oil 200ml", "Gentle moisturising baby oil.", 235, ""],
  ["Savlon", "Savlon Antiseptic Liquid 500ml", "First aid antiseptic liquid.", 235, ""],
  ["Nivea", "Nivea Men Deodorant Fresh Active 150ml", "Long-lasting deodorant.", 215, ""]
 ],
 "Study & Work": [
  ["Leuchtturm1917", "Leuchtturm1917 Medium A5 Dotted Notebook", "120GSM paper, numbered pages, hardcover.", 1999, ""],
  ["Classmate", "Classmate Soft Cover 6 Subject Spiral Notebook", "300-page notebook.", 240, ""],
  ["Pilot", "Pilot V5 Hi-Tecpoint Pen (Pack of 5)", "Liquid ink rollerball pens.", 499, ""],
  ["Parker", "Parker Vector Standard Ball Pen", "Stainless steel trim ball pen.", 299, ""],
  ["Staedtler", "Staedtler Noris HB Pencils (Pack of 12)", "Classic HB pencils.", 240, ""],
  ["Apsara", "Apsara Platinum Pencils (Pack of 20)", "Extra dark pencils.", 110, ""],
  ["3M", "Post-it Sticky Notes 3x3 inch (Pack of 5)", "Colourful repositionable notes.", 449, ""],
  ["Casio", "Casio FX-991EX Classwiz Scientific Calculator", "Scientific calculator.", 1695, ""],
  ["Stabilo", "Stabilo Boss Original Highlighters (Pack of 4)", "Chisel-tip highlighters.", 349, ""],
  ["Faber-Castell", "Faber-Castell Classic Colour Pencils (48)", "Colour pencils in tin box.", 549, ""],
  ["Pentel", "Pentel EnerGel BL77 Gel Pens (Pack of 3)", "Quick-drying gel ink.", 290, ""],
  ["Kangaro", "Kangaro HD-10 Stapler", "Compact office stapler.", 85, ""],
  ["Camlin", "Camlin Geometry Box", "Compass, protractor and set squares.", 145, ""],
  ["Scotch", "Scotch Magic Tape 3/4 inch", "Invisible tape for paper.", 135, ""],
  ["Cello", "Cello Butterflow Ball Pens (Pack of 25)", "Smooth ball pens.", 250, ""]
 ],
 "Healthy Bites": [
  ["RiteBite", "RiteBite Max Protein Daily Bar (Pack of 6)", "High-protein snack bars.", 360, ""],
  ["Yoga Bar", "Yoga Bar Multigrain Energy Bars (Pack of 10)", "Oats and nuts energy bars.", 400, ""],
  ["True Elements", "True Elements Roasted Seeds Mix 250g", "Pumpkin, sunflower, chia and flax mix.", 250, ""],
  ["True Elements", "True Elements Rolled Oats 1kg", "Wholegrain rolled oats.", 220, ""],
  ["Farmley", "Farmley Roasted Makhana Peri Peri 90g", "Roasted fox nuts.", 149, ""],
  ["Kelloggs", "Kellogg's Muesli Fruit and Nut 750g", "Crunchy muesli with dried fruit.", 379, ""],
  ["Amul", "Amul Dark Chocolate 55% 150g", "Dark chocolate bar.", 150, ""],
  ["Lindt", "Lindt Excellence 70% Cocoa Dark Chocolate 100g", "Smooth dark chocolate.", 450, ""],
  ["Tata Soulfull", "Tata Soulfull Ragi Bites Choco Fills 250g", "Ragi cereal snack.", 190, ""],
  ["Organic India", "Organic India Tulsi Green Tea 25 bags", "Herbal tea bags.", 200, ""],
  ["Happilo", "Happilo Premium Trail Mix 200g", "Nuts, seeds and berries.", 220, ""],
  ["Pintola", "Pintola Peanut Butter Creamy 350g", "Unsweetened peanut butter.", 180, ""],
  ["Paper Boat", "Paper Boat Aamras 200ml (Pack of 6)", "Mango drink.", 180, ""],
  ["Nutty Gritties", "Nutty Gritties Dry Fruit Mix 500g", "Mixed dry fruits.", 480, ""],
  ["Wholsum", "Wholsum Foods Oat Cookies Pack", "Whole grain cookies.", 150, ""]
 ]
};

const ESSENTIAL_META = {
 "Pantry": {
  "title": "CHIKMAGALUR ROAST & NUTS",
  "desc": "Everyday tea, coffee, nuts, oils and staples from brands you know."
 },
 "Care": {
  "title": "GENTLE CLEAN & BAMBOO KIT",
  "desc": "Oral care, bath and daily hygiene from trusted brands."
 },
 "Study & Work": {
  "title": "120GSM DOTTED SKETCHBOOKS",
  "desc": "Notebooks, pens and desk stationery for study and work."
 },
 "Healthy Bites": {
  "title": "ROASTED MAKHANA & 70% CACAO",
  "desc": "Protein bars, seeds, makhana and dark chocolate."
 }
};

Object.entries(REAL_PRODUCTS).forEach(([name, rows]) => {
  const items = rows.map(([brand, title, desc, price, img]) => ({
    badge: brand.toUpperCase(), title, desc, price, q: title, img: img || ""
  }));
  if (ESSENTIAL_META[name]) ZIGZOO_STORE.categories[name] = { ...ESSENTIAL_META[name], items };
  else ZIGZOO_STORE.categories[name].items.push(...items);
});

// ============================================================================
//  TRUE SIZE RANGE - dimensions in millimetres (SAMPLE values: measure yours)
//  Each outline is drawn in a 100 x 100 box that is stretched to width x height,
//  so the drawing's edges are exactly the product's real edges.
// ============================================================================
const rr = (x, y, w, h, r = 0, ry = r) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + ry}V${y + h - ry}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - ry}V${y + ry}Q${x} ${y} ${x + r} ${y}Z`;
const oval = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
const keys = () => {
  let d = "";
  for (let row = 0; row < 5; row++) for (let col = 0; col < 14; col++) d += rr(3 + col * 6.8, 8 + row * 17.2, 5.6, 13, 1, 2);
  return d;
};

const TRUE_SIZE = [
  { key: "laptop14", badge: "LAPTOP", title: "Studio Laptop 14-inch", desc: "Slim 14-inch notebook, shown from above with the lid closed.", price: 89990, w: 312.6, h: 221.2, d: 15.5, flat: true,
    outline: rr(0, 0, 100, 100, 4, 5.5), details: rr(3, 4, 94, 92, 2, 3) + oval(50, 50, 5, 7) + "M38 0V3H62V0" },
  { key: "laptop16", badge: "LAPTOP", title: "Studio Laptop 16-inch", desc: "Roomier 16-inch notebook, shown from above with the lid closed.", price: 129990, w: 355.7, h: 248.1, d: 16.8, flat: true,
    outline: rr(0, 0, 100, 100, 3.5, 5), details: rr(3, 4, 94, 92, 2, 3) + oval(50, 50, 5, 7) + "M38 0V3H62V0" },
  { key: "backpack", badge: "BAG", title: "Everyday Commute Backpack", desc: "Upright daypack with front organiser pocket.", price: 3499, w: 300, h: 450, d: 150,
    outline: "M0 32Q0 7 28 6H36Q37 0 50 0T64 6H72Q100 7 100 32V94Q100 100 91 100H9Q0 100 0 94Z", details: rr(13, 56, 74, 36, 7, 5) + "M13 66H87M42 7Q50 3 58 7M8 38Q50 20 92 38" },
  { key: "aviator", badge: "EYEWEAR", title: "Classic Aviator Sunglasses", desc: "Metal frame aviators, front view.", price: 1999, w: 142, h: 52, d: 150,
    outline: "M0 6Q22 -6.93 44 8Q50 2 56 8Q78 -6.93 100 6V22L95 24Q93 100 73 100Q57 98 54 28Q50 18 46 28Q43 98 27 100Q7 100 5 24L0 22Z", details: "M9 18Q25 8 43 20Q40 88 27 90Q12 88 9 18ZM91 18Q75 8 57 20Q60 88 73 90Q88 88 91 18ZM44 11H56" },
  { key: "keyboard", badge: "KEYBOARD", title: "Minimalist 75% Mechanical Keyboard", desc: "Compact wireless board, top view.", price: 4599, w: 322, h: 140, d: 38, flat: true,
    outline: rr(0, 0, 100, 100, 3, 7), details: keys() },
  { key: "flask", badge: "FLASK", title: "Insulated Steel Flask 750ml", desc: "Double-wall bottle with screw cap.", price: 1199, w: 73, h: 265, d: 73,
    outline: "M27 0H73Q77 0 77 3V13Q100 17 100 27V96Q100 100 88 100H12Q0 100 0 96V27Q0 17 23 13V3Q23 0 27 0Z", details: "M23 13H77M0 34H100M0 82H100" },
  { key: "sleeve", badge: "SLEEVE", title: "Felt Tablet Sleeve 11-inch", desc: "Padded sleeve with accessory pocket.", price: 899, w: 265, h: 195, d: 20, flat: true,
    outline: rr(0, 0, 100, 100, 6, 8), details: "M0 30Q50 46 100 30" + rr(62, 58, 30, 30, 3, 4) },
  { key: "headphones", badge: "AUDIO", title: "Over-Ear Studio Headphones", desc: "Closed-back headphones, front view.", price: 6990, w: 170, h: 200, d: 80,
    outline: "M0 62Q0 0 50 0T100 62V68Q100 70 100 72V90Q100 100 88 100H80Q74 100 74 92V60Q74 52 84 52H90Q86 11 50 11T10 52H16Q26 52 26 60V92Q26 100 20 100H12Q0 100 0 90Z", details: "M8 60V92M92 60V92M30 6Q50 2 70 6" }
];

function outlineArt(p) {
  const pad = 6;
  const k = 100 / Math.max(p.w, p.h);
  const w = p.w * k, h = p.h * k;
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
