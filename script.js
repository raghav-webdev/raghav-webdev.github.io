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

        if (matches) {
          visibleCount++;
          card.classList.remove("hidden");
          card.style.animation = "none";
          card.offsetHeight;
          card.style.animation = "cardFadeIn 0.35s ease forwards";
        } else {
          card.classList.add("hidden");
        }
      });

      if (sectionDivider) {
        const label = button.textContent.trim().toUpperCase();
        const countStr = String(visibleCount).padStart(2, "0");
        sectionDivider.textContent = `INDEX // ${label} (${countStr} ITEMS)`;
      }

      if (sectionDivider && filterValue !== "all") {
        sectionDivider.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // 7. Live Preview & Source Code Modal

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTag = document.getElementById("modal-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalTech = document.getElementById("modal-tech");
  const modalBody = document.getElementById("modal-body");

  function openModal(type, card) {
    if (!modal) return;
    const title = card.querySelector(".project-title")?.textContent || "Project";
    const desc = card.querySelector(".project-desc")?.textContent || "";
    const tags = card.querySelector(".tech-tags")?.innerHTML || "";

    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalTech.innerHTML = tags;

    if (type === "preview") {
      modalTag.textContent = "LIVE INTERACTIVE DEMO";
      modalBody.innerHTML = `
        <div class="demo-screen">
          <p><strong>Status:</strong> Ready for Deployment</p>
          <p>Add your live Netlify or GitHub Pages URL inside <code>href="..."</code> on this button to launch the full site in a new tab.</p>
        </div>
      `;
    } else {
      modalTag.textContent = "SOURCE CODE STRUCTURE";
      modalBody.innerHTML = `
        <pre class="code-snippet"><code>&lt;!-- Clean Semantic Architecture --&gt;
&lt;section class="project-wrapper"&gt;
  &lt;header&gt;${title}&lt;/header&gt;
  &lt;main&gt;Responsive Grid + Vanilla JS&lt;/main&gt;
&lt;/section&gt;</code></pre>
      `;
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    const previewBtn = card.querySelector(".btn-primary");
    const codeBtn = card.querySelector(".btn-secondary");

    if (previewBtn) {
      previewBtn.addEventListener("click", (e) => {
        if (previewBtn.getAttribute("href") === "#") {
          e.preventDefault();
          openModal("preview", card);
        }
      });
    }

    if (codeBtn) {
      codeBtn.addEventListener("click", (e) => {
        if (codeBtn.getAttribute("href") === "#") {
          e.preventDefault();
          openModal("code", card);
        }
      });
    }
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) closeModal();
  });
});



document.addEventListener('DOMContentLoaded', () => {
  // 1. Live IST Clock (Navbar + Status Card)
  const navClock = document.getElementById('live-clock');
  const cardClock = document.getElementById('card-ist-clock');

  const updateIST = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).toUpperCase();

    if (navClock) navClock.textContent = `${timeStr} IST`;
    if (cardClock) cardClock.textContent = `${timeStr} IST`;
  };
  updateIST();
  setInterval(updateIST, 15000);

  // 2. Live Brief Builder State (Defaults to ₹ INR)
  const briefState = {
    client: 'Guest Visitor',
    type: 'Website Build',
    currency: 'INR (₹)',
    budget: '₹15,000 - ₹35,000',
    timeline: '2-4 Weeks',
    engine: 'HTML5, CSS Grid, React.js',
    status: 'Awaiting Transmission'
  };

  const jsonOutput = document.getElementById('liveJsonCode');
  const turnaroundText = document.getElementById('turnaroundText');
  const progressFill = document.getElementById('briefProgress');

  const renderBrief = () => {
    if (jsonOutput) {
      jsonOutput.textContent = JSON.stringify(briefState, null, 2);
    }
    if (turnaroundText) {
      turnaroundText.textContent = briefState.timeline;
    }
  };

  // Currency Toggle (₹ INR <-> $ USD)
  const currBtns = document.querySelectorAll('.curr-btn');
  const budgetPills = document.querySelectorAll('#budgetGroup .choice-pill');

  currBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const mode = btn.dataset.curr; // 'INR' or 'USD'
      briefState.currency = mode === 'INR' ? 'INR (₹)' : 'USD ($)';

      budgetPills.forEach(pill => {
        const label = mode === 'INR' ? pill.dataset.inr : pill.dataset.usd;
        pill.textContent = label;
        pill.dataset.value = label;
        if (pill.classList.contains('active')) {
          briefState.budget = label;
        }
      });

      renderBrief();
    });
  });

  // Pill Selector Helper
  const bindPillGroup = (groupId, stateKey) => {
    const group = document.getElementById(groupId);
    if (!group) return;
    const pills = group.querySelectorAll('.choice-pill');

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        briefState[stateKey] = pill.dataset.value;

        if (stateKey === 'timeline' && pill.dataset.index !== undefined) {
          const slider = document.getElementById('timelineRange');
          if (slider) slider.value = pill.dataset.index;
        }
        renderBrief();
      });
    });
  };

  bindPillGroup('typeGroup', 'type');
  bindPillGroup('budgetGroup', 'budget');
  bindPillGroup('timelineGroup', 'timeline');

  // Timeline Slider Sync
  const timelineSlider = document.getElementById('timelineRange');
  const timelineValues = ['1-2 Weeks', '2-4 Weeks', '1-2 Months', 'Ongoing / Long Term'];

  if (timelineSlider) {
    timelineSlider.addEventListener('input', (e) => {
      const idx = Number(e.target.value);
      briefState.timeline = timelineValues[idx];

      const tPills = document.querySelectorAll('#timelineGroup .choice-pill');
      tPills.forEach((p, i) => p.classList.toggle('active', i === idx));
      renderBrief();
    });
  }

  // Live Name Input Sync + Progress Bar
  const clientNameInput = document.getElementById('clientName');
  const clientEmailInput = document.getElementById('clientEmail');
  const clientNotesInput = document.getElementById('clientNotes');

  const updateCompleteness = () => {
    let score = 40;
    if (clientNameInput?.value.trim()) score += 20;
    if (clientEmailInput?.value.trim()) score += 20;
    if (clientNotesInput?.value.trim()) score += 20;
    if (progressFill) progressFill.style.width = `${score}%`;
  };

  if (clientNameInput) {
    clientNameInput.addEventListener('input', (e) => {
      briefState.client = e.target.value.trim() || 'Guest Visitor';
      renderBrief();
      updateCompleteness();
    });
  }
  clientEmailInput?.addEventListener('input', updateCompleteness);
  clientNotesInput?.addEventListener('input', updateCompleteness);

  // 3. Copy Email & Copy JSON Buttons
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(copyEmailBtn.dataset.email);
      copyEmailBtn.textContent = 'Copied! ✓';
      setTimeout(() => (copyEmailBtn.textContent = 'Copy Email 📋'), 2000);
    });
  }

  const copyJsonBtn = document.getElementById('copyJsonBtn');
  if (copyJsonBtn && jsonOutput) {
    copyJsonBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(jsonOutput.textContent);
      copyJsonBtn.textContent = 'Copied ✓';
      setTimeout(() => (copyJsonBtn.textContent = 'Copy JSON'), 2000);
    });
  }

  // 4. Form Submit Handler
  const briefForm = document.getElementById('briefForm');
  const statusMsg = document.getElementById('formStatusMsg');
  const readyPill = document.getElementById('readyPill');

  if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      briefState.status = 'Brief Dispatched ✓';
      renderBrief();

      if (readyPill) readyPill.textContent = '• BRIEF TRANSMITTED';
      if (statusMsg) {
        statusMsg.textContent = `Thanks ${briefState.client}! Your ${briefState.type} brief is ready—expect a reply within 12 hours.`;
      }
    });
  }
});







document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("studio-loader");
  const card = document.getElementById("loader-card-clean");
  const glow = document.getElementById("loader-glow");
  const routeText = document.getElementById("loader-route");
  const pctText = document.getElementById("loader-pct");
  const scrambleEl = document.getElementById("loader-scramble");
  const fillBar = document.getElementById("sleek-fill");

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
    } catch (e) { }
  }
// Mouse Spotlight + Subtle 3D Tilt
  window.addEventListener("mousemove", (e) => {
    if (!loader || !loader.classList.contains("is-loading")) return;
    if (glow) {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }

    if (card) {
      const rx = (window.innerHeight / 2 - e.clientY) / 35;
      const ry = (e.clientX - window.innerWidth / 2) / 35;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  });

  // Scramble Effect
  function scrambleText(el, finalStr) {
    if (!el) return;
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
    if (!loader) {
      if (typeof onComplete === "function") onComplete();
      return;
    }
    loader.classList.add("is-loading");
    if (routeText) routeText.textContent = `// ${routeName.toUpperCase()}`;
    scrambleText(scrambleEl, "<RAGHAV DEV />");

    let pct = 0;
    if (fillBar) fillBar.style.width = "0%";
    if (pctText) pctText.textContent = "00%";

    const timer = setInterval(() => {      pct += 4;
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
  document.querySelectorAll("a[href], button[data-url]").forEach(btn => {
    btn.addEventListener("click", function (e) {
      const target = this.getAttribute("href") || this.getAttribute("data-url");
      if (!target || target.startsWith("http") || target.startsWith("mailto:")) return;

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
    document.getElementById("studio-loader").classList.remove("is-loading");
  }
});



(function () {
  const burger = document.getElementById('hamburger');
  const nav = document.querySelector('.navbar nav');
  if (!burger || !nav) return;

  function setMenu(open) {
    nav.classList.toggle('open', open);
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', open);
  }

  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
})();






(function () {
      var header = document.querySelector('.navbar');
      var burger = document.getElementById('hamburger');
      var nav = document.querySelector('.navbar .nav-links');
      if (!header || !burger || !nav) return;

      function setMenu(open) {
        header.classList.toggle('menu-open', open);
        burger.setAttribute('aria-expanded', String(open));
      }

      burger.addEventListener('click', function () {
        setMenu(!header.classList.contains('menu-open'));
      });

      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setMenu(false); });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setMenu(false);
      });
      document.addEventListener('click', function (e) {
        if (!header.contains(e.target)) setMenu(false);
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 900) setMenu(false);
      });
    })();

    (function () {
      var header = document.querySelector('header');
      var burger = document.getElementById('hamburger');
      var nav = document.querySelector('header .nav-links');
      if (!header || !burger || !nav) return;

      function setMenu(open) {
        header.classList.toggle('menu-open', open);
        burger.setAttribute('aria-expanded', String(open));
      }

      burger.addEventListener('click', function () {
        setMenu(!header.classList.contains('menu-open'));
      });

      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setMenu(false); });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setMenu(false);
      });
      document.addEventListener('click', function (e) {
        if (!header.contains(e.target)) setMenu(false);
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 900) setMenu(false);
      });
    })();







