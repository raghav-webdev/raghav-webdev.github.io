let brewing = false;

function runCoffeeLoader() {
  const loader = document.getElementById("coffeeLoader");
  const liquid = document.getElementById("brewLiquid");
  const barFill = document.getElementById("brewBarFill");
  const pctLabel = document.getElementById("brewPct");
  const statusLabel = document.getElementById("brewStatus");

  if (!loader || brewing) return;
  brewing = true;

  // Reset cup liquid & progress bar
  liquid.style.transition = "none";
  barFill.style.transition = "none";
  liquid.style.height = "0%";
  barFill.style.width = "0%";
  pctLabel.textContent = "0%";
  statusLabel.textContent = "GRINDING SINGLE-ORIGIN BEANS...";
  loader.classList.remove("hidden");

  requestAnimationFrame(() => {
    liquid.style.transition = "height 0.12s ease-out";
    barFill.style.transition = "width 0.12s ease-out";
  });

  const brewStages = [
    { at: 30, text: "GRINDING SINGLE-ORIGIN BEANS..." },
    { at: 65, text: "EXTRACTING VELVET ESPRESSO..." },
    { at: 90, text: "STEAMING MICRO-FOAM..." },
    { at: 100, text: "YOUR CUP IS READY." }
  ];

  let progress = 0;
  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 8;
    if (progress > 100) progress = 100;

    liquid.style.height = `${progress}%`;
    barFill.style.width = `${progress}%`;
    pctLabel.textContent = `${progress}%`;

    const stage = brewStages.find(s => progress <= s.at);
    if (stage) statusLabel.textContent = stage.text;

    if (progress === 100) {
      clearInterval(timer);
      setTimeout(() => {
        loader.classList.add("hidden");
        brewing = false;
      }, 300);
    }
  }, 85);
}

// Run on every page load / refresh
runCoffeeLoader();

// Re-run when clicking the AURA ROAST logo
const cafeLogo = document.querySelector(".brand");
if (cafeLogo) {
  cafeLogo.addEventListener("click", e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    runCoffeeLoader();
  });
}







const MENU_DATA = {
  espresso: [
    {
      name: "Velvet Flat White",
      desc: "Double ristretto pulled over silky micro-foamed whole or oat milk.",
      tag: "SIGNATURE",
      price: "₹220"
    },
    {
      name: "Cortado Classico",
      desc: "Equal parts rich dark-chocolate espresso and warm steamed milk.",
      tag: "BALANCED",
      price: "₹190"
    },
    {
      name: "Spiced Jaggery Latte",
      desc: "House espresso infused with organic palm jaggery and Ceylon cinnamon.",
      tag: "HOUSE FAVORITE",
      price: "₹250"
    },
    {
      name: "Classic Americano",
      desc: "Double shot of Chikmagalur AA espresso topped with filtered hot water.",
      tag: "SINGLE ORIGIN",
      price: "₹180"
    }
  ],
  cold: [
    {
      name: "V60 Hand Pour-Over",
      desc: "Brewed to order for bright floral clarity. Choice of Ethiopia or Ratnagiri Estate.",
      tag: "FILTER BREW",
      price: "₹260"
    },
    {
      name: "18-Hour Kyoto Cold Brew",
      desc: "Slow-dripped over ice for low acidity and a smooth cocoa finish.",
      tag: "SLOW DRIP",
      price: "₹240"
    },
    {
      name: "Citrus Espresso Tonic",
      desc: "Chilled artisanal tonic water layered with double espresso and orange peel.",
      tag: "REFRESHING",
      price: "₹270"
    },
    {
      name: "Cascara Sparkling Fizz",
      desc: "Sun-dried coffee cherry tea steeped with ginger and sparkling spring water.",
      tag: "BOTANICAL",
      price: "₹230"
    }
  ],
  bakery: [
    {
      name: "Cultured Butter Croissant",
      desc: "72-hour laminated French pastry baked golden and flaky each morning.",
      tag: "BAKED 6 AM",
      price: "₹170"
    },
    {
      name: "Roasted Cardamom Knot",
      desc: "Braided brioche dough glazed with freshly crushed green cardamom syrup.",
      tag: "PAIRING PICK",
      price: "₹185"
    },
    {
      name: "Avocado & Whipped Feta Tartine",
      desc: "Country sourdough topped with smashed avocado, feta, and toasted dukkah.",
      tag: "SAVORY",
      price: "₹320"
    },
    {
      name: "Dark Chocolate Sea Salt Tart",
      desc: "70% single-estate dark ganache in a crisp cacao shortcrust shell.",
      tag: "DESSERT",
      price: "₹260"
    }
  ]
};

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getLocalISODate() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60 * 1000;
  return new Date(now.getTime() - offsetMs).toISOString().split("T")[0];
}

// Render Menu Tab Items
const menuGrid = document.getElementById("menuGrid");
const tabButtons = document.querySelectorAll(".tab-btn");

function renderMenu(category) {
  if (!menuGrid) return;
  const items = MENU_DATA[category] || [];
  menuGrid.innerHTML = items
    .map(
      item => `
      <article class="menu-item">
        <div>
          <h4>${escapeHtml(item.name)}</h4>
          <p>${escapeHtml(item.desc)}</p>
          <span class="menu-tag">${escapeHtml(item.tag)}</span>
        </div>
        <span class="menu-price">${escapeHtml(item.price)}</span>
      </article>
    `
    )
    .join("");
}

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.tab);
  });
});

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Smooth Scroll Reveal Observer
const revealElements = document.querySelectorAll(".reveal");
if (revealElements.length > 0 && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(el => revealObserver.observe(el));
} else {
  revealElements.forEach(el => el.classList.add("visible"));
}

// Set default reservation date to today (in local time)
const resDateInput = document.getElementById("resDate");
const todayISO = getLocalISODate();
if (resDateInput) {
  resDateInput.value = todayISO;
  resDateInput.min = todayISO;
}

// Table Reservation Form Handling
const reserveForm = document.getElementById("reserveForm");
const bookingConfirmation = document.getElementById("bookingConfirmation");
const BOOKING_KEY = "aura_roast_latest_booking";

function showBooking(data) {
  if (!bookingConfirmation || !data) return;
  bookingConfirmation.classList.remove("hidden");
  bookingConfirmation.innerHTML = `
    <strong>Table Reserved for ${escapeHtml(data.name)}!</strong><br />
    ${escapeHtml(data.guests)} • ${escapeHtml(data.date)} at ${escapeHtml(data.time)} (${escapeHtml(data.seating)}).<br />
    <small>Confirmation sent to ${escapeHtml(data.phone)}.</small>
  `;
}

// Restore last reservation if saved
try {
  const savedBooking = localStorage.getItem(BOOKING_KEY);
  if (savedBooking) {
    showBooking(JSON.parse(savedBooking));
  }
} catch {
  // ignore invalid storage or restricted access
}

if (reserveForm) {
  reserveForm.addEventListener("submit", e => {
    e.preventDefault();
    const booking = {
      name: document.getElementById("guestName")?.value.trim() || "",
      phone: document.getElementById("guestPhone")?.value.trim() || "",
      date: document.getElementById("resDate")?.value || todayISO,
      time: document.getElementById("resTime")?.value || "",
      guests: document.getElementById("guestCount")?.value || "",
      seating: document.getElementById("seatingPref")?.value || ""
    };

    try {
      localStorage.setItem(BOOKING_KEY, JSON.stringify(booking));
    } catch {
      // ignore storage quota errors
    }

    showBooking(booking);
    reserveForm.reset();
    if (resDateInput) {
      resDateInput.value = todayISO;
      resDateInput.min = todayISO;
    }
  });
}

// Initialize default tab
renderMenu("espresso");