// STOREFRONT + ZERO-BACKEND WEBRTC P2P CO-SHOPPING ENGINE
// GLOBAL BUTTON CLICK SOUND
// One delegated capture listener plays the click sound for every button press on
// the site, including buttons other scripts create later. The file is looked up in
// the usual places, volume is fixed at 20%, the ON/OFF choice is remembered in
// localStorage, and a blocked or missing audio file can never break the click.
(function () {
  "use strict";

  const STORAGE_KEY = "zigzoo-sound";
  // First entry is the documented location; the rest keep the sound working when
  // the file sits next to index.html or one folder up.
  const SOUND_CANDIDATES = [
    "assets/sounds/button-click.mp3",
    "assets/button-click.mp3",
    "sounds/button-click.mp3",
    "button-click.mp3"
  ];
  const VOLUME = 0.2;
  const POOL_SIZE = 3;
  const MIN_GAP_MS = 40;
  const BUTTON_SELECTOR =
    'button, [role="button"], input[type="button"], input[type="submit"], input[type="reset"]';

  let enabled = readPreference();
  let pool = [];
  let poolIndex = 0;
  let srcIndex = 0;
  let probe = null;
  let audioBroken = false;
  let warned = false;
  let lastPlayAt = 0;

  function readPreference() {
    try {
      return localStorage.getItem(STORAGE_KEY) !== "off";
    } catch (_) {
      return true; // storage blocked: sound stays on for this visit
    }
  }

  function savePreference() {
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
    } catch (_) {
      // storage blocked or full: the choice simply lasts for this visit
    }
  }

  function warnOnce(message, detail) {
    if (warned) return;
    warned = true;
    console.warn("[zigzoo-sound] " + message, detail === undefined ? "" : detail);
  }

  function createAudio(src) {
    const audio = new Audio();
    audio.preload = "auto";
    audio.volume = VOLUME;
    audio.src = src;
    return audio;
  }

  // Find which candidate path really exists, one request per candidate.
  function startProbe() {
    if (!enabled || audioBroken || pool.length || probe) return;
    const audio = createAudio(SOUND_CANDIDATES[srcIndex]);
    probe = audio;
    // loadedmetadata is enough to prove the path resolves; some browsers pause
    // after metadata until playback is actually requested.
    audio.addEventListener("loadedmetadata", onProbeReady, { once: true });
    audio.addEventListener("loadeddata", onProbeReady, { once: true });
    audio.addEventListener("canplay", onProbeReady, { once: true });
    audio.addEventListener("error", onProbeFailed, { once: true });
  }

  function onProbeReady() {
    if (!probe) return;
    const ready = probe;
    probe = null;
    pool = [ready];
    for (let i = 1; i < POOL_SIZE; i += 1) {
      pool.push(createAudio(SOUND_CANDIDATES[srcIndex]));
    }
    syncToggle();
  }

  function onProbeFailed() {
    if (!probe) return;
    probe = null;
    srcIndex += 1;
    if (srcIndex < SOUND_CANDIDATES.length) {
      startProbe();
      return;
    }
    // Nothing to play anywhere: stay quiet instead of retrying on every click.
    audioBroken = true;
    pool = [];
    warnOnce("click sound not found. Looked for: " + SOUND_CANDIDATES.join(", "));
    syncToggle();
  }

  function playElement(audio) {
    try {
      if (audio.readyState >= 1) audio.currentTime = 0; // restart, never queue up
      const played = audio.play();
      if (played && typeof played.catch === "function") {
        played.catch((err) => warnOnce("playback blocked", err && err.name));
      }
    } catch (err) {
      warnOnce("playback failed", err && err.message);
    }
  }

  function play() {
    if (!enabled || audioBroken) return;
    if (!pool.length) {
      startProbe();
      // The probe starts playing as soon as its data arrives, so the very first
      // click is heard instead of being swallowed while the file loads.
      if (probe) playElement(probe);
      return;
    }

    const audio = pool[poolIndex];
    poolIndex = (poolIndex + 1) % pool.length;
    playElement(audio);
  }

  function isButton(target) {
    if (!target || typeof target.closest !== "function") return null;
    return target.closest(BUTTON_SELECTOR);
  }

  function handleClick(event) {
    if (!enabled || audioBroken) return;
    if (event.__zigzooSoundPlayed) return; // the same click reaching us twice
    event.__zigzooSoundPlayed = true;

    const button = isButton(event.target);
    if (!button) return;
    if (button.disabled || button.getAttribute("aria-disabled") === "true") return;

    const now = performance.now();
    if (now - lastPlayAt < MIN_GAP_MS) return; // one sound per click, never a double
    lastPlayAt = now;
    play();
  }

  function syncToggle() {
    const toggle = document.getElementById("soundToggleBtn");
    if (!toggle) return;
    const state = enabled ? "ON" : "OFF";
    toggle.setAttribute("aria-pressed", enabled ? "true" : "false");
    toggle.setAttribute("title", "Button sound: " + state + (audioBroken ? " (file not found)" : ""));
    toggle.classList.toggle("is-sound-off", !enabled);
    const icon = toggle.querySelector("i");
    if (icon) {
      icon.className = enabled ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark";
    }
  }

  function setEnabled(next) {
    const changed = enabled !== !!next;
    enabled = !!next;
    if (changed) savePreference();
    syncToggle();
    if (enabled) play(); // audible confirmation when switching back on
  }

  function initToggle() {
    const toggle = document.getElementById("soundToggleBtn");
    if (toggle && toggle.dataset.soundBound !== "1") {
      toggle.dataset.soundBound = "1";
      toggle.addEventListener("click", () => setEnabled(!enabled));
    }
    syncToggle();
  }

  // Delegation: covers static, modal, cart and dynamically rendered buttons alike.
  document.addEventListener("click", handleClick, { capture: true, passive: true });

  // Resolve the file on the first gesture so the first click is not delayed.
  document.addEventListener("pointerdown", startProbe, {
    capture: true,
    passive: true,
    once: true
  });
  document.addEventListener("keydown", startProbe, { capture: true, once: true });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initToggle, { once: true });
  } else {
    initToggle();
  }

  window.zigzooSound = {
    play,
    setEnabled,
    isEnabled: () => enabled,
    get source() {
      return pool.length ? SOUND_CANDIDATES[srcIndex] : null;
    },
    get volume() {
      return VOLUME;
    }
  };
})();

window.addEventListener("DOMContentLoaded", () => {
  // 0. Safety helpers
  // Storage can be blocked, full or corrupted; none of that may stop the page.
  function loadJSON(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch (_) {
      return fallback;
    }
  }
  function store(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {}
  }
  function load(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  const escapeHTML = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
    );
  const cleanText = (value, max) => (typeof value === "string" ? value.slice(0, max) : "");
  const clampNumber = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));

  // Product images may only come from this store's own catalogue.
  const KNOWN_IMAGES = new Set();
  (function collect(node) {
    if (!node || typeof node !== "object") return;
    [node.img, node.cover].forEach((url) => url && KNOWN_IMAGES.add(url));
    Object.values(node).forEach(collect);
  })(ZIGZOO_STORE);

  // Everything from a friend or from storage goes through here before use.
  function cleanItem(raw) {
    if (!raw || typeof raw !== "object") return null;
    const title = cleanText(raw.title, 160);
    if (!title) return null;
    return {
      title,
      desc: cleanText(raw.desc, 400),
      category: cleanText(raw.category || raw.badge, 60),
      rating: cleanText(raw.rating, 12),
      price: clampNumber(raw.price, 0, 1e8),
      oldPrice: clampNumber(raw.oldPrice, 0, 1e8) || undefined,
      img: KNOWN_IMAGES.has(raw.img) ? raw.img : "",
      emoji: cleanText(raw.emoji, 8),
      addedBy: raw.addedBy === "Friend" ? "Friend" : "You",
      qty: Math.floor(clampNumber(raw.qty, 1, 99))
    };
  }
  const cleanBag = (list) =>
    Array.isArray(list) ? list.slice(0, 100).map(cleanItem).filter(Boolean) : [];

  // Temporary button label that survives double clicks.
  const busyButtons = new WeakSet();
  function flashBtn(btn, text = "ADDED ✓", ms = 850, icon = "") {
    if (!btn || busyButtons.has(btn)) return;
    busyButtons.add(btn);
    const original = btn.innerHTML;
    btn.textContent = text;
    if (icon) btn.insertAdjacentHTML("afterbegin", `<i class="${icon}"></i> `);
    setTimeout(() => {
      btn.innerHTML = original;
      // The currency may have changed while the label was swapped out.
      btn.querySelectorAll("[data-base-inr]").forEach((el) => {
        el.textContent = formatPrice(Number(el.dataset.baseInr));
      });
      busyButtons.delete(btn);
    }, ms);
  }

  const FREE_SHIPPING_INR = 999;

  // 1. Currency State & Formatter
  const savedProfile = loadJSON("zigzoo-profile", {});
  let activeCurrency = savedProfile.currency || "INR";

  const currencyConfig = {
    INR: { symbol: "₹", rate: 1, decimals: 0 },
    USD: { symbol: "$", rate: 1 / 93.15, decimals: 2 },
    EUR: { symbol: "€", rate: 1 / 100.58, decimals: 2 }
  };

  function formatPrice(inrAmount, code = activeCurrency) {
    const cfg = currencyConfig[code] || currencyConfig.INR;
    const val = inrAmount * cfg.rate;
    if (cfg.decimals === 0) {
      return cfg.symbol + Math.round(val).toLocaleString("en-IN");
    }
    return (
      cfg.symbol +
      val.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  }

  // 2. Render Store Sections from ZIGZOO_STORE
  let activeBookIndex = 0;

  function updateBookshelfReader(idx) {
    const book = ZIGZOO_STORE.bookshelf[idx];
    if (!book) return;
    activeBookIndex = idx;

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setTxt("bookGenre", book.genre);
    setTxt("bookSpecs", book.specs);
    setTxt("bookAuthor", book.author);
    setTxt("bookTitle", book.title);
    setTxt("bookSynopsis", book.synopsis);
    setTxt("bookQuote", book.quote);

    const bookPriceEl = document.getElementById("bookPrice");
    if (bookPriceEl) {
      bookPriceEl.dataset.baseInr = book.price;
      bookPriceEl.textContent = formatPrice(book.price);
    }
    const coverImg = document.getElementById("bookCoverImg");
    if (coverImg) coverImg.src = book.cover;
  }

  function renderStoreSections() {
    const h = ZIGZOO_STORE.hero;
    const heroImg = document.querySelector(".hero-right-card img");
    const heroTitle = document.querySelector(".hero-product-title");
    const heroPrice = document.querySelector(".hero-product-price");
    if (heroImg) heroImg.src = h.img;
    if (heroTitle) heroTitle.textContent = h.title;
    if (heroPrice) {
      heroPrice.dataset.baseInr = h.price;
      heroPrice.textContent = formatPrice(h.price);
    }

    const dealsTrack = document.getElementById("dealsTrack");
    if (dealsTrack) {
      dealsTrack.innerHTML = ZIGZOO_STORE.topDeals
        .map(
          (item, i) => `
          <article class="deal-card" data-source="topDeals" data-index="${i}">
            <div class="card-img-box" style="background: ${item.bg || "#FFFFFF"};">
              ${item.discount ? `<span class="badge red">${item.discount}</span>` : ""}
              <img src="${item.img}" alt="${item.title}">
            </div>
            <div class="card-meta">
              <span>DEAL // 0${i + 1}</span>
              <span>${item.rating || "★ 4.8"}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="card-footer">
              <div class="price">
                <span class="dyn-price" data-base-inr="${item.price}">${formatPrice(item.price)}</span>
                ${item.oldPrice ? `<del class="dyn-price" data-base-inr="${item.oldPrice}">${formatPrice(item.oldPrice)}</del>` : ""}
              </div>
              <button type="button" class="bag-btn">+ BAG</button>
            </div>
          </article>
        `
        )
        .join("");
    }

    const spotlightsGrid = document.querySelector(".spotlights-grid");
    if (spotlightsGrid) {
      const { tall, rightTop, rightBottom } = ZIGZOO_STORE.spotlights;
      spotlightsGrid.innerHTML = `
        <article class="spotlight-card card-tall card-blue" data-source="spotlights" data-key="tall">
          <div class="card-top-meta">
            <span class="meta-badge badge-white">${tall.badge}</span>
            <span class="meta-location">${tall.location}</span>
          </div>
          <h3 class="card-title">${tall.title}</h3>
          <p class="card-desc">${tall.desc}</p>
          <div class="spotlight-img-box tall-img-box">
            <img src="${tall.img}" alt="${tall.title}" />
          </div>
          <div class="spotlight-footer">
            <span class="card-price">${tall.pricePrefix || ""}<span class="dyn-price" data-base-inr="${tall.price}">${formatPrice(tall.price)}</span></span>
            <button type="button" class="card-btn btn-white">${tall.btnText}</button>
          </div>
        </article>

        <div class="spotlights-right-stack">
          <article class="spotlight-card card-horizontal card-white" data-source="spotlights" data-key="rightTop">
            <div class="spotlight-img-box side-img-box">
              <img src="${rightTop.img}" alt="${rightTop.title}" />
            </div>
            <div class="card-content">
              <div class="card-top-meta">
                <span class="meta-badge badge-yellow">${rightTop.badge}</span>
              </div>
              <h3 class="card-title">${rightTop.title}</h3>
              <p class="card-desc">${rightTop.desc}</p>
              <div class="spotlight-footer">
                <span class="card-price dyn-price" data-base-inr="${rightTop.price}">${formatPrice(rightTop.price)}</span>
                <button type="button" class="card-btn btn-mint">${rightTop.btnText}</button>
              </div>
            </div>
          </article>

          <article class="spotlight-card card-horizontal card-peach" data-source="spotlights" data-key="rightBottom">
            <div class="spotlight-img-box side-img-box">
              <img src="${rightBottom.img}" alt="${rightBottom.title}" />
            </div>
            <div class="card-content">
              <div class="card-top-meta">
                <span class="meta-badge badge-yellow">${rightBottom.badge}</span>
              </div>
              <h3 class="card-title">${rightBottom.title}</h3>
              <p class="card-desc">${rightBottom.desc}</p>
              <div class="spotlight-footer">
                <span class="card-price dyn-price" data-base-inr="${rightBottom.price}">${formatPrice(rightBottom.price)}</span>
                <button type="button" class="card-btn btn-yellow">${rightBottom.btnText}</button>
              </div>
            </div>
          </article>
        </div>
      `;
    }

    const winterCta = document.querySelector(".winter-cta-btn");
    if (winterCta) {
      winterCta.innerHTML = `GRAB WINTER BOX &mdash; <span class="dyn-price" data-base-inr="${ZIGZOO_STORE.winterSale.bundlePrice}">${formatPrice(ZIGZOO_STORE.winterSale.bundlePrice)}</span>`;
    }
    const winterGrid = document.querySelector(".winter-grid");
    if (winterGrid) {
      winterGrid.innerHTML = ZIGZOO_STORE.winterSale.items
        .map(
          (item, i) => `
          <article class="winter-card" data-source="winterSale" data-index="${i}">
            <div class="winter-card-top">
              <span class="winter-item-emoji">${item.emoji}</span>
              <span class="winter-price-tag dyn-price" data-base-inr="${item.price}">${formatPrice(item.price)}</span>
            </div>
            <h3 class="winter-item-title">${item.title}</h3>
            <p class="winter-item-sub">${item.sub}</p>
            <button type="button" class="winter-add-btn">+ ADD TO BAG</button>
          </article>
        `
        )
        .join("");
    }

    const catalogGrid = document.querySelector(".catalog-grid");
    if (catalogGrid) {
      catalogGrid.innerHTML = ZIGZOO_STORE.gamersZone
        .map(
          (item, i) => `
          <article class="catalog-card" data-source="gamersZone" data-index="${i}">
            <div class="catalog-img-wrap">
              <span class="catalog-cat-badge">${item.category}</span>
              ${item.img ? `<img src="${item.img}" alt="${item.title}" />` : ""}
            </div>
            <h3 class="catalog-card-title">${item.title}</h3>
            <p class="catalog-card-desc">${item.desc}</p>
            ${sizeCheck(item)}
            <div class="catalog-card-footer">
              <span class="catalog-price dyn-price" data-base-inr="${item.price}">${formatPrice(item.price)}</span>
              <button type="button" class="catalog-bag-btn">+ BAG</button>
            </div>
          </article>
        `
        )
        .join("");
    }

    updateBookshelfReader(0);
  }

  function sizeCheck(item) {
    if (!item.w) return "";
    const cm = (mm) => +(mm / 10).toFixed(2);
    return `<p class="ts-dims">${item.w} × ${item.h} × ${item.d} mm<br>${cm(item.w)} × ${cm(item.h)} × ${cm(item.d)} cm (W × H × D)</p>
      <button type="button" class="size-btn" data-ar="${item.key}">📐 Check Real Size (1:1 AR)</button>`;
  }

  document.addEventListener("ar:add", (e) => addToBag(e.detail, "You"));

  renderStoreSections();

  // 3. Ultra-Smooth GSAP Scroll-Scrubbed Hero Video
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    const video = document.getElementById("scrollVideo");
    const heroFrame = document.querySelector(".hero-frame");

    if (video && heroFrame) {
      const videoState = { time: 0 };
      let scrollTriggerInstance = null;
      let isDecoderUnlocked = false;

      function unlockVideoDecoder() {
        if (isDecoderUnlocked) return;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              video.pause();
              isDecoderUnlocked = true;
            })
            .catch(() => {});
        }
      }

      function initHeroVideoScroll() {
        if (scrollTriggerInstance) return;
        const duration = video.duration && isFinite(video.duration) ? video.duration : 10;
        const maxTime = Math.max(0.1, duration - 0.04);

        video.pause();
        video.currentTime = 0;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroFrame,
            start: () => {
              const header = document.querySelector(".top-sticky-header");
              return `top ${header ? header.offsetHeight + 16 : 155}px`;
            },
            end: () => (window.innerWidth <= 760 ? "+=1800" : "+=4200"),
            pin: true,
            pinSpacing: true,
            scrub: 1.4,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });

        tl.to(videoState, {
          time: maxTime,
          ease: "none",
          onUpdate: () => {
            if (!video.seeking && video.readyState >= 2) {
              const diff = Math.abs(video.currentTime - videoState.time);
              if (diff > 0.008) {
                video.currentTime = videoState.time;
              }
            }
          }
        });

        scrollTriggerInstance = tl.scrollTrigger;
        ScrollTrigger.refresh();
      }

      if (video.readyState >= 1) initHeroVideoScroll();
      else video.addEventListener("loadedmetadata", initHeroVideoScroll, { once: true });

      unlockVideoDecoder();
      ["pointerdown", "touchstart", "wheel"].forEach((evt) => {
        window.addEventListener(evt, unlockVideoDecoder, { once: true, passive: true });
      });
    }
  }

  // 4. Top Deals Carousel Controls
  const dealsTrack = document.getElementById("dealsTrack");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  if (dealsTrack && prevBtn && nextBtn) {
    nextBtn.addEventListener("click", () => dealsTrack.scrollBy({ left: 288, behavior: "smooth" }));
    prevBtn.addEventListener("click", () =>
      dealsTrack.scrollBy({ left: -288, behavior: "smooth" })
    );
  }

  // 5. Bookshelf Spine Clicks
  document.querySelectorAll(".book-spine").forEach((spine) => {
    spine.addEventListener("click", () => {
      document.querySelectorAll(".book-spine").forEach((s) => s.classList.remove("active"));
      spine.classList.add("active");
      updateBookshelfReader(Number(spine.dataset.index));
    });
  });

  // 6. Zero-Lag GPU Custom Cursor
  const cursor = document.getElementById("zigzooCursor");
  if (cursor) {
    // Hide the system cursor only once the replacement is running.
    document.documentElement.classList.add("custom-cursor");
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;

    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!cursor.classList.contains("visible")) cursor.classList.add("visible");
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => cursor.classList.remove("visible"));
    window.addEventListener("mousedown", () => cursor.classList.add("is-clicking"));
    window.addEventListener("mouseup", () => cursor.classList.remove("is-clicking"));

    const interactiveSelectors =
      "a, button, input, .book-spine, .book-cover-frame, .spotlight-card, .catalog-card, .essential-card, .deal-card, .hero-right-card, .inspect-img-stage, .swatch-btn, .ed-pill";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelectors)) cursor.classList.add("is-hovering");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelectors)) cursor.classList.remove("is-hovering");
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.45;
      cursorY += (mouseY - cursorY) * 0.45;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }

  // 7. Category SPA Switcher & Live Global Search
  const homeView = document.getElementById("homeView");
  const categoryView = document.getElementById("categoryView");
  const catButtons = document.querySelectorAll(".categories button");
  let currentActiveCategory = "Home";

  function switchCategory(categoryName, broadcastSync = true) {
    const isHome = String(categoryName).toLowerCase() === "home";
    if (!isHome && !Object.hasOwn(ZIGZOO_STORE.categories, categoryName)) return;
    currentActiveCategory = categoryName;
    catButtons.forEach((btn) => {
      const label = btn.dataset.category || btn.textContent.trim();
      btn.classList.toggle("active", label.toLowerCase() === categoryName.toLowerCase());
    });

    window.scrollTo({ top: 0, behavior: "instant" });

    if (broadcastSync) {
      broadcastP2P({ type: "CATEGORY_SYNC", category: categoryName });
    }

    if (categoryName.toLowerCase() === "home") {
      categoryView.hidden = true;
      homeView.hidden = false;
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
      return;
    }

    const data = ZIGZOO_STORE.categories[categoryName];

    document.getElementById("catViewTag").textContent =
      `DEPARTMENT // ${categoryName.toUpperCase()}`;
    document.getElementById("catViewTitle").textContent = data.title;
    document.getElementById("catViewDesc").textContent = data.desc;

    const grid = document.getElementById("categoryProductsGrid");
    grid.innerHTML = data.items
      .map(
        (item, i) => `
        <article class="catalog-card" data-source="categories" data-cat="${categoryName}" data-index="${i}">
          <div class="catalog-img-wrap">
            <span class="catalog-cat-badge">${item.badge}</span>
            ${item.img ? `<img src="${item.img}" alt="${item.title}" />` : ""}
          </div>
          <h3 class="catalog-card-title">${item.title}</h3>
          <p class="catalog-card-desc">${item.desc}</p>
          ${sizeCheck(item)}
          <div class="catalog-card-footer">
            <span class="catalog-price dyn-price" data-base-inr="${item.price}">${formatPrice(item.price)}</span>
            <button type="button" class="catalog-bag-btn">+ BAG</button>
          </div>
        </article>
      `
      )
      .join("");

    homeView.hidden = true;
    categoryView.hidden = false;
  }

  catButtons.forEach((btn) => {
    btn.addEventListener("click", () =>
      switchCategory(btn.dataset.category || btn.textContent.trim(), true)
    );
  });

  const backBtn = document.getElementById("backToHomeBtn");
  const logoHomeBtn = document.getElementById("logoHomeBtn");
  if (backBtn) backBtn.addEventListener("click", () => switchCategory("Home", true));
  if (logoHomeBtn) {
    logoHomeBtn.addEventListener("click", () => switchCategory("Home", true));
    logoHomeBtn.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      switchCategory("Home", true);
    });
  }

  document.querySelectorAll(".essential-card[data-jump-cat]").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      switchCategory(card.dataset.jumpCat, true);
    });
  });

  // Global Search Bar Functionality
  const searchInput = document.getElementById("globalSearchInput");
  const searchBtn = document.getElementById("globalSearchBtn");

  function runGlobalSearch() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    if (!q) {
      switchCategory("Home", true);
      return;
    }

    const allItems = [
      { ...ZIGZOO_STORE.hero, badge: "HERO", source: "hero" },
      ...ZIGZOO_STORE.topDeals.map((x, idx) => ({
        ...x,
        badge: "TOP DEAL",
        source: "topDeals",
        index: idx
      })),
      ...ZIGZOO_STORE.gamersZone.map((x, idx) => ({
        ...x,
        badge: x.category,
        source: "gamersZone",
        index: idx
      })),
      ...ZIGZOO_STORE.bookshelf.map((b, idx) => ({
        title: b.title,
        desc: `${b.author} — ${b.synopsis}`,
        price: b.price,
        img: b.cover,
        badge: "BOOK",
        source: "bookshelf",
        index: idx
      }))
    ];
    Object.values(ZIGZOO_STORE.categories)
      .flatMap((section) => section.items)
      .forEach((item) => {
        if (!allItems.some((other) => other.title === item.title)) allItems.push(item);
      });

    const matches = allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.desc && item.desc.toLowerCase().includes(q)) ||
        (item.badge && item.badge.toLowerCase().includes(q))
    );

    catButtons.forEach((b) => b.classList.remove("active"));
    document.getElementById("catViewTag").textContent = `SEARCH RESULTS // "${q.toUpperCase()}"`;
    document.getElementById("catViewTitle").textContent =
      `${matches.length} OBJECT${matches.length === 1 ? "" : "S"} FOUND`;
    document.getElementById("catViewDesc").textContent = matches.length
      ? "Click any result to inspect specs, sync variants with a friend, or add to your shared bag."
      : "No matching products found. Try searching 'Sony', 'RTX', 'Canon', 'Atomic', or 'iPhone'.";

    const grid = document.getElementById("categoryProductsGrid");
    grid.innerHTML = matches
      .map(
        (item, i) => `
        <article class="catalog-card" data-search-idx="${i}">
          <div class="catalog-img-wrap">
            <span class="catalog-cat-badge">${item.badge}</span>
            ${item.img ? `<img src="${item.img}" alt="${item.title}" />` : ""}
          </div>
          <h3 class="catalog-card-title">${item.title}</h3>
          <p class="catalog-card-desc">${item.desc}</p>
          ${sizeCheck(item)}
          <div class="catalog-card-footer">
            <span class="catalog-price dyn-price" data-base-inr="${item.price}">${formatPrice(item.price)}</span>
            <button type="button" class="catalog-bag-btn search-add-btn" data-search-idx="${i}">+ BAG</button>
          </div>
        </article>
      `
      )
      .join("");

    window._lastSearchMatches = matches;
    homeView.hidden = true;
    categoryView.hidden = false;
  }

  if (searchBtn) searchBtn.addEventListener("click", runGlobalSearch);
  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runGlobalSearch();
      }
    });
  }

  // 8. Dark Theme Toggle
  const ThemeBtn = document.getElementById("ThemeBtn");
  if (load("zigzoo-theme") === "dark") document.body.classList.add("dark-theme");
  if (ThemeBtn) {
    ThemeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      store("zigzoo-theme", document.body.classList.contains("dark-theme") ? "dark" : "light");
    });
  }

  // 9. Footer Back to Top & Collector Bulletin Subscribe
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn)
    backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const dispatchForm = document.getElementById("dispatchForm");
  const dispatchInput = document.getElementById("dispatchInput");
  const dispatchBtn = document.getElementById("dispatchBtn");
  if (dispatchForm && dispatchInput && dispatchBtn) {
    dispatchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!dispatchInput.value.trim()) return;
      flashBtn(dispatchBtn, "ON THE LIST ✓", 2500);
      dispatchBtn.style.backgroundColor = "#A7F3D0";
      dispatchInput.value = "";
      setTimeout(() => {
        dispatchBtn.style.backgroundColor = "";
      }, 2500);
    });
  }

  // 10. ZERO-BACKEND WEBRTC P2P CO-SHOPPING & ACCURATE FRIEND TRACKING
  const p2pBackdrop = document.getElementById("p2pBackdrop");
  const openP2pBtn = document.getElementById("openP2pBtn");
  const p2pCloseBtn = document.getElementById("p2pCloseBtn");
  const p2pNavDot = document.getElementById("p2pNavDot");
  const p2pConnStatus = document.getElementById("p2pConnStatus");
  const p2pPeerLabel = document.getElementById("p2pPeerLabel");
  const p2pRoomUrlInput = document.getElementById("p2pRoomUrlInput");
  const p2pCopyLinkBtn = document.getElementById("p2pCopyLinkBtn");
  const p2pFollowToggleBtn = document.getElementById("p2pFollowToggleBtn");
  const p2pPeerLocationText = document.getElementById("p2pPeerLocationText");
  const p2pPeerScrollText = document.getElementById("p2pPeerScrollText");
  const p2pPeerCursor = document.getElementById("p2pPeerCursor");
  const p2pPeerCursorName = document.getElementById("p2pPeerCursorName");
  const p2pReactionStage = document.getElementById("p2pReactionStage");
  const p2pChatMessages = document.getElementById("p2pChatMessages");
  const p2pChatForm = document.getElementById("p2pChatForm");
  const p2pChatInput = document.getElementById("p2pChatInput");
  const p2pVsGrid = document.getElementById("p2pVsGrid");
  const p2pConsensusBanner = document.getElementById("p2pConsensusBanner");
  const consensusWinnerName = document.getElementById("consensusWinnerName");
  const consensusAddWinnerBtn = document.getElementById("consensusAddWinnerBtn");

  let peer = null;
  let localChannel = null;
  let dataConn = null;
  let followMode = false;
  let peerCursorTarget = { x: 55, y: 42 };
  let peerCursorCurrent = { x: 55, y: 42 };

  let vsPair = [ZIGZOO_STORE.topDeals[0], ZIGZOO_STORE.topDeals[1]];
  let vsVotes = { you: null, friend: null };

  function openP2pDrawer() {
    if (!p2pBackdrop) return;
    renderVersusArena();
    p2pBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeP2pDrawer() {
    if (!p2pBackdrop) return;
    p2pBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (openP2pBtn) openP2pBtn.addEventListener("click", openP2pDrawer);
  if (p2pCloseBtn) p2pCloseBtn.addEventListener("click", closeP2pDrawer);
  if (p2pBackdrop) {
    p2pBackdrop.addEventListener("click", (e) => {
      if (e.target === p2pBackdrop) closeP2pDrawer();
    });
  }

  // Each message carries an id, so one that arrives over both WebRTC and
  // BroadcastChannel is only handled once.
  const seenMessages = new Set();
  let muteScrollUntil = 0;

  function broadcastP2P(payload) {
    const message = { ...payload, id: crypto.getRandomValues(new Uint32Array(2)).join("-") };
    if (dataConn && dataConn.open) dataConn.send(message);
    if (localChannel) {
      try {
        localChannel.postMessage(message);
      } catch (_) {}
    }
  }

  function appendRoomChat(sender, text, isPeer = false) {
    if (!p2pChatMessages) return;
    const div = document.createElement("div");
    div.className = `p2p-chat-msg ${isPeer ? "peer-msg" : ""}`;
    const name = document.createElement("strong");
    name.textContent = `${sender}:`;
    div.append(name, ` ${text}`);
    p2pChatMessages.appendChild(div);
    p2pChatMessages.scrollTop = p2pChatMessages.scrollHeight;
  }

  function triggerEmojiBurst(emoji) {
    if (!p2pReactionStage) return;
    const span = document.createElement("span");
    span.className = "floating-emoji-burst";
    span.textContent = emoji;
    span.style.left = `${20 + Math.random() * 60}%`;
    p2pReactionStage.appendChild(span);
    setTimeout(() => span.remove(), 1850);
  }

  // Smooth Multiplayer Peer Cursor Loop (60fps RAF)
  function updatePeerCursorFrame() {
    if (p2pPeerCursor && !p2pPeerCursor.hidden) {
      peerCursorCurrent.x += (peerCursorTarget.x - peerCursorCurrent.x) * 0.22;
      peerCursorCurrent.y += (peerCursorTarget.y - peerCursorCurrent.y) * 0.22;
      const px = (peerCursorCurrent.x / 100) * window.innerWidth;
      const py = (peerCursorCurrent.y / 100) * window.innerHeight;
      p2pPeerCursor.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    }
    requestAnimationFrame(updatePeerCursorFrame);
  }
  requestAnimationFrame(updatePeerCursorFrame);

  // Broadcast normalized cursor coordinates & hovered product card
  let lastCursorSend = 0;
  window.addEventListener(
    "mousemove",
    (e) => {
      const now = Date.now();
      if (now - lastCursorSend < 40) return;
      lastCursorSend = now;
      const hoveredCard = e.target.closest("[data-source]");
      broadcastP2P({
        type: "CURSOR",
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
        hoverSource: hoveredCard ? hoveredCard.dataset.source : null,
        hoverIndex: hoveredCard
          ? (hoveredCard.dataset.index ?? hoveredCard.dataset.key ?? null)
          : null,
        hoverTitle: hoveredCard ? hoveredCard.querySelector("h3")?.textContent || "" : ""
      });
    },
    { passive: true }
  );

  // Broadcast normalized scroll percentage (works reliably across different screen sizes!)
  let lastScrollSend = 0;
  window.addEventListener(
    "scroll",
    () => {
      const now = Date.now();
      // Don't echo back a scroll that came from following the friend.
      if (now < muteScrollUntil || now - lastScrollSend < 75) return;
      lastScrollSend = now;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      broadcastP2P({
        type: "SCROLL",
        scrollRatio,
        category: currentActiveCategory
      });
    },
    { passive: true }
  );

  // Handle incoming P2P telemetry & actions
  function handleIncomingP2P(msg) {
    if (!msg || typeof msg.type !== "string") return;
    if (typeof msg.id === "string") {
      if (seenMessages.has(msg.id)) return;
      seenMessages.add(msg.id);
      if (seenMessages.size > 500) seenMessages.delete(seenMessages.values().next().value);
    }

    if (msg.type === "CURSOR") {
      if (p2pPeerCursor) p2pPeerCursor.hidden = false;
      peerCursorTarget.x = clampNumber(msg.x, 0, 100);
      peerCursorTarget.y = clampNumber(msg.y, 0, 100);

      const hoverTitle = cleanText(msg.hoverTitle, 22);
      if (p2pPeerLocationText) {
        p2pPeerLocationText.textContent = hoverTitle
          ? `VIEWING: ${hoverTitle}`
          : `TAB: ${currentActiveCategory.toUpperCase()}`;
      }

      document
        .querySelectorAll(".peer-hover-highlight")
        .forEach((el) => el.classList.remove("peer-hover-highlight"));
      if (msg.hoverSource && msg.hoverIndex != null) {
        // Compare attributes instead of building a selector from remote text.
        const target = [...document.querySelectorAll("[data-source]")].find(
          (el) =>
            el.dataset.source === msg.hoverSource &&
            (el.dataset.index ?? el.dataset.key) === String(msg.hoverIndex)
        );
        if (target) target.classList.add("peer-hover-highlight");
      }
    } else if (msg.type === "SCROLL") {
      const ratio = clampNumber(msg.scrollRatio, 0, 1);
      if (p2pPeerScrollText) p2pPeerScrollText.textContent = `SCROLL: ${Math.round(ratio * 100)}%`;
      if (followMode) {
        muteScrollUntil = Date.now() + 900;
        if (typeof msg.category === "string" && msg.category !== currentActiveCategory) {
          switchCategory(msg.category, false);
        }
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: ratio * maxScroll, behavior: "smooth" });
      }
    } else if (msg.type === "CATEGORY_SYNC") {
      const category = cleanText(msg.category, 40) || "Home";
      if (p2pPeerLocationText) p2pPeerLocationText.textContent = `TAB: ${category.toUpperCase()}`;
      if (followMode) {
        muteScrollUntil = Date.now() + 900;
        switchCategory(category, false);
      }
    } else if (msg.type === "CHAT") {
      const text = cleanText(msg.text, 500);
      if (text) appendRoomChat("Friend", text, true);
    } else if (msg.type === "REACTION") {
      if (["🔥", "❤️", "👍", "💸"].includes(msg.emoji)) triggerEmojiBurst(msg.emoji);
    } else if (msg.type === "CART_SYNC") {
      // "You" on the sender's screen is "Friend" on this one.
      const incoming = cleanBag(msg.bag).map((item) => ({
        ...item,
        addedBy: item.addedBy === "You" ? "Friend" : "You"
      }));
      if (msg.merge) {
        // First sync after joining: keep both people's items.
        incoming.forEach((item) => {
          if (!zigzooBag.some((mine) => mine.title === item.title)) zigzooBag.push(item);
        });
        saveAndRenderBag(true);
      } else {
        zigzooBag = incoming;
        saveAndRenderBag(false);
      }
    } else if (msg.type === "VARIANT_SYNC") {
      const swatches = [...document.querySelectorAll("#inspectColorSwatches .swatch-btn")].map(
        (b) => b.dataset.color
      );
      const editions = [...document.querySelectorAll("#inspectEditionPills .ed-pill")].map(
        (b) => b.dataset.edition
      );
      applySyncedVariant(
        swatches.includes(msg.color) ? msg.color : null,
        editions.includes(msg.edition) ? msg.edition : null,
        true
      );
    } else if (msg.type === "VS_PAIR") {
      const pair = Array.isArray(msg.pair)
        ? msg.pair.slice(0, 2).map(cleanItem).filter(Boolean)
        : [];
      if (pair.length !== 2) return;
      vsPair = pair;
      vsVotes = { you: null, friend: null };
      renderVersusArena();
    } else if (msg.type === "VS_VOTE") {
      if (msg.choiceIdx !== 0 && msg.choiceIdx !== 1) return;
      vsVotes.friend = msg.choiceIdx;
      renderVersusArena();
    }
  }

  // Initialize PeerJS Room (with Safe Sandbox Fallback to BroadcastChannel)

  function initPeerJS() {
    const urlParams = new URLSearchParams(window.location.search);
    const joinRoomId = urlParams.get("room");
    const myRoomId =
      "zigzoo-" +
      Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) =>
        b.toString(16).padStart(2, "0")
      ).join("");
    const shareId = joinRoomId || myRoomId;
    const invite = new URL(window.location.href);
    invite.search = new URLSearchParams({ room: shareId }).toString();
    invite.hash = "";
    const inviteUrl = invite.href;

    if (p2pRoomUrlInput) p2pRoomUrlInput.value = inviteUrl;

    // Cross-tab fallback channel (works cleanly in Canvas & same-browser tabs)
    if (typeof BroadcastChannel !== "undefined") {
      localChannel = new BroadcastChannel(`zigzoo-room-${shareId}`);
      localChannel.onmessage = (event) => {
        if (event.data) {
          if (p2pNavDot) p2pNavDot.hidden = false;
          if (!dataConn?.open) {
            if (p2pConnStatus)
              p2pConnStatus.innerHTML = `<span class="p2p-dot"></span> TAB SYNC // ACTIVE`;
            if (p2pPeerLabel) p2pPeerLabel.textContent = "2 TABS IN ROOM";
          }
          handleIncomingP2P(event.data);
        }
      };
    }

    if (typeof Peer === "undefined") return;

    try {
      peer = new Peer(joinRoomId ? undefined : myRoomId, {
        config: { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] },
        debug: 0
      });

      peer.on("open", () => {
        if (joinRoomId) {
          try {
            const conn = peer.connect(joinRoomId, { reliable: true });
            setupDataConnection(conn, false);
          } catch (_) {}
        }
      });

      peer.on("connection", (conn) => {
        // One friend per room: a later visitor cannot take over the session.
        if (dataConn?.open) {
          conn.on("open", () => conn.close());
          return;
        }
        setupDataConnection(conn, true);
      });

      peer.on("error", (err) => {
        // Stay in Local / Demo Mode if the signalling server is unreachable
        if (err?.type === "peer-unavailable" && p2pConnStatus) {
          p2pConnStatus.innerHTML = `<span class="p2p-dot"></span> ROOM NOT FOUND`;
        }
      });
    } catch (_) {
      peer = null;
    }
  }

  function setupDataConnection(conn, isHost) {
    dataConn = conn;
    dataConn.on("open", () => {
      if (p2pNavDot) p2pNavDot.hidden = false;
      if (p2pConnStatus)
        p2pConnStatus.innerHTML = `<span class="p2p-dot"></span> P2P LIVE // CONNECTED`;
      if (p2pPeerLabel) p2pPeerLabel.textContent = "2 SHOPPERS IN ROOM";
      if (p2pPeerLocationText) p2pPeerLocationText.textContent = "FRIEND VIEW: HOME";
      if (p2pPeerCursor) p2pPeerCursor.hidden = false;
      appendRoomChat("System", "Your friend joined the WebRTC Co-Shopping Room!", true);
      // Only the host sends first; otherwise the two bags would simply swap.
      if (isHost) broadcastP2P({ type: "CART_SYNC", bag: zigzooBag, merge: true });
    });

    dataConn.on("data", (data) => {
      handleIncomingP2P(data);
    });

    dataConn.on("close", () => {
      if (p2pNavDot) p2pNavDot.hidden = true;
      if (p2pConnStatus) p2pConnStatus.innerHTML = `<span class="p2p-dot"></span> DISCONNECTED`;
      if (p2pPeerLabel) p2pPeerLabel.textContent = "SOLO SESSION";
      if (p2pPeerCursor) p2pPeerCursor.hidden = true;
    });
  }

  initPeerJS();

  if (p2pCopyLinkBtn && p2pRoomUrlInput) {
    p2pCopyLinkBtn.addEventListener("click", () => {
      const copied = () => flashBtn(p2pCopyLinkBtn, "COPIED!", 1400, "fa-solid fa-check");
      const manual = () => {
        p2pRoomUrlInput.select();
        flashBtn(p2pCopyLinkBtn, "PRESS CTRL+C", 1800);
      };
      if (navigator.clipboard)
        navigator.clipboard.writeText(p2pRoomUrlInput.value).then(copied, manual);
      else manual();
    });
  }

  if (p2pFollowToggleBtn) {
    p2pFollowToggleBtn.addEventListener("click", () => {
      followMode = !followMode;
      p2pFollowToggleBtn.classList.toggle("active", followMode);
      p2pFollowToggleBtn.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> FOLLOW FRIEND: ${followMode ? "ON" : "OFF"}`;
    });
  }

  if (p2pChatForm && p2pChatInput) {
    p2pChatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = p2pChatInput.value.trim();
      if (!text) return;
      appendRoomChat("You", text, false);
      broadcastP2P({ type: "CHAT", sender: "Friend", text });
      p2pChatInput.value = "";
    });
  }

  document.querySelectorAll("#p2pReactionBar .react-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const emoji = btn.dataset.emoji;
      triggerEmojiBurst(emoji);
      broadcastP2P({ type: "REACTION", emoji });
    });
  });

  // 11. SPLIT-SCREEN VERSUS COMPARISON & CONSENSUS WINNER
  function renderVersusArena() {
    if (!p2pVsGrid) return;

    p2pVsGrid.innerHTML = vsPair
      .map((item, idx) => {
        const youVoted = vsVotes.you === idx;
        const friendVoted = vsVotes.friend === idx;
        return `
          <div class="vs-item-card">
            <div class="vs-item-img">
              ${item.img ? `<img src="${escapeHTML(item.img)}" alt="${escapeHTML(item.title)}" />` : ""}
            </div>
            <h4 class="vs-item-title">${escapeHTML(item.title)}</h4>
            <span class="vs-item-price">${formatPrice(item.price)}</span>
            <div class="vs-votes-row">
              ${youVoted ? `<span class="vote-chip">YOU ✓</span>` : ""}
              ${friendVoted ? `<span class="vote-chip">FRIEND ✓</span>` : ""}
            </div>
            <button type="button" class="vs-vote-btn ${youVoted ? "voted" : ""}" data-vs-vote="${idx}">
              ${youVoted ? "VOTED ★" : "VOTE THIS"}
            </button>
          </div>
        `;
      })
      .join("");

    if (p2pConsensusBanner) {
      if (vsVotes.you !== null && vsVotes.you === vsVotes.friend) {
        const winner = vsPair[vsVotes.you];
        if (consensusWinnerName) consensusWinnerName.textContent = winner.title;
        // Celebrate once, not on every re-render.
        if (p2pConsensusBanner.hidden) triggerEmojiBurst("🎉");
        p2pConsensusBanner.hidden = false;
      } else {
        p2pConsensusBanner.hidden = true;
      }
    }
  }

  if (p2pVsGrid) {
    p2pVsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-vs-vote]");
      if (!btn) return;
      const idx = Number(btn.dataset.vsVote);
      vsVotes.you = idx;
      renderVersusArena();
      broadcastP2P({ type: "VS_VOTE", choiceIdx: idx });
    });
  }

  const p2pLoadRandomVsBtn = document.getElementById("p2pLoadRandomVsBtn");
  if (p2pLoadRandomVsBtn) {
    p2pLoadRandomVsBtn.addEventListener("click", () => {
      const pool = [...ZIGZOO_STORE.topDeals, ...ZIGZOO_STORE.gamersZone];
      const i1 = Math.floor(Math.random() * pool.length);
      let i2 = Math.floor(Math.random() * pool.length);
      if (i2 === i1) i2 = (i1 + 1) % pool.length;
      vsPair = [pool[i1], pool[i2]];
      vsVotes = { you: null, friend: null };
      renderVersusArena();
      broadcastP2P({ type: "VS_PAIR", pair: vsPair });
    });
  }

  if (consensusAddWinnerBtn) {
    consensusAddWinnerBtn.addEventListener("click", () => {
      if (vsVotes.you === null) return;
      const winner = vsPair[vsVotes.you];
      addToBag({ ...winner, category: "CONSENSUS WINNER" }, "You");
      flashBtn(consensusAddWinnerBtn, "WINNER ADDED ✓");
    });
  }

  // 12. PRODUCT INSPECTOR MODAL (WITH SYNCHRONIZED VARIANTS & VERSUS SEND)
  const inspectBackdrop = document.getElementById("inspectBackdrop");
  const inspectCloseBtn = document.getElementById("inspectCloseBtn");
  const inspectImgStage = document.getElementById("inspectImgStage");
  const inspectImg = document.getElementById("inspectImg");
  const zoomStatusPill = document.getElementById("zoomStatusPill");
  const inspectSyncIndicator = document.getElementById("inspectSyncIndicator");
  const selectedColorLabel = document.getElementById("selectedColorLabel");
  let currentInspectedProduct = null;
  let activeColorVariant = "Matte Obsidian";
  let activeEditionVariant = "Standard";

  function applySyncedVariant(color, edition, fromPeer = false) {
    if (color) {
      activeColorVariant = color;
      if (selectedColorLabel) selectedColorLabel.textContent = color;
      document.querySelectorAll("#inspectColorSwatches .swatch-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.color === color);
      });
    }
    if (edition) {
      activeEditionVariant = edition;
      document.querySelectorAll("#inspectEditionPills .ed-pill").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.edition === edition);
      });
    }
    if (fromPeer && inspectSyncIndicator) {
      inspectSyncIndicator.hidden = false;
      setTimeout(() => {
        inspectSyncIndicator.hidden = true;
      }, 1800);
    }
  }

  document.querySelectorAll("#inspectColorSwatches .swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applySyncedVariant(btn.dataset.color, null, false);
      broadcastP2P({
        type: "VARIANT_SYNC",
        color: btn.dataset.color,
        edition: activeEditionVariant
      });
    });
  });

  document.querySelectorAll("#inspectEditionPills .ed-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      applySyncedVariant(null, btn.dataset.edition, false);
      broadcastP2P({
        type: "VARIANT_SYNC",
        color: activeColorVariant,
        edition: btn.dataset.edition
      });
    });
  });

  function openProductInspector(product) {
    if (!inspectBackdrop || !product) return;
    currentInspectedProduct = product;
    applySyncedVariant("Matte Obsidian", "Standard", false);

    const catLabel = (product.category || product.badge || "ZIGZOO ARCHIVE").toUpperCase();
    document.getElementById("inspectTopCategory").textContent = `INSPECT_OBJ // ${catLabel}`;
    document.getElementById("inspectBottomCategory").textContent = catLabel;
    document.getElementById("inspectTitle").textContent = product.title;
    document.getElementById("inspectDesc").textContent = product.desc || "";
    document.getElementById("inspectMiniRating").textContent = product.rating || "★ 4.9";

    const inspectPriceEl = document.getElementById("inspectPrice");
    const inspectBtnPriceEl = document.getElementById("inspectBtnPrice");
    if (inspectPriceEl) {
      inspectPriceEl.dataset.baseInr = product.price;
      inspectPriceEl.textContent = formatPrice(product.price);
    }
    if (inspectBtnPriceEl) {
      inspectBtnPriceEl.dataset.baseInr = product.price;
      inspectBtnPriceEl.textContent = formatPrice(product.price);
    }

    const oldPriceEl = document.getElementById("inspectOldPrice");
    if (oldPriceEl) {
      if (product.oldPrice) {
        oldPriceEl.dataset.baseInr = product.oldPrice;
        oldPriceEl.textContent = formatPrice(product.oldPrice);
        oldPriceEl.style.display = "inline";
      } else {
        oldPriceEl.style.display = "none";
      }
    }

    if (product.img) inspectImg.src = product.img;
    else inspectImg.removeAttribute("src");
    inspectImg.alt = product.title;
    inspectImgStage.classList.remove("is-zoomed");
    inspectImg.style.transformOrigin = "center center";
    zoomStatusPill.innerHTML =
      '<i class="fa-solid fa-magnifying-glass-plus"></i> 1.0X // CLICK TO ZOOM';

    inspectBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeProductInspector() {
    if (!inspectBackdrop) return;
    inspectBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (inspectCloseBtn) inspectCloseBtn.addEventListener("click", closeProductInspector);
  if (inspectBackdrop) {
    inspectBackdrop.addEventListener("click", (e) => {
      if (e.target === inspectBackdrop) closeProductInspector();
    });
  }

  if (inspectImgStage && inspectImg) {
    inspectImgStage.addEventListener("click", (e) => {
      const zoomed = inspectImgStage.classList.toggle("is-zoomed");
      if (zoomed) {
        zoomStatusPill.innerHTML =
          '<i class="fa-solid fa-magnifying-glass-minus"></i> 2.4X // CLICK TO RESET';
        const rect = inspectImgStage.getBoundingClientRect();
        inspectImg.style.transformOrigin = `${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`;
      } else {
        zoomStatusPill.innerHTML =
          '<i class="fa-solid fa-magnifying-glass-plus"></i> 1.0X // CLICK TO ZOOM';
        inspectImg.style.transformOrigin = "center center";
      }
    });

    inspectImgStage.addEventListener(
      "mousemove",
      (e) => {
        if (!inspectImgStage.classList.contains("is-zoomed")) return;
        const rect = inspectImgStage.getBoundingClientRect();
        inspectImg.style.transformOrigin = `${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`;
      },
      { passive: true }
    );
  }

  const inspectSendToVsBtn = document.getElementById("inspectSendToVsBtn");
  if (inspectSendToVsBtn) {
    inspectSendToVsBtn.addEventListener("click", () => {
      if (!currentInspectedProduct) return;
      const rival =
        vsPair.find((p) => p.title !== currentInspectedProduct.title) || ZIGZOO_STORE.topDeals[0];
      vsPair = [currentInspectedProduct, rival];
      vsVotes = { you: null, friend: null };
      broadcastP2P({ type: "VS_PAIR", pair: vsPair });
      closeProductInspector();
      openP2pDrawer();
    });
  }

  function getProductFromElement(el) {
    if (el.closest(".hero-right-col")) return ZIGZOO_STORE.hero;
    if (el.closest(".book-detail-card")) {
      const b = ZIGZOO_STORE.bookshelf[activeBookIndex];
      return {
        title: b.title,
        price: b.price,
        img: b.cover,
        category: `READING ROOM // ${b.genre}`,
        desc: `${b.author} — ${b.synopsis} (${b.specs})`,
        rating: "★ 4.9"
      };
    }
    const searchCard = el.closest("[data-search-idx]");
    if (searchCard && window._lastSearchMatches) {
      return window._lastSearchMatches[Number(searchCard.dataset.searchIdx)];
    }
    const card = el.closest("[data-source]");
    if (!card) return null;

    const src = card.dataset.source;
    const idx = Number(card.dataset.index);
    if (src === "topDeals") return { ...ZIGZOO_STORE.topDeals[idx], category: "TOP DEAL" };
    if (src === "spotlights") {
      const s = ZIGZOO_STORE.spotlights[card.dataset.key];
      return { ...s, category: s.badge };
    }
    if (src === "winterSale") {
      const w = ZIGZOO_STORE.winterSale.items[idx];
      return {
        title: w.title,
        price: w.price,
        emoji: w.emoji,
        category: "WINTER COZY EDIT",
        desc: w.sub
      };
    }
    if (src === "gamersZone") return ZIGZOO_STORE.gamersZone[idx];
    if (src === "categories") {
      const c = ZIGZOO_STORE.categories[card.dataset.cat].items[idx];
      return { ...c, category: c.badge };
    }
    return null;
  }

  // 13. SHARED P2P SHOPPING BAG SYSTEM (YOUR_BAG)
  const bagBackdrop = document.getElementById("bagBackdrop");
  const bagCloseBtn = document.getElementById("bagCloseBtn");
  const bagContinueBtn = document.getElementById("bagContinueBtn");
  const bagItemsList = document.getElementById("bagItemsList");
  const bagEmptyState = document.getElementById("bagEmptyState");
  const bagFooter = document.getElementById("bagFooter");
  const bagBadgeCount = document.getElementById("bagBadgeCount");
  const bagDrawerCount = document.getElementById("bagDrawerCount");
  const bagTotalPrice = document.getElementById("bagTotalPrice");
  const bagSplitPrice = document.getElementById("bagSplitPrice");
  const shippingStatusText = document.getElementById("shippingStatusText");
  const shippingFill = document.getElementById("shippingFill");
  const bagClearBtn = document.getElementById("bagClearBtn");
  const bagCheckoutBtn = document.getElementById("bagCheckoutBtn");
  const navbarCartBtn = document.querySelector(".cart-btn");

  let zigzooBag = cleanBag(loadJSON("zigzoo-bag", []));

  function saveAndRenderBag(shouldBroadcast = true) {
    store("zigzoo-bag", JSON.stringify(zigzooBag));

    const totalItems = zigzooBag.reduce((sum, item) => sum + item.qty, 0);
    const totalInr = zigzooBag.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (bagBadgeCount) bagBadgeCount.textContent = totalItems;
    if (bagDrawerCount) bagDrawerCount.textContent = totalItems;
    if (bagTotalPrice) bagTotalPrice.textContent = formatPrice(totalInr);
    if (bagSplitPrice)
      bagSplitPrice.textContent = `${formatPrice(Math.round(totalInr / 2))} / person`;

    const freeThreshold = FREE_SHIPPING_INR;
    const pct = Math.min(100, Math.round((totalInr / freeThreshold) * 100));
    if (shippingFill) shippingFill.style.width = `${pct}%`;
    if (shippingStatusText) {
      if (totalInr >= freeThreshold) {
        shippingStatusText.innerHTML = `🎉 Unlocked <strong>FREE KRAFT EXPRESS SHIPPING!</strong>`;
      } else {
        shippingStatusText.innerHTML = `Add <strong>${formatPrice(freeThreshold - totalInr)}</strong> more for <strong>FREE KRAFT EXPRESS SHIPPING</strong>`;
      }
    }

    if (shouldBroadcast) {
      broadcastP2P({ type: "CART_SYNC", bag: zigzooBag });
    }

    if (!bagItemsList) return;
    if (zigzooBag.length === 0) {
      bagItemsList.innerHTML = "";
      if (bagEmptyState) {
        bagEmptyState.hidden = false;
        bagItemsList.appendChild(bagEmptyState);
      }
      if (bagFooter) bagFooter.hidden = true;
      return;
    }

    if (bagFooter) bagFooter.hidden = false;
    bagItemsList.innerHTML = zigzooBag
      .map((item, index) => {
        const who = item.addedBy || "You";
        const isFriend = who === "Friend";
        return `
          <div class="bag-item-card">
            <div class="bag-item-thumb">
              ${item.emoji ? `<span>${escapeHTML(item.emoji)}</span>` : item.img ? `<img src="${escapeHTML(item.img)}" alt="${escapeHTML(item.title)}" />` : `<span>🛍️</span>`}
            </div>
            <div class="bag-item-info">
              <div class="bag-item-meta-row">
                <span class="bag-item-cat">${escapeHTML(item.category)}</span>
                <span class="added-by-badge ${isFriend ? "friend" : "you"}">ADDED BY ${who.toUpperCase()}</span>
              </div>
              <h4 class="bag-item-title">${escapeHTML(item.title)}</h4>
              <div class="bag-item-bottom">
                <span class="bag-item-price">${formatPrice(item.price * item.qty)}</span>
                <div class="bag-qty-controls">
                  <button type="button" class="qty-btn" data-action="dec" data-index="${index}">-</button>
                  <span class="qty-val">${item.qty}</span>
                  <button type="button" class="qty-btn" data-action="inc" data-index="${index}">+</button>
                  <button type="button" class="bag-remove-btn" data-action="del" data-index="${index}">
                    <i class="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function addToBag(product, addedBy = "You", shouldBroadcast = true) {
    if (!product) return;
    const existing = zigzooBag.find((item) => item.title === product.title);
    if (existing) {
      existing.qty = Math.min(99, existing.qty + 1);
    } else {
      zigzooBag.push({
        title: product.title,
        price: Number(product.price) || 0,
        category: (product.category || product.badge || "STUDIO PICK").toUpperCase(),
        img: product.img || "",
        emoji: product.emoji || "",
        addedBy,
        qty: 1
      });
    }
    saveAndRenderBag(shouldBroadcast);
  }

  function openBagDrawer() {
    if (!bagBackdrop) return;
    saveAndRenderBag(false);
    bagBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBagDrawer() {
    if (!bagBackdrop) return;
    bagBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (navbarCartBtn) navbarCartBtn.addEventListener("click", openBagDrawer);
  if (bagCloseBtn) bagCloseBtn.addEventListener("click", closeBagDrawer);
  if (bagContinueBtn) bagContinueBtn.addEventListener("click", closeBagDrawer);
  if (bagBackdrop)
    bagBackdrop.addEventListener("click", (e) => {
      if (e.target === bagBackdrop) closeBagDrawer();
    });

  if (bagItemsList) {
    bagItemsList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const idx = Number(btn.dataset.index);
      if (!zigzooBag[idx]) return;
      if (btn.dataset.action === "inc") zigzooBag[idx].qty = Math.min(99, zigzooBag[idx].qty + 1);
      else if (btn.dataset.action === "dec") {
        zigzooBag[idx].qty -= 1;
        if (zigzooBag[idx].qty <= 0) zigzooBag.splice(idx, 1);
      } else if (btn.dataset.action === "del") zigzooBag.splice(idx, 1);
      saveAndRenderBag(true);
    });
  }

  if (bagClearBtn)
    bagClearBtn.addEventListener("click", () => {
      zigzooBag = [];
      saveAndRenderBag(true);
    });
  if (bagCheckoutBtn) {
    bagCheckoutBtn.addEventListener("click", () => {
      if (bagCheckoutBtn.disabled) return;
      bagCheckoutBtn.disabled = true;
      flashBtn(bagCheckoutBtn, "SHARED ORDER DISPATCHED!", 1400, "fa-solid fa-check");
      bagCheckoutBtn.style.backgroundColor = "#A7F3D0";
      bagCheckoutBtn.style.color = "#111111";
      setTimeout(() => {
        zigzooBag = [];
        saveAndRenderBag(true);
        bagCheckoutBtn.disabled = false;
        bagCheckoutBtn.style.backgroundColor = "";
        bagCheckoutBtn.style.color = "";
        closeBagDrawer();
      }, 1400);
    });
  }

  document.addEventListener("click", (e) => {
    const sizeBtn = e.target.closest("[data-ar]");
    if (sizeBtn) {
      window.openSizeCheck(sizeBtn.dataset.ar);
      return;
    }

    const addBtn = e.target.closest(
      ".hero-add-btn, .bag-btn, .catalog-bag-btn, .card-btn, .winter-add-btn, #addSingleBookBtn"
    );
    if (addBtn) {
      const prod = getProductFromElement(addBtn);
      if (prod) {
        addToBag(prod, "You");
        flashBtn(addBtn);
      }
      return;
    }

    if (e.target.closest(".winter-cta-btn")) {
      addToBag(
        {
          title: ZIGZOO_STORE.winterSale.bundleTitle,
          price: ZIGZOO_STORE.winterSale.bundlePrice,
          category: "WINTER BUNDLE",
          emoji: "🎁"
        },
        "You"
      );
      flashBtn(e.target.closest(".winter-cta-btn"), "WINTER BOX ADDED ✓");
      return;
    }

    if (e.target.closest("#addAllBooksBtn")) {
      ZIGZOO_STORE.bookshelf.forEach((b) =>
        addToBag({ title: b.title, price: b.price, category: b.genre, img: b.cover }, "You")
      );
      flashBtn(e.target.closest("#addAllBooksBtn"), "ALL 6 ADDED ✓");
      return;
    }

    if (e.target.closest("#inspectAddBagBtn") && currentInspectedProduct) {
      const variantTitle = `${currentInspectedProduct.title} (${activeColorVariant}, ${activeEditionVariant})`;
      addToBag({ ...currentInspectedProduct, title: variantTitle }, "You");
      flashBtn(
        e.target.closest("#inspectAddBagBtn"),
        "ADDED TO SHARED BAG!",
        950,
        "fa-solid fa-check"
      );
      return;
    }

    if (
      e.target.closest(
        ".deal-card, .spotlight-card, .catalog-card, .hero-right-card, .book-cover-frame"
      )
    ) {
      const prod = getProductFromElement(e.target);
      if (prod) openProductInspector(prod);
    }
  });

  // 14. ZORI CONCIERGE AI MODAL
  const zoriModal = document.getElementById("zoriModal");
  const askZoriNavBtn = document.querySelector(".AI-btn");
  const launchTerminalBtn = document.getElementById("launchTerminalBtn");
  const zoriCloseBtn = document.getElementById("zoriCloseBtn");
  const zoriChatFeed = document.getElementById("zoriChatFeed");
  const zoriForm = document.getElementById("zoriForm");
  const zoriInput = document.getElementById("zoriInput");

  function openZoriModal() {
    if (!zoriModal) return;
    zoriModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (zoriInput) zoriInput.focus();
  }
  function closeZoriModal() {
    if (!zoriModal) return;
    zoriModal.hidden = true;
    document.body.style.overflow = "";
  }
  function handleZoriQuery(q) {
    const clean = q.trim();
    if (!clean || !zoriChatFeed) return;
    const userMsg = document.createElement("div");
    userMsg.className = "zori-msg user-msg";
    userMsg.textContent = clean;
    zoriChatFeed.appendChild(userMsg);
    const key = clean.toLowerCase();
    let reply =
      "✨ Everything in the <strong>ZIGZOO</strong> catalog is bench-tested and dispatches within 24–48h in plastic-free kraft wrap! Tap <strong>CO-SHOP</strong> in the navbar to invite a friend via WebRTC.";
    if (key.includes("winter") || key.includes("gift"))
      reply = `❄️ Our <strong>Winter Comfort Hamper (${formatPrice(ZIGZOO_STORE.winterSale.bundlePrice)})</strong> includes a Monte Carlo Merino Muffler, Vahdam Darjeeling Tea, Soy Candle & Jockey Thermal Socks!`;
    else if (key.includes("studio") || key.includes("headphone") || key.includes("sony"))
      reply = `🎧 <strong>Sony WH-1000XM5 ANC Headphones (${formatPrice(24999)})</strong> feature 30-hour battery life, 8 mics & industry-leading noise cancellation.`;
    else if (key.includes("deliver") || key.includes("time"))
      reply = `🚚 Dispatched within <strong>24–48 hours</strong> from Kolkata & Bengaluru! Free shipping on orders over ${formatPrice(999)}.`;

    setTimeout(() => {
      zoriChatFeed.insertAdjacentHTML("beforeend", `<div class="zori-msg bot-msg">${reply}</div>`);
      zoriChatFeed.scrollTop = zoriChatFeed.scrollHeight;
    }, 300);
  }

  if (askZoriNavBtn) askZoriNavBtn.addEventListener("click", openZoriModal);
  if (launchTerminalBtn) launchTerminalBtn.addEventListener("click", openZoriModal);
  if (zoriCloseBtn) zoriCloseBtn.addEventListener("click", closeZoriModal);
  if (zoriModal)
    zoriModal.addEventListener("click", (e) => {
      if (e.target === zoriModal) closeZoriModal();
    });
  document
    .querySelectorAll(".prompt-pill")
    .forEach((pill) =>
      pill.addEventListener("click", () => handleZoriQuery(pill.dataset.prompt || pill.textContent))
    );
  if (zoriForm && zoriInput) {
    zoriForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleZoriQuery(zoriInput.value);
      zoriInput.value = "";
    });
  }

  // 15. MEMBER PROFILE DRAWER & LIVE CURRENCY SYNC
  const profileBackdrop = document.getElementById("profileBackdrop");
  const navbarProfileBtn = document.querySelector(".profile-btn");
  const profileCloseBtn = document.getElementById("profileCloseBtn");
  const profileHandleInput = document.getElementById("profileHandleInput");
  const profilePincodeInput = document.getElementById("profilePincodeInput");
  const profileDisplayName = document.getElementById("profileDisplayName");
  const profileLocationText = document.getElementById("profileLocationText");
  const currencyBtns = document.querySelectorAll(".curr-btn");
  const courierBtns = document.querySelectorAll(".courier-btn");
  const courierStatusTag = document.getElementById("courierStatusTag");
  const saveProfileBtn = document.getElementById("saveProfileBtn");

  function updateAllStorePrices(currencyCode) {
    activeCurrency = currencyCode;
    currencyBtns.forEach((b) => b.classList.toggle("active", b.dataset.currency === currencyCode));
    document
      .querySelectorAll("[data-ts-currency]")
      .forEach((b) => b.classList.toggle("active", b.dataset.tsCurrency === currencyCode));
    document.querySelectorAll("[data-base-inr]").forEach((el) => {
      const base = Number(el.dataset.baseInr) || 0;
      el.textContent = formatPrice(base, currencyCode);
    });
    const expressShipVal = document.querySelector(".profile-stats-card .val-green");
    if (expressShipVal)
      expressShipVal.textContent = `ACTIVE (FREE > ${formatPrice(FREE_SHIPPING_INR, currencyCode)})`;
    renderVersusArena();
    saveAndRenderBag(false);
  }

  function applyProfileUI(data) {
    const handle = cleanText(data.handle, 24).trim() || "Explorer X";
    const pincode = /^\d{6}$/.test(data.pincode) ? data.pincode : "700114";
    const currency = Object.hasOwn(currencyConfig, data.currency) ? data.currency : "INR";
    const courier = data.courier || "EXPRESS";

    if (profileHandleInput) profileHandleInput.value = handle;
    if (profilePincodeInput) profilePincodeInput.value = pincode;
    if (profileDisplayName) profileDisplayName.textContent = handle;
    if (profileLocationText) profileLocationText.textContent = `Panihati, WB • ${pincode}`;

    currencyBtns.forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.currency === currency)
    );
    courierBtns.forEach((btn) => {
      const isMatch = btn.dataset.courier === courier;
      btn.classList.toggle("active", isMatch);
      if (isMatch && courierStatusTag) courierStatusTag.textContent = btn.dataset.label || courier;
    });

    updateAllStorePrices(currency);
  }

  applyProfileUI(savedProfile);

  document.querySelectorAll("[data-ts-currency]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const currency = btn.dataset.tsCurrency;
      updateAllStorePrices(currency);
      savedProfile.currency = currency;
      store("zigzoo-profile", JSON.stringify({ ...loadJSON("zigzoo-profile", {}), currency }));
    })
  );

  function openProfileDrawer() {
    if (!profileBackdrop) return;
    profileBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeProfileDrawer() {
    if (!profileBackdrop) return;
    profileBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (navbarProfileBtn) navbarProfileBtn.addEventListener("click", openProfileDrawer);
  if (profileCloseBtn) profileCloseBtn.addEventListener("click", closeProfileDrawer);
  if (profileBackdrop)
    profileBackdrop.addEventListener("click", (e) => {
      if (e.target === profileBackdrop) closeProfileDrawer();
    });

  if (profileHandleInput) {
    profileHandleInput.addEventListener("input", () => {
      const val = profileHandleInput.value.trim() || "Explorer X";
      if (profileDisplayName) profileDisplayName.textContent = val;
    });
  }
  if (profilePincodeInput) {
    profilePincodeInput.addEventListener("input", () => {
      profilePincodeInput.value = profilePincodeInput.value.replace(/\D/g, "");
      if (profileLocationText)
        profileLocationText.textContent = `Panihati, WB • ${profilePincodeInput.value || "700114"}`;
    });
  }

  currencyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currencyBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateAllStorePrices(btn.dataset.currency || "INR");
    });
  });

  courierBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      courierBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (courierStatusTag) courierStatusTag.textContent = btn.dataset.label || btn.dataset.courier;
    });
  });

  if (saveProfileBtn) {
    saveProfileBtn.addEventListener("click", () => {
      const updated = {
        handle: profileHandleInput?.value.trim() || "Explorer X",
        pincode: profilePincodeInput?.value.trim() || "700114",
        currency: document.querySelector(".curr-btn.active")?.dataset.currency || "INR",
        courier: document.querySelector(".courier-btn.active")?.dataset.courier || "EXPRESS"
      };
      store("zigzoo-profile", JSON.stringify(updated));
      applyProfileUI(updated);
      flashBtn(saveProfileBtn, "SAVED TO ARCHIVE ✓");
      setTimeout(closeProfileDrawer, 900);
    });
  }

  // 16. Global Escape Key Handler
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (inspectBackdrop && !inspectBackdrop.hidden) closeProductInspector();
    if (bagBackdrop && !bagBackdrop.hidden) closeBagDrawer();
    if (zoriModal && !zoriModal.hidden) closeZoriModal();
    if (profileBackdrop && !profileBackdrop.hidden) closeProfileDrawer();
    if (p2pBackdrop && !p2pBackdrop.hidden) closeP2pDrawer();
  });
});

// Scroll reveal: sections and cards fade and slide up as they enter the screen.
window.addEventListener("DOMContentLoaded", () => {
  // Skip for people who ask for less motion; everything simply stays visible.
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;

  const SELECTOR = [
    ".deals-header",
    ".deal-card",
    ".zori-banner",
    ".spotlights-header",
    ".spotlight-card",
    ".standard-header",
    ".standard-card",
    ".essential-header",
    ".essential-card",
    ".winter-banner",
    ".catalog-header",
    ".catalog-card",
    ".bookshelf-header",
    ".shelf-card",
    ".book-detail-card",
    ".category-banner-card",
    ".footer-container",
    ".ts-head"
  ].join(",");

  const DISTANCE = 50; // pixels the element travels upwards
  const DURATION = 700; // milliseconds
  const STAGGER = 120; // delay between neighbours that appear together

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, order) => {
          const el = entry.target;
          observer.unobserve(el);
          el.classList.remove("reveal");
          // "translate" is separate from "transform", so card hover effects still work.
          el.animate(
            [
              { opacity: 0, translate: `0 ${DISTANCE}px` },
              { opacity: 1, translate: "0 0" }
            ],
            {
              duration: DURATION,
              delay: order * STAGGER,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards"
            }
          );
        });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );

  function watch(root) {
    root.querySelectorAll(SELECTOR).forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  setTimeout(() => watch(document), 3000);

  // Category and search results are rebuilt on demand, so watch the new cards too.
  const grid = document.getElementById("categoryProductsGrid");
  if (grid) new MutationObserver(() => watch(grid)).observe(grid, { childList: true });
});

// TRUE-SIZE AR OVERLAY (ISO/IEC 7810 ID-1 card calibration)
// ppm = CSS pixels per millimetre on the stage.
window.addEventListener("DOMContentLoaded", () => {
  const CARD = { w: 85.6, h: 53.98 };
  const REFS = [
    {
      key: "phone",
      title: "iPhone 16 Pro",
      w: 71.5,
      h: 149.6,
      d: 8.25,
      color: "#FDB813",
      outline: rr(0, 0, 100, 100, 16, 7.6),
      details: rr(4, 2, 92, 96, 12, 6) + rr(36, 3.5, 28, 4.5, 8, 2.2)
    },
    {
      key: "a4",
      title: "A4 Notebook",
      w: 210,
      h: 297,
      d: 12,
      color: "#FFFFFF",
      outline: rr(0, 0, 100, 100, 2, 1.4),
      details: "M9 0V100M18 20H90M18 30H90M18 40H90"
    },
    {
      key: "can",
      title: "330ml Soda Can",
      w: 66,
      h: 115,
      d: 66,
      color: "#E0533C",
      outline: "M12 0H88L100 9V92L88 100H12L0 92V9Z",
      details: "M0 9H100M0 92H100"
    },
    {
      key: "passport",
      title: "Passport",
      w: 88,
      h: 125,
      d: 5,
      color: "#A7F3D0",
      outline: rr(0, 0, 100, 100, 5, 3.5),
      details: oval(50, 44, 20, 14) + "M26 70H74M34 78H66"
    }
  ];
  const CONTAINERS = [
    { name: "15 L daypack (inside ≈ 270 × 420 × 130 mm)", size: [270, 420, 130] },
    { name: "Cabin suitcase (inside ≈ 330 × 520 × 200 mm)", size: [330, 520, 200] },
    { name: "Shoulder tote (inside ≈ 380 × 320 × 120 mm)", size: [380, 320, 120] },
    { name: "Compact desk (900 × 500 mm top)", desk: [900, 500] }
  ];

  const $ = (id) => document.getElementById(id);
  const modal = $("arModal"),
    stage = $("arStage"),
    video = $("arVideo"),
    canvas = $("arCanvas");
  const ctx = canvas.getContext("2d");
  const slider = $("arSlider");

  const state = {
    mode: "screen",
    step: 2,
    ppm: 0,
    demo: false,
    product: TRUE_SIZE[0],
    unit: "cm",
    side: false,
    grid: true,
    items: [],
    selected: null,
    card: { long: 320, vertical: false, x: 0, y: 0 }
  };
  let stream = null,
    cameraRequest = 0,
    facing = "environment",
    videoScale = 0,
    drag = null,
    frame = 0,
    opener = null;
  let size = { w: 0, h: 0 },
    dpr = window.devicePixelRatio || 1;

  const read = () => {
    try {
      return JSON.parse(localStorage.getItem("zigzoo-screen-ppm"));
    } catch (_) {
      return null;
    }
  };
  const save = (value) => {
    try {
      localStorage.setItem("zigzoo-screen-ppm", JSON.stringify(value));
    } catch (_) {}
  };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function format(mm) {
    if (state.unit === "mm") return `${+mm.toFixed(1)} mm`;
    if (state.unit === "in") return `${(mm / 25.4).toFixed(2)} in`;
    return `${+(mm / 10).toFixed(2)} cm`;
  }

  function note(text) {
    $("arNote").textContent = text || "";
    $("arNote").hidden = !text;
  }

  // ---------- items on the stage ----------
  function productItem() {
    const p = state.product;
    return state.side
      ? {
          key: "product",
          title: `${p.title} (side)`,
          w: p.d,
          h: p.h,
          color: "#BAE6FD",
          outline: rr(0, 0, 100, 100, 8, 3),
          details: ""
        }
      : {
          key: "product",
          title: p.title,
          w: p.w,
          h: p.h,
          color: "#BAE6FD",
          outline: p.outline,
          details: p.details
        };
  }
  const boxOf = (item) => {
    const turned = item.turns % 2 === 1;
    return { w: (turned ? item.h : item.w) * state.ppm, h: (turned ? item.w : item.h) * state.ppm };
  };

  // Lay items out left to right, centred; anything too wide simply overlaps.
  function arrange() {
    const gap = 56;
    const total = state.items.reduce((s, i) => s + boxOf(i).w + gap, -gap);
    let x = Math.max(16, (size.w - total) / 2);
    state.items.forEach((item) => {
      const b = boxOf(item);
      item.x = clamp(
        x + b.w / 2,
        Math.min(size.w / 2, b.w / 2 + 16),
        Math.max(size.w / 2, size.w - b.w / 2 - 50)
      );
      item.y = size.h / 2;
      x += b.w + gap;
    });
    draw();
  }

  function setProduct(p) {
    state.product = p;
    $("arProduct").value = p.key;
    const index = state.items.findIndex((i) => i.key === "product");
    const old = state.items[index];
    const next = {
      ...productItem(),
      turns: 0,
      x: old ? old.x : size.w / 2,
      y: old ? old.y : size.h / 2
    };
    if (old) state.items[index] = next;
    else state.items.unshift(next);
    state.selected = next;
    updateInfo();
  }

  function updateInfo() {
    const p = state.product;
    $("arDims").textContent = `W ${format(p.w)} × H ${format(p.h)} × D ${format(p.d)}`;
    checkFit();
    if (state.step === 3) {
      const b = boxOf(state.items.find((i) => i.key === "product"));
      note(
        b.w > size.w || b.h > size.h
          ? "This item is larger than your view at true size. Drag to see the rest" +
              (state.mode === "camera" ? ", or step back and recalibrate." : ".")
          : ""
      );
    }
    draw();
  }

  function checkFit() {
    const p = state.product,
      c = CONTAINERS[$("arContainer").value || 0];
    let fits, text;
    if (c.desk) {
      const foot = p.flat ? [p.w, p.h] : [p.w, p.d];
      const spare = [c.desk[0] - Math.max(...foot), c.desk[1] - Math.min(...foot)];
      fits = spare.every((v) => v >= 0);
      text = fits
        ? `Fits on the desk, leaving ${format(spare[0])} of width and ${format(spare[1])} of depth.`
        : "Too big for this desk top.";
    } else {
      // Compare largest with largest side: any straight (not diagonal) orientation.
      const item = [p.w, p.h, p.d].sort((a, b) => b - a),
        room = [...c.size].sort((a, b) => b - a);
      const spare = room.map((v, i) => v - item[i]);
      fits = spare.every((v) => v >= 0);
      text = fits
        ? `Fits inside. Tightest clearance: ${format(Math.min(...spare))}.`
        : `Does not fit: ${format(-Math.min(...spare))} too big on one side.`;
    }
    $("arVerdict").textContent = (fits ? "✅ " : "❌ ") + text;
    $("arVerdict").classList.toggle("no", !fits);
  }

  // ---------- drawing ----------
  const draw = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  function shape(d, w, h) {
    const path = new Path2D();
    path.addPath(new Path2D(d), new DOMMatrix([w / 100, 0, 0, h / 100, -w / 2, -h / 2]));
    return path;
  }

  function label(text, x, y, bg = "#111111", fg = "#FFFFFF") {
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    const w = ctx.measureText(text).width + 12;
    x = clamp(x, w / 2 + 2, size.w - w / 2 - 2);
    y = clamp(y, 12, size.h - 12);
    ctx.fillStyle = bg;
    ctx.fillRect(x - w / 2, y - 10, w, 20);
    ctx.fillStyle = fg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
  }

  function line(x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function drawGrid() {
    const minor = 10 * state.ppm >= 6;
    ctx.lineWidth = 1;
    for (let mm = 0; mm * state.ppm <= Math.max(size.w, size.h); mm += minor ? 10 : 50) {
      const p = Math.round(mm * state.ppm) + 0.5;
      ctx.strokeStyle = mm % 50 === 0 ? "rgba(224,83,60,.45)" : "rgba(120,120,120,.28)";
      line(p, 0, p, size.h);
      line(0, p, size.w, p);
      if (mm && mm % 50 === 0) {
        if (p < size.w) label(`${mm / 10}`, p, 10, "#FDB813", "#111111");
        if (p < size.h) label(`${mm / 10}`, 14, p, "#FDB813", "#111111");
      }
    }
    label("cm", 14, 10, "#111111");
  }

  function drawItem(item) {
    const w = item.w * state.ppm,
      h = item.h * state.ppm;
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.rotate((item.turns * Math.PI) / 2);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = item.color;
    const outline = shape(item.outline, w, h);
    ctx.fill(outline);
    ctx.globalAlpha = 1;
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 4;
    ctx.stroke(outline); // halo for dark video
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 2;
    ctx.stroke(outline);
    ctx.lineWidth = 1;
    ctx.stroke(shape(item.details || "M0 0", w, h));
    ctx.restore();

    const b = boxOf(item),
      left = item.x - b.w / 2,
      top = item.y - b.h / 2;
    const selected = item === state.selected;
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = selected ? 2 : 1;
    ctx.strokeStyle = selected ? "#E0533C" : "rgba(90,90,90,.8)";
    ctx.strokeRect(left, top, b.w, b.h);
    ctx.restore();
    label(item.title, item.x, top - 14, "#FAF7EE", "#111111");

    if (!selected && item.key !== "product") return;
    const turned = item.turns % 2 === 1;
    const across = turned ? item.h : item.w,
      down = turned ? item.w : item.h;
    const yy = top + b.h + 18,
      xx = left + b.w + 18;
    ctx.strokeStyle = "#E0533C";
    ctx.lineWidth = 2;
    line(left, yy, left + b.w, yy);
    line(left, yy - 6, left, yy + 6);
    line(left + b.w, yy - 6, left + b.w, yy + 6);
    line(xx, top, xx, top + b.h);
    line(xx - 6, top, xx + 6, top);
    line(xx - 6, top + b.h, xx + 6, top + b.h);
    label(format(across), item.x, yy);
    label(format(down), xx, item.y);
  }

  function cardBox() {
    const c = state.card,
      short = (c.long * CARD.h) / CARD.w;
    return c.vertical ? { w: short, h: c.long } : { w: c.long, h: short };
  }

  function drawCard() {
    const b = cardBox(),
      x = state.card.x - b.w / 2,
      y = state.card.y - b.h / 2,
      r = (state.card.long * 3.18) / CARD.w;
    ctx.fillStyle = "rgba(17,17,17,.45)";
    ctx.beginPath();
    ctx.rect(0, 0, size.w, size.h);
    ctx.roundRect(x, y, b.w, b.h, r);
    ctx.fill("evenodd");
    ctx.beginPath();
    ctx.roundRect(x, y, b.w, b.h, r);
    ctx.strokeStyle = "#FDB813";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#FDB813";
    ctx.beginPath();
    ctx.arc(x + b.w, y + b.h, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#111111";
    ctx.stroke();
    label("85.60 × 53.98 mm", state.card.x, y - 16, "#FDB813", "#111111");
  }

  function render() {
    frame = 0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size.w, size.h);
    if (state.step === 2) return drawCard();
    if (state.grid) drawGrid();
    state.items.forEach(drawItem);
  }

  // ---------- calibration ----------
  function sliderLimits() {
    const room = state.card.vertical ? size.h - 40 : size.w - 30;
    const other = ((state.card.vertical ? size.w - 30 : size.h - 40) * CARD.w) / CARD.h;
    slider.max = Math.max(60, Math.floor(Math.min(room, other, 900)));
    setCard(state.card.long);
  }
  function setCard(value) {
    state.card.long = clamp(value, 40, Number(slider.max));
    slider.value = state.card.long;
    draw();
  }

  function setStep(step) {
    state.step = step;
    $("arCalibrate").hidden = step !== 2;
    $("arCompare").hidden = step !== 3;
    modal
      .querySelectorAll(".ar-steps li")
      .forEach((li) => li.classList.toggle("on", Number(li.dataset.step) <= step));
    if (step === 2) {
      $("arScaleBadge").textContent = "NOT CALIBRATED";
      $("arScaleBadge").className = "ar-badge";
      state.card.x = size.w / 2;
      state.card.y = size.h / 2;
      sliderLimits();
    }
  }

  function showScale() {
    const badge = $("arScaleBadge");
    const detail = `${state.ppm.toFixed(2)} px/mm · ${Math.round(state.ppm * 25.4)} px/in`;
    badge.textContent = state.demo
      ? "DEMO SCALE · NOT TRUE SIZE"
      : state.mode === "camera"
        ? `1:1 AT CARD DISTANCE · ${detail}`
        : `1:1 ON SCREEN · ${detail}`;
    badge.className = "ar-badge " + (state.demo ? "demo" : "ok");
  }

  function startCompare() {
    setStep(3);
    showScale();
    state.items.forEach((i) => (i.turns = 0));
    setProduct(state.product);
    arrange();
  }

  function stopCamera() {
    cameraRequest++; // anything still waiting for permission is now stale
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
    video.srcObject = null;
    videoScale = 0;
    $("arFlip").hidden = true;
  }

  async function startCamera() {
    stopCamera();
    const request = cameraRequest;
    if (!navigator.mediaDevices?.getUserMedia) {
      note(
        "Camera needs HTTPS or localhost in a supported browser. Use Screen ruler or Demo preset instead."
      );
      return;
    }
    note("Waiting for camera permission…");
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      if (request !== cameraRequest) return media.getTracks().forEach((t) => t.stop());
      stream = media;
      video.srcObject = media;
      video.classList.toggle(
        "mirror",
        media.getVideoTracks()[0].getSettings?.().facingMode === "user"
      );
      await video.play().catch(() => {});
      $("arFlip").hidden = false;
      note("");
    } catch (err) {
      if (request !== cameraRequest) return;
      note(
        {
          NotAllowedError:
            "Camera permission was blocked. Allow it in the address bar, or use Screen ruler.",
          NotFoundError: "No camera found. Use Screen ruler or Demo preset.",
          NotReadableError: "The camera is busy in another app. Close it and tap Camera again."
        }[err.name] || "Could not start the camera. Use Screen ruler or Demo preset."
      );
    }
  }

  const HELP = {
    camera: [
      "Hold any bank or ID card flat, facing the camera, where you want to compare things.",
      "Drag the yellow dot (or use the slider) until the outline matches the card's edges.",
      "Lock it. Keep other objects at that same distance and don't move the camera."
    ],
    screen: [
      "Set browser zoom to 100%.",
      "Lay a real bank or ID card flat on this screen.",
      "Drag the yellow dot or slider until the outline matches the card exactly, then lock."
    ]
  };

  function setMode(mode) {
    state.mode = mode === "camera" ? "camera" : "screen";
    state.demo = mode === "demo";
    modal
      .querySelectorAll(".ar-tabs button")
      .forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
    stage.classList.toggle("camera", mode === "camera");
    note("");
    if (mode !== "camera") stopCamera();
    if (state.demo) {
      // A simulated scale that keeps the product and a phone comfortably in view.
      const p = state.product;
      state.ppm = clamp(
        Math.min((size.w - 150) / (p.w + 200), (size.h - 100) / Math.max(p.h, 150)),
        0.35,
        96 / 25.4
      );
      if (!state.items.some((i) => i.key === "phone")) toggleRef("phone", true);
      startCompare();
      return;
    }
    $("arHelp").replaceChildren(
      ...HELP[state.mode].map((text) =>
        Object.assign(document.createElement("li"), { textContent: text })
      )
    );
    const saved = mode === "screen" && read();
    state.card.vertical = size.w < 380;
    state.card.long = saved?.ppm
      ? saved.ppm * (saved.dpr / dpr) * CARD.w
      : Math.min(320, size.w * 0.7);
    setStep(2);
    if (mode === "camera") startCamera();
  }

  function toggleRef(key, on) {
    const button = $("arRefs").querySelector(`[data-ref="${key}"]`);
    const index = state.items.findIndex((i) => i.key === key);
    const show = on ?? index < 0;
    if (show && index < 0)
      state.items.push({
        ...REFS.find((r) => r.key === key),
        turns: 0,
        x: size.w / 2,
        y: size.h / 2
      });
    if (!show && index >= 0) {
      if (state.items[index] === state.selected) state.selected = state.items[0];
      state.items.splice(index, 1);
    }
    button.classList.toggle("active", show);
    button.setAttribute("aria-pressed", show);
  }

  // ---------- pointer and keyboard ----------
  const point = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  canvas.addEventListener("pointerdown", (e) => {
    const p = point(e);
    if (state.step === 2) {
      const b = cardBox();
      const resize =
        Math.hypot(p.x - (state.card.x + b.w / 2), p.y - (state.card.y + b.h / 2)) < 28;
      if (resize) drag = { resize: true };
      else if (Math.abs(p.x - state.card.x) <= b.w / 2 && Math.abs(p.y - state.card.y) <= b.h / 2)
        drag = { target: state.card, dx: p.x - state.card.x, dy: p.y - state.card.y };
    } else {
      const hit = [...state.items].reverse().find((i) => {
        const b = boxOf(i);
        return Math.abs(p.x - i.x) <= b.w / 2 && Math.abs(p.y - i.y) <= b.h / 2;
      });
      if (!hit) return;
      state.items.push(...state.items.splice(state.items.indexOf(hit), 1)); // bring to front
      state.selected = hit;
      drag = { target: hit, dx: p.x - hit.x, dy: p.y - hit.y };
      draw();
    }
    if (drag) canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const p = point(e);
    if (drag.resize) {
      // Grow from the centre so the card stays where the user put it.
      const long = state.card.vertical
        ? Math.abs(p.y - state.card.y)
        : Math.abs(p.x - state.card.x);
      return setCard(long * 2);
    }
    drag.target.x = clamp(p.x - drag.dx, 0, size.w);
    drag.target.y = clamp(p.y - drag.dy, 0, size.h);
    draw();
  });
  ["pointerup", "pointercancel"].forEach((t) => canvas.addEventListener(t, () => (drag = null)));

  function rotateSelected() {
    const item = state.selected;
    if (!item) return;
    item.turns = (item.turns + 1) % 4;
    draw();
  }

  canvas.addEventListener("keydown", (e) => {
    const target = state.step === 3 ? state.selected : state.card;
    const step = e.shiftKey ? 20 : 4;
    const move = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step]
    }[e.key];
    if (move && target) {
      target.x = clamp(target.x + move[0], 0, size.w);
      target.y = clamp(target.y + move[1], 0, size.h);
      e.preventDefault();
      draw();
    } else if (e.key.toLowerCase() === "r" && state.step === 3) rotateSelected();
  });

  // ---------- resizing ----------
  function resize() {
    if (modal.hidden) return;
    const old = size;
    size = { w: stage.clientWidth, h: stage.clientHeight };
    const nextDpr = window.devicePixelRatio || 1;
    // Browser zoom changes how big a CSS pixel physically is.
    if (nextDpr !== dpr && state.mode === "screen") {
      state.ppm *= dpr / nextDpr;
      state.card.long *= dpr / nextDpr;
    }
    dpr = nextDpr;
    canvas.width = Math.round(size.w * dpr);
    canvas.height = Math.round(size.h * dpr);
    // The video is cropped to fill the stage, so its zoom changes with the stage.
    if (video.videoWidth) {
      const scale = Math.max(size.w / video.videoWidth, size.h / video.videoHeight);
      if (videoScale && scale !== videoScale) {
        state.ppm *= scale / videoScale;
        state.card.long *= scale / videoScale;
      }
      videoScale = scale;
    }
    if (old.w) {
      [...state.items, state.card].forEach((i) => {
        i.x += (size.w - old.w) / 2;
        i.y += (size.h - old.h) / 2;
      });
    }
    if (state.step === 2) sliderLimits();
    else if (state.ppm) showScale();
    draw();
  }
  new ResizeObserver(resize).observe(stage);
  window.addEventListener("resize", resize);
  video.addEventListener("loadedmetadata", resize);

  // ---------- open / close ----------
  function open(key) {
    opener = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("ar-open");
    size = { w: 0, h: 0 };
    state.items = [];
    $("arRefs")
      .querySelectorAll("button")
      .forEach((b) => b.classList.remove("active"));
    state.product = TRUE_SIZE.find((p) => p.key === key) || TRUE_SIZE[0];
    $("arProduct").value = state.product.key;
    resize();
    setMode("screen");
    $("arClose").focus();
  }
  function close() {
    stopCamera();
    modal.hidden = true;
    document.body.style.overflow = "";
    document.documentElement.classList.remove("ar-open");
    opener?.focus?.();
  }
  window.openSizeCheck = open;

  TRUE_SIZE.forEach((p) => $("arProduct").add(new Option(p.title, p.key)));
  CONTAINERS.forEach((c, i) => $("arContainer").add(new Option(c.name, i)));
  REFS.forEach((r) => {
    const b = Object.assign(document.createElement("button"), {
      type: "button",
      className: "ar-chip",
      textContent: r.title
    });
    b.dataset.ref = r.key;
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      toggleRef(r.key);
      state.selected = state.items.find((i) => i.key === r.key) || state.items[0];
      arrange();
    });
    $("arRefs").append(b);
  });

  modal
    .querySelectorAll(".ar-tabs button")
    .forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode)));
  slider.addEventListener("input", () => setCard(Number(slider.value)));
  $("arMinus").addEventListener("click", () => setCard(state.card.long - 0.5));
  $("arPlus").addEventListener("click", () => setCard(state.card.long + 0.5));
  $("arCardRotate").addEventListener("click", () => {
    state.card.vertical = !state.card.vertical;
    sliderLimits();
  });
  $("arFlip").addEventListener("click", () => {
    facing = facing === "environment" ? "user" : "environment";
    startCamera();
  });
  $("arLock").addEventListener("click", () => {
    if (state.mode === "camera" && !video.videoWidth)
      return note("The camera isn't running yet. Allow access, or choose Screen ruler.");
    state.ppm = state.card.long / CARD.w;
    if (state.mode === "screen") save({ ppm: state.ppm, dpr });
    startCompare();
  });
  $("arRecal").addEventListener("click", () => setMode(state.mode));
  $("arProduct").addEventListener("change", (e) =>
    setProduct(TRUE_SIZE.find((p) => p.key === e.target.value))
  );
  $("arContainer").addEventListener("change", checkFit);
  modal.querySelectorAll("[data-unit]").forEach((b) =>
    b.addEventListener("click", () => {
      state.unit = b.dataset.unit;
      modal.querySelectorAll("[data-unit]").forEach((x) => x.classList.toggle("active", x === b));
      updateInfo();
    })
  );
  modal.querySelector('[data-unit="cm"]').classList.add("active");
  $("arGrid").classList.add("active");
  $("arGrid").addEventListener("click", () => {
    state.grid = !state.grid;
    $("arGrid").classList.toggle("active", state.grid);
    draw();
  });
  $("arSide").addEventListener("click", () => {
    state.side = !state.side;
    $("arSide").classList.toggle("active", state.side);
    setProduct(state.product);
  });
  $("arRotate").addEventListener("click", rotateSelected);
  $("arCentre").addEventListener("click", () => {
    state.items.forEach((i) => (i.turns = 0));
    arrange();
  });
  $("arAdd").addEventListener("click", () => {
    modal.dispatchEvent(new CustomEvent("ar:add", { bubbles: true, detail: state.product }));
    $("arAdd").textContent = "ADDED ✓";
    setTimeout(() => ($("arAdd").textContent = "+ ADD TO BAG"), 900);
  });
  $("arClose").addEventListener("click", close);

  // Escape closes; Tab stays inside the dialog.
  modal.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      return close();
    }
    if (e.key !== "Tab") return;
    const list = [...modal.querySelectorAll("button, select, input, canvas")].filter(
      (el) => el.offsetParent
    );
    const first = list[0],
      last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
  // Release the camera while the tab is hidden.
  document.addEventListener("visibilitychange", () => {
    if (modal.hidden || state.mode !== "camera") return;
    if (document.hidden) stopCamera();
    else startCamera().then(resize);
  });
});

// LOADING SCREEN, OFFLINE POPUP, MISSING-MEDIA FALLBACKS
window.addEventListener("DOMContentLoaded", () => {
  // The loader hides itself with CSS after 3s; this just removes it afterwards.
  setTimeout(() => {
    document.getElementById("loader")?.remove();
    document.documentElement.classList.remove("loading");
  }, 3400);

  const pop = document.getElementById("offlinePop");
  const toast = document.getElementById("onlineToast");
  const status = document.getElementById("offlineStatus");
  let wasOffline = false,
    toastTimer;

  function update() {
    if (!navigator.onLine) {
      wasOffline = true;
      toast.hidden = true;
      status.textContent = "Waiting for a connection…";
      if (!pop.open) pop.showModal();
    } else if (wasOffline) {
      wasOffline = false;
      pop.close();
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => (toast.hidden = true), 2800);
    }
  }
  window.addEventListener("online", update);
  window.addEventListener("offline", update);
  document.getElementById("offlineRetry").addEventListener("click", () => {
    if (navigator.onLine) update();
    else status.textContent = "Still offline. Check your Wi-Fi or mobile data.";
  });
  document.getElementById("offlineDismiss").addEventListener("click", () => pop.close());
  update();

  // Friendly stand-ins when image-1.png or hero-video.mp4 aren't next to the page.
  const heroImg = document.querySelector(".hero-product-img");
  const standIn = () => {
    heroImg.removeEventListener("error", standIn);
    heroImg.removeAttribute("src");
  };
  if (heroImg.complete && !heroImg.naturalWidth) standIn();
  else heroImg.addEventListener("error", standIn);

  const video = document.getElementById("scrollVideo");
  const fallback = () => video.parentElement.classList.add("no-video");
  video.addEventListener("error", fallback);
  if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) fallback();
});
