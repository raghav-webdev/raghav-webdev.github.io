// Product Catalog Data
const PRODUCTS = {
  "The Draped Silk Gown": {
    name: "The Draped Silk Gown",
    category: "01 / READY-TO-WEAR",
    price: 1250,
    img: "https://www.mytheresa.com/media/1094/1238/100/27/P01039251_d1.jpg",
    desc: "Bias-cut in Lake Como from 28-momme organic mulberry silk. Features an asymmetric fluid neckline and hand-rolled French seams.",
    sizes: ["36 IT", "38 IT", "40 IT", "42 IT"]
  },
  "Sculptural Molten Collar": {
    name: "Sculptural Molten Collar",
    category: "02 / FINE JEWELRY",
    price: 680,
    img: "https://tse1.explicit.bing.net/th/id/OIP.LH6vpTclcEIdNJkYCE1_vQHaHa?r=0&w=550&h=550&rs=1&pid=ImgDetMain&o=7&rm=3",
    desc: "Hand-carved in wax and cast in recycled 18k gold vermeil by master goldsmiths in Arezzo. Hinged ergonomic clasp.",
    sizes: ["ONE SIZE"]
  },
  "The Atelier Tote": {
    name: "The Atelier Tote",
    category: "04 / ACCESSORIES",
    price: 1950,
    img: "https://us.atpatelier.com/cdn/shop/files/Treviso_Black_Nappa_Large_Tote_Bag_Fall_2024_ATP_Atelier_Inside.jpg?v=1719926931&width=1500",
    desc: "Vegetable-tanned full-grain Italian nappa leather with unlined suede interior, hand-painted edges, and concealed magnetic closure.",
    sizes: ["MEDIUM", "LARGE"]
  },
  "Alabaster Vessel": {
    name: "Alabaster Vessel & Pedestal",
    category: "03 / ATELIER HOME",
    price: 540,
    img: "https://i.etsystatic.com/36587005/r/il/a6603e/7179165387/il_600x600.7179165387_90j4.jpg",
    desc: "Turned from a single block of translucent Volterra alabaster. Each vessel carries unique mineral veining signed by the artisan.",
    sizes: ["EDITION OF 50"]
  }
};

// Material Archive Data
const MATERIALS = {
  silk: {
    coords: "45.8081° N, 9.0852° E · COMO, ITALY",
    title: "28-Momme Mulberry Silk",
    desc: "Woven on shuttle looms in Como for fluid liquid drape and luminous matte depth. Biodegradable, unbleached, and dyed with botanical mineral pigments.",
    pills: ["WEIGHT: 120 GSM", "CERTIFICATION: OEKO-TEX®", "FINISH: SAND-WASHED"],
    img: "https://www.mytheresa.com/media/1094/1238/100/27/P01039251_d1.jpg",
    product: "The Draped Silk Gown"
  },
  wool: {
    coords: "45.5628° N, 8.0583° E · BIELLA, ITALY",
    title: "Double-Faced Virgin Wool",
    desc: "Milled using pure Alpine spring water in Biella, creating a breathable, architectural felt that holds sculptural tailoring without stiff canvasing.",
    pills: ["WEIGHT: 410 GSM", "ORIGIN: RWS CERTIFIED", "WEAVE: DOUBLE-TWILL"],
    img: "https://kufrilifefabrics.com/cdn/shop/files/fall-woven-fabrics-2_600x600_crop_center.jpg?v=1730912182",
    product: "The Draped Silk Gown"
  },
  gold: {
    coords: "43.4633° N, 11.8796° E · AREZZO, ITALY",
    title: "Lost-Wax 18k Vermeil",
    desc: "100% RJC-certified recycled sterling silver core plated with 5 microns of 18k champagne gold, hand-burnished with agate tools.",
    pills: ["PURITY: 750/1000 AU", "PROCESS: LOST-WAX CAST", "NICKEL-FREE"],
    img: "https://tse1.explicit.bing.net/th/id/OIP.LH6vpTclcEIdNJkYCE1_vQHaHa?r=0&w=550&h=550&rs=1&pid=ImgDetMain&o=7&rm=3",
    product: "Sculptural Molten Collar"
  },
  stone: {
    coords: "43.4018° N, 10.8617° E · VOLTERRA, ITALY",
    title: "Hand-Turned Alabaster",
    desc: "Quarried from subterranean Etruscan veins in Tuscany and lathe-turned by third-generation stone masters, finished with organic beeswax.",
    pills: ["DENSITY: 2.3 G/CM³", "SEALANT: RAW BEESWAX", "NUMBERED EDITION"],
    img: "https://i.etsystatic.com/36587005/r/il/a6603e/7179165387/il_600x600.7179165387_90j4.jpg",
    product: "Alabaster Vessel"
  }
};

const FILM_CHAPTERS = [
  {
    tag: "CHAPTER I · 00:14:08",
    title: "Silence & Architectural Drape",
    img: "https://media.istockphoto.com/id/1296111532/photo/portrait-of-a-young-beautiful-bride-in-full-growth-girl-posing-in-a-room-near-the-window.jpg?s=170667a&w=0&k=20&c=fNd02PxEnmvh8uCGIeM2siYgSMlplYXm0TiQBCGhJ0w="
  },
  {
    tag: "CHAPTER II · 00:29:16",
    title: "Light Across Como Silk & Wool",
    img: "https://kufrilifefabrics.com/cdn/shop/files/fall-woven-fabrics-2_600x600_crop_center.jpg?v=1730912182"
  },
  {
    tag: "CHAPTER III · 00:42:03",
    title: "Hands of the Tuscan Atelier",
    img: "https://images.stockcake.com/public/4/2/c/42ce6fa8-103e-40c5-88ac-bcf883430005/artisan-crafting-pottery-stockcake.jpg"
  }
];

// Preloader Removal
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("loaded");
  }, 950);
});

// Magnetic Editorial Cursor
const cursor = document.getElementById("editorialCursor");
const cursorLabel = document.getElementById("cursorLabel");
let mouseX = 0, mouseY = 0, curX = 0, curY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  curX += (mouseX - curX) * 0.18;
  curY += (mouseY - curY) * 0.18;
  cursor.style.left = curX + "px";
  cursor.style.top = curY + "px";
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll("[data-label]").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursorLabel.textContent = el.getAttribute("data-label");
    cursor.classList.add("active-pill");
  });
  el.addEventListener("mouseleave", () => {
    cursor.classList.remove("active-pill");
  });
});

// Scroll Reveal & Subtle Hero Parallax
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const heroImg = document.getElementById("heroParallaxImg");
window.addEventListener("scroll", () => {
  if (heroImg && window.scrollY < window.innerHeight) {
    heroImg.style.transform = `translateY(${window.scrollY * 0.08}px)`;
  }
}, { passive: true });

// Web Audio Ambient Atelier Soundscape
let audioCtx = null, isPlaying = false, masterGain = null;
const soundToggle = document.getElementById("soundToggle");
const soundLabel = document.getElementById("soundLabel");

soundToggle.addEventListener("click", () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.035;
    masterGain.connect(audioCtx.destination);

    [110, 164.81, 220, 329.63].forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      osc.type = "sine";
      osc.frequency.value = freq;
      filter.type = "lowpass";
      filter.frequency.value = 420;
      osc.connect(filter);
      filter.connect(masterGain);
      osc.start();
    });
  }

  if (!isPlaying) {
    audioCtx.resume();
    masterGain.gain.setTargetAtTime(0.04, audioCtx.currentTime, 0.5);
    isPlaying = true;
    soundToggle.classList.add("playing");
    soundLabel.textContent = "ATELIER SOUND: ON";
  } else {
    masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.4);
    isPlaying = false;
    soundToggle.classList.remove("playing");
    soundLabel.textContent = "ATELIER SOUND: OFF";
  }
});

// Material Archive Swatch Switcher
let activeMatProduct = "The Draped Silk Gown";
document.querySelectorAll(".swatch-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".swatch-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const m = MATERIALS[btn.dataset.mat];
    document.getElementById("matCoords").textContent = m.coords;
    document.getElementById("matTitle").textContent = m.title;
    document.getElementById("matDesc").textContent = m.desc;
    document.getElementById("matImg").src = m.img;
    document.getElementById("matPills").innerHTML = m.pills.map(p => `<span>${p}</span>`).join("");
    activeMatProduct = m.product;
  });
});

document.getElementById("matProductLink").addEventListener("click", () => {
  openQuickView(activeMatProduct);
});

// Lookbook Pulsing Coordinate Pins
document.querySelectorAll(".hotspot-pin").forEach((pin) => {
  pin.addEventListener("click", (e) => {
    e.stopPropagation();
    const target = document.getElementById(pin.dataset.pin);
    const wasOpen = target.classList.contains("visible");
    document.querySelectorAll(".hotspot-card").forEach(c => c.classList.remove("visible"));
    if (!wasOpen) target.classList.add("visible");
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".hotspot-card").forEach(c => c.classList.remove("visible"));
});

// Drawers & Modals Management
const backdrop = document.getElementById("backdrop");
const qvDrawer = document.getElementById("quickViewDrawer");
const bagDrawer = document.getElementById("bagDrawer");
const conciergeDrawer = document.getElementById("conciergeDrawer");
let currentProduct = null;
let selectedSize = "36 IT";
let bag = [];

function closeAllOverlays() {
  backdrop.classList.remove("open");
  qvDrawer.classList.remove("open");
  bagDrawer.classList.remove("open");
  conciergeDrawer.classList.remove("open");
  document.getElementById("searchModal").classList.remove("open");
  document.getElementById("filmModal").classList.remove("open");
}

backdrop.addEventListener("click", closeAllOverlays);
document.getElementById("closeQvBtn").addEventListener("click", closeAllOverlays);
document.getElementById("closeBagBtn").addEventListener("click", closeAllOverlays);
document.getElementById("closeConciergeBtn").addEventListener("click", closeAllOverlays);

function openQuickView(itemName) {
  const p = PRODUCTS[itemName];
  if (!p) return;
  currentProduct = p;
  document.getElementById("qvCategory").textContent = p.category;
  document.getElementById("qvImg").src = p.img;
  document.getElementById("qvTitle").textContent = p.name;
  document.getElementById("qvPrice").textContent = `$${p.price.toLocaleString()}`;
  document.getElementById("qvDesc").textContent = p.desc;

  const sizeRow = document.getElementById("sizeRow");
  sizeRow.innerHTML = p.sizes.map((s, idx) =>
    `<button class="size-pill ${idx === 0 ? 'selected' : ''}">${s}</button>`
  ).join("");
  selectedSize = p.sizes[0];

  sizeRow.querySelectorAll(".size-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      sizeRow.querySelectorAll(".size-pill").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedSize = btn.textContent;
    });
  });

  closeAllOverlays();
  backdrop.classList.add("open");
  qvDrawer.classList.add("open");
}

document.querySelectorAll(".discover-btn").forEach(btn => {
  btn.addEventListener("click", () => openQuickView(btn.dataset.item));
});

document.querySelectorAll(".bento-card .img-wrap").forEach(wrap => {
  wrap.addEventListener("click", () => {
    const card = wrap.closest(".bento-card");
    openQuickView(card.dataset.product);
  });
});

// Shopping Bag Logic
function renderBag() {
  const bagList = document.getElementById("bagList");
  const bagCount = document.getElementById("bagCount");
  const bagTotal = document.getElementById("bagTotal");

  bagCount.textContent = String(bag.length).padStart(2, "0");

  if (bag.length === 0) {
    bagList.innerHTML = `<p class="bag-empty">Your private client bag is currently empty.</p>`;
    bagTotal.textContent = "$0";
    return;
  }

  let total = 0;
  bagList.innerHTML = bag.map((item, idx) => {
    total += item.price;
    return `
      <div class="bag-item">
        <img src="${item.img}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <small>EDITION: ${item.size}</small>
          <button class="remove-item" onclick="removeBagItem(${idx})">REMOVE</button>
        </div>
        <div class="bag-item-price">$${item.price.toLocaleString()}</div>
      </div>
    `;
  }).join("");

  bagTotal.textContent = `$${total.toLocaleString()}`;
}

window.removeBagItem = function (index) {
  bag.splice(index, 1);
  renderBag();
};

document.getElementById("addToBagBtn").addEventListener("click", () => {
  if (!currentProduct) return;
  bag.push({ ...currentProduct, size: selectedSize });
  renderBag();
  closeAllOverlays();
  backdrop.classList.add("open");
  bagDrawer.classList.add("open");
});

document.getElementById("bagBtn").addEventListener("click", () => {
  renderBag();
  closeAllOverlays();
  backdrop.classList.add("open");
  bagDrawer.classList.add("open");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  const msg = document.getElementById("checkoutMsg");
  if (bag.length === 0) {
    msg.textContent = "Please select a piece from the collection first.";
    return;
  }
  msg.textContent = "A Veloura Private Client Advisor has reserved your selections for white-glove courier dispatch.";
  bag = [];
  setTimeout(() => renderBag(), 1800);
});

// Search Modal
const searchModal = document.getElementById("searchModal");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

function renderSearch(query = "") {
  const q = query.toLowerCase();
  const matches = Object.values(PRODUCTS).filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.desc.toLowerCase().includes(q)
  );

  searchResults.innerHTML = matches.map(p => `
    <div class="search-card" onclick="openQuickView('${p.name}')">
      <img src="${p.img}" alt="${p.name}">
      <div class="search-card-cat">${p.category}</div>
      <h4>${p.name}</h4>
      <div class="search-card-price">$${p.price.toLocaleString()}</div>
    </div>
  `).join("");
}

document.getElementById("searchBtn").addEventListener("click", () => {
  closeAllOverlays();
  searchModal.classList.add("open");
  renderSearch("");
  setTimeout(() => searchInput.focus(), 100);
});

document.getElementById("closeSearchBtn").addEventListener("click", closeAllOverlays);
searchInput.addEventListener("input", (e) => renderSearch(e.target.value));

// 35mm Campaign Film Modal
const filmModal = document.getElementById("filmModal");
document.getElementById("openFilmBtn").addEventListener("click", () => {
  closeAllOverlays();
  filmModal.classList.add("open");
});
document.getElementById("closeFilmBtn").addEventListener("click", closeAllOverlays);

document.querySelectorAll(".chapter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chapter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const ch = FILM_CHAPTERS[Number(btn.dataset.chap)];
    document.getElementById("filmChapterTag").textContent = ch.tag;
    document.getElementById("filmChapterTitle").textContent = ch.title;
    document.getElementById("filmFrameImg").src = ch.img;
  });
});

// Meet the Artisans & Private Salon Booking Drawer
document.getElementById("meetArtisansBtn").addEventListener("click", () => {
  closeAllOverlays();
  document.getElementById("conciergeEyebrow").textContent = "THE ARTISAN GUILD · ITALY";
  document.getElementById("conciergeBody").innerHTML = `
    <img src="https://images.stockcake.com/public/4/2/c/42ce6fa8-103e-40c5-88ac-bcf883430005/artisan-crafting-pottery-stockcake.jpg" class="qv-img" alt="Master Artisan">
    <h2 class="qv-title">Three Generations of Quiet Mastery</h2>
    <p class="qv-desc">In our workshops across Como, Arezzo, and Volterra, fewer than forty master weavers, goldsmiths, and stone turners produce each numbered Veloura edition by hand.</p>
    <p class="qv-desc">Every piece requires between 38 and 110 hours of manual finishing and arrives accompanied by a signed provenance ledger.</p>
    <button class="btn-dark btn-full" onclick="openSalonModal()">REQUEST PRIVATE ATELIER VISIT</button>
  `;
  backdrop.classList.add("open");
  conciergeDrawer.classList.add("open");
});

window.openSalonModal = function (e) {
  if (e) e.preventDefault();
  closeAllOverlays();
  document.getElementById("conciergeEyebrow").textContent = "PRIVATE SALON APPOINTMENT";
  document.getElementById("conciergeBody").innerHTML = `
    <h2 class="qv-title">Reserve a Private Viewing</h2>
    <p class="qv-desc">Experience Volume 04 in complete privacy with champagne service and bespoke tailoring consultations.</p>
    <form class="salon-form" id="salonForm">
      <div>
        <label>SELECT SALON</label>
        <select required>
          <option>PARIS — 18 Place Vendôme</option>
          <option>MILAN — Via Gesù 12</option>
          <option>NEW YORK — Mercer Street Penthouse</option>
        </select>
      </div>
      <div>
        <label>CLIENT NAME</label>
        <input type="text" placeholder="Elena Rostova" required />
      </div>
      <div>
        <label>PREFERRED DATE</label>
        <input type="date" required />
      </div>
      <button type="submit" class="btn-dark btn-full salon-submit">CONFIRM SALON INVITATION</button>
      <p id="salonConfirmMsg" class="form-msg"></p>
    </form>
  `;
  backdrop.classList.add("open");
  conciergeDrawer.classList.add("open");

  document.getElementById("salonForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    document.getElementById("salonConfirmMsg").textContent = "Your private salon appointment is confirmed. An invitation dossier has been dispatched.";
  });
};

document.getElementById("salonBtn").addEventListener("click", openSalonModal);

// Newsletter Form
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("emailInput").value;
  document.getElementById("formMessage").textContent = `Welcome to the Veloura Private Circle, ${email}.`;
  e.target.reset();
});