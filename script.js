(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. LIVE IST CLOCK + TICK SOUND
    ========================================= */

    let audioCtx = null;
    let isSoundEnabled = false;

    function getAudioContext() {
      if (!audioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        audioCtx = new AudioCtx();
      }
      return audioCtx;
    }

    function playTickSound() {
      if (!isSoundEnabled) return;

      const ctx = getAudioContext();
      if (!ctx) return;

      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      osc.type = "triangle";
      osc.frequency.setValueAtTime(850, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.03);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.03);
    }

    function updateClock() {
      const now = new Date();

      const fullTime = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      }).toUpperCase();

      const shortTime = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).toUpperCase();

      const liveClock = document.getElementById("live-clock");
      const istClock = document.getElementById("istClock");

      if (liveClock) liveClock.textContent = `${fullTime} IST`;
      if (istClock) istClock.textContent = shortTime;

      playTickSound();
    }

    const clockPill = document.querySelector(".live-clock-pill");

    if (clockPill) {
      clockPill.style.cursor = "pointer";
      clockPill.title = "Click to toggle clock tick sound";

      clockPill.addEventListener("click", async () => {
        const ctx = getAudioContext();

        if (ctx && ctx.state === "suspended") {
          try {
            await ctx.resume();
          } catch (_) {}
        }

        isSoundEnabled = !isSoundEnabled;
        clockPill.setAttribute("aria-pressed", String(isSoundEnabled));

        if (isSoundEnabled) playTickSound();
      });
    }

    updateClock();
    setInterval(updateClock, 1000);


    /* =========================================
       2. BEFORE / AFTER SLIDER
    ========================================= */

    const compareBox = document.getElementById("compareBox");
    const beforeLayer = document.getElementById("beforeLayer");
    const compareHandle = document.getElementById("compareHandle");

    if (compareBox && beforeLayer && compareHandle) {

      const moveSlider = (clientX) => {
        const rect = compareBox.getBoundingClientRect();

        if (!rect.width) return;

        let pos = ((clientX - rect.left) / rect.width) * 100;
        pos = Math.max(8, Math.min(92, pos));

        beforeLayer.style.width = `${pos}%`;
        compareHandle.style.left = `${pos}%`;
      };

      compareBox.addEventListener("mousemove", (e) => {
        if (e.buttons === 1) moveSlider(e.clientX);
      });

      compareBox.addEventListener("click", (e) => {
        moveSlider(e.clientX);
      });

      compareBox.addEventListener("touchmove", (e) => {
        if (e.touches[0]) {
          moveSlider(e.touches[0].clientX);
        }
      }, { passive: true });

      compareBox.addEventListener("touchstart", (e) => {
        if (e.touches[0]) {
          moveSlider(e.touches[0].clientX);
        }
      }, { passive: true });
    }


    /* =========================================
       3. CODE CARD TAB SWITCHER
    ========================================= */

    const cTabs = document.querySelectorAll(".c-tab");
    const cPanels = document.querySelectorAll(".c-panel");

    cTabs.forEach((tab) => {
      tab.addEventListener("click", () => {

        cTabs.forEach((t) => t.classList.remove("active"));
        cPanels.forEach((p) => p.classList.remove("active"));

        tab.classList.add("active");

        const panel = document.getElementById(
          `cpanel-${tab.dataset.ctab}`
        );

        if (panel) panel.classList.add("active");
      });
    });


    /* =========================================
       4. MILESTONES ACCORDION
    ========================================= */

    document.querySelectorAll(".acc-header").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.parentElement;

        if (parent) {
          parent.classList.toggle("open");
        }
      });
    });


    /* =========================================
       5. INTERACTIVE SKILL INSPECTOR
    ========================================= */

    const skillData = {

      html: {
        focus: "Focus: HTML5 & Semantic Markup",
        file: "semantic-layout.html",
        level: "Proficiency: 96% • Advanced",
        code: `<header role="banner">
  <nav aria-label="Primary Navigation">...</nav>
</header>
<main id="content">
  <article class="bento-card">
    Accessible & SEO-Ready
  </article>
</main>`,
        meta: "WCAG 2.1 Compliant • Structured Schema • Clean DOM hierarchy",
        preview: "Accessibility & SEO Example"
      },

      css: {
        focus: "Focus: CSS3 / Grid & Flexbox",
        file: "css-grid-proof.css",
        level: "Proficiency: 95% • Advanced",
        code: `:root {
  --grid-gap: 24px;
  --col-width: minmax(280px, 1fr);
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, var(--col-width));
  gap: var(--grid-gap);
}`,
        meta: "Responsive scaling • Custom properties • Grid architecture",
        preview: "Responsive Bento Grid"
      },

      js: {
        focus: "Focus: JavaScript (ES6+)",
        file: "interactive-ui.js",
        level: "Proficiency: 88% • Proficient",
        code: `const filterItems = (category, cards) => {
  cards.forEach(card => {
    const match =
      category === "all" ||
      card.dataset.type === category;

    card.classList.toggle("hidden", !match);
  });
};`,
        meta: "DOM Logic • Async APIs • Smooth State Transitions",
        preview: "Interactive JavaScript"
      },

      react: {
        focus: "Focus: React.js Components",
        file: "SkillCard.jsx",
        level: "Proficiency: 85% • Proficient",
        code: `export function SkillCard({ title, level, badge }) {
  return (
    <div className="rounded-2xl bg-[#FAF7F2] p-6 border">
      <span className="pill">{badge}</span>
      <h3>{title} — {level}</h3>
    </div>
  );
}`,
        meta: "Modular JSX • Custom Hooks • Clean Props",
        preview: "Reusable Component Example"
      },

      next: {
        focus: "Focus: Next.js App Router",
        file: "page.tsx",
        level: "Proficiency: 78% • Intermediate",
        code: `export const metadata = {
  title: "Raghav.dev | Frontend Developer",
  description: "Modern web experiences"
};

export default async function Page() {
  return <Portfolio />;
}`,
        meta: "Server Components • Image Optimization • SEO",
        preview: "Next.js Rendering Example"
      },

      tailwind: {
        focus: "Focus: Tailwind CSS",
        file: "tailwind.config.js",
        level: "Proficiency: 92% • Advanced",
        code: `<button class="px-6 py-3 rounded-full bg-[#1C1B18] text-[#FAF7F2]">
  Let's Connect →
</button>`,
        meta: "Utility CSS • Design Tokens • Rapid Prototyping",
        preview: "Tailwind Component"
      },

      motion: {
        focus: "Focus: Micro-Interactions & Motion",
        file: "transitions.css",
        level: "Proficiency: 87% • Proficient",
        code: `.card-elevate {
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.card-elevate:hover {
  transform: translateY(-4px);
}`,
        meta: "GPU-Friendly Transforms • Smooth Hover Effects",
        preview: "Motion Transition"
      },

      figma: {
        focus: "Focus: Figma to Production Code",
        file: "design-tokens.css",
        level: "Proficiency: 90% • Proficient",
        code: `:root {
  --surface-beige: #F4EFE6;
  --surface-card: #FAF7F2;
  --radius-card: 20px;
  --tracking-tight: -0.03em;
}`,
        meta: "Spacing Systems • Typography • Design Translation",
        preview: "Design Tokens"
      },

      git: {
        focus: "Focus: Git & Version Control",
        file: "workflow.sh",
        level: "Proficiency: 86% • Proficient",
        code: `git checkout -b feat/skills-inspector
git add .
git commit -m "feat: add skills inspector"`,
        meta: "Git Workflow • Feature Branching • GitHub",
        preview: "Git Workflow Example"
      },

      vitals: {
        focus: "Focus: Core Web Vitals & Speed",
        file: "lighthouse-audit.json",
        level: "Proficiency: 91% • Advanced",
        code: `{
  "performance": "Run Lighthouse audit",
  "accessibility": "Check accessibility",
  "best-practices": "Check best practices",
  "seo": "Check SEO"
}`,
        meta: "Image Compression • Deferred Scripts • Performance Audits",
        preview: "Performance Audit"
      }
    };

    const skillPills = document.querySelectorAll(".skill-pill");

    skillPills.forEach((pill) => {

      pill.addEventListener("click", () => {

        skillPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");

        const data = skillData[pill.dataset.skill];

        if (!data) return;

        const fields = {
          skillFocusBadge: data.focus,
          skillFileName: data.file,
          skillProficiency: data.level,
          skillCodeOutput: data.code,
          skillUsageNote: data.meta,
          skillPreviewText: data.preview
        };

        Object.entries(fields).forEach(([id, value]) => {
          const element = document.getElementById(id);
          if (element) element.textContent = value;
        });

      });

    });


    /* =========================================
       6. RESPONSIVE BREAKPOINT SWITCHER
    ========================================= */

    const bpBtns = document.querySelectorAll(".bp-btn");
    const deviceMockup = document.getElementById("deviceMockup");

    bpBtns.forEach((btn) => {

      btn.addEventListener("click", () => {

        bpBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        if (deviceMockup) {
          deviceMockup.className =
            `device-mockup ${btn.dataset.bp || ""}`;
        }

      });

    });


    /* =========================================
       7. PROJECT CATEGORY FILTER
    ========================================= */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    const sectionDivider = document.querySelector(".section-divider");

    filterButtons.forEach((button) => {

      button.addEventListener("click", () => {

        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const filterValue = button.dataset.filter || "all";
        let visibleCount = 0;

        projectCards.forEach((card) => {

          const matches =
            filterValue === "all" ||
            card.dataset.category === filterValue;

          card.classList.toggle("hidden", !matches);
          card.hidden = !matches;

          if (matches) visibleCount++;
        });

        if (sectionDivider) {
          sectionDivider.hidden = visibleCount === 0;
        }

      });

    });


    /* =========================================
       8. STUDIO LOADER
    ========================================= */

    const loader = document.getElementById("studio-loader");
    const card = document.getElementById("loader-card-clean");
    const glow = document.getElementById("loader-glow");
    const routeText = document.getElementById("loader-route");
    const pctText = document.getElementById("loader-pct");
    const scrambleEl = document.getElementById("loader-scramble");
    const fillBar = document.getElementById("sleek-fill");

    function playSubtleTick(freq = 520) {
      try {
        const ctx = getAudioContext();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const now = ctx.currentTime;

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(
          freq * 1.3,
          now + 0.09
        );

        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          now + 0.09
        );

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.09);

      } catch (_) {}
    }

    function scrambleText(el, finalStr) {
      if (!el) return;

      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/#";
      let step = 0;

      const iv = setInterval(() => {

        el.textContent = finalStr
          .split("")
          .map((c, i) => {
            if (c === " ") return " ";
            return i < step
              ? finalStr[i]
              : chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");

        if (step >= finalStr.length) {
          clearInterval(iv);
          el.textContent = finalStr;
        }

        step += 0.5;

      }, 20);
    }

    let transitionRunning = false;

    function runStudioTransition(routeName, onComplete) {

      if (!loader) {
        if (onComplete) onComplete();
        return;
      }

      if (transitionRunning) return;
      transitionRunning = true;

      loader.classList.add("is-loading");

      if (routeText) {
        routeText.textContent = `// ${routeName.toUpperCase()}`;
      }

      scrambleText(scrambleEl, "<RAGHAV DEV />");

      let pct = 0;

      if (fillBar) fillBar.style.width = "0%";
      if (pctText) pctText.textContent = "00%";

      const timer = setInterval(() => {

        pct = Math.min(100, pct + 4);

        if (fillBar) fillBar.style.width = `${pct}%`;

        if (pctText) {
          pctText.textContent = `${String(pct).padStart(2, "0")}%`;
        }

        if (pct >= 100) {

          clearInterval(timer);
          playSubtleTick(640);

          setTimeout(() => {

            if (card) {
              card.style.transform = "rotateX(0deg) rotateY(0deg)";
            }

            if (onComplete) onComplete();

            transitionRunning = false;

          }, 180);

        }

      }, 20);
    }


    /* MOUSE SPOTLIGHT + 3D TILT */

    if (loader) {

      window.addEventListener("mousemove", (e) => {

        if (!loader.classList.contains("is-loading")) return;

        if (glow) {
          glow.style.left = `${e.clientX}px`;
          glow.style.top = `${e.clientY}px`;
        }

        if (card) {

          const rx = (window.innerHeight / 2 - e.clientY) / 35;
          const ry = (e.clientX - window.innerWidth / 2) / 35;

          card.style.transform =
            `rotateX(${rx}deg) rotateY(${ry}deg)`;
        }

      });

      /* INITIAL PAGE LOAD */

      runStudioTransition("WELCOME", () => {
        loader.classList.remove("is-loading");
      });
    }


    /* =========================================
       9. PAGE TRANSITIONS
    ========================================= */

    document.querySelectorAll("a[href], button[data-url]").forEach((btn) => {

      btn.addEventListener("click", (e) => {

        const target =
          btn.getAttribute("href") ||
          btn.getAttribute("data-url");

        if (!target || target === "#") return;

        if (
          target.startsWith("http://") ||
          target.startsWith("https://") ||
          target.startsWith("mailto:") ||
          target.startsWith("tel:") ||
          btn.target === "_blank" ||
          btn.hasAttribute("download") ||
          e.ctrlKey || e.metaKey || e.shiftKey || e.altKey
        ) {
          return;
        }

        /* INTERNAL SECTION LINKS */

        if (target.startsWith("#")) {

          const section = document.querySelector(target);
          if (!section) return;

          e.preventDefault();

          runStudioTransition(
            btn.textContent.trim() || "SECTION",
            () => {
              section.scrollIntoView({
                behavior: "smooth",
                block: "start"
              });

              loader.classList.remove("is-loading");
            }
          );

          return;
        }

        /* INTERNAL PAGE LINKS */

        let destination;

        try {
          destination = new URL(target, window.location.href);
        } catch (_) {
          return;
        }

        if (destination.origin !== window.location.origin) return;

        e.preventDefault();

        runStudioTransition(
          btn.textContent.trim() || "PAGE",
          () => {
            window.location.href = destination.href;
          }
        );

      });

    });

  });


  /* =========================================
     10. BROWSER BACK BUTTON CACHE FIX
  ========================================= */

  window.addEventListener("pageshow", (e) => {

    if (e.persisted) {

      const loader = document.getElementById("studio-loader");

      if (loader) {
        loader.classList.remove("is-loading");
      }

    }

  });

})();
