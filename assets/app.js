document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // 2. Interactive App Preview Showcase
  const previewTabs = Array.from(document.querySelectorAll("[data-preview-tab]"));
  const previewImg = document.querySelector("[data-preview-image]");
  const previewPlayBtn = document.querySelector("[data-preview-play]");
  const previewStatus = document.querySelector("[data-preview-status]");

  if (previewTabs.length > 0 && previewImg) {
    let activeIdx = 0;
    let autoplayTimer = null;

    const activateTab = (idx) => {
      activeIdx = idx % previewTabs.length;
      previewTabs.forEach((tab, i) => {
        tab.classList.toggle("is-active", i === activeIdx);
        tab.setAttribute("aria-selected", String(i === activeIdx));
      });
      const current = previewTabs[activeIdx];
      const nextSrc = current.getAttribute("data-src");
      const nextFull = current.getAttribute("data-full");
      const nextAlt = current.getAttribute("data-alt");
      if (nextSrc) {
        previewImg.style.opacity = "0.25";
        setTimeout(() => {
          previewImg.src = nextSrc;
          if (nextFull) previewImg.setAttribute("data-lightbox-src", nextFull);
          if (nextAlt) previewImg.alt = nextAlt;
          previewImg.style.opacity = "1";
        }, 120);
      }
      if (previewStatus) {
        previewStatus.textContent = `${activeIdx + 1} / ${previewTabs.length}`;
      }
    };

    previewTabs.forEach((tab, i) => {
      tab.addEventListener("click", () => {
        activateTab(i);
        if (autoplayTimer) stopAutoplay();
      });
    });

    const startAutoplay = () => {
      stopAutoplay();
      autoplayTimer = setInterval(() => activateTab(activeIdx + 1), 3800);
      if (previewPlayBtn) previewPlayBtn.textContent = "⏸ 自動再生を停止";
    };

    const stopAutoplay = () => {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
      if (previewPlayBtn) previewPlayBtn.textContent = "▶ プレビュー自動再生";
    };

    if (previewPlayBtn) {
      previewPlayBtn.addEventListener("click", () => {
        if (autoplayTimer) {
          stopAutoplay();
        } else {
          startAutoplay();
        }
      });
    }
  }

  // 3. Screenshot Gallery Device Switcher (iPhone / iPad)
  const deviceBtns = document.querySelectorAll("[data-device-target]");
  const devicePanels = document.querySelectorAll("[data-device-panel]");
  if (deviceBtns.length > 0) {
    deviceBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-device-target");
        deviceBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        devicePanels.forEach((p) => {
          p.classList.toggle("hidden", p.getAttribute("data-device-panel") !== target);
        });
      });
    });
  }

  // 4. Privacy Policy Language Switcher (JP / EN)
  const langBtns = document.querySelectorAll("[data-lang-target]");
  const langPanels = document.querySelectorAll("[data-lang-panel]");
  if (langBtns.length > 0) {
    langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang-target");
        langBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        langPanels.forEach((p) => {
          p.classList.toggle("hidden", p.getAttribute("data-lang-panel") !== lang);
        });
      });
    });
  }

  // 5. Image Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  if (lightbox && lightboxImg) {
    const openLightbox = (src, alt) => {
      lightboxImg.src = src;
      lightboxImg.alt = alt || "";
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    document.querySelectorAll("[data-lightbox-src], img[data-zoomable]").forEach((el) => {
      el.addEventListener("click", () => {
        const src = el.getAttribute("data-lightbox-src") || el.getAttribute("src");
        const alt = el.getAttribute("alt") || "";
        if (src) openLightbox(src, alt);
      });
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }
});
