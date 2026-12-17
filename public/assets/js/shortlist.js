/* ==========================================================================
   SHORTLIST + SHARED UI
   - localStorage persistence
   - right-side drawer, live badge, toasts
   - 3D tilt, scroll reveal, brand/whatsapp wiring
   ========================================================================== */

/* ---------- small utilities ---------- */

/* Any image that fails to load (offline, blocked CDN) falls back to the
   local placeholder instead of leaving a broken icon. */
document.addEventListener(
  "error",
  function (event) {
    const target = event.target;
    if (target && target.tagName === "IMG" && !target.dataset.fallbackApplied) {
      target.dataset.fallbackApplied = "1";
      target.src = "/assets/img/placeholder.svg";
    }
  },
  true
);

function escapeHTML(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function whatsappLink(message) {
  return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message);
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    /* storage can be blocked on file:// in some browsers — fail quietly */
  }
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons({
      attrs: { "stroke-width": 1.7 }
    });
  }
}

/* ---------- toasts ---------- */

function ensureToastHost() {
  let host = document.getElementById("toastHost");
  if (!host) {
    host = document.createElement("div");
    host.id = "toastHost";
    host.className = "toast-host";
    host.setAttribute("role", "status");
    host.setAttribute("aria-live", "polite");
    document.body.appendChild(host);
  }
  return host;
}

function toast(message, icon) {
  const host = ensureToastHost();
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML =
    '<span class="toast-icon"><i data-lucide="' +
    (icon || "check") +
    '" aria-hidden="true"></i></span><span class="toast-text">' +
    escapeHTML(message) +
    "</span>";
  host.appendChild(el);
  refreshIcons();
  requestAnimationFrame(function () {
    el.classList.add("is-in");
  });
  setTimeout(function () {
    el.classList.remove("is-in");
    setTimeout(function () {
      el.remove();
    }, 320);
  }, 2600);
}

/* ---------- shortlist store ---------- */

const Shortlist = {
  key: (typeof CONFIG !== "undefined" && CONFIG.storageKeys.shortlist) || "re_shortlist",

  ids: function () {
    const ids = readStorage(this.key, []);
    return Array.isArray(ids) ? ids : [];
  },

  has: function (id) {
    return this.ids().indexOf(id) !== -1;
  },

  count: function () {
    return this.ids().length;
  },

  add: function (id) {
    if (this.has(id)) return false;
    const ids = this.ids();
    ids.push(id);
    writeStorage(this.key, ids);
    this.changed();
    toast("Saved to your shortlist", "heart");
    return true;
  },

  remove: function (id) {
    const ids = this.ids().filter(function (item) {
      return item !== id;
    });
    writeStorage(this.key, ids);
    this.changed();
    return true;
  },

  toggle: function (id) {
    if (this.has(id)) {
      this.remove(id);
      toast("Removed from shortlist", "heart-off");
      return false;
    }
    return this.add(id) && true;
  },

  clear: function () {
    writeStorage(this.key, []);
    this.changed();
  },

  changed: function () {
    document.dispatchEvent(new CustomEvent("shortlist:change"));
  }
};

/* ---------- shortlist drawer ---------- */

function shortlistProperties() {
  return Shortlist.ids()
    .map(function (id) {
      return propertyById(id);
    })
    .filter(Boolean);
}

function renderDrawer() {
  const list = document.getElementById("drawerItems");
  const empty = document.getElementById("drawerEmpty");
  const footer = document.getElementById("drawerFooter");
  const countLabel = document.getElementById("drawerCount");
  if (!list) return;

  const items = shortlistProperties();

  if (countLabel) countLabel.textContent = items.length;

  if (!items.length) {
    list.innerHTML = "";
    if (empty) empty.hidden = false;
    if (footer) footer.hidden = true;
    refreshIcons();
    return;
  }

  if (empty) empty.hidden = true;
  if (footer) footer.hidden = false;

  list.innerHTML = items
    .map(function (property) {
      const url = "/property?id=" + encodeURIComponent(property.id);
      return (
        '<li class="drawer-item">' +
        '<a class="drawer-thumb" href="' +
        url +
        '" tabindex="-1" aria-hidden="true"><img src="' +
        property.images[0] +
        '" alt="" /></a>' +
        '<div class="drawer-info">' +
        '<a class="drawer-title" href="' +
        url +
        '">' +
        escapeHTML(property.title) +
        "</a>" +
        '<p class="drawer-loc">' +
        escapeHTML(property.location) +
        "</p>" +
        '<div class="drawer-row"><span class="drawer-price">' +
        priceLabel(property) +
        '</span><span class="drawer-status">For ' +
        property.status +
        "</span></div>" +
        "</div>" +
        '<button class="drawer-remove" type="button" data-remove="' +
        property.id +
        '" aria-label="Remove ' +
        escapeHTML(property.title) +
        ' from shortlist">' +
        '<i data-lucide="x" aria-hidden="true"></i>' +
        "</button>" +
        "</li>"
      );
    })
    .join("");

  refreshIcons();
}

function syncShortlistUI() {
  const items = shortlistProperties();
  document.querySelectorAll("[data-shortlist-count]").forEach(function (badge) {
    badge.textContent = items.length;
    badge.classList.toggle("is-empty", items.length === 0);
    badge.setAttribute("aria-label", items.length + " saved properties");
  });

  document.querySelectorAll("[data-fav]").forEach(function (button) {
    const saved = Shortlist.has(button.getAttribute("data-fav"));
    button.classList.toggle("is-saved", saved);
    button.setAttribute("aria-pressed", String(saved));
    button.setAttribute("aria-label", saved ? "Remove from shortlist" : "Add to shortlist");
  });

  renderDrawer();
}

function openDrawer() {
  const drawer = document.getElementById("shortlistDrawer");
  const overlay = document.getElementById("drawerOverlay");
  if (!drawer) return;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  drawer.inert = false;
  if (overlay) overlay.classList.add("is-open");
  document.body.classList.add("drawer-open");
  const close = drawer.querySelector("[data-drawer-close]");
  if (close) close.focus();
}

function closeDrawer() {
  const drawer = document.getElementById("shortlistDrawer");
  const overlay = document.getElementById("drawerOverlay");
  if (!drawer) return;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  drawer.inert = true;
  if (overlay) overlay.classList.remove("is-open");
  document.body.classList.remove("drawer-open");
}

/* ---------- 3D tilt ---------- */

function initTilt(scope) {
  const root = scope || document;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reduceMotion) return;

  root.querySelectorAll("[data-tilt]").forEach(function (card) {
    if (card.dataset.tiltReady) return;
    card.dataset.tiltReady = "1";

    card.addEventListener("pointermove", function (event) {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      card.style.setProperty("--rx", ((0.5 - py) * 9).toFixed(2) + "deg");
      card.style.setProperty("--ry", ((px - 0.5) * 11).toFixed(2) + "deg");
      card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      card.classList.add("is-tilting");
    });

    card.addEventListener("pointerleave", function () {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.classList.remove("is-tilting");
    });
  });
}

/* ---------- scroll reveal ---------- */

function initReveal(scope) {
  const root = scope || document;
  const nodes = root.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    nodes.forEach(function (node) {
      node.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  nodes.forEach(function (node) {
    if (!node.classList.contains("is-visible")) observer.observe(node);
  });
}

/* ---------- navbar, drawer, global wiring ---------- */

function initShared() {
  document.documentElement.classList.add("js");

  document.title = document.title.replace(/Arcadia Estates/g, CONFIG.brandName);

  document.querySelectorAll("[data-brand]").forEach(function (node) {
    node.textContent = CONFIG.brandName;
  });

  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = year;
  });

  document.querySelectorAll("[data-wa]").forEach(function (node) {
    const message = node.getAttribute("data-wa");
    node.setAttribute("href", whatsappLink(message));
    node.setAttribute("target", "_blank");
    node.setAttribute("rel", "noopener");
  });

  const whatsappNumber = document.querySelector("[data-wa-number]");
  if (whatsappNumber) whatsappNumber.textContent = CONFIG.contact.phone;

  const emailNode = document.querySelector("[data-email]");
  if (emailNode) {
    emailNode.textContent = CONFIG.contact.email;
    emailNode.setAttribute("href", "mailto:" + CONFIG.contact.email);
  }

  const addressNode = document.querySelector("[data-address]");
  if (addressNode) addressNode.textContent = CONFIG.contact.address;

  const hoursNode = document.querySelector("[data-hours]");
  if (hoursNode) hoursNode.textContent = CONFIG.contact.hours;

  const nav = document.getElementById("siteNav");
  if (nav) {
    const onScroll = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.innerHTML = '<i data-lucide="' + (open ? "x" : "menu") + '" aria-hidden="true"></i>';
      refreshIcons();
    });
    navLinks.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.innerHTML = '<i data-lucide="menu" aria-hidden="true"></i>';
        refreshIcons();
      }
    });
  }

  const openers = document.querySelectorAll("[data-drawer-open]");
  openers.forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      openDrawer();
    });
  });

  document.querySelectorAll("[data-drawer-close]").forEach(function (button) {
    button.addEventListener("click", closeDrawer);
  });

  const overlay = document.getElementById("drawerOverlay");
  if (overlay) overlay.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeDrawer();
  });

  document.addEventListener("click", function (event) {
    const fav = event.target.closest("[data-fav]");
    if (fav) {
      event.preventDefault();
      Shortlist.toggle(fav.getAttribute("data-fav"));
      return;
    }

    const remove = event.target.closest("[data-remove]");
    if (remove) {
      Shortlist.remove(remove.getAttribute("data-remove"));
      toast("Removed from shortlist", "heart-off");
      return;
    }

    const clear = event.target.closest("[data-shortlist-clear]");
    if (clear) {
      Shortlist.clear();
      toast("Shortlist cleared", "trash-2");
    }
  });

  document.addEventListener("shortlist:change", syncShortlistUI);

  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    const toggleBackToTop = function () {
      backToTop.classList.toggle("is-visible", window.scrollY > 700);
    };
    toggleBackToTop();
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
  }

  syncShortlistUI();
  initTilt();
  initReveal();
  refreshIcons();
}

document.addEventListener("DOMContentLoaded", initShared);
