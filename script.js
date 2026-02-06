/* ================================================
   CONTRACT RISK ANALYZER PRO — JAVASCRIPT ENGINE
   ================================================ */

// ==========================================
// 1. DEMO DATA (Static JSON)
// ==========================================
const DEMO_DATA = {
  contractType: "Service Agreement",
  riskScore: "Medium",
  riskValue: 58,
  compliancePercent: 82,
  language: "English (US)",
  clauses: [
    {
      name: "Payment Terms",
      risk: "medium",
      riskPercent: 55,
      detail: "Payment terms include a 30-day net window with 1.5% monthly late penalty. The interest rate is above standard market rates (typically 1%). Consider negotiating a lower late payment penalty and adding a grace period clause.",
    },
    {
      name: "Termination Clause",
      risk: "high",
      riskPercent: 78,
      detail: 'Immediate termination for cause is broadly defined and could be interpreted subjectively. The 30-day notice period for termination without cause is relatively short. Recommend defining specific "cause" events and extending the notice period to 60-90 days.',
    },
    {
      name: "Non-Disclosure Agreement",
      risk: "medium",
      riskPercent: 45,
      detail: "5-year confidentiality period is standard for most industries. However, the scope of 'proprietary information' is vaguely defined. Recommend adding specific categories and exclusions for publicly available information.",
    },
    {
      name: "Intellectual Property",
      risk: "high",
      riskPercent: 85,
      detail: "Complete IP assignment with no exceptions is aggressive. Contractor retains no rights to pre-existing IP or tools. Recommend adding a carve-out for pre-existing IP and a license-back provision for the Contractor.",
    },
    {
      name: "Arbitration",
      risk: "low",
      riskPercent: 25,
      detail: "Binding arbitration through AAA is a well-established framework. Location in New York, NY is reasonable. Consider adding a clause for emergency interim relief through courts if needed.",
    },
    {
      name: "Liability Cap",
      risk: "low",
      riskPercent: 30,
      detail: "Liability capped at 12 months of fees is fairly standard. Exclusion of consequential damages is mutual and balanced. This clause is well-structured with clear limitations.",
    },
  ],
  alerts: [
    {
      severity: "high",
      icon: "⚠️",
      title: "Aggressive IP Assignment",
      description: "Complete intellectual property transfer with no carve-outs for pre-existing work. This could expose the contractor to significant risk.",
      badge: "High Risk",
    },
    {
      severity: "high",
      icon: "🔴",
      title: "Vague Termination Triggers",
      description: 'The "for cause" termination clause lacks specific definitions, allowing for broad interpretation and potential misuse.',
      badge: "High Risk",
    },
    {
      severity: "medium",
      icon: "🟡",
      title: "Above-Market Late Fees",
      description: "The 1.5% monthly interest on late payments exceeds typical market rates of 1% and may be considered punitive in some jurisdictions.",
      badge: "Medium Risk",
    },
    {
      severity: "low",
      icon: "✅",
      title: "Balanced Liability Structure",
      description: "The mutual exclusion of consequential damages and 12-month fee cap provides balanced protection for both parties.",
      badge: "Low Risk",
    },
  ],
  suggestions: [
    {
      title: "Define 'For Cause' Termination",
      description: "Add specific events that constitute 'cause' for immediate termination, such as material breach, insolvency, or criminal conviction. This prevents subjective interpretation.",
      tag: "Critical",
    },
    {
      title: "Add Pre-Existing IP Carve-Out",
      description: "Include a schedule listing the Contractor's pre-existing IP and tools. Grant Company a license to use them, but retain ownership with the Contractor.",
      tag: "High Priority",
    },
    {
      title: "Reduce Late Payment Interest",
      description: "Negotiate the late payment penalty from 1.5% to 1% per month and add a 5-day grace period before interest begins accruing.",
      tag: "Recommended",
    },
    {
      title: "Extend Notice Period",
      description: "Increase the termination without cause notice period from 30 days to 60 or 90 days to allow adequate transition time for both parties.",
      tag: "Recommended",
    },
    {
      title: "Clarify Confidential Information",
      description: "Define specific categories of proprietary information and add standard exclusions for independently developed or publicly available information.",
      tag: "Advisory",
    },
    {
      title: "Add Dispute Escalation Process",
      description: "Before arbitration, require a 30-day good-faith negotiation period followed by mediation. This can resolve disputes faster and at lower cost.",
      tag: "Advisory",
    },
  ],
  summary: `EXECUTIVE SUMMARY — CONTRACT RISK ANALYSIS

Document: Service Agreement between ACME Corporation and Beta Services LLC
Date Analyzed: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
Overall Risk Level: MEDIUM (Score: 58/100)
Compliance Rating: 82%

KEY FINDINGS:

This service agreement contains several standard provisions but presents two areas of elevated risk that require attention before execution.

1. INTELLECTUAL PROPERTY (HIGH RISK): The blanket IP assignment clause transfers all work product ownership without preserving the Contractor's pre-existing intellectual property rights. This is an aggressive provision that could create significant exposure.

2. TERMINATION (HIGH RISK): The immediate termination "for cause" provision lacks specificity, creating ambiguity that could be exploited by either party.

3. PAYMENT TERMS (MEDIUM RISK): The late payment penalty of 1.5% monthly exceeds industry standards and may face enforceability challenges in certain jurisdictions.

4. NDA / CONFIDENTIALITY (MEDIUM RISK): While the 5-year term is appropriate, the scope of protected information needs clearer boundaries.

5. ARBITRATION (LOW RISK): Well-structured dispute resolution through AAA in a neutral venue.

6. LIABILITY (LOW RISK): Balanced mutual protections with appropriate caps.

RECOMMENDATION: Address the high-risk items (IP assignment and termination triggers) before signing. The remaining medium-risk items should be negotiated but are not deal-breakers.

This analysis was generated for demonstration purposes only.`,
};

// ==========================================
// 2. PAGE TRANSITION LOADER
// ==========================================
(function pageTransition() {
  const overlay = document.createElement("div");
  overlay.className = "page-transition";
  overlay.innerHTML = '<div class="loader-morph"></div>';
  document.body.prepend(overlay);

  window.addEventListener("load", () => {
    setTimeout(() => {
      overlay.classList.add("fade-out");
      setTimeout(() => overlay.remove(), 600);
    }, 400);
  });
})();

// ==========================================
// 3. PARTICLE CANVAS
// ==========================================
(function initParticles() {
  const canvas = document.getElementById("particlesCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];
  let w, h;
  let animFrameId;

  function resize() {
    w = canvas.width = canvas.parentElement.offsetWidth;
    h = canvas.height = canvas.parentElement.offsetHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(Math.floor((w * h) / 12000), 120);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        o: Math.random() * 0.4 + 0.1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 255, ${p.o})`;
      ctx.fill();
    });

    // Connect nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 212, 255, ${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    animFrameId = requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });
})();

// ==========================================
// 4. TYPING EFFECT
// ==========================================
(function typingEffect() {
  const el = document.getElementById("typingSubtitle");
  if (!el) return;

  const texts = [
    "Detect hidden risks in legal contracts instantly.",
    "AI-powered clause analysis for modern teams.",
    "Compliance scoring in seconds, not hours.",
    "Your intelligent contract review assistant.",
  ];

  let textIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let pause = 0;

  function tick() {
    const current = texts[textIdx];

    if (pause > 0) {
      pause--;
      requestAnimationFrame(() => setTimeout(tick, 30));
      return;
    }

    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        pause = 60;
      }
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        textIdx = (textIdx + 1) % texts.length;
      }
    }

    const speed = deleting ? 25 : 45;
    setTimeout(tick, speed);
  }

  setTimeout(tick, 800);
})();

// ==========================================
// 5. NAVBAR SCROLL EFFECT
// ==========================================
(function navbarScroll() {
  const nav = document.getElementById("navbar");
  if (!nav) return;

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle("scrolled", window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  });
})();

// ==========================================
// 6. MOBILE MENU
// ==========================================
(function mobileMenu() {
  const btn = document.getElementById("navHamburger");
  const menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    btn.classList.toggle("open");
    menu.classList.toggle("open");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      btn.classList.remove("open");
      menu.classList.remove("open");
    });
  });
})();

// ==========================================
// 7. BUTTON RIPPLE EFFECT
// ==========================================
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = e.clientX - rect.left - size / 2 + "px";
    ripple.style.top = e.clientY - rect.top - size / 2 + "px";
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// ==========================================
// 8. INTERSECTION OBSERVER ANIMATIONS
// ==========================================
(function scrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay) || 0;
          setTimeout(() => {
            entry.target.classList.add("in-view");
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));

  // Re-observe when dashboard becomes visible
  window.reObserve = function () {
    document.querySelectorAll("[data-animate]:not(.in-view)").forEach((el) => observer.observe(el));
  };
})();

// ==========================================
// 9. COUNTER ANIMATION
// ==========================================
(function counterAnimation() {
  const counters = document.querySelectorAll("[data-count]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          const duration = 2000;
          const start = performance.now();

          function step(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(target * eased).toLocaleString();
            if (progress < 1) requestAnimationFrame(step);
          }

          requestAnimationFrame(step);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => observer.observe(c));
})();

// ==========================================
// 10. PARALLAX ON SCROLL
// ==========================================
(function parallaxScroll() {
  const blobs = document.querySelectorAll(".blob");
  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        blobs.forEach((blob, i) => {
          const speed = 0.05 + i * 0.02;
          blob.style.transform = `translateY(${scrollY * speed}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  });
})();

// ==========================================
// 11. DRAG & DROP VISUAL
// ==========================================
(function dropzoneHandlers() {
  const dz = document.getElementById("dropzone");
  if (!dz) return;

  ["dragenter", "dragover"].forEach((evt) => {
    dz.addEventListener(evt, (e) => {
      e.preventDefault();
      dz.classList.add("drag-over");
    });
  });

  ["dragleave", "drop"].forEach((evt) => {
    dz.addEventListener(evt, (e) => {
      e.preventDefault();
      dz.classList.remove("drag-over");
    });
  });

  dz.addEventListener("drop", (e) => {
    // For demo, just set some text
    const textarea = document.getElementById("contractInput");
    if (textarea && textarea.value.trim() === "") {
      textarea.value = "📄 File loaded (demo mode) — using sample contract text for analysis.";
    }
  });

  dz.addEventListener("click", () => {
    // Simulate file browse for demo
    const textarea = document.getElementById("contractInput");
    if (textarea) textarea.focus();
  });
})();

// ==========================================
// 12. WAVEFORM GENERATOR
// ==========================================
function createWaveform() {
  const container = document.getElementById("waveform");
  if (!container) return;
  container.innerHTML = "";
  for (let i = 0; i < 24; i++) {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.animationDelay = `${i * 0.06}s`;
    bar.style.animationDuration = `${0.5 + Math.random() * 0.5}s`;
    container.appendChild(bar);
  }
}

// ==========================================
// 13. PROCESSING ANIMATION ENGINE
// ==========================================
const processingSteps = [
  { title: "Initializing AI Engine...", sub: "Loading neural contract analysis model", progress: 10 },
  { title: "Parsing Document...", sub: "Extracting clauses and structure", progress: 25 },
  { title: "Analyzing Clauses...", sub: "Running 50+ risk detection algorithms", progress: 45 },
  { title: "Checking Compliance...", sub: "Cross-referencing with legal databases", progress: 65 },
  { title: "Generating Risk Score...", sub: "Calculating weighted risk metrics", progress: 80 },
  { title: "Preparing Report...", sub: "Compiling analysis dashboard", progress: 95 },
  { title: "Analysis Complete!", sub: "Report is ready", progress: 100 },
];

function runProcessingAnimation() {
  return new Promise((resolve) => {
    const overlay = document.getElementById("processingOverlay");
    const progressBar = document.querySelector(".progress-ring-bar");
    const percentEl = document.getElementById("progressPercent");
    const titleEl = document.getElementById("processingTitle");
    const subEl = document.getElementById("processingSub");

    overlay.classList.add("active");
    createWaveform();

    const circumference = 2 * Math.PI * 70;
    progressBar.style.strokeDasharray = circumference;
    progressBar.style.strokeDashoffset = circumference;

    let stepIndex = 0;

    function nextStep() {
      if (stepIndex >= processingSteps.length) {
        setTimeout(() => {
          overlay.classList.remove("active");
          resolve();
        }, 500);
        return;
      }

      const step = processingSteps[stepIndex];
      titleEl.textContent = step.title;
      subEl.textContent = step.sub;

      // Animate progress ring
      const offset = circumference - (step.progress / 100) * circumference;
      progressBar.style.strokeDashoffset = offset;
      percentEl.textContent = step.progress + "%";

      stepIndex++;
      const delay = stepIndex < processingSteps.length ? 400 + Math.random() * 200 : 600;
      setTimeout(nextStep, delay);
    }

    setTimeout(nextStep, 300);
  });
}

// ==========================================
// 14. RENDER DASHBOARD
// ==========================================
function renderDashboard(data) {
  // Stat cards
  animateText(document.getElementById("contractType"), data.contractType);
  animateText(document.getElementById("riskScore"), `${data.riskScore} (${data.riskValue}/100)`);
  animateText(document.getElementById("complianceScore"), `${data.compliancePercent}%`);
  animateText(document.getElementById("contractLang"), data.language);

  // Bars
  setTimeout(() => {
    const riskBar = document.getElementById("riskBar");
    const compBar = document.getElementById("complianceBar");
    if (riskBar) riskBar.style.width = data.riskValue + "%";
    if (compBar) compBar.style.width = data.compliancePercent + "%";
  }, 300);

  // Clause accordion
  renderClauses(data.clauses);

  // Alerts
  renderAlerts(data.alerts);

  // Suggestions
  renderSuggestions(data.suggestions);

  // Summary typing
  renderSummary(data.summary);
}

function animateText(el, text) {
  if (!el) return;
  el.textContent = "";
  let i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
      setTimeout(type, 20);
    }
  }
  type();
}

// ==========================================
// 15. CLAUSE ACCORDION
// ==========================================
function renderClauses(clauses) {
  const container = document.getElementById("clauseAccordion");
  if (!container) return;
  container.innerHTML = "";

  clauses.forEach((clause, idx) => {
    const item = document.createElement("div");
    item.className = "clause-item";
    item.style.opacity = "0";
    item.style.transform = "translateY(16px)";

    item.innerHTML = `
      <button class="clause-header">
        <div class="clause-header-left">
          <span class="clause-risk-dot ${clause.risk}"></span>
          <span class="clause-name">${clause.name}</span>
        </div>
        <svg class="clause-chevron" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M5 8l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <div class="clause-body">
        <p class="clause-detail">${clause.detail}</p>
        <div class="clause-progress-wrap">
          <span class="clause-progress-label">Risk Level</span>
          <div class="clause-progress-bar">
            <div class="clause-progress-fill ${clause.risk}" data-width="${clause.riskPercent}"></div>
          </div>
          <span class="clause-progress-value">${clause.riskPercent}%</span>
        </div>
      </div>
    `;

    container.appendChild(item);

    // Stagger animation
    setTimeout(() => {
      item.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }, idx * 100 + 200);

    // Accordion toggle
    const header = item.querySelector(".clause-header");
    header.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      // Close all first
      container.querySelectorAll(".clause-item").forEach((ci) => ci.classList.remove("open"));
      if (!wasOpen) {
        item.classList.add("open");
        // Animate progress bar
        setTimeout(() => {
          const fill = item.querySelector(".clause-progress-fill");
          if (fill) fill.style.width = fill.dataset.width + "%";
        }, 200);
      }
    });
  });
}

// ==========================================
// 16. RISK ALERTS
// ==========================================
function renderAlerts(alerts) {
  const grid = document.getElementById("alertsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  alerts.forEach((alert, idx) => {
    const card = document.createElement("div");
    card.className = `alert-card alert-${alert.severity}`;
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    card.innerHTML = `
      <div class="alert-icon">${alert.icon}</div>
      <div class="alert-content">
        <h4>${alert.title}</h4>
        <p>${alert.description}</p>
        <span class="alert-badge">${alert.badge}</span>
      </div>
    `;

    grid.appendChild(card);

    setTimeout(() => {
      card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, idx * 120 + 200);
  });
}

// ==========================================
// 17. SUGGESTIONS TIMELINE
// ==========================================
function renderSuggestions(suggestions) {
  const timeline = document.getElementById("suggestionsTimeline");
  if (!timeline) return;
  timeline.innerHTML = "";

  suggestions.forEach((sug, idx) => {
    const item = document.createElement("div");
    item.className = "timeline-item";

    item.innerHTML = `
      <h4>${sug.title}</h4>
      <p>${sug.description}</p>
      <span class="tag">${sug.tag}</span>
    `;

    timeline.appendChild(item);

    setTimeout(() => {
      item.classList.add("visible");
    }, idx * 150 + 300);
  });
}

// ==========================================
// 18. SUMMARY TYPING EFFECT
// ==========================================
function renderSummary(text) {
  const el = document.getElementById("summaryText");
  const cursor = document.querySelector(".summary-cursor");
  if (!el) return;
  el.textContent = "";

  let i = 0;
  const speed = 8;

  function type() {
    if (i < text.length) {
      // Add characters in small chunks for speed
      const chunk = text.slice(i, i + 3);
      el.textContent += chunk;
      i += 3;

      // Auto-scroll
      const card = el.closest(".summary-card");
      if (card) card.scrollTop = card.scrollHeight;

      setTimeout(type, speed);
    } else {
      if (cursor) cursor.style.display = "none";
    }
  }

  setTimeout(type, 500);
}

// ==========================================
// 19. MAIN ANALYZE HANDLER
// ==========================================
(function initAnalyze() {
  const analyzeBtn = document.getElementById("analyzeBtn");
  const uploadSection = document.getElementById("upload");
  const dashboard = document.getElementById("dashboard");
  const restartBtn = document.getElementById("restartBtn");

  if (!analyzeBtn) return;

  analyzeBtn.addEventListener("click", async () => {
    const textarea = document.getElementById("contractInput");
    if (textarea && textarea.value.trim() === "") {
      // Pulse the textarea
      textarea.style.borderColor = "var(--clr-danger)";
      textarea.style.boxShadow = "0 0 0 3px rgba(239, 68, 68, 0.2)";
      setTimeout(() => {
        textarea.style.borderColor = "";
        textarea.style.boxShadow = "";
      }, 1500);
      return;
    }

    // Run processing animation
    await runProcessingAnimation();

    // Hide upload, show dashboard
    if (uploadSection) {
      uploadSection.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      uploadSection.style.opacity = "0";
      uploadSection.style.transform = "translateY(-20px)";
      setTimeout(() => (uploadSection.style.display = "none"), 500);
    }

    setTimeout(() => {
      if (dashboard) {
        dashboard.classList.remove("hidden");
        dashboard.style.opacity = "0";
        dashboard.style.transform = "translateY(20px)";
        dashboard.style.transition = "opacity 0.6s ease, transform 0.6s ease";

        requestAnimationFrame(() => {
          dashboard.style.opacity = "1";
          dashboard.style.transform = "translateY(0)";
        });

        // Scroll to dashboard
        setTimeout(() => {
          dashboard.scrollIntoView({ behavior: "smooth", block: "start" });
          // Re-observe intersection elements
          if (window.reObserve) window.reObserve();
        }, 300);

        // Render data with stagger
        setTimeout(() => renderDashboard(DEMO_DATA), 400);
      }
    }, 600);
  });

  // Restart
  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      if (dashboard) {
        dashboard.style.transition = "opacity 0.5s ease";
        dashboard.style.opacity = "0";
        setTimeout(() => {
          dashboard.classList.add("hidden");
          dashboard.style.opacity = "";
          dashboard.style.transform = "";
        }, 500);
      }

      setTimeout(() => {
        if (uploadSection) {
          uploadSection.style.display = "";
          uploadSection.style.opacity = "0";
          uploadSection.style.transform = "translateY(20px)";

          requestAnimationFrame(() => {
            uploadSection.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            uploadSection.style.opacity = "1";
            uploadSection.style.transform = "translateY(0)";
          });

          setTimeout(() => {
            uploadSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 200);
        }
      }, 600);

      // Reset bars
      const riskBar = document.getElementById("riskBar");
      const compBar = document.getElementById("complianceBar");
      if (riskBar) riskBar.style.width = "0";
      if (compBar) compBar.style.width = "0";
    });
  }
})();

// ==========================================
// 20. SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ==========================================
// 21. HOVER MORPH ON FEATURE CARDS
// ==========================================
document.querySelectorAll(".feature-card").forEach((card) => {
  card.addEventListener("mousemove", function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -5;
    const rotateY = ((x - cx) / cx) * 5;
    this.style.transform = `translateY(-6px) perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "";
  });
});

// ==========================================
// 22. CONSOLE BRAND MESSAGE
// ==========================================
console.log(
  "%c 🔍 Contract Risk Analyzer Pro %c Demo Prototype ",
  "background: linear-gradient(135deg, #00d4ff, #7b2ff7); color: white; font-size: 14px; padding: 8px 12px; border-radius: 4px 0 0 4px; font-weight: bold;",
  "background: #1e2a4a; color: #8892a4; font-size: 14px; padding: 8px 12px; border-radius: 0 4px 4px 0;"
);
