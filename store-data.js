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
          title: "Apple MacBook Air M3 (13-inch, 16GB/256GB)",
          desc: "Liquid Retina display, 18-hour battery life & fanless aluminum body.",
          price: 104990,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/MacBook_Air_13-inch_%28M3%29.jpg/600px-MacBook_Air_13-inch_%28M3%29.jpg"
        },
        {
          badge: "WINDOWS",
          title: "ASUS Zenbook 14 OLED (Core Ultra 7)",
          desc: "1.2kg ultra-light 120Hz 3K OLED touchscreen creator laptop.",
          price: 96990,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/ASUS_ZenBook_14.jpg/600px-ASUS_ZenBook_14.jpg"
        },
        {
          badge: "HUB",
          title: "Anker 555 8-in-1 USB-C Hub",
          desc: "4K 60Hz HDMI, 100W PD pass-through, 1Gbps Ethernet & SD card slots.",
          price: 4299,
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/USB-C_Multiport_Adapter.jpg/600px-USB-C_Multiport_Adapter.jpg"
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
//  ESSENTIAL STORE: one section per card on the home page.
//  SAMPLE products and prices - replace them with your real stock.
//  To use a photo, change  img: emojiArt("...")  to  img: "your-photo.jpg"
// ============================================================================
function emojiArt(emoji) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="54" font-size="62" text-anchor="middle" dominant-baseline="middle">${emoji}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

const ESSENTIAL_SECTIONS = {
  "Pantry": {
    title: "CHIKMAGALUR ROAST & NUTS",
    desc: "Single-estate medium roast Arabica and slow-roasted salted almonds.",
    items: [
      { badge: "COFFEE", title: "Chikmagalur Arabica Whole Beans (250g)", desc: "Single-estate medium roast, packed whole.", price: 449, img: emojiArt("☕") },
      { badge: "COFFEE", title: "Chikmagalur Filter Grind (250g)", desc: "Medium-fine grind for South Indian filters and pour-overs.", price: 429, img: emojiArt("🫘") },
      { badge: "NUTS", title: "Slow-Roasted Salted Almonds (200g)", desc: "Dry roasted with a light pinch of sea salt.", price: 349, img: emojiArt("🌰") }
    ]
  },
  "Care": {
    title: "GENTLE CLEAN & BAMBOO KIT",
    desc: "Charcoal bamboo brushes, copper tongue cleaner and organic body wash.",
    items: [
      { badge: "ORAL CARE", title: "Charcoal Bamboo Toothbrushes (Pack of 4)", desc: "Soft charcoal-infused bristles with bamboo handles.", price: 299, img: emojiArt("🪥") },
      { badge: "ORAL CARE", title: "Copper Tongue Cleaner (Set of 2)", desc: "Smooth rounded edges, easy to rinse.", price: 199, img: emojiArt("👅") },
      { badge: "BATH", title: "Organic Body Wash (250ml)", desc: "Mild plant-based wash for daily use.", price: 379, img: emojiArt("🧴") }
    ]
  },
  "Study & Work": {
    title: "120GSM DOTTED SKETCHBOOKS",
    desc: "Lay-flat thread-bound notebooks with fountain-pen friendly paper.",
    items: [
      { badge: "NOTEBOOK", title: "Dotted Sketchbook A5 (120GSM)", desc: "Thread-bound, opens flat, 160 pages.", price: 399, img: emojiArt("📓") },
      { badge: "NOTEBOOK", title: "Dotted Sketchbook A4 (120GSM)", desc: "Larger format for layouts and diagrams.", price: 599, img: emojiArt("📔") },
      { badge: "STATIONERY", title: "Fineliner Pen Set (6 Pens)", desc: "Black fineliners in assorted tip widths.", price: 249, img: emojiArt("🖊️") }
    ]
  },
  "Healthy Bites": {
    title: "ROASTED MAKHANA & 70% CACAO",
    desc: "Peri-peri popped lotus seeds and Idukki single-origin dark chocolate.",
    items: [
      { badge: "MAKHANA", title: "Peri-Peri Roasted Makhana (100g)", desc: "Crunchy popped lotus seeds with a peri-peri kick.", price: 199, img: emojiArt("🌶️") },
      { badge: "MAKHANA", title: "Sea Salt Roasted Makhana (100g)", desc: "Lightly salted popped lotus seeds.", price: 179, img: emojiArt("🧂") },
      { badge: "CHOCOLATE", title: "Idukki 70% Dark Chocolate Bar", desc: "Single-origin cacao from Kerala.", price: 249, img: emojiArt("🍫") }
    ]
  }
};

Object.assign(ZIGZOO_STORE.categories, ESSENTIAL_SECTIONS);

// ============================================================================
//  TWO EXTRA ROWS PER SECTION (SAMPLE products and prices - replace with real stock)
//  Format: [badge, title, description, price in INR, emoji]
// ============================================================================
const EXTRA_ROWS = {
  "Electronics": [
    ["AUDIO", "Portable Bluetooth Speaker", "Compact speaker with deep bass.", 2499, "🔊"],
    ["AUDIO", "True Wireless Earbuds", "Pocket case with touch controls.", 1999, "🎧"],
    ["CAMERA", "Compact Action Camera", "Rugged body for travel clips.", 8999, "📷"],
    ["WEARABLE", "Fitness Smartwatch", "Heart-rate and step tracking.", 3499, "⌚"],
    ["VIDEO", "Mini LED Projector", "Small projector for movie nights.", 7499, "📽️"],
    ["AUDIO", "Retro FM Radio", "Dial tuning with a rechargeable cell.", 1299, "📻"]
  ],
  "Mobiles": [
    ["CASE", "Clear Shockproof Phone Case", "Raised edges protect the camera.", 499, "📱"],
    ["CHARGER", "65W GaN Fast Charger", "Two USB-C ports in a small body.", 1799, "🔌"],
    ["CABLE", "Braided USB-C Cable (2m)", "Tough nylon braiding.", 399, "➰"],
    ["PROTECTION", "Tempered Glass (Pack of 2)", "Easy-fit screen guards.", 299, "🛡️"],
    ["MOUNT", "Magnetic Car Phone Mount", "Holds firmly on the dashboard.", 699, "🧲"],
    ["CREATOR", "Phone Tripod with Remote", "Extends for photos and calls.", 899, "🤳"]
  ],
  "Laptops": [
    ["INPUT", "Silent Wireless Mouse", "Quiet clicks, long battery life.", 799, "🖱️"],
    ["INPUT", "Slim Wireless Keyboard", "Low-profile keys for travel.", 1899, "⌨️"],
    ["STORAGE", "1TB Portable SSD", "Fast backups in a pocket size.", 6999, "💾"],
    ["DISPLAY", "24-inch Full HD Monitor", "A second screen for work.", 9499, "🖥️"],
    ["CARRY", "Padded Laptop Sleeve (14-inch)", "Water-resistant soft lining.", 899, "💼"],
    ["VIDEO", "1080p Webcam", "Built-in mic for meetings.", 1999, "🎥"]
  ],
  "Utilities": [
    ["KITCHEN", "Insulated Steel Bottle (1L)", "Keeps drinks hot or cold.", 699, "🍶"],
    ["KITCHEN", "Electric Kettle (1.5L)", "Auto shut-off when boiled.", 1099, "🫖"],
    ["HOME", "Rechargeable Table Fan", "Three speeds, works unplugged.", 1499, "🌀"],
    ["HOME", "LED Emergency Torch", "Bright beam for power cuts.", 449, "🔦"],
    ["TOOLS", "Home Tool Kit (24 pcs)", "Everyday repair essentials.", 999, "🧰"],
    ["TIME", "Silent Analog Alarm Clock", "No ticking, soft night light.", 549, "⏰"]
  ],
  "Fashion": [
    ["APPAREL", "Cotton Crew T-Shirt", "Soft everyday fit.", 499, "👕"],
    ["APPAREL", "Pullover Hoodie", "Warm fleece with front pocket.", 1299, "🧥"],
    ["FOOTWEAR", "Everyday Canvas Sneakers", "Lightweight lace-ups.", 1499, "👟"],
    ["BAGS", "Daypack Backpack (20L)", "Laptop pocket and bottle holder.", 1199, "🎒"],
    ["ACCESSORY", "Classic Baseball Cap", "Adjustable strap.", 399, "🧢"],
    ["ACCESSORY", "Compact Folding Umbrella", "Windproof ribs.", 599, "☂️"]
  ],
  "Beauty": [
    ["LIPS", "Shea Butter Lip Balm", "Everyday moisture.", 199, "💄"],
    ["HAIR", "Mild Daily Shampoo (300ml)", "Gentle cleansing.", 349, "🧴"],
    ["HAIR", "Neem Wood Comb", "Wide teeth for less pulling.", 179, "🪮"],
    ["BATH", "Handmade Soap (Pack of 3)", "Cold-process bars.", 299, "🧼"],
    ["SKIN", "Aloe Vera Gel (200g)", "Light and cooling.", 249, "🌿"],
    ["BATH", "Cotton Face Towels (Set of 4)", "Soft and quick drying.", 399, "🧖"]
  ],
  "Books": [
    ["SKILLS", "Blank Writing Journal", "Hardbound, ruled pages.", 299, "📔"],
    ["STORIES", "Short Stories Collection (Sample)", "Placeholder fiction title.", 249, "📕"],
    ["SCIENCE", "Popular Science Reader (Sample)", "Placeholder science title.", 349, "📘"],
    ["COOKING", "Home Cooking Handbook (Sample)", "Placeholder recipe title.", 399, "📗"],
    ["ACCESSORY", "Magnetic Bookmarks (Set of 6)", "Stay put between pages.", 149, "🔖"],
    ["ACCESSORY", "Clip-On Reading Light", "Rechargeable, warm glow.", 449, "💡"]
  ],
  "Furniture": [
    ["SEATING", "Mesh Back Office Chair", "Adjustable height.", 4999, "🪑"],
    ["DESK", "Compact Study Table", "Fits small rooms.", 3499, "🗄️"],
    ["SEATING", "Bean Bag Cover (XL)", "Faux leather, filling not included.", 899, "🛋️"],
    ["BEDROOM", "Bedside Table with Drawer", "Engineered wood.", 1999, "🛏️"],
    ["DECOR", "Round Wall Mirror", "Thin metal frame.", 1299, "🪞"],
    ["DECOR", "Indoor Planter Stand", "Holds one medium pot.", 799, "🪴"]
  ],
  "Pantry": [
    ["NUTS", "Roasted Cashews (200g)", "Lightly salted.", 399, "🥜"],
    ["SWEET", "Wild Forest Honey (250g)", "Raw and unblended.", 299, "🍯"],
    ["TEA", "Assam CTC Tea (250g)", "Strong morning brew.", 199, "🍵"],
    ["DRY FRUIT", "Seedless Dates (500g)", "Naturally sweet.", 279, "🌴"],
    ["SPICE", "Whole Black Pepper (100g)", "Bold aroma.", 179, "🌶️"],
    ["GRAIN", "Rolled Oats (1kg)", "Quick breakfast base.", 229, "🥣"]
  ],
  "Care": [
    ["ORAL CARE", "Herbal Toothpaste (100g)", "Fresh minty finish.", 149, "🪥"],
    ["BATH", "Natural Loofah (Pack of 2)", "Gentle scrub.", 199, "🧽"],
    ["BATH", "Neem Soap Bar", "Everyday cleansing.", 99, "🧼"],
    ["HAND CARE", "Liquid Hand Wash (500ml)", "Mild on skin.", 179, "🫧"],
    ["SKIN", "Coconut Body Oil (200ml)", "Cold pressed.", 249, "🥥"],
    ["KIT", "Cotton Travel Pouch", "Holds your daily kit.", 299, "👝"]
  ],
  "Study & Work": [
    ["STATIONERY", "Highlighter Set (5 Colours)", "Soft shades.", 199, "🖍️"],
    ["STATIONERY", "Sticky Notes Pack", "Four pad sizes.", 129, "🗒️"],
    ["STATIONERY", "Mechanical Pencil Set", "With spare leads.", 179, "✏️"],
    ["DESK", "Wooden Desk Organiser", "Keeps pens tidy.", 549, "🗃️"],
    ["STATIONERY", "Steel Ruler and Scissors", "Basic cutting kit.", 149, "📏"],
    ["NOTEBOOK", "Weekly Planner Pad", "Undated, 52 sheets.", 249, "🗓️"]
  ],
  "Healthy Bites": [
    ["SNACK", "Trail Mix (200g)", "Nuts, seeds and raisins.", 299, "🥜"],
    ["SNACK", "Baked Ragi Chips (100g)", "Crisp and light.", 99, "🍘"],
    ["BAR", "Oat and Date Bars (Pack of 6)", "No-bake style.", 349, "🍫"],
    ["SEEDS", "Roasted Pumpkin Seeds (150g)", "Lightly salted.", 219, "🎃"],
    ["FRUIT", "Dried Mango Slices (150g)", "Chewy and tangy.", 249, "🥭"],
    ["SNACK", "Roasted Chana (200g)", "Classic crunchy bite.", 89, "🫘"]
  ],
};

Object.entries(EXTRA_ROWS).forEach(([name, rows]) => {
  ZIGZOO_STORE.categories[name].items.push(
    ...rows.map(([badge, title, desc, price, emoji]) => ({ badge, title, desc, price, img: emojiArt(emoji) }))
  );
});

// ============================================================================
//  TWO MORE ROWS PER SECTION (SAMPLE products and prices)
//  Format: badge|title|description|price in INR|emoji
// ============================================================================
const MORE_ROWS = {
"Electronics": `AUDIO|Bookshelf Speaker Pair|Wood-finish stereo speakers.|4999|🔈
CAMERA|Instant Print Camera|Prints in under a minute.|5999|📸
GAMING|Retro Handheld Console|Pocket-size classic play.|3299|🕹️
POWER|Surge Protector Strip|Six sockets with a master switch.|799|🔌
STORAGE|128GB Memory Card|For cameras and drones.|899|💳
DISPLAY|Digital Photo Frame|Slideshow for family photos.|3999|🖼️`,
"Mobiles": `AUDIO|Wired Earphones with Mic|Reliable call quality.|349|🎧
POWER|20000mAh Power Bank|Two full days of top-ups.|1699|🔋
ACCESSORY|Phone Ring Grip|One-hand comfort.|149|💍
CASE|Waterproof Phone Pouch|For monsoon commutes.|249|💧
STYLUS|Capacitive Stylus Pen|Smooth note taking.|599|🖊️
CARE|Screen Cleaning Kit|Spray and microfibre cloth.|199|🧽`,
"Laptops": `COOLING|Laptop Cooling Pad|Quiet twin fans.|999|❄️
STAND|Foldable Aluminium Riser|Raises the screen to eye level.|1199|📐
AUDIO|USB Desk Microphone|Clear voice for meetings.|2799|🎙️
NETWORK|Dual-Band Wi-Fi Adapter|Plug-and-play USB.|899|📶
INPUT|Large Desk Mat|Stitched edges, 800 x 300 mm.|499|🟫
SECURITY|Laptop Cable Lock|Keyed steel cable.|699|🔒`,
"Utilities": `HOME|Cotton Storage Baskets (Set of 3)|Foldable shelf bins.|599|🧺
KITCHEN|Stainless Lunch Box|Three leak-resistant tiers.|749|🍱
HOME|Extension Cord (5m)|Heavy-duty cable.|449|🪢
CLEANING|Microfibre Mop Set|With two spare heads.|899|🧹
GARDEN|Watering Can (2L)|Long narrow spout.|299|🚿
TOOLS|Digital Measuring Tape|Backlit readout.|1099|📏`,
"Fashion": `APPAREL|Slim Fit Denim Jeans|Mid-rise stretch denim.|1599|👖
APPAREL|Linen Casual Shirt|Breathable summer weave.|1199|👔
FOOTWEAR|Cushioned Flip-Flops|Soft everyday sole.|349|🩴
ACCESSORY|Leather-Look Wallet|Six card slots.|499|👛
ACCESSORY|Analog Wrist Watch|Minimal dial.|1799|⌚
APPAREL|Printed Cotton Scarf|Light and versatile.|449|🧣`,
"Beauty": `HAIR|Conditioner (200ml)|Smooths and detangles.|299|🧴
SKIN|Rose Water Mist (100ml)|Refreshing toner.|149|🌹
NAILS|Nail Care Kit|Clipper, file and buffer.|249|💅
HAIR|Compact Hair Dryer|Two heat settings.|1099|💨
SKIN|Clay Face Mask (100g)|Weekly deep cleanse.|349|🏺
SKIN|Hand Cream (75ml)|Non-greasy.|199|🤲`,
"Books": `POETRY|Poetry Anthology (Sample)|Placeholder poetry title.|299|📜
HISTORY|History Companion (Sample)|Placeholder history title.|499|🏛️
TRAVEL|Travel Journal|Pockets for tickets and maps.|379|🧭
KIDS|Activity Book (Sample)|Puzzles and colouring.|199|🧩
STATIONERY|Wooden Book Stand|Adjustable reading angle.|599|📖
STATIONERY|Page Flags (200 pcs)|Colour-coded notes.|99|🚩`,
"Furniture": `STORAGE|Wall Shelf Set (3 pcs)|Floating wooden shelves.|899|🪵
SEATING|Folding Chair|Easy to stack away.|1399|🪑
STORAGE|Shoe Rack (4 Tier)|Holds about twelve pairs.|1099|👞
DECOR|Arc Floor Lamp|Warm ambient light.|2499|🛋️
ENTRY|Coat Hook Rail|Five sturdy hooks.|449|🧥
DECOR|Woven Floor Rug|Washable cotton.|1599|🧶`,
"Pantry": `COFFEE|Cold Brew Bags (Pack of 8)|Steep overnight.|399|🧊
NUTS|Roasted Pistachios (150g)|Salted in shell.|449|🥜
SWEET|Palm Jaggery (500g)|Unrefined sweetener.|199|🟤
SPICE|Turmeric Powder (200g)|Deep colour and aroma.|129|🟡
OIL|Cold-Pressed Groundnut Oil (1L)|Traditional method.|349|🫙
GRAIN|Foxtail Millet (1kg)|Wholesome staple.|179|🌾`,
"Care": `ORAL CARE|Dental Floss (50m)|Mint waxed.|129|🦷
BATH|Bath Salt Jar (250g)|Relaxing soak.|299|🛁
HAIR|Shampoo Bar|Plastic-free wash.|249|🧼
SKIN|Reusable Cotton Pads (10)|Washable rounds.|199|⚪
FEET|Pumice Stone|Gentle exfoliation.|99|🪨
BATH|Organic Cotton Towel|Large and absorbent.|499|🧖`,
"Study & Work": `STATIONERY|Gel Pens (Pack of 10)|Smooth 0.5 mm tips.|199|🖋️
DESK|LED Desk Lamp|Three brightness levels.|899|💡
FILING|Document Folder Set|Five A4 folders.|249|📁
STATIONERY|Geometry Box|Compass, protractor and more.|179|📐
DESK|Desk Whiteboard|With marker and eraser.|449|📋
DESK|Binder Clips (Assorted)|Tin of forty.|149|🖇️`,
"Healthy Bites": `SNACK|Roasted Quinoa Puffs (80g)|Light crunch.|149|🍿
SWEET|Fig and Nut Bites (200g)|No added sugar.|379|🍬
DRINK|Hibiscus Infusion (20 bags)|Caffeine free.|229|🌺
SNACK|Banana Chips (150g)|Coconut oil fried.|139|🍌
SPREAD|Peanut Butter (350g)|Unsweetened.|269|🥜
SEEDS|Seed Mix (200g)|Flax, chia and sunflower.|259|🌻`
};
Object.entries(MORE_ROWS).forEach(([name, block]) => {
  ZIGZOO_STORE.categories[name].items.push(
    ...block.split("\n").map((line) => {
      const [badge, title, desc, price, emoji] = line.split("|");
      return { badge, title, desc, price: Number(price), img: emojiArt(emoji) };
    })
  );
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
