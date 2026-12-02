(function () {
  "use strict";

  /**
   * Case study details rendered inside the project modal.
   * Update these entries when customizing your portfolio projects.
   */
  const CASE_STUDIES = {
    "emotion-music": {
      category: "AI & DATABASE APP",
      title: "Emotion-Based Music Player",
      subtitle:
        "An intelligent music player application that recommends and plays tracks based on detected user emotions, backed by a structured MySQL database.",
      metrics: [
        { value: "Python", label: "Core Logic & AI" },
        { value: "MySQL", label: "Track Database" },
        { value: "Mood-Aware", label: "Recommendations" },
      ],
      problem:
        "Traditional music players require manual searching and playlist curation whenever a listener's emotional state changes.",
      architecture:
        "Built in Python with emotion detection logic connected to a structured MySQL database storing categorized tracks, mood mappings, and playback metadata.",
      outcome:
        "Delivers automated, mood-matched music recommendations and seamless track playback tailored to detected user emotions.",
      tags: ["Python", "MySQL"],
      linkUrl: "#contact",
      linkLabel: "Request Demo →",
    },
    "health-hub": {
      category: "HEALTHCARE PLATFORM",
      title: "Health-Hub App",
      subtitle:
        "A healthcare-focused web and application platform designed to organize health resources and user interactions cleanly.",
      metrics: [
        { value: "Java", label: "Application Backend" },
        { value: "HTML5 / CSS3", label: "Frontend Interface" },
        { value: "Healthcare", label: "Resource Platform" },
      ],
      problem:
        "Patients and everyday users often struggle to navigate scattered healthcare information and disjointed service interactions.",
      architecture:
        "Structured a clean frontend using semantic HTML5 and CSS3 paired with Java application logic to organize healthcare resources and user workflows.",
      outcome:
        "Provides an accessible, well-organized healthcare platform that keeps essential health resources and user interactions clear.",
      tags: ["HTML5", "CSS3", "Java"],
      linkUrl: "#contact",
      linkLabel: "Request Demo →",
    },
    hostelvoice: {
      category: "FULL-STACK WEB APP",
      title: "HostelVoice",
      subtitle:
        "A modern hostel management and student feedback platform built with a full-stack architecture and responsive UI.",
      metrics: [
        { value: "React / Next.js", label: "Frontend Stack" },
        { value: "Java", label: "Backend Architecture" },
        { value: "Responsive", label: "Student & Admin UI" },
      ],
      problem:
        "Hostel administration and student feedback tracking often rely on manual registers or fragmented messaging, slowing down issue resolution.",
      architecture:
        "Developed a responsive React.js and Next.js web interface styled with HTML/CSS and backed by Java full-stack services for managing hostel operations and feedback.",
      outcome:
        "Streamlines communication between students and hostel management with structured feedback tracking and a modern web experience.",
      tags: ["React.js", "Next.js", "Java", "HTML/CSS"],
      linkUrl: "#contact",
      linkLabel: "Request Demo →",
    },
    "upwork-ops": {
      category: "UPWORK FREELANCE — LEAD GEN & RESEARCH",
      title: "B2B Lead Generation & Research Operations",
      subtitle: "Verified prospect list building, LinkedIn research, data entry, and virtual assistance.",
      metrics: [
        { value: "~4.7★", label: "Upwork Rating" },
        { value: "B2B", label: "Lead & List Building" },
        { value: "Remote", label: "Global Clients" },
      ],
      problem:
        "Growing teams and founders need clean, verified prospect lists and reliable administrative support without spending hours on manual web and LinkedIn research.",
      architecture:
        "Combined targeted LinkedIn and web research with structured spreadsheet workflows, data hygiene checks, Discord outreach, and responsive virtual assistance.",
      outcome:
        "Completed dozens of client contracts on Upwork while maintaining a ~4.7★ rating for accuracy, consistency, and timely delivery.",
      tags: ["Lead Generation", "LinkedIn Research", "Web Research", "List Building", "Virtual Assistance"],
      linkUrl: "https://www.upwork.com/freelancers/~01c28c6ca10063c833",
      linkLabel: "View Upwork Profile ↗",
    },
  };

  /* ------------------------------------------------------------------------
     1. Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isExpanded);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Highlighting in Header Nav
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Case Study Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalMetrics = document.getElementById("modal-metrics");
  const modalProblem = document.getElementById("modal-problem");
  const modalArchitecture = document.getElementById("modal-architecture");
  const modalOutcome = document.getElementById("modal-outcome");
  const modalTags = document.getElementById("modal-tags");
  const modalRepoLink = document.getElementById("modal-repo-link");

  let lastFocusedEl = null;

  function openCaseStudy(projectKey, triggerEl) {
    const study = CASE_STUDIES[projectKey];
    if (!study || !modal) return;

    lastFocusedEl = triggerEl || document.activeElement;

    modalCategory.textContent = study.category;
    modalTitle.textContent = study.title;
    modalSubtitle.textContent = study.subtitle;
    modalProblem.textContent = study.problem;
    modalArchitecture.textContent = study.architecture;
    modalOutcome.textContent = study.outcome;

    const url = study.linkUrl || "#contact";
    const isExternal = url.startsWith("http");
    modalRepoLink.href = url;
    modalRepoLink.textContent = study.linkLabel || "View Project ↗";
    if (isExternal) {
      modalRepoLink.target = "_blank";
      modalRepoLink.rel = "noreferrer";
    } else {
      modalRepoLink.removeAttribute("target");
      modalRepoLink.removeAttribute("rel");
    }

    modalMetrics.innerHTML = "";
    study.metrics.forEach((m) => {
      const item = document.createElement("div");
      item.className = "modal-metric-item";

      const val = document.createElement("span");
      val.className = "modal-metric-value";
      val.textContent = m.value;

      const lbl = document.createElement("span");
      lbl.className = "modal-metric-label";
      lbl.textContent = m.label;

      item.append(val, lbl);
      modalMetrics.appendChild(item);
    });

    modalTags.innerHTML = "";
    study.tags.forEach((tag) => {
      const li = document.createElement("li");
      li.textContent = tag;
      modalTags.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeCaseStudy() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll(".js-open-modal").forEach((btn) => {
    btn.addEventListener("click", () => openCaseStudy(btn.dataset.project, btn));
  });

  if (modalCloseBtn && modal) {
    modalCloseBtn.addEventListener("click", closeCaseStudy);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeCaseStudy();
    });
    modalRepoLink.addEventListener("click", () => {
      if (modalRepoLink.getAttribute("href")?.startsWith("#")) {
        closeCaseStudy();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCaseStudy();
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     6. Copy Email to Clipboard
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-email-btn");
  const emailEl = document.getElementById("contact-email");
  const copyFeedback = document.getElementById("copy-feedback");

  if (copyBtn && emailEl && copyFeedback) {
    copyBtn.addEventListener("click", async () => {
      const email = emailEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = "Copied to clipboard.";
      } catch {
        // Fallback for restricted contexts (e.g. non-HTTPS file://)
        const range = document.createRange();
        range.selectNodeContents(emailEl);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copyFeedback.textContent = "Email selected — press Ctrl/Cmd + C to copy.";
      }

      window.setTimeout(() => {
        copyFeedback.textContent = "";
      }, 3000);
    });
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Validation & Submission Feedback
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();

      formStatus.className = "form-status";

      if (!name || !email || !message) {
        formStatus.classList.add("is-error");
        formStatus.textContent = "Please complete your name, email, and message before sending.";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formStatus.classList.add("is-error");
        formStatus.textContent = "Please enter a valid email address.";
        return;
      }

      // Static portfolio feedback (connect Formspree, Netlify Forms, or your API endpoint here)
      formStatus.classList.add("is-success");
      formStatus.textContent = `Thanks, ${name} — your message is ready. (Connect a form backend in js/main.js to enable live delivery.)`;
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }
  /* ------------------------------------------------------------------------
     9. Hero Animated Role Text (Glow + Rise-In)
     ------------------------------------------------------------------------ */
  const typedEl = document.getElementById("typed-role");
  const roles = [
    "Full-Stack Web Developer",
    "Python & Java Programmer",
    "B2B Lead Generation Specialist",
    "LinkedIn & Web Researcher",
  ];

  if (typedEl && !prefersReducedMotion) {
    let roleIdx = 0;

    function showNextRole() {
      roleIdx = (roleIdx + 1) % roles.length;
      typedEl.classList.remove("is-rising");
      void typedEl.offsetWidth;
      typedEl.textContent = roles[roleIdx];
      typedEl.classList.add("is-rising");
    }

    typedEl.classList.add("is-rising");
    window.setInterval(showNextRole, 2600);
  }

  /* ------------------------------------------------------------------------
     10. AI Portfolio Chatbot
     ------------------------------------------------------------------------ */
  const chatToggle = document.getElementById("chatbot-toggle");
  const chatPanel = document.getElementById("chatbot-panel");
  const chatClose = document.getElementById("chatbot-close");
  const chatForm = document.getElementById("chatbot-form");
  const chatInput = document.getElementById("chatbot-input");
  const chatMessages = document.getElementById("chatbot-messages");

  function setChatOpen(open) {
    if (!chatPanel || !chatToggle) return;
    chatPanel.hidden = !open;
    chatToggle.setAttribute("aria-expanded", String(open));
    if (open && chatInput) chatInput.focus();
  }

  function appendChatMsg(text, sender) {
    if (!chatMessages) return;
    const div = document.createElement("div");
    div.className = `chat-msg ${sender}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getBotReply(query) {
    const q = query.toLowerCase();
    if (q.includes("project") || q.includes("work") || q.includes("music") || q.includes("health") || q.includes("hostel")) {
      return "Hassam has built Emotion-Based Music Player (Python, MySQL), Health-Hub App (HTML5, CSS3, Java), and HostelVoice (React.js, Next.js, Java), plus B2B Lead Generation & Research workflows on Upwork.";
    }
    if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("language")) {
      return "Core skills: HTML5, CSS3, JavaScript, React.js, Next.js, Python, Java, MySQL, plus B2B Lead Generation, LinkedIn & Web Research, List Building, and Virtual Assistance.";
    }
    if (q.includes("upwork") || q.includes("experience") || q.includes("freelance")) {
      return "On Upwork (Muhammad Hassam N.), he maintains a ~4.7★ rating across completed jobs in Lead Generation, LinkedIn & Web Research, Data Entry, Discord Outreach, and Virtual Assistance.";
    }
    if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("whatsapp") || q.includes("hire")) {
      return "You can reach Hassam at nhassam30@gmail.com or WhatsApp/Call at 03116725074.";
    }
    return "I can help with Hassam's projects, tech stack, Upwork experience, or contact info (nhassam30@gmail.com / 03116725074).";
  }

  if (chatToggle && chatPanel) {
    chatToggle.addEventListener("click", () => setChatOpen(chatPanel.hidden));
  }
  if (chatClose) {
    chatClose.addEventListener("click", () => setChatOpen(false));
  }

  document.querySelectorAll(".chat-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.dataset.q || chip.textContent;
      appendChatMsg(q, "user");
      window.setTimeout(() => appendChatMsg(getBotReply(q), "bot"), 240);
    });
  });

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      appendChatMsg(text, "user");
      chatInput.value = "";
      window.setTimeout(() => appendChatMsg(getBotReply(text), "bot"), 260);
    });
  }
})();
