document.addEventListener("DOMContentLoaded", () => {
  const PROFILE = {
    name: "Selemon Chale",
    roleSummary: "3rd-Year Information Systems Student",
    whatsappNumber: "099384533555",
    whatsappIntl: "25199384533555",
    telegramUser: "099384533555",
    telegramUrl: "https://t.me/+25199384533555",
    youtubeHandle: "asefa",
    youtubeUrl: "https://www.youtube.com/@asefa",
    profilePhotoFile: "selemonprofile.jpg"
  };

  const projectsData = {
    "clinic-inventory": {
      title: "Clinic & Pharmacy Inventory System",
      badge: "System & Database",
      badgeClass: "badge-sys",
      group: "Information Systems & DB",
      role: "IS & DB Designer — Normalized schema, stock workflows, and queries.",
      tech: "Relational Database, 3NF, SQL",
      highlights: "Patient/prescription structure, stock tracking, and structured reporting.",
      summary:
        "Database and information system structure designed for managing clinic records and pharmacy inventory cleanly.",
      url: ""
    },
    "market-is": {
      title: "Local Market Information System",
      badge: "Information System",
      badgeClass: "badge-market",
      group: "Information Systems & DB",
      role: "Developer — Record structure and lookup workflow.",
      tech: "Information Systems, SQL, UI",
      highlights: "Organized market data, quick filtering, and clear display.",
      summary:
        "System designed to store and organize local market records and information for straightforward access.",
      url: ""
    },
    "student-portal": {
      title: "Academic & Record Management Concept",
      badge: "Academic System",
      badgeClass: "badge-sys",
      group: "Information Systems & DB",
      role: "System Analyst & Builder — Entity modeling and views.",
      tech: "ERD, SQL Views, Workflows",
      highlights: "Structured academic entities and summary views.",
      summary:
        "Conceptual and structured academic record model supporting organized tracking and reporting.",
      url: ""
    },
    "calendar-app": {
      title: "Calendar & Date Utility App",
      badge: "Web / App",
      badgeClass: "badge-app",
      group: "Web & Interactive Apps",
      role: "Front-End Developer — Date navigation and responsive UI.",
      tech: "HTML, CSS, JavaScript",
      highlights: "Responsive layout and clean date presentation.",
      summary:
        "Web and app-style calendar utility built for clear date navigation and usability.",
      url: ""
    },
    "calc-clock": {
      title: "Calculator & Digital Clock Suite",
      badge: "Utility Tools",
      badgeClass: "badge-app",
      group: "Web & Interactive Apps",
      role: "Developer — Calculation and real-time clock logic.",
      tech: "JavaScript, DOM, Responsive CSS",
      highlights: "Instant calculation feedback and live time display.",
      summary:
        "Practical calculator and digital clock tools designed for everyday use.",
      url: ""
    },
    "youtube-demos": {
      title: "Project Walkthroughs & Demos",
      badge: "Video & Guides",
      badgeClass: "badge-game",
      group: "Web & Interactive Apps",
      role: "Developer & Presenter — Demonstrations and step-by-step walkthroughs.",
      tech: "YouTube, Demos, Tutorials",
      highlights: "Published videos and project walkthroughs on YouTube.",
      summary:
        "Video guides and demonstrations published on the asefa YouTube channel.",
      url: PROFILE.youtubeUrl
    }
  };

  /* 1. Toast Notification */
  const toastBar = document.getElementById("toastBar");
  let toastTimeout = null;

  function showToast(msg) {
    if (!toastBar) return;
    toastBar.textContent = msg;
    toastBar.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBar.hidden = true;
    }, 3200);
  }

  /* 2. Profile Photo Fallback & Local Picker (.jpg) */
  const profilePhoto = document.getElementById("profilePhoto");
  const avatarCore = profilePhoto?.closest(".avatar-core");
  const photoUploadInput = document.getElementById("photoUploadInput");
  const resetPhotoBtn = document.getElementById("resetPhotoBtn");
  const PHOTO_STORAGE_KEY = "selemon_profile_photo_jpg";
  let currentObjectUrl = null;

  function clearObjectUrl() {
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }
  }

  function syncResetButton(hasCustomPhoto) {
    if (resetPhotoBtn) {
      resetPhotoBtn.hidden = !hasCustomPhoto;
    }
  }

  function initProfilePhoto() {
    if (!profilePhoto || !avatarCore) return;

    profilePhoto.addEventListener("error", () => {
      avatarCore.classList.add("is-fallback");
    });

    profilePhoto.addEventListener("load", () => {
      avatarCore.classList.remove("is-fallback");
    });

    try {
      const savedDataUrl = localStorage.getItem(PHOTO_STORAGE_KEY);
      if (savedDataUrl) {
        profilePhoto.src = savedDataUrl;
        syncResetButton(true);
      } else if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
        avatarCore.classList.add("is-fallback");
      }
    } catch {
      if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
        avatarCore.classList.add("is-fallback");
      }
    }

    photoUploadInput?.addEventListener("change", () => {
      const file = photoUploadInput.files?.[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        showToast("እባክዎ ትክክለኛ የምስል ፋይል ይምረጡ።");
        photoUploadInput.value = "";
        return;
      }

      clearObjectUrl();
      const previewUrl = URL.createObjectURL(file);
      currentObjectUrl = previewUrl;
      profilePhoto.src = previewUrl;
      avatarCore.classList.remove("is-fallback");
      syncResetButton(true);

      if (file.size <= 1.5 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            try {
              localStorage.setItem(PHOTO_STORAGE_KEY, reader.result);
            } catch {
              // Ignore quota errors
            }
          }
        };
        reader.readAsDataURL(file);
      }

      showToast("የመገለጫ ፎቶ ተዘምኗል።");
    });

    resetPhotoBtn?.addEventListener("click", () => {
      clearObjectUrl();
      try {
        localStorage.removeItem(PHOTO_STORAGE_KEY);
      } catch {
        // Ignore storage restrictions
      }
      if (photoUploadInput) photoUploadInput.value = "";
      profilePhoto.src = PROFILE.profilePhotoFile;
      syncResetButton(false);
      showToast("ወደ selemonprofile.jpg ተመልሷል።");
    });
  }

  /* 3. Scroll Progress, Active Nav & Back-to-Top */
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const navLinks = Array.from(document.querySelectorAll("#primaryNav a[href^='#']"));
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateScrollUi() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${pct}%`;
    }

    if (backToTop) {
      backToTop.hidden = window.scrollY < 380;
    }

    const offset = window.scrollY + 140;
    let currentId = trackedSections[0]?.id || "about";
    for (const sec of trackedSections) {
      if (sec.offsetTop <= offset) {
        currentId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.slice(1);
      if (targetId === currentId) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initScrollUi() {
    updateScrollUi();
    window.addEventListener("scroll", updateScrollUi, { passive: true });
    backToTop?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 4. Typing Role Effect */
  const roles = [
    "3rd-Year Information Systems Student",
    "Database & Systems Builder",
    "Web & App Developer",
    "Software & Demo Creator"
  ];
  const typedRoleEl = document.getElementById("typedRole");
  let roleIndex = 0;
  let charIndex = roles[0] ? roles[0].length : 0;
  let deleting = true;
  let typewriterTimer = null;

  function stepTypewriter() {
    if (!typedRoleEl) return;
    const current = roles[roleIndex];
    if (deleting) {
      charIndex--;
      typedRoleEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typewriterTimer = setTimeout(stepTypewriter, 250);
        return;
      }
      typewriterTimer = setTimeout(stepTypewriter, 45);
    } else {
      charIndex++;
      typedRoleEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        typewriterTimer = setTimeout(stepTypewriter, 1600);
        return;
      }
      typewriterTimer = setTimeout(stepTypewriter, 75);
    }
  }

  function initTypewriter() {
    if (!typedRoleEl) return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      typedRoleEl.textContent = roles[0];
      return;
    }
    clearTimeout(typewriterTimer);
    typewriterTimer = setTimeout(stepTypewriter, 1700);
  }

  /* 5. Mobile Navigation */
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  function setMobileMenuState(open) {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  function initMobileNav() {
    if (!menuToggle || !primaryNav) return;
    menuToggle.addEventListener("click", () => {
      const nextState = !primaryNav.classList.contains("open");
      setMobileMenuState(nextState);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenuState(false));
    });

    document.addEventListener("click", (e) => {
      if (
        primaryNav.classList.contains("open") &&
        !primaryNav.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        setMobileMenuState(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && primaryNav.classList.contains("open")) {
        setMobileMenuState(false);
        menuToggle.focus();
      }
    });
  }

  /* 6. Theme Toggle */
  const themeToggle = document.getElementById("themeToggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(isLight) {
    document.body.classList.toggle("light-mode", isLight);
    document.body.classList.toggle("light", isLight);
    document.body.classList.toggle("dark-mode", !isLight);
    document.documentElement.setAttribute("data-theme", isLight ? "light" : "dark");

    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#f3f7fc" : "#050b14");
    }

    if (themeToggle) {
      themeToggle.textContent = isLight ? "Dark" : "Light";
      themeToggle.setAttribute("aria-pressed", String(isLight));
    }

    try {
      localStorage.setItem("selemon_theme", isLight ? "light" : "dark");
    } catch {
      // Ignore storage restrictions
    }
  }

    function initThemeToggle() {
    if (!themeToggle) return;
    let savedLight = true;
    try {
      const stored = localStorage.getItem("selemon_theme");
      if (stored) {
        savedLight = stored === "light";
      } else {
        savedLight = true;
      }
    } catch {
      savedLight = true;
    }
    applyTheme(savedLight);

    themeToggle.addEventListener("click", (e) => {
      e.preventDefault();
      const currentlyLight = document.documentElement.getAttribute("data-theme") === "light";
      const nextIsLight = !currentlyLight;
      applyTheme(nextIsLight);
      showToast(nextIsLight ? "Light mode active" : "Dark mode active");
    });
  }


  /* 7. Project Filter, Search & URL Hash Sync */
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const searchBox = document.getElementById("projectSearch");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const noResultsMsg = document.getElementById("noResultsMsg");
  const projectCountMetric = document.getElementById("projectCountMetric");
  let activeFilter = "all";

  function applyProjectFilters(syncHash = true) {
    const q = (searchBox ? searchBox.value : "").trim().toLowerCase();
    let visibleCount = 0;

    if (clearSearchBtn) {
      clearSearchBtn.hidden = !q;
    }

    projectCards.forEach((card) => {
      const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
      const matchesKeyword = !q || card.textContent.toLowerCase().includes(q);
      const shouldShow = matchesCategory && matchesKeyword;
      card.classList.toggle("hidden", !shouldShow);
      if (shouldShow) visibleCount++;
    });

    if (projectCountMetric) {
      projectCountMetric.textContent = String(visibleCount);
    }

    if (noResultsMsg) {
      noResultsMsg.hidden = visibleCount > 0;
    }

    if (syncHash) {
      const params = new URLSearchParams(window.location.search);
      if (activeFilter !== "all") params.set("filter", activeFilter);
      else params.delete("filter");
      if (q) params.set("q", q);
      else params.delete("q");
      const query = params.toString();
      const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
      history.replaceState(null, "", nextUrl);
    }
  }

  function setActiveFilterTab(filterValue) {
    activeFilter = filterValue || "all";
    filterTabs.forEach((t) => {
      const isSelected = t.dataset.filter === activeFilter;
      t.classList.toggle("active", isSelected);
      t.setAttribute("aria-selected", String(isSelected));
    });
  }

  function initProjectFilters() {
    const params = new URLSearchParams(window.location.search);
    const initialFilter = params.get("filter");
    const initialQuery = params.get("q");

    if (initialFilter && filterTabs.some((t) => t.dataset.filter === initialFilter)) {
      setActiveFilterTab(initialFilter);
    }
    if (initialQuery && searchBox) {
      searchBox.value = initialQuery;
    }
    applyProjectFilters(false);

    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        setActiveFilterTab(tab.dataset.filter || "all");
        applyProjectFilters(true);
      });
    });

    searchBox?.addEventListener("input", () => applyProjectFilters(true));
    searchBox?.addEventListener("search", () => applyProjectFilters(true));

    clearSearchBtn?.addEventListener("click", () => {
      if (!searchBox) return;
      searchBox.value = "";
      searchBox.focus();
      applyProjectFilters(true);
    });

    resetFiltersBtn?.addEventListener("click", () => {
      setActiveFilterTab("all");
      if (searchBox) searchBox.value = "";
      applyProjectFilters(true);
    });
  }

  /* 8. Project Details Modal with Focus Trap */
  const detailModal = document.getElementById("detailModal");
  const modalPanel = detailModal?.querySelector(".modal-panel");
  const modalClose = document.getElementById("modalClose");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalGroup = document.getElementById("modalGroup");
  const modalRole = document.getElementById("modalRole");
  const modalTech = document.getElementById("modalTech");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalLinks = document.getElementById("modalLinks");
  let lastFocusedElement = null;

  function getFocusableElements(container) {
    if (!container) return [];
    return Array.from(
      container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
  }

  function openProjectModal(projectKey, triggerEl = null) {
    const item = projectsData[projectKey];
    if (!item || !detailModal) return;

    lastFocusedElement = triggerEl || document.activeElement;

    if (modalBadge) {
      modalBadge.className = `badge-pill ${item.badgeClass}`;
      modalBadge.textContent = item.badge;
    }
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalSummary) modalSummary.textContent = item.summary;
    if (modalGroup) modalGroup.textContent = item.group;
    if (modalRole) modalRole.textContent = item.role;
    if (modalTech) modalTech.textContent = item.tech;
    if (modalHighlights) modalHighlights.textContent = item.highlights;

    if (modalLinks) {
      modalLinks.innerHTML = "";

      if (item.url) {
        const externalLink = document.createElement("a");
        externalLink.href = item.url;
        externalLink.target = "_blank";
        externalLink.rel = "noopener noreferrer";
        externalLink.className = "btn btn-primary";
        externalLink.textContent = "Open Link ↗";
        modalLinks.appendChild(externalLink);
      }

      const tgBtn = document.createElement("a");
      tgBtn.href = PROFILE.telegramUrl;
      tgBtn.target = "_blank";
      tgBtn.rel = "noopener noreferrer";
      tgBtn.className = "btn btn-ghost";
      tgBtn.textContent = `Telegram (${PROFILE.telegramUser}) ↗`;
      modalLinks.appendChild(tgBtn);

      const waBtn = document.createElement("a");
      waBtn.href = `https://wa.me/${PROFILE.whatsappIntl}?text=${encodeURIComponent(
        `Hello ${PROFILE.name}, I would like to know more about: ${item.title}`
      )}`;
      waBtn.target = "_blank";
      waBtn.rel = "noopener noreferrer";
      waBtn.className = "btn btn-ghost";
      waBtn.textContent = `Ask on WhatsApp (${PROFILE.whatsappNumber}) ↗`;
      modalLinks.appendChild(waBtn);

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "btn btn-ghost";
      closeBtn.textContent = "Close";
      closeBtn.addEventListener("click", closeProjectModal);
      modalLinks.appendChild(closeBtn);
    }

    detailModal.hidden = false;
    (modalClose || getFocusableElements(modalPanel)[0])?.focus();
  }

  function closeProjectModal() {
    if (!detailModal) return;
    detailModal.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  function initProjectModal() {
    document.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.openModal, btn));
    });

    modalClose?.addEventListener("click", closeProjectModal);

    detailModal?.addEventListener("click", (e) => {
      if (e.target === detailModal) closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
      if (!detailModal || detailModal.hidden) return;
      if (e.key === "Escape") {
        closeProjectModal();
        return;
      }
      if (e.key === "Tab") {
        const focusables = getFocusableElements(modalPanel);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* 9. Clipboard Copy, Share & Print CV */
  const introText = [
    `${PROFILE.name} — ${PROFILE.roleSummary}`,
    `Telegram: ${PROFILE.telegramUser} (${PROFILE.telegramUrl})`,
    `WhatsApp: ${PROFILE.whatsappNumber} (https://wa.me/${PROFILE.whatsappIntl})`,
    `YouTube: ${PROFILE.youtubeHandle} (${PROFILE.youtubeUrl})`
  ].join("\n");

  const cvText = [
    `NAME: ${PROFILE.name}`,
    `EDUCATION: ${PROFILE.roleSummary}`,
    `TELEGRAM: ${PROFILE.telegramUser} (${PROFILE.telegramUrl})`,
    `WHATSAPP: ${PROFILE.whatsappNumber} (https://wa.me/${PROFILE.whatsappIntl})`,
    `YOUTUBE: ${PROFILE.youtubeHandle} (${PROFILE.youtubeUrl})`
  ].join("\n");

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return true;
      }
    } catch {
      // Fallback below
    }

    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
      return true;
    } catch {
      showToast("Could not copy automatically in this browser.");
      return false;
    }
  }

  function initActions() {
    document.getElementById("copyIntroBtn")?.addEventListener("click", () => {
      copyToClipboard(introText, "Intro & contact details copied!");
    });

    document.getElementById("copyCvBtn")?.addEventListener("click", () => {
      copyToClipboard(cvText, "CV summary copied!");
    });

    document.getElementById("printCvBtn")?.addEventListener("click", () => {
      window.print();
    });

    document.getElementById("shareBtn")?.addEventListener("click", async () => {
      const shareData = {
        title: `${PROFILE.name} — Portfolio`,
        text: `${PROFILE.name} • ${PROFILE.roleSummary}`,
        url: window.location.href
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch {
          // User cancelled or unsupported
        }
      }
      copyToClipboard(window.location.href, "Portfolio link copied!");
    });
  }

  /* 10. Contact Form */
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  function buildInquiryMessage(name, senderContact, message) {
    return `Hello ${PROFILE.name},\nFrom: ${name} (${senderContact})\n\n${message}`;
  }

  function renderInquiryFeedback(composed) {
    if (!formFeedback) return;
    const waUrl = `https://wa.me/${PROFILE.whatsappIntl}?text=${encodeURIComponent(composed)}`;
    const tgUrl = PROFILE.telegramUrl;

    formFeedback.textContent = "";
    formFeedback.hidden = false;

    formFeedback.append("Message copied! Send directly via ");

    const tgLink = document.createElement("a");
    tgLink.href = tgUrl;
    tgLink.target = "_blank";
    tgLink.rel = "noopener noreferrer";
    tgLink.textContent = `Telegram (${PROFILE.telegramUser}) ↗`;
    formFeedback.appendChild(tgLink);

    formFeedback.append(" or ");

    const waLink = document.createElement("a");
    waLink.href = waUrl;
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waLink.textContent = `WhatsApp (${PROFILE.whatsappNumber}) ↗`;
    formFeedback.appendChild(waLink);

    formFeedback.append(" (paste message in Telegram).");
  }

  function clearInquiryFeedback() {
    if (!formFeedback) return;
    formFeedback.hidden = true;
    formFeedback.textContent = "";
  }

  function initContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (document.getElementById("senderName")?.value || "").trim();
      const senderContact = (document.getElementById("senderContact")?.value || "").trim();
      const message = (document.getElementById("senderMessage")?.value || "").trim();
      if (!name || !senderContact || !message) return;

      const composed = buildInquiryMessage(name, senderContact, message);
      await copyToClipboard(
        composed,
        `Message ready for Telegram (${PROFILE.telegramUser}) or WhatsApp (${PROFILE.whatsappNumber}).`
      );
      renderInquiryFeedback(composed);
    });

    contactForm.addEventListener("reset", () => {
      clearInquiryFeedback();
      showToast("Form cleared.");
    });
  }

  /* Init */
  initProfilePhoto();
  initThemeToggle();
  initMobileNav();
  initScrollUi();
  initTypewriter();
  initProjectFilters();
  initProjectModal();
  initActions();
  initContactForm();
});
