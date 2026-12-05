let audioCtx = null;
let isSoundEnabled = false;

// Generates a crisp, soft mechanical clock tick
function playTickSound() {
  if (!isSoundEnabled || !audioCtx) return;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(850, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.03);

  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.03);
}

function updateClock() {
  const now = new Date();
  const fullTimeString = now.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).toUpperCase();

  const shortTimeString = now.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).toUpperCase();

  const liveClockEl = document.getElementById("live-clock");
  if (liveClockEl) {
    liveClockEl.textContent = `${fullTimeString} IST`;
  }

  const istClockEl = document.getElementById("istClock");
  if (istClockEl) {
    istClockEl.textContent = shortTimeString;
  }

  playTickSound();
}

// Click the clock pill to turn the tick sound ON or OFF
const clockPill = document.querySelector(".live-clock-pill");
if (clockPill) {
  clockPill.style.cursor = "pointer";
  clockPill.title = "Click to toggle clock tick sound";

  clockPill.addEventListener("click", () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    isSoundEnabled = !isSoundEnabled;
    playTickSound();
  });
}

updateClock();
setInterval(updateClock, 1000);

document.addEventListener("DOMContentLoaded", () => {
  // 1. Before / After Interactive Slider
  const compareBox = document.getElementById("compareBox");
  const beforeLayer = document.getElementById("beforeLayer");
  const compareHandle = document.getElementById("compareHandle");

  if (compareBox && beforeLayer && compareHandle) {
    const moveSlider = (clientX) => {
      const rect = compareBox.getBoundingClientRect();
      let pos = ((clientX - rect.left) / rect.width) * 100;
      pos = Math.max(8, Math.min(92, pos));
      beforeLayer.style.width = `${pos}%`;
      compareHandle.style.left = `${pos}%`;
    };

    compareBox.addEventListener("mousemove", (e) => moveSlider(e.clientX));
    compareBox.addEventListener("touchmove", (e) => moveSlider(e.touches[0].clientX), { passive: true });
  }

  // 2. Code Card Tab Switcher
  const cTabs = document.querySelectorAll(".c-tab");
  const cPanels = document.querySelectorAll(".c-panel");

  cTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      cTabs.forEach((t) => t.classList.remove("active"));
      cPanels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const panel = document.getElementById(`cpanel-${tab.dataset.ctab}`);
      if (panel) panel.classList.add("active");
    });
  });

  // 3. Milestones Accordion
  document.querySelectorAll(".acc-header").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });

  // 4. Interactive Skill Inspector
  const skillData = {
    html: {
      focus: "Focus: HTML5 & Semantic Markup",
      file: "semantic-layout.html",
      level: "Proficiency: 96% • Advanced",
      code: `<header role="banner">\n  <nav aria-label="Primary Navigation">...</nav>\n</header>\n<main id="content">\n  <article class="bento-card">Accessible & SEO-Ready</article>\n</main>`,
      meta: "WCAG 2.1 Compliant • Structured Schema • Clean DOM hierarchy",
      preview: "100/100 Accessibility & SEO Score"
    },
    css: {
      focus: "Focus: CSS3 / Grid & Flexbox",
      file: "css-grid-proof.css",
      level: "Proficiency: 95% • Advanced",
      code: `/* Core Responsive Grid Architecture */\n:root { --grid-gap: 24px; --col-width: minmax(280px, 1fr); }\n\n.bento-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, var(--col-width));\n  gap: var(--grid-gap);\n}`,
      meta: "Used in 25+ Production Builds • Responsive fluid scaling • Clean custom properties",
      preview: "Fluid 3-Column Bento Grid Active"
    },
    js: {
      focus: "Focus: JavaScript (ES6+)",
      file: "interactive-ui.js",
      level: "Proficiency: 88% • Proficient",
      code: `const filterItems = (category, cards) => {\n  cards.forEach(card => {\n    const match = category === 'all' || card.dataset.type === category;\n    card.classList.toggle('hidden', !match);\n  });\n};`,
      meta: "Zero-dependency DOM logic • Async APIs • Smooth state transitions",
      preview: "60fps Event-Driven Interactivity"
    },
    react: {
      focus: "Focus: React.js Components",
      file: "SkillCard.jsx",
      level: "Proficiency: 85% • Proficient",
      code: `export function SkillCard({ title, level, badge }) {\n  return (\n    <div className="rounded-2xl bg-[#FAF7F2] p-6 border">\n      <span className="pill">{badge}</span>\n      <h3>{title} — {level}</h3>\n    </div>\n  );\n}`,
      meta: "Modular JSX • Custom Hooks • Clean Props Architecture",
      preview: "Reusable Component Mounted"
    },
    next: {
      focus: "Focus: Next.js App Router",
      file: "page.tsx",
      level: "Proficiency: 78% • Intermediate",
      code: `export const metadata = {\n  title: 'Raghav.dev | Frontend Engineer',\n  description: 'High-converting modern web experiences'\n};\n\nexport default async function Page() { return <Portfolio />; }`,
      meta: "Server Components • Fast Image Optimization • SEO Metadata",
      preview: "SSR + Static Edge Caching Ready"
    },
    tailwind: {
      focus: "Focus: Tailwind CSS Utility Systems",
      file: "tailwind.config.js",
      level: "Proficiency: 92% • Advanced",
      code: `<button class="px-6 py-3 rounded-full bg-[#1C1B18] text-[#FAF7F2]\n  hover:-translate-y-0.5 transition-all duration-200">\n  Let's Connect →\n</button>`,
      meta: "Rapid UI Prototyping • Custom Design Tokens • Zero unused CSS",
      preview: "Purged Bundle Size: < 8KB"
    },
    motion: {
      focus: "Focus: Micro-Interactions & Motion",
      file: "transitions.css",
      level: "Proficiency: 87% • Proficient",
      code: `.card-elevate {\n  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),\n              box-shadow 0.25s ease;\n}\n.card-elevate:hover { transform: translateY(-4px); }`,
      meta: "GPU-Accelerated Transforms • Tactile Button Feedback",
      preview: "Cubic-Bezier Spring Active"
    },
    figma: {
      focus: "Focus: Figma to Production Code",
      file: "design-tokens.css",
      level: "Proficiency: 90% • Proficient",
      code: `:root {\n  --surface-beige: #F4EFE6;\n  --surface-card: #FAF7F2;\n  --radius-card: 20px;\n  --tracking-tight: -0.03em;\n}`,
      meta: "Pixel-Accurate Spacing • Typography Scales • Auto-Layout Translation",
      preview: "1:1 Design-to-Code Fidelity"
    },
    git: {
      focus: "Focus: Git & Version Control",
      file: "workflow.sh",
      level: "Proficiency: 86% • Proficient",
      code: `git checkout -b feat/skills-inspector\ngit add skills.html css/skills.css script.js\ngit commit -m "feat: add interactive stack inspector"`,
      meta: "Clean Commit History • Feature Branching • GitHub Collaboration",
      preview: "Branch Clean • Ready to Deploy"
    },
    vitals: {
      focus: "Focus: Core Web Vitals & Speed",
      file: "lighthouse-audit.json",
      level: "Proficiency: 91% • Advanced",
      code: `{\n  "performance": 0.99,\n  "accessibility": 1.00,\n  "best-practices": 1.00,\n  "seo": 1.00,\n  "first-contentful-paint": "0.6s"\n}`,
      meta: "WebP Asset Compression • Deferred Scripts • Sub-Second FCP",
      preview: "99/100 Lighthouse Verified"
    }
  };

  const skillPills = document.querySelectorAll(".skill-pill");
  skillPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      skillPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      const data = skillData[pill.dataset.skill];
      if (!data) return;

      document.getElementById("skillFocusBadge").textContent = data.focus;
      document.getElementById("skillFileName").textContent = data.file;
      document.getElementById("skillProficiency").textContent = data.level;
      document.getElementById("skillCodeOutput").textContent = data.code;
      document.getElementById("skillUsageNote").textContent = data.meta;
      document.getElementById("skillPreviewText").textContent = data.preview;
    });
  });

  // 5. Interactive Breakpoint Switcher
  const bpBtns = document.querySelectorAll(".bp-btn");
  const deviceMockup = document.getElementById("deviceMockup");

  bpBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      bpBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      if (deviceMockup) {
        deviceMockup.className = `device-mockup ${btn.dataset.bp}`;
      }
    });
  });

  // 6. Project Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const sectionDivider = document.querySelector(".section-divider");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const matches = filterValue === "all" || card.getAttribute("data-category") === filterValue;

                         document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("studio-loader");
  const card = document.getElementById("loader-card-clean");
  const glow = document.getElementById("loader-glow");
  const routeText = document.getElementById("loader-route");
  const pctText = document.getElementById("loader-pct");
  const scrambleEl = document.getElementById("loader-scramble");
  const fillBar = document.getElementById("sleek-fill");

  if (!loader) return;

  // Subtle Luxury Sound Tick (Web Audio API)
  function playSubtleTick(freq = 520) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.3, ctx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.025, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch (e) {}
  }

  // Mouse Spotlight + Subtle 3D Tilt
  window.addEventListener("mousemove", (e) => {
    if (!loader.classList.contains("is-loading")) return;
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;

    const rx = (window.innerHeight / 2 - e.clientY) / 35;
    const ry = (e.clientX - window.innerWidth / 2) / 35;
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });

  // Scramble Effect
  function scrambleText(el, finalStr) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/#";
    let step = 0;
    const iv = setInterval(() => {
      el.textContent = finalStr
        .split("")
        .map((c, i) => (i < step ? finalStr[i] : chars[Math.floor(Math.random() * chars.length)]))
        .join("");
      if (step >= finalStr.length) clearInterval(iv);
      step += 0.5;
    }, 20);
  }

  // Main Transition Runner
  function runStudioTransition(routeName, onComplete) {
    loader.classList.add("is-loading");
    routeText.textContent = `// ${routeName.toUpperCase()}`;
    scrambleText(scrambleEl, "<RAGHAV DEV />");

    let pct = 0;
    fillBar.style.width = "0%";
    pctText.textContent = "00%";

    const timer = setInterval(() => {
      pct += 4;
      if (pct > 100) pct = 100;

      fillBar.style.width = `${pct}%`;
      pctText.textContent = pct < 10 ? `0${pct}%` : `${pct}%`;

      if (pct >= 100) {
        clearInterval(timer);
        playSubtleTick(640);
        setTimeout(() => {
          card.style.transform = "rotateX(0deg) rotateY(0deg)";
          onComplete();
        }, 180);
      }
    }, 20);
  }

  // 1. Initial Page Load (Exit Reveal)
  runStudioTransition("WELCOME", () => {
    loader.classList.remove("is-loading");
  });

  // 2. Har Button aur Link Click Par
  document.querySelectorAll("a[href], button[data-url]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const target = this.getAttribute("href") || this.getAttribute("data-url");
      if (!target || target.startsWith("http") || target.startsWith("mailto:") || target === "#") return;

      e.preventDefault();
      playSubtleTick(440);

      const label = this.textContent.replace("→", "").replace("▶", "").trim() || "SECTION";

      if (target.startsWith("#")) {
        const sec = document.querySelector(target);
        if (!sec) return;

        runStudioTransition(label, () => {
          sec.scrollIntoView({ behavior: "instant" });
          loader.classList.remove("is-loading");
        });
      } else {
        runStudioTransition(label, () => {
          window.location.href = target;
        });
      }
    });
  });
});

// Back button cache fix
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    const loader = document.getElementById("studio-loader");
    if (loader) loader.classList.remove("is-loading");
  }
});
