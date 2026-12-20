/**
 * Shayani Farms — Navigation, Timeline, Gallery, Scroll-Spy & Order Form
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Current Year in Footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Mobile Menu Toggle
  const navToggle = document.querySelector(".nav-toggle");
  const bannerTabs = document.querySelector(".banner-tabs");
  if (navToggle && bannerTabs) {
    navToggle.addEventListener("click", () => {
      const open = bannerTabs.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    bannerTabs.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        bannerTabs.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Apply SITE_CONFIG
  const cfg = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : {};
  const whatsappHref = `https://wa.me/${cfg.whatsappNumber || ""}?text=${encodeURIComponent(
    "Hello Shayani Farms! I would like to know more about your organic produce."
  )}`;

  const setHref = (id, url) => {
    const el = document.getElementById(id);
    if (el && url) el.href = url;
  };
  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el && txt) el.textContent = txt;
  };

  setText("contact-location", cfg.locationName);
  setText("contact-phone", cfg.whatsappDisplay);
  setHref("contact-phone", `tel:+${cfg.whatsappNumber || ""}`);
  setText("contact-instagram-link", cfg.instagramHandle || "@shayanifarmdiary");
  setHref("contact-instagram-link", cfg.instagramUrl);
  setHref("contact-maps-link", cfg.mapsUrl);
  setHref("whatsapp-btn", whatsappHref);
  setHref("instagram-btn", cfg.instagramUrl);
  setHref("footer-instagram", cfg.instagramUrl);
  setHref("placeholder-whatsapp", whatsappHref);
  setHref("order-whatsapp-link", whatsappHref);
  setHref("direct-form-link", cfg.googleFormDirectUrl);

  // Order Now Google Form Embed
  const formIframe = document.getElementById("google-form-iframe");
  const formPlaceholder = document.getElementById("form-placeholder");
  if (formIframe && formPlaceholder) {
    const isPlaceholder =
      !cfg.googleFormEmbedUrl || cfg.googleFormEmbedUrl.includes("YOUR_FORM_ID");
    if (isPlaceholder) {
      formIframe.style.display = "none";
      formPlaceholder.hidden = false;
    } else {
      formIframe.src = cfg.googleFormEmbedUrl;
      formIframe.style.display = "block";
      formPlaceholder.hidden = true;
    }
  }

  // 4. Render Chronological Timeline inside Our Story
  const timelineStream = document.getElementById("timeline-stream");
  if (timelineStream && typeof TIMELINE_EVENTS !== "undefined") {
    TIMELINE_EVENTS.forEach((event, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      const spread = document.createElement("article");
      spread.className = `chapter-spread reveal ${idx % 2 === 1 ? "is-reversed" : ""}`;

      spread.innerHTML = `
        <div class="chapter-media lightbox-trigger" data-src="${event.image}" data-caption="${event.title}">
          <img src="${event.image}" alt="${event.title}" loading="lazy" style="object-position: ${event.position || "center"};" />
        </div>
        <div class="chapter-copy">
          <span class="chapter-index">${num}</span>
          <h3>${event.title}</h3>
          <p>${event.description}</p>
        </div>
      `;

      timelineStream.appendChild(spread);
    });
  }

  // 5. Render Small-Batch Farm Pantry Products
  const pantryCatalog = document.getElementById("pantry-catalog");
  const pantryFilters = document.getElementById("pantry-filters");
  if (pantryCatalog && typeof PANTRY_CATEGORIES !== "undefined") {
    const renderPantry = (filterId = "all") => {
      pantryCatalog.innerHTML = "";
      const cats =
        filterId === "all"
          ? PANTRY_CATEGORIES
          : PANTRY_CATEGORIES.filter((c) => c.id === filterId);

      cats.forEach((cat) => {
        const group = document.createElement("div");
        group.className = "pantry-group";

        const rowsHtml = cat.items
          .map((item) => {
            const thumbHtml = item.image
              ? `<div class="pantry-thumb lightbox-trigger" data-src="${item.image}" data-caption="${item.name}">
                   <img src="${item.image}" alt="${item.name}" loading="lazy" />
                 </div>`
              : "";
            const hasMore = Boolean(item.fullDesc || item.shelfLife || item.storage);
            const metaLine = [
              item.shelfLife ? `<span><strong>Shelf life:</strong> ${item.shelfLife}</span>` : "",
              item.storage ? `<span><strong>Storage:</strong> ${item.storage}</span>` : ""
            ]
              .filter(Boolean)
              .join("");

            const expandHtml = hasMore
              ? `<div class="pantry-expand">
                   <div class="pantry-expand-inner">
                     ${item.fullDesc ? `<p class="pantry-full-desc">${item.fullDesc}</p>` : ""}
                     ${metaLine ? `<div class="pantry-storage-meta">${metaLine}</div>` : ""}
                   </div>
                 </div>`
              : "";

            return `
              <div class="pantry-row ${item.image ? "has-image" : ""} ${hasMore ? "is-expandable" : ""}" ${hasMore ? 'tabindex="0" role="button" aria-expanded="false"' : ""}>
                ${thumbHtml}
                <div class="pantry-main">
                  <div class="pantry-title-line">
                    <h4 class="pantry-name">${item.name}</h4>
                    ${hasMore ? `<span class="pantry-more-cue" aria-hidden="true">Details +</span>` : ""}
                  </div>
                  <p class="pantry-desc">${item.desc}</p>
                  ${expandHtml}
                </div>
              </div>
            `;
          })
          .join("");

        group.innerHTML = `
          <div class="pantry-cat-head">
            <h3>${cat.title}</h3>
            <p>${cat.subtitle}</p>
          </div>
          <div class="pantry-list">${rowsHtml}</div>
        `;
        pantryCatalog.appendChild(group);
      });
    };

    renderPantry("all");

    // Tap / keyboard toggle for expandable product descriptions (works great on phones)
    pantryCatalog.addEventListener("click", (e) => {
      if (e.target.closest(".lightbox-trigger")) return;
      const row = e.target.closest(".pantry-row.is-expandable");
      if (!row) return;
      const expanded = row.classList.toggle("is-open");
      row.setAttribute("aria-expanded", String(expanded));
      const cue = row.querySelector(".pantry-more-cue");
      if (cue) cue.textContent = expanded ? "Close −" : "Details +";
    });

    pantryCatalog.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const row = e.target.closest(".pantry-row.is-expandable");
      if (!row) return;
      e.preventDefault();
      row.click();
    });

    if (pantryFilters) {
      pantryFilters.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        pantryFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPantry(btn.dataset.cat || "all");
      });
    }
  }

  // 6. Render Gallery Photos
  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid && typeof GALLERY_PHOTOS !== "undefined") {
    GALLERY_PHOTOS.forEach((photo) => {
      const item = document.createElement("figure");
      item.className = "gallery-item reveal lightbox-trigger";
      item.dataset.src = photo.src;
      item.dataset.caption = photo.caption;

      item.innerHTML = `
        <div class="gallery-frame">
          <img src="${photo.src}" alt="${photo.caption}" loading="lazy" style="object-position: ${photo.position || "center"};" />
        </div>
        <figcaption class="gallery-caption">${photo.caption}</figcaption>
      `;

      galleryGrid.appendChild(item);
    });
  }

  // 6. Fullscreen Photo Lightbox (Timeline & Gallery)
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  if (lightbox && lightboxImg && lightboxCaption) {
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".lightbox-trigger");
      if (trigger) {
        lightboxImg.src = trigger.dataset.src || "";
        lightboxCaption.textContent = trigger.dataset.caption || "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      }
    });

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    };

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  // 7. Scroll Reveal & Top-Banner Scroll-Spy Active Tab
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    // Highlight active tab in always-visible top banner
    const tabLinks = document.querySelectorAll(".tab-link[data-section]");
    const trackedSections = ["story", "products", "gallery", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (tabLinks.length && trackedSections.length) {
      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              tabLinks.forEach((link) => {
                link.classList.toggle("active", link.dataset.section === id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px" }
      );
      trackedSections.forEach((sec) => spyObs.observe(sec));
    }
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
});
