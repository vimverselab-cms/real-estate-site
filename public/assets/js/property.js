/* ==========================================================================
   PROPERTY DETAILS PAGE
   Gallery + lightbox, facts, features, map, WhatsApp enquiry, visit request,
   shortlist button and similar properties.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const params = new URLSearchParams(window.location.search);
  const property = propertyById(params.get("id"));

  const page = document.getElementById("propertyPage");
  const notFound = document.getElementById("propertyNotFound");

  if (!property) {
    if (page) page.hidden = true;
    if (notFound) notFound.hidden = false;
    document.title = "Property not found · " + CONFIG.brandName;
    refreshIcons();
    return;
  }

  document.title = property.title + " · " + CONFIG.brandName;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", property.description.slice(0, 155));

  const images = property.images;
  let activeImage = 0;
  let lightboxIndex = 0;

  /* ---------------------------------------------------------------
     Gallery
     --------------------------------------------------------------- */
  const mainImage = document.getElementById("galleryMain");
  const thumbHost = document.getElementById("galleryThumbs");
  const counter = document.getElementById("galleryCounter");

  function setActiveImage(index) {
    activeImage = (index + images.length) % images.length;
    if (mainImage) {
      mainImage.src = images[activeImage];
      mainImage.alt = property.title + " — photo " + (activeImage + 1);
    }
    if (thumbHost) {
      thumbHost.querySelectorAll("button").forEach(function (button, buttonIndex) {
        const active = buttonIndex === activeImage;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-current", String(active));
      });
    }
    if (counter) counter.textContent = activeImage + 1 + " / " + images.length;
  }

  if (thumbHost) {
    thumbHost.innerHTML = images
      .map(function (image, index) {
        return (
          '<button type="button" class="gallery-thumb" aria-label="Show photo ' +
          (index + 1) +
          '"><img src="' +
          image +
          '" alt="" loading="lazy" /></button>'
        );
      })
      .join("");

    thumbHost.addEventListener("click", function (event) {
      const button = event.target.closest("button");
      if (!button) return;
      setActiveImage(Array.from(thumbHost.children).indexOf(button));
    });
  }

  if (mainImage) {
    mainImage.addEventListener("error", function () {
      mainImage.src = "/assets/img/placeholder.svg";
    });
    mainImage.addEventListener("click", function () {
      openLightbox(activeImage);
    });
    mainImage.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(activeImage);
      }
    });
  }

  /* ---------------------------------------------------------------
     Lightbox
     --------------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxClose = document.getElementById("lightboxClose");

  function renderLightbox() {
    if (!lightboxImage) return;
    lightboxImage.src = images[lightboxIndex];
    lightboxImage.alt = property.title + " — photo " + (lightboxIndex + 1);
    if (lightboxCounter) lightboxCounter.textContent = lightboxIndex + 1 + " / " + images.length;
  }

  function openLightbox(index) {
    lightboxIndex = index;
    renderLightbox();
    if (lightbox) {
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      if (lightboxClose) lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      if (mainImage) mainImage.focus();
    }
  }

  function stepLightbox(direction) {
    lightboxIndex = (lightboxIndex + direction + images.length) % images.length;
    renderLightbox();
    setActiveImage(lightboxIndex);
  }

  if (lightboxPrev) lightboxPrev.addEventListener("click", function () { stepLightbox(-1); });
  if (lightboxNext) lightboxNext.addEventListener("click", function () { stepLightbox(1); });
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  /* ---------------------------------------------------------------
     Populate header / facts
     --------------------------------------------------------------- */
  const statusNode = document.getElementById("detailStatus");
  if (statusNode) {
    statusNode.textContent = "For " + property.status;
    statusNode.className = "status-badge " + (property.status === "Rent" ? "is-rent" : "is-sale");
  }

  const setText = function (id, value) {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  };

  setText("detailTitle", property.title);
  setText("detailLocation", property.location);
  setText("detailAddress", property.address);
  setText("detailPrice", priceLabel(property));
  setText("detailType", property.type);
  setText("detailRef", "Ref " + property.id);
  setText("detailDescription", property.description);
  setText("detailYear", property.yearBuilt ? "Built " + property.yearBuilt : "Land plot");

  const facts = [];
  if (property.beds) facts.push({ icon: "bed-double", label: "Bedrooms", value: property.beds });
  if (property.baths) facts.push({ icon: "bath", label: "Bathrooms", value: property.baths });
  facts.push({ icon: "scan", label: "Area", value: areaLabel(property) });
  if (property.floor && property.floor !== "—") facts.push({ icon: "building-2", label: "Floor", value: property.floor });
  if (property.facing) facts.push({ icon: "compass", label: "Facing", value: property.facing });
  if (property.parking) facts.push({ icon: "car", label: "Parking", value: "Yes" });
  facts.push({
    icon: "sofa",
    label: "Furnishing",
    value: property.type === "Plot" ? "N/A" : property.furnished ? "Furnished" : "Unfurnished"
  });

  const factsHost = document.getElementById("detailFacts");
  if (factsHost) {
    factsHost.innerHTML = facts
      .map(function (fact) {
        return (
          '<div class="fact"><i data-lucide="' +
          fact.icon +
          '" aria-hidden="true"></i><div><span class="fact-label">' +
          fact.label +
          '</span><span class="fact-value">' +
          escapeHTML(fact.value) +
          "</span></div></div>"
        );
      })
      .join("");
  }

  const featuresHost = document.getElementById("detailFeatures");
  if (featuresHost) {
    featuresHost.innerHTML = property.features
      .map(function (feature) {
        return (
          '<li><i data-lucide="check" aria-hidden="true"></i>' + escapeHTML(feature) + "</li>"
        );
      })
      .join("");
  }

  const mapFrame = document.getElementById("detailMap");
  if (mapFrame) {
    mapFrame.src =
      "https://www.google.com/maps?q=" + encodeURIComponent(property.mapQuery) + "&output=embed";
    mapFrame.title = "Map showing " + property.location;
  }

  /* ---------------------------------------------------------------
     Contact card + WhatsApp actions
     --------------------------------------------------------------- */
  setText("contactPrice", priceLabel(property));
  setText("detailCrumb", property.type + " · " + property.location);
  setText("contactMeta", property.type + " · " + areaLabel(property));

  const contactStatus = document.getElementById("contactStatus");
  if (contactStatus) {
    contactStatus.textContent = "For " + property.status;
    contactStatus.className = "status-badge " + (property.status === "Rent" ? "is-rent" : "is-sale");
  }

  const shortDescription =
    property.title +
    " (" +
    property.status +
    ") · " +
    property.location +
    " · " +
    priceLabel(property);

  const enquireButton = document.getElementById("waEnquire");
  if (enquireButton) {
    enquireButton.href = whatsappLink(
      "Hi, I'm interested in this property:\n\n🏠 " +
        property.title +
        "\n📍 " +
        property.address +
        "\n💰 " +
        priceLabel(property) +
        (property.beds ? "\n🛏 " + property.beds + " beds · 🛁 " + property.baths + " baths" : "") +
        "\n📐 " +
        areaLabel(property) +
        "\n🔖 Ref: " +
        property.id +
        "\n\nCould you share more details and arrange a viewing?"
    );
  }

  const callButton = document.getElementById("waCall");
  if (callButton) {
    callButton.href = whatsappLink(
      "Hi, I'd like to speak with an agent about " + shortDescription
    );
  }

  const favButton = document.getElementById("detailFav");
  if (favButton) {
    favButton.setAttribute("data-fav", property.id);
    favButton.setAttribute("aria-pressed", String(Shortlist.has(property.id)));
    if (Shortlist.has(property.id)) favButton.classList.add("is-saved");
    const label = favButton.querySelector("[data-fav-label]");
    if (label) label.textContent = Shortlist.has(property.id) ? "Saved to shortlist" : "Add to shortlist";
    document.addEventListener("shortlist:change", function () {
      const saved = Shortlist.has(property.id);
      if (label) label.textContent = saved ? "Saved to shortlist" : "Add to shortlist";
    });
  }

  /* Visit request */
  const visitToggle = document.getElementById("visitToggle");
  const visitPanel = document.getElementById("visitPanel");
  const visitInput = document.getElementById("visitDate");
  const visitSend = document.getElementById("visitSend");
  const visitHint = document.getElementById("visitHint");

  if (visitToggle && visitPanel) {
    visitToggle.addEventListener("click", function () {
      const open = visitPanel.hidden;
      visitPanel.hidden = !open;
      visitToggle.setAttribute("aria-expanded", String(open));
      if (open && visitInput) visitInput.focus();
    });
  }

  if (visitInput) {
    const tomorrow = new Date(Date.now() + 86400000);
    tomorrow.setMinutes(tomorrow.getMinutes() - tomorrow.getTimezoneOffset());
    visitInput.min = tomorrow.toISOString().slice(0, 16);
  }

  if (visitSend) {
    visitSend.addEventListener("click", function () {
      if (!visitInput || !visitInput.value) {
        if (visitHint) visitHint.textContent = "Please choose a date and time for your visit.";
        if (visitInput) visitInput.focus();
        return;
      }

      if (visitHint) visitHint.textContent = "";
      const when = new Date(visitInput.value).toLocaleString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
      });

      const message =
        "Hi, I'd like to request a visit:\n\n🏠 " +
        property.title +
        "\n📍 " +
        property.address +
        "\n💰 " +
        priceLabel(property) +
        "\n🗓 Preferred time: " +
        when +
        "\n🔖 Ref: " +
        property.id +
        "\n\nPlease confirm if this works.";

      window.open(whatsappLink(message), "_blank", "noopener");
    });
  }

  /* ---------------------------------------------------------------
     Similar properties
     --------------------------------------------------------------- */
  const similarHost = document.getElementById("similarGrid");
  if (similarHost) {
    similarHost.innerHTML = similarProperties(property, 3).map(propertyCardHTML).join("");
    initTilt(similarHost);
    initReveal(similarHost);
  }

  setActiveImage(0);
  syncShortlistUI();
  refreshIcons();
});
