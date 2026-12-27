/* =========================================================================
   ARABICANA CAFE — MULTI-TONE CURATED DEMO, SMOOTH SCROLL & AMBIENCE
   ========================================================================= */

const DEMO_CATEGORIES = [
  {
    id: "brews",
    title: "Coffee & Chai",
    subtitle: "Specialty espresso pulls, manual pours & house-blended kullad chai",
    items: [
      {
        id: "popcorn-cappuccino",
        name: "Popcorn Cappuccino",
        price: "185",
        numericPrice: 185,
        badge: "Signature",
        badgeTone: "terracotta",
        recommended: true,
        image: "assets/arabicana-coffee-bar.jpg",
        note: "Creamy espresso foam infused with roasted gourmet popcorn sweetness."
      },
      {
        id: "masala-kullad",
        name: "Masala Kullad — House Blend Tea",
        price: "60",
        numericPrice: 60,
        badge: "House Pour",
        badgeTone: "gold",
        note: "Slow-simmered Indian spices poured hot in an earthy clay kullad."
      },
      {
        id: "in-house-addiction",
        name: "In-House Addiction (6 Cold Brew Shots)",
        price: "260",
        numericPrice: 260,
        badge: "Brew Flight",
        badgeTone: "caramel",
        recommended: true,
        image: "assets/arabicana-drinks.jpg",
        note: "Hazelnut, Choco-Orange, Irish, Caramel, Cranberry & Sweet Mint sampler."
      },
      {
        id: "pour-over",
        name: "Artisan Pour Over / Chemex",
        price: "185",
        numericPrice: 185,
        badge: "Single Origin",
        badgeTone: "sage",
        note: "Clean manual filter extraction brewed table-fresh.",
        variants: ["Pour Over", "Chemex", "French Press", "Classic Vietnamese"]
      },
      {
        id: "classic-cappuccino",
        name: "Classic Cappuccino",
        price: "125",
        numericPrice: 125,
        note: "Fresh double espresso topped with velvety micro-foam."
      },
      {
        id: "layered-espresso-martini",
        name: "Layered Espresso Martini",
        price: "160",
        numericPrice: 160,
        note: "Three layered hazelnut & espresso creation topped with whipped cream."
      }
    ]
  },
  {
    id: "coolers",
    title: "Coolers & Shakes",
    subtitle: "Botanical house mocktails, coastal coolers & indulgent shakes",
    items: [
      {
        id: "ms-spicy",
        name: "Ms. Spicy",
        price: "220",
        numericPrice: 220,
        badge: "House Pick",
        badgeTone: "terracotta",
        recommended: true,
        image: "assets/arabicana-mocktail.jpg",
        note: "Crimson cranberry lifted with Tabasco tang and crisp green chilli."
      },
      {
        id: "lotus-biscoff-frappe",
        name: "Lotus Biscoff Frappe",
        price: "185",
        numericPrice: 185,
        badge: "Most Ordered",
        badgeTone: "caramel",
        note: "Spiced caramelized speculoos biscuit butter spun velvety cold."
      },
      {
        id: "masala-shikanji",
        name: "Masala Shikanji (Indo-Turkish)",
        price: "165",
        numericPrice: 165,
        badge: "Refreshing",
        badgeTone: "sage",
        note: "Fresh squeezed lime, black salt & toasted cumin over crushed ice."
      },
      {
        id: "red-velvet-monster",
        name: "Red Velvet Cheese Cake Shake",
        price: "220",
        numericPrice: 220,
        note: "Velvet red cocoa blended rich with cream cheese frosting notes."
      },
      {
        id: "thai-coconut",
        name: "Refreshing Thai Coconut",
        price: "255",
        numericPrice: 255,
        badge: "Natural",
        badgeTone: "sage",
        note: "Chilled tender coconut water with pineapple, honey, lime & garden mint."
      },
      {
        id: "rose-mint-ice-tea",
        name: "Real Rose & Sweet Mint Ice Tea",
        price: "155",
        numericPrice: 155,
        note: "Fragrant damask rose petals steeped crisp over cool garden mint."
      }
    ]
  },
  {
    id: "mains",
    title: "Steaks, Pizza & Wok",
    subtitle: "Signature kitchen plates built for relaxed sharing",
    items: [
      {
        id: "peri-peri-steak",
        name: "Peri Peri Cottage Cheese Steak",
        price: "320",
        numericPrice: 320,
        badge: "Chef's Choice",
        badgeTone: "terracotta",
        recommended: true,
        image: "assets/arabicana-steak-rice.jpg",
        note: "Grilled paneer steak with country-side sauce, herbed rice & sautéed veggies."
      },
      {
        id: "double-crust-cheese-burst",
        name: "Double Crust — Cheese Burst",
        price: "375",
        numericPrice: 375,
        badge: "Signature",
        badgeTone: "gold",
        image: "assets/arabicana-pizza.jpg",
        note: "Oozing cheese-stuffed crust topped with basil pesto, mushrooms & olives."
      },
      {
        id: "arabic-mezze-platter",
        name: "Arabic Mezze Platter",
        price: "360",
        numericPrice: 360,
        badge: "Shareable",
        badgeTone: "sage",
        image: "assets/arabicana-falafel.jpg",
        note: "Crisp falafel, silky hummus, warm pita & marinated Mediterranean sides."
      },
      {
        id: "dimsum",
        name: "Dimsum — Chef's Special",
        price: "150",
        numericPrice: 150,
        badge: "Guest Love",
        badgeTone: "terracotta",
        recommended: true,
        image: "assets/arabicana-dimsum-closeup.jpg",
        note: "Bamboo-steamed vegetable parcels served hot with fiery garlic chilli oil."
      },
      {
        id: "baked-veg-lasagne",
        name: "Baked Veg. Lasagne",
        price: "340",
        numericPrice: 340,
        note: "Layered pasta sheets baked molten with rich sauces & toasted farmer's bread."
      },
      {
        id: "pide",
        name: "Turkish Pide Flatbread",
        price: "290",
        numericPrice: 290,
        note: "Hand-shaped Turkish flatbread stuffed with chef's roasted herb toppings."
      }
    ]
  },
  {
    id: "bites",
    title: "Wraps & Quick Bites",
    subtitle: "Crisp table starters, artisan subs & Middle Eastern rolls",
    items: [
      {
        id: "falafel-hummus-wrap",
        name: "Falafel & Hummus Wrap",
        price: "210",
        numericPrice: 210,
        badge: "Popular",
        badgeTone: "sage",
        recommended: true,
        image: "assets/arabicana-falafel.jpg",
        note: "Crisp herb-spiced chickpea falafel folded with creamy tahini hummus."
      },
      {
        id: "mushroom-vol-au-vents",
        name: "Mushroom Vol-au-vents",
        price: "210",
        numericPrice: 210,
        badge: "Pastry Craft",
        badgeTone: "caramel",
        note: "Flaky puff pastry cups brimming with seasoned creamy mushrooms & cheese."
      },
      {
        id: "peri-peri-cheese-burger",
        name: "Crunchy Peri Peri Cheese Burger",
        price: "200",
        numericPrice: 200,
        note: "Toasted brioche bun with crisp spiced vegetable patty & molten cheddar."
      },
      {
        id: "baked-corn-nachos",
        name: "Baked Corn Cheesy Nachos",
        price: "200",
        numericPrice: 200,
        note: "Oven-baked corn chilli cheese dip spooned hot over tortilla crisps."
      },
      {
        id: "paneer-popcorns",
        name: "Paneer Popcorns",
        price: "210",
        numericPrice: 210,
        note: "Golden bite-sized cottage cheese served with peri-peri aioli & sour cream."
      }
    ]
  },
  {
    id: "desserts",
    title: "Desserts",
    subtitle: "Warm chocolate bakes, classic Italian picks & loaded sundaes",
    items: [
      {
        id: "brownie-nutella",
        name: "Chocolate Brownie with Nutella & Hazelnut",
        price: "160",
        numericPrice: 160,
        badge: "Signature",
        badgeTone: "terracotta",
        recommended: true,
        note: "Rich fudge brownie finished with warm Nutella & roasted hazelnuts."
      },
      {
        id: "gadbad-sundae",
        name: "Mumbai Streets \"Gadbad\" Sundae",
        price: "180",
        numericPrice: 180,
        badge: "House Fun",
        badgeTone: "gold",
        note: "Triple-scoop layered sundae inspired by iconic Mumbai street nostalgia."
      },
      {
        id: "affogato",
        name: "Espresso Affogato",
        price: "140",
        numericPrice: 140,
        note: "Velvety vanilla ice cream drowned under a piping-hot shot of espresso."
      },
      {
        id: "chocolicious-sundae",
        name: "Choco-licious Tripple Sundae",
        price: "190",
        numericPrice: 190,
        note: "Three decadent dark-chocolate scoops layered with crisp cocoa sauce."
      }
    ]
  }
];

DEMO_CATEGORIES.forEach((cat) => {
  cat.items.forEach((item) => {
    item.categoryTitle = cat.title;
    item.categoryId = cat.id;
  });
});

// =========================================================================
// SOOTHING WEB AUDIO AMBIENCE ENGINE
// =========================================================================
class CafeAmbienceAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.isPlaying = false;
    this.loopTimer = null;
    this.noiseNode = null;
    this.chordIndex = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  playWelcomeChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [293.66, 369.99, 440.0, 554.37, 659.25];
    notes.forEach((freq, idx) => {
      this.triggerBellNote(freq, ctx.currentTime + idx * 0.14, 2.5, 0.055 - idx * 0.006);
    });
  }

  triggerBellNote(freq, startTime, duration = 2.4, peakGain = 0.038) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const sub = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    sub.type = "triangle";
    sub.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, startTime);

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.12;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    sub.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);

    osc.start(startTime);
    sub.start(startTime);
    osc.stop(startTime + duration + 0.05);
    sub.stop(startTime + duration + 0.05);
  }

  startWarmMistNoise() {
    if (!this.ctx || !this.master || this.noiseNode) return;
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 0.35;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 340;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.value = 0.075;

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.master);
    noise.start();
    this.noiseNode = noise;
  }

  startAmbience() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
    this.master.gain.exponentialRampToValueAtTime(0.65, now + 0.8);

    if (this.isPlaying) return;
    this.isPlaying = true;
    this.playWelcomeChime();
    this.startWarmMistNoise();

    const chords = [
      [146.83, 220.0, 277.18, 329.63],
      [196.0, 246.94, 293.66, 369.99],
      [164.81, 246.94, 293.66, 392.0],
      [220.0, 277.18, 329.63, 392.0]
    ];

    const scheduleChord = () => {
      if (!this.isPlaying || !this.ctx) return;
      const chord = chords[this.chordIndex % chords.length];
      this.chordIndex += 1;
      const base = this.ctx.currentTime + 0.05;
      chord.forEach((f, idx) => this.triggerBellNote(f, base + idx * 0.28, 3.8, 0.024));
    };

    this.loopTimer = window.setInterval(scheduleChord, 4400);
    window.setTimeout(scheduleChord, 1600);
  }

  stopAmbience() {
    if (!this.ctx || !this.master) return;
    this.isPlaying = false;
    if (this.loopTimer) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.noiseNode) {
      try {
        this.noiseNode.stop();
      } catch (_err) {
        // Ignore already stopped source
      }
      this.noiseNode = null;
    }
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
  }

  toggle() {
    if (this.isPlaying) {
      this.stopAmbience();
      return false;
    }
    this.startAmbience();
    return true;
  }
}

const ambienceAudio = new CafeAmbienceAudio();

// =========================================================================
// SMOOTH INERTIAL SCROLLING & REVEAL CHOREOGRAPHY
// =========================================================================
function initSmoothScrollAndReveals() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmallMobile = window.innerWidth <= 760;
  const revealTargets = document.querySelectorAll("[data-reveal]");

  if (reducedMotion || isSmallMobile || !("IntersectionObserver" in window)) {
    revealTargets.forEach((node) => node.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((node) => observer.observe(node));
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const dest = document.querySelector(targetId);
      if (!dest) return;
      event.preventDefault();
      dest.classList.add("is-visible");
      dest.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    });
  });
}

// =========================================================================
// FALLING PINK BLOSSOM PETALS (OFFSCREEN SPRITE CACHE FOR 60 FPS MOBILE)
// =========================================================================
function initBlossomPetals() {
  const canvas = document.getElementById("blossom-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const colors = [
    "rgba(244, 174, 192, 0.8)",
    "rgba(251, 212, 222, 0.88)",
    "rgba(232, 138, 162, 0.72)",
    "rgba(248, 192, 206, 0.84)"
  ];

  // Pre-render 4 crisp offscreen petal sprites once (zero per-frame Bezier overhead)
  const sprites = colors.map((col) => {
    const off = document.createElement("canvas");
    off.width = 24;
    off.height = 24;
    const octx = off.getContext("2d");
    octx.translate(12, 12);
    octx.fillStyle = col;
    octx.beginPath();
    octx.moveTo(0, -9);
    octx.bezierCurveTo(8, -4, 7, 6, 0, 9);
    octx.bezierCurveTo(-7, 6, -8, -4, 0, -9);
    octx.fill();
    return off;
  });

  function resize() {
    const mobile = window.innerWidth <= 760;
    const dpr = mobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createPetal(initial = false) {
    const isIntro = el.introCurtain && !el.introCurtain.classList.contains("is-dismissed");
    const spawnNearCanopy = !initial && isIntro && width > 760 && Math.random() < 0.5;
    return {
      x: spawnNearCanopy
        ? Math.random() * Math.min(width || 1200, 460)
        : Math.random() * (width || 1200),
      y: initial
        ? Math.random() * (height || 800)
        : spawnNearCanopy
          ? 24 + Math.random() * 140
          : -18 - Math.random() * 32,
      scale: 0.58 + Math.random() * 0.56,
      speedY: 32 + Math.random() * 38,
      speedX: spawnNearCanopy ? 10 + Math.random() * 24 : -14 + Math.random() * 28,
      swayAmp: 12 + Math.random() * 18,
      swayPhase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (-0.9 + Math.random() * 1.8),
      sprite: sprites[Math.floor(Math.random() * sprites.length)]
    };
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });

  const isMobile = width <= 760;
  const petals = Array.from({ length: isMobile ? 14 : 36 }, () => createPetal(true));
  let lastTime = performance.now();
  let wasDrawing = true;

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    const introOpen = !el.introCurtain.classList.contains("is-dismissed");
    const mobileView = width <= 760;
    const activeCount = introOpen ? petals.length : (mobileView ? 0 : 16);

    if (activeCount === 0) {
      if (wasDrawing) {
        ctx.clearRect(0, 0, width, height);
        wasDrawing = false;
      }
      window.setTimeout(() => window.requestAnimationFrame(tick), 450);
      return;
    }

    wasDrawing = true;
    if (!document.hidden) {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < activeCount; i++) {
        const p = petals[i];
        p.swayPhase += 1.3 * dt;
        p.x += (p.speedX + Math.sin(p.swayPhase) * p.swayAmp) * dt;
        p.y += p.speedY * dt;
        p.rot += p.rotSpeed * dt;

        if (p.y > height + 24 || p.x < -30 || p.x > width + 30) {
          petals[i] = createPetal(false);
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          const sz = 24 * p.scale;
          ctx.drawImage(p.sprite, -sz * 0.5, -sz * 0.5, sz, sz);
          ctx.restore();
        }
      }
    }

    window.requestAnimationFrame(tick);
  }

  window.requestAnimationFrame(tick);
}

function initHeroGallery() {
  const slides = Array.from(document.querySelectorAll("#hero-slides .hero-main-img"));
  const dots = Array.from(document.querySelectorAll(".hero-scene-pills .scene-dot"));
  const titleEl = document.getElementById("hero-slide-title");
  const subEl = document.getElementById("hero-slide-sub");
  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoTimer = null;

  function showSlide(nextIdx) {
    currentIndex = nextIdx % slides.length;
    slides.forEach((img, idx) => img.classList.toggle("is-active", idx === currentIndex));
    dots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === currentIndex));
    const activeImg = slides[currentIndex];
    if (titleEl && activeImg.dataset.slideTitle) titleEl.textContent = activeImg.dataset.slideTitle;
    if (subEl && activeImg.dataset.slideSub) subEl.textContent = activeImg.dataset.slideSub;
  }

  function startRotation() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (autoTimer) window.clearInterval(autoTimer);
    autoTimer = window.setInterval(() => showSlide(currentIndex + 1), 5200);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.slideIdx || 0);
      showSlide(idx);
      startRotation();
    });
  });

  startRotation();
}

// =========================================================================
// STATE & DOM
// =========================================================================
const state = {
  activeCategory: DEMO_CATEGORIES[0].id,
  searchQuery: "",
  tray: [],
  activeModalItem: null,
  activeVariant: null
};

const el = {
  introCurtain: document.getElementById("intro-curtain"),
  enterCafeBtn: document.getElementById("enter-cafe-btn"),
  soundToggle: document.getElementById("sound-toggle"),
  soundToggleLabel: document.getElementById("sound-toggle-label"),
  replayIntro: document.getElementById("replay-intro"),
  categoryTabs: document.getElementById("category-tabs"),
  menuCatalog: document.getElementById("menu-catalog"),
  menuSearch: document.getElementById("menu-search"),
  clearSearch: document.getElementById("clear-search"),
  menuResultSummary: document.getElementById("menu-result-summary"),
  navTrayCount: document.getElementById("nav-tray-count"),
  floatingTrayDock: document.getElementById("floating-tray-dock"),
  dockCountText: document.getElementById("dock-count-text"),
  dockTotalText: document.getElementById("dock-total-text"),
  openTrayBtn: document.getElementById("open-tray-btn"),
  dockOpenDrawer: document.getElementById("dock-open-drawer"),
  trayDrawer: document.getElementById("tray-drawer"),
  closeTrayDrawer: document.getElementById("close-tray-drawer"),
  trayItemsList: document.getElementById("tray-items-list"),
  trayTotalAmount: document.getElementById("tray-total-amount"),
  clearTrayBtn: document.getElementById("clear-tray-btn"),
  whatsappOrderLink: document.getElementById("whatsapp-order-link"),
  dishModal: document.getElementById("dish-modal"),
  closeDishModal: document.getElementById("close-dish-modal"),
  modalMediaWrap: document.getElementById("modal-media-wrap"),
  modalDishImg: document.getElementById("modal-dish-img"),
  modalDishCategory: document.getElementById("modal-dish-category"),
  modalDishName: document.getElementById("modal-dish-name"),
  modalDishPrice: document.getElementById("modal-dish-price"),
  modalDishDesc: document.getElementById("modal-dish-desc"),
  modalDishVariants: document.getElementById("modal-dish-variants"),
  modalAddTray: document.getElementById("modal-add-tray")
};

function syncAudioUi(playing) {
  el.soundToggle.classList.toggle("is-playing", playing);
  el.soundToggle.setAttribute("aria-pressed", String(playing));
  el.soundToggleLabel.textContent = playing ? "Calm On" : "Sound Off";
}

function enterCafeExperience() {
  ambienceAudio.startAmbience();
  syncAudioUi(true);
  el.introCurtain.classList.add("is-dismissed");
  document.body.classList.remove("intro-locked");
}

function reopenIntro() {
  el.introCurtain.classList.remove("is-dismissed");
  document.body.classList.add("intro-locked");
  const animatedNodes = el.introCurtain.querySelectorAll(
    "svg, .intro-glass-bezel, .flower-cluster, .intro-logo-halo, .intro-official-logo, .intro-kicker, .intro-subbrand, .intro-caption, .intro-actions"
  );
  animatedNodes.forEach((node) => {
    node.style.animation = "none";
    void node.offsetWidth;
    node.style.animation = "";
  });
}

// =========================================================================
// CLEAN TABBED CATALOG RENDERER
// =========================================================================
function renderCategoryTabs() {
  el.categoryTabs.innerHTML = "";
  DEMO_CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-tab-btn${state.activeCategory === cat.id && !state.searchQuery ? " is-active" : ""}`;
    btn.textContent = cat.title;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(state.activeCategory === cat.id));
    btn.addEventListener("click", () => {
      state.activeCategory = cat.id;
      if (state.searchQuery) {
        state.searchQuery = "";
        el.menuSearch.value = "";
        el.clearSearch.hidden = true;
      }
      renderCategoryTabs();
      renderMenuCatalog();
    });
    el.categoryTabs.appendChild(btn);
  });
}

function renderMenuCatalog() {
  el.menuCatalog.innerHTML = "";
  const query = state.searchQuery.trim().toLowerCase();

  let itemsToShow = [];
  if (query) {
    DEMO_CATEGORIES.forEach((cat) => {
      cat.items.forEach((item) => {
        if (
          item.name.toLowerCase().includes(query) ||
          item.note.toLowerCase().includes(query) ||
          cat.title.toLowerCase().includes(query)
        ) {
          itemsToShow.push(item);
        }
      });
    });
    el.menuResultSummary.textContent = `Showing ${itemsToShow.length} match${itemsToShow.length === 1 ? "" : "es"} across curated menu`;
  } else {
    const currentCat = DEMO_CATEGORIES.find((c) => c.id === state.activeCategory) || DEMO_CATEGORIES[0];
    itemsToShow = currentCat.items;
    el.menuResultSummary.textContent = `${currentCat.title} · ${currentCat.subtitle}`;
  }

  if (itemsToShow.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state-box";
    const msg = document.createElement("p");
    msg.append('No curated items matched "', state.searchQuery, '". Clear search to switch back to tabs.');
    emptyBox.appendChild(msg);
    el.menuCatalog.appendChild(emptyBox);
    return;
  }

  itemsToShow.forEach((item) => {
    const card = document.createElement("article");
    card.className = `dish-card${item.recommended ? " is-recommended" : ""}`;

    const thumbHtml = item.image
      ? `<img src="${item.image}" alt="${item.name}" class="dish-thumb" loading="lazy" />`
      : "";

    const tone = item.badgeTone || "gold";

    card.innerHTML = `
      ${thumbHtml}
      <div class="dish-info">
        <div class="dish-title-row">
          <h3 class="dish-title">${item.name}</h3>
          ${item.badge ? `<span class="dish-tag tone-${tone}">${item.badge}</span>` : ""}
        </div>
        <p class="dish-note">${item.note}</p>
      </div>
      <div class="dish-right">
        <span class="dish-price">₹${item.price}</span>
        <button type="button" class="dish-plus-btn" aria-label="Add ${item.name} to tray" data-add-id="${item.id}">+</button>
      </div>
    `;

    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-add-id]")) {
        event.stopPropagation();
        addToTray(item);
        return;
      }
      openDishModal(item);
    });

    el.menuCatalog.appendChild(card);
  });
}

// =========================================================================
// MODAL & TABLE TRAY
// =========================================================================
function openDishModal(item) {
  state.activeModalItem = item;
  state.activeVariant = item.variants ? item.variants[0] : null;

  el.modalDishCategory.textContent = item.categoryTitle;
  el.modalDishName.textContent = item.name;
  el.modalDishPrice.textContent = `₹${item.price}`;
  el.modalDishDesc.textContent = item.note;

  if (item.image) {
    el.modalDishImg.src = item.image;
    el.modalDishImg.alt = item.name;
    el.modalMediaWrap.hidden = false;
  } else {
    el.modalMediaWrap.hidden = true;
  }

  if (item.variants && item.variants.length > 0) {
    el.modalDishVariants.hidden = false;
    el.modalDishVariants.innerHTML = "";
    item.variants.forEach((variant) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `variant-pill${state.activeVariant === variant ? " is-selected" : ""}`;
      btn.textContent = variant;
      btn.addEventListener("click", () => {
        state.activeVariant = variant;
        Array.from(el.modalDishVariants.children).forEach((child) => {
          child.classList.toggle("is-selected", child === btn);
        });
      });
      el.modalDishVariants.appendChild(btn);
    });
  } else {
    el.modalDishVariants.hidden = true;
    el.modalDishVariants.innerHTML = "";
  }

  el.dishModal.hidden = false;
}

function closeDishModal() {
  el.dishModal.hidden = true;
  state.activeModalItem = null;
  state.activeVariant = null;
}

function addToTray(item, variantLabel = null) {
  const key = variantLabel ? `${item.id}::${variantLabel}` : item.id;
  const existing = state.tray.find((entry) => entry.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.tray.push({
      key,
      name: variantLabel ? `${item.name} (${variantLabel})` : item.name,
      unitPrice: item.numericPrice || 0,
      qty: 1
    });
  }
  updateTrayUi();
}

function updateTrayUi() {
  const totalCount = state.tray.reduce((sum, entry) => sum + entry.qty, 0);
  const totalRupees = state.tray.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);

  el.navTrayCount.textContent = String(totalCount);
  el.floatingTrayDock.hidden = totalCount === 0;
  el.dockCountText.textContent = `${totalCount} item${totalCount === 1 ? "" : "s"} shortlisted`;
  el.dockTotalText.textContent = `Est. ₹${totalRupees}`;
  el.trayTotalAmount.textContent = `₹${totalRupees}`;

  el.trayItemsList.innerHTML = "";
  if (state.tray.length === 0) {
    el.trayItemsList.innerHTML = `<p style="color: var(--text-muted); font-size: 0.88rem;">Your table tray is empty. Tap + on any dish to build a quick shortlist.</p>`;
  } else {
    state.tray.forEach((entry, index) => {
      const row = document.createElement("div");
      row.className = "tray-row";
      row.innerHTML = `
        <div>
          <strong>${entry.name}</strong>
          <span>₹${entry.unitPrice} each</span>
        </div>
        <div class="qty-controls">
          <button type="button" data-qty="-1" aria-label="Decrease quantity">−</button>
          <span>${entry.qty}</span>
          <button type="button" data-qty="1" aria-label="Increase quantity">+</button>
        </div>
      `;
      row.querySelector('[data-qty="-1"]').addEventListener("click", () => {
        entry.qty -= 1;
        if (entry.qty <= 0) state.tray.splice(index, 1);
        updateTrayUi();
      });
      row.querySelector('[data-qty="1"]').addEventListener("click", () => {
        entry.qty += 1;
        updateTrayUi();
      });
      el.trayItemsList.appendChild(row);
    });
  }

  const lines = state.tray.map((entry) => `• ${entry.qty}x ${entry.name} (₹${entry.unitPrice})`);
  const message = encodeURIComponent(
    `Hello Arabicana Cafe Mansarovar! Here is our shortlisted table selection:\n\n${lines.join("\n")}\n\nEstimated Total: ₹${totalRupees}`
  );
  el.whatsappOrderLink.href = `https://wa.me/919784733160?text=${message}`;
}

// =========================================================================
// INIT
// =========================================================================
function init() {
  renderCategoryTabs();
  renderMenuCatalog();
  updateTrayUi();
  initSmoothScrollAndReveals();
  initBlossomPetals();
  initHeroGallery();

  el.enterCafeBtn.addEventListener("click", enterCafeExperience);
  el.replayIntro.addEventListener("click", reopenIntro);

  el.soundToggle.addEventListener("click", () => {
    syncAudioUi(ambienceAudio.toggle());
  });

  el.menuSearch.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    el.clearSearch.hidden = state.searchQuery.length === 0;
    renderCategoryTabs();
    renderMenuCatalog();
  });

  el.clearSearch.addEventListener("click", () => {
    state.searchQuery = "";
    el.menuSearch.value = "";
    el.clearSearch.hidden = true;
    renderCategoryTabs();
    renderMenuCatalog();
    el.menuSearch.focus();
  });

  el.closeDishModal.addEventListener("click", closeDishModal);
  el.dishModal.addEventListener("click", (event) => {
    if (event.target === el.dishModal) closeDishModal();
  });

  el.modalAddTray.addEventListener("click", () => {
    if (state.activeModalItem) {
      addToTray(state.activeModalItem, state.activeVariant);
      closeDishModal();
    }
  });

  const openTray = () => {
    el.trayDrawer.hidden = false;
  };
  const closeTray = () => {
    el.trayDrawer.hidden = true;
  };

  el.openTrayBtn.addEventListener("click", openTray);
  el.dockOpenDrawer.addEventListener("click", openTray);
  el.closeTrayDrawer.addEventListener("click", closeTray);
  el.trayDrawer.addEventListener("click", (event) => {
    if (event.target === el.trayDrawer) closeTray();
  });

  el.clearTrayBtn.addEventListener("click", () => {
    state.tray = [];
    updateTrayUi();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!el.dishModal.hidden) closeDishModal();
      if (!el.trayDrawer.hidden) closeTray();
      if (!el.introCurtain.classList.contains("is-dismissed")) enterCafeExperience();
    }
  });
}

init();
