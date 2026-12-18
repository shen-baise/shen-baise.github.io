(() => {
  const TRANSLATIONS = {
    en: {
      pageTitle: "Jie Liu — Agent Safety & Agent Memory",
      "nav.about": "About",
      "nav.news": "News",
      "nav.research": "Research",
      "nav.publications": "Publications",
      "nav.internships": "Internships",
      "nav.education": "Education",

      "profile.name": "Jie Liu",
      "profile.handle": "Lucifer · 刘杰",
      "profile.role": "Undergraduate Researcher",
      "profile.affiliation": "School of Cyber Science &amp; Technology<br>Sun Yat-sen University",
      "profile.tagSafety": "Agent Safety",
      "profile.tagMemory": "Agent Memory",
      "profile.location": "Shenzhen, China",

      "about.kicker": "About",
      "about.thesis": "Designing AI agents with <em>reliable boundaries</em> and <em>disciplined memory.</em>",
      "about.p1": "I am an undergraduate researcher at the <strong>School of Cyber Science and Technology, Sun Yat-sen University</strong>. My work sits at the intersection of security and autonomous intelligence, examining how language-model agents behave when granted persistent context and real-world tools.",
      "about.p2": "Currently, I focus on <strong>Agent Safety</strong> and <strong>Agent Memory</strong>—investigating how agents resist adversarial manipulation, govern what they retain or forget, and transfer capabilities efficiently across architectures.",

      "news.title": "News",
      "news.item1": "Joining <strong>Ant Group</strong> as an intern (2026.12 – 2027.XX).",
      "news.item2": "Our paper <em>“Efficient Cross-Architecture Knowledge Transfer for Low-Resource LLMs”</em> has been accepted to <strong>AAAI 2027</strong>.",

      "research.title": "Research Interests",
      "research.safety.kicker": "Trust & Guardrails",
      "research.safety.title": "Agent Safety",
      "research.safety.desc": "Establishing verifiable safety boundaries and alignment in tool-using, multi-step agents—covering prompt-injection resilience, execution guardrails, and trustworthy decision-making under uncertainty.",
      "research.memory.kicker": "Retention & Context",
      "research.memory.title": "Agent Memory",
      "research.memory.desc": "Structuring long-term agent memory with selective retention, principled forgetting, and high-fidelity context retrieval—ensuring agents carry forward useful experience without polluting or leaking state.",

      "publications.title": "Publications",
      "publications.aaai.type": "Conference Paper",
      "publications.aaai.authors": "<strong>Jie Liu</strong>, <em>et al.</em>",
      "publications.aaai.venue": "Proceedings of the AAAI Conference on Artificial Intelligence (AAAI), 2027",
      "publications.aaai.summary": "Explores lightweight, architecture-agnostic mechanisms to transfer capabilities across heterogeneous language models under low-resource constraints.",
      "publications.bibtexBtn": "BibTeX",
      "publications.copyBtn": "Copy",
      "publications.copiedBtn": "Copied ✓",

      "internships.title": "Internships",
      "internships.ant.org": "Ant Group",
      "internships.ant.role": "Intern",

      "education.title": "Education",
      "education.grad.degree": "Graduate Study",
      "education.grad.school": "Sun Yat-sen University",
      "education.undergrad.degree": "Undergraduate Student",
      "education.undergrad.school": "School of Cyber Science and Technology · Sun Yat-sen University",

      "footer.copy": "© 2026 Jie Liu · Sun Yat-sen University",
      "footer.top": "Back to top ↑"
    },
    zh: {
      pageTitle: "刘杰 (Jie Liu) — 智能体安全与记忆研究",
      "nav.about": "关于我",
      "nav.news": "近期动态",
      "nav.research": "研究方向",
      "nav.publications": "学术论文",
      "nav.internships": "实习经历",
      "nav.education": "教育背景",

      "profile.name": "刘杰",
      "profile.handle": "Jie Liu · Lucifer",
      "profile.role": "本科生研究者",
      "profile.affiliation": "中山大学<br>网络空间安全学院",
      "profile.tagSafety": "Agent Safety · 智能体安全",
      "profile.tagMemory": "Agent Memory · 智能体记忆",
      "profile.location": "中国 · 深圳",

      "about.kicker": "About · 个人简介",
      "about.thesis": "构建具备<em>可靠安全边界</em>与<em>清晰记忆机制</em>的 AI 智能体。",
      "about.p1": "我就读于<strong>中山大学网络空间安全学院</strong>，研究聚焦于系统安全与自主智能的交叉领域，探索当大语言模型智能体获得持久上下文与真实工具调用权限时的行为规律与安全机制。",
      "about.p2": "目前我的核心研究方向为 <strong>Agent Safety（智能体安全）</strong> 与 <strong>Agent Memory（智能体记忆）</strong>——关注智能体如何在复杂环境中抵御对抗性诱导、精准控制信息的保留与遗忘，以及跨模型架构的高效知识迁移。",

      "news.title": "近期动态",
      "news.item1": "即将加入<strong>蚂蚁集团</strong>实习（2026.12 – 2027.XX）。",
      "news.item2": "论文 <em>《Efficient Cross-Architecture Knowledge Transfer for Low-Resource LLMs》</em> 已被人工智能顶会 <strong>AAAI 2027</strong> 录用。",

      "research.title": "研究方向",
      "research.safety.kicker": "安全边界与对齐",
      "research.safety.title": "Agent Safety · 智能体安全",
      "research.safety.desc": "面向多步推理与工具调用智能体建立可验证的安全边界与对齐机制，重点研究提示词注入防御、工具执行护栏及不确定环境下的可信决策。",
      "research.memory.kicker": "记忆架构与治理",
      "research.memory.title": "Agent Memory · 智能体记忆",
      "research.memory.desc": "设计结构化长期记忆与上下文管理架构，研究选择性记忆留存、可控遗忘及高保真检索，在延续有效经验的同时防止状态污染与隐私泄露。",

      "publications.title": "学术论文",
      "publications.aaai.type": "会议论文",
      "publications.aaai.authors": "<strong>刘杰 (Jie Liu)</strong> <em>等</em>",
      "publications.aaai.venue": "AAAI 人工智能国际会议论文集 (AAAI), 2027",
      "publications.aaai.summary": "研究在低资源约束条件下，如何在异构架构大语言模型之间实现轻量、高效的跨架构知识迁移。",
      "publications.bibtexBtn": "BibTeX",
      "publications.copyBtn": "复制",
      "publications.copiedBtn": "已复制 ✓",

      "internships.title": "实习经历",
      "internships.ant.org": "蚂蚁集团 (Ant Group)",
      "internships.ant.role": "实习生",

      "education.title": "教育背景",
      "education.grad.degree": "研究生阶段",
      "education.grad.school": "中山大学 (Sun Yat-sen University)",
      "education.undergrad.degree": "本科阶段",
      "education.undergrad.school": "中山大学 · 网络空间安全学院",

      "footer.copy": "© 2026 刘杰 (Jie Liu) · 中山大学",
      "footer.top": "返回顶部 ↑"
    }
  };

  let currentLang = "en";
  try {
    const saved = localStorage.getItem("preferredLang");
    if (saved === "en" || saved === "zh") {
      currentLang = saved;
    }
  } catch (_) {
    // Ignore storage access errors in restricted contexts.
  }

  const langButtons = document.querySelectorAll(".lang-btn[data-lang]");

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    currentLang = lang;

    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    try {
      localStorage.setItem("preferredLang", lang);
    } catch (_) {
      // Ignore storage write errors.
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang);
      }
    });
  });

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  function flashCopiedState(button, idleKey, copiedKey) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    button.textContent = dict[copiedKey];
    button.classList.add("is-copied");
    window.clearTimeout(button._copyTimer);
    button._copyTimer = window.setTimeout(() => {
      const latestDict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      button.textContent = latestDict[idleKey];
      button.classList.remove("is-copied");
    }, 1800);
  }

  // BibTeX Drawer Toggle & Copy
  const bibtexToggle = document.getElementById("bibtex-toggle");
  const bibtexDrawer = document.getElementById("bibtex-drawer");
  const copyBibBtn = document.getElementById("copy-bib-btn");
  const bibtexText = document.getElementById("bibtex-text");

  if (bibtexToggle && bibtexDrawer) {
    bibtexToggle.addEventListener("click", () => {
      const isExpanded = bibtexToggle.getAttribute("aria-expanded") === "true";
      bibtexToggle.setAttribute("aria-expanded", String(!isExpanded));
      bibtexDrawer.hidden = isExpanded;
    });
  }

  if (copyBibBtn && bibtexText) {
    copyBibBtn.addEventListener("click", async () => {
      try {
        await copyText(bibtexText.textContent.trim());
        flashCopiedState(copyBibBtn, "publications.copyBtn", "publications.copiedBtn");
      } catch (_) {
        // Ignore clipboard errors gracefully.
      }
    });
  }

  // Scrollspy for Top Navigation
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = "#" + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === activeId);
            });
          }
        });
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Card Cursor-Tracking Frost Sheen
  document.querySelectorAll(".card, .profile-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // Procedural Snowflake Cursor Trail (enabled by default unless reduced motion is preferred)
  const snowCanvas = document.getElementById("snow-canvas");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const snowEnabled = !reducedMotionQuery.matches;

  if (snowCanvas && snowCanvas.getContext && snowEnabled) {
    const ctx = snowCanvas.getContext("2d");
    const particles = [];
    const MAX_PARTICLES = 64;
    const COLORS = ["#ffffff", "#d9efff", "#9cd4fb", "#64b5f6", "#c6dcff"];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let rafId = null;
    let lastTime = 0;
    let lastSpawnX = -999;
    let lastSpawnY = -999;

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      snowCanvas.width = Math.round(viewW * dpr);
      snowCanvas.height = Math.round(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createFlake(x, y, burst) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 0.45 + Math.random() * 1.15 : 0.15 + Math.random() * 0.45;
      const isCrystal = Math.random() < 0.72;
      return {
        x: x + (Math.random() - 0.5) * (burst ? 10 : 6),
        y: y + (Math.random() - 0.5) * (burst ? 10 : 6),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.45 + (0.42 + Math.random() * 0.55),
        size: isCrystal ? 4.2 + Math.random() * 4.4 : 1.6 + Math.random() * 1.8,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.032,
        swayAmp: 0.25 + Math.random() * 0.45,
        swayPhase: Math.random() * Math.PI * 2,
        life: 0,
        maxLife: 1.05 + Math.random() * 0.85,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        isCrystal
      };
    }

    function drawCrystal(p, alpha) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = p.color;
      ctx.fillStyle = p.color;

      if (!p.isCrystal) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      const r = p.size;
      const branchPos = r * 0.56;
      const branchLen = r * 0.34;
      ctx.lineWidth = Math.max(0.95, r * 0.16);
      ctx.lineCap = "round";

      for (let i = 0; i < 6; i += 1) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(0, -branchPos);
        ctx.lineTo(-branchLen * 0.65, -branchPos - branchLen * 0.65);
        ctx.moveTo(0, -branchPos);
        ctx.lineTo(branchLen * 0.65, -branchPos - branchLen * 0.65);
        ctx.stroke();
      }
      ctx.restore();
    }

    function startLoop() {
      if (rafId !== null) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      ctx.clearRect(0, 0, viewW, viewH);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;
        const fadeIn = Math.min(1, progress * 5);
        const fadeOut = 1 - Math.pow(progress, 1.7);
        const alpha = Math.max(0, Math.min(0.92, fadeIn * fadeOut * 0.92));

        p.swayPhase += dt * 3.1;
        p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp) * (dt * 60);
        p.y += p.vy * (dt * 60);
        p.vy += 0.008 * (dt * 60);
        p.rot += p.vRot * (dt * 60);

        drawCrystal(p, alpha);
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function pushFlakes(x, y, count, burst) {
      for (let i = 0; i < count; i += 1) {
        if (particles.length >= MAX_PARTICLES) {
          particles.shift();
        }
        particles.push(createFlake(x, y, burst));
      }
      startLoop();
    }

    window.addEventListener("resize", resizeCanvas, { passive: true });
    resizeCanvas();

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        const dx = e.clientX - lastSpawnX;
        const dy = e.clientY - lastSpawnY;
        if (dx * dx + dy * dy < 196) return;
        lastSpawnX = e.clientX;
        lastSpawnY = e.clientY;
        pushFlakes(e.clientX, e.clientY, Math.random() < 0.35 ? 2 : 1, false);
      },
      { passive: true }
    );

    window.addEventListener(
      "pointerdown",
      (e) => {
        pushFlakes(e.clientX, e.clientY, 6, true);
      },
      { passive: true }
    );
  }

  // Initialize language on load
  applyLanguage(currentLang);
})();
