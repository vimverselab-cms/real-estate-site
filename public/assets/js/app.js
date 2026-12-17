/* ==========================================================================
   LANDING PAGE
   Hero parallax, search panel, filters, featured carousel, counters,
   EMI calculator, testimonials and FAQ.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------------------------------------------------------------
     State
     --------------------------------------------------------------- */
  const state = {
    status: "All",
    type: "All",
    location: "All",
    maxPrice: 100000000,
    beds: 0,
    baths: 0,
    furnished: "Any",
    query: "",
    sort: "newest",
    visible: 6
  };

  const SALE_MAX = 100000000;
  const RENT_MAX = 300000;

  /* ---------------------------------------------------------------
     Helpers
     --------------------------------------------------------------- */
  function sliderPrice(value) {
    const symbol = CONFIG.currency;
    if (value >= 10000000) return symbol + trimNumber(value / 10000000) + " Crore";
    if (value >= 100000) return symbol + trimNumber(value / 100000) + " Lakh";
    if (value >= 1000) return symbol + groupNumber(value);
    return symbol + value;
  }

  function locationOf(property) {
    return property.location;
  }

  function listingFiltered() {
    const query = state.query.trim().toLowerCase();

    return PROPERTIES.filter(function (property) {
      if (state.status !== "All" && property.status !== state.status) return false;
      if (state.type !== "All" && property.type !== state.type) return false;
      if (state.location !== "All" && locationOf(property) !== state.location) return false;
      if (property.price > state.maxPrice) return false;
      if (state.beds && (property.beds || 0) < state.beds) return false;
      if (state.baths && (property.baths || 0) < state.baths) return false;
      if (state.furnished !== "Any" && property.furnished !== (state.furnished === "Yes")) return false;

      if (query) {
        const haystack = [
          property.title,
          property.location,
          property.address,
          property.type,
          property.description,
          property.features.join(" ")
        ]
          .join(" ")
          .toLowerCase();
        if (haystack.indexOf(query) === -1) return false;
      }

      return true;
    }).sort(function (a, b) {
      if (state.sort === "price-low") return a.price - b.price;
      if (state.sort === "price-high") return b.price - a.price;
      if (state.sort === "area") return b.area - a.area;
      return new Date(b.listedAt) - new Date(a.listedAt);
    });
  }

  /* ---------------------------------------------------------------
     Hero floating property cards
     --------------------------------------------------------------- */
  function renderHeroCards() {
    const scene = document.getElementById("heroScene");
    if (!scene) return;
    const featured = PROPERTIES.filter(function (property) {
      return property.featured;
    }).slice(0, 3);

    scene.innerHTML = featured
      .map(function (property, index) {
        return (
          '<a class="float-card float-' +
          (index + 1) +
          '" href="/property?id=' +
          encodeURIComponent(property.id) +
          '" aria-label="View ' +
          escapeHTML(property.title) +
          '">' +
          '<img src="' +
          property.images[0] +
          '" alt="" />' +
          '<span class="float-badge">For ' +
          property.status +
          "</span>" +
          '<span class="float-body">' +
          '<span class="float-price">' +
          priceLabel(property) +
          "</span>" +
          '<span class="float-loc"><i data-lucide="map-pin" aria-hidden="true"></i>' +
          escapeHTML(property.location) +
          "</span></span></a>"
        );
      })
      .join("");
  }

  function initHeroVideo() {
    const video = document.getElementById("heroVideo");
    if (!video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      video.removeAttribute("autoplay");
      video.pause();
      return;
    }

    const play = video.play();
    if (play && typeof play.catch === "function") play.catch(function () {});

    video.addEventListener("error", function () {
      video.classList.add("is-failed");
    });
    const source = video.querySelector("source");
    if (source) {
      source.addEventListener("error", function () {
        video.classList.add("is-failed");
      });
    }
  }

  function initHeroParallax() {
    const hero = document.getElementById("hero");
    const scene = document.getElementById("heroScene");
    if (!hero || !scene) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = null;

    hero.addEventListener("pointermove", function (event) {
      if (frame) return;
      frame = requestAnimationFrame(function () {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        scene.style.setProperty("--px", x.toFixed(3));
        scene.style.setProperty("--py", y.toFixed(3));
        frame = null;
      });
    });

    hero.addEventListener("pointerleave", function () {
      scene.style.setProperty("--px", 0);
      scene.style.setProperty("--py", 0);
    });
  }

  /* ---------------------------------------------------------------
     Search panel + filter selects
     --------------------------------------------------------------- */
  const statusButtons = document.querySelectorAll("#searchForm [data-search-status]");

  function setStatus(status) {
    statusButtons.forEach(function (button) {
      const active = button.getAttribute("data-search-status") === status;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  statusButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setStatus(button.getAttribute("data-search-status"));
    });
  });

  function fillSelect(select, values, allLabel, keepValue) {
    if (!select) return;
    const previous = keepValue ? select.value : null;
    select.innerHTML = '<option value="All">' + allLabel + "</option>";
    values.forEach(function (value) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    });
    if (previous && values.indexOf(previous) !== -1) select.value = previous;
  }

  const types = Array.from(new Set(PROPERTIES.map(function (p) { return p.type; })));
  const locations = Array.from(new Set(PROPERTIES.map(function (p) { return p.location; }))).sort();

  fillSelect(document.getElementById("searchType"), types, "Any type");
  fillSelect(document.getElementById("searchLocation"), locations, "Any location");
  fillSelect(document.getElementById("filterType"), types, "All types");
  fillSelect(document.getElementById("filterLocation"), locations, "All locations");

  const searchForm = document.getElementById("searchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const activeStatus = document.querySelector("#searchForm [data-search-status].is-active");
      const status = activeStatus ? activeStatus.getAttribute("data-search-status") : "Buy";
      state.status = status === "Buy" ? "Sale" : "Rent";
      state.type = document.getElementById("searchType").value;
      state.location = document.getElementById("searchLocation").value;

      const budget = document.getElementById("searchBudget").value;
      state.maxPrice = budget === "Any" ? Number(budget) || (state.status === "Rent" ? RENT_MAX : SALE_MAX) : Number(budget);
      state.beds = 0;
      state.baths = 0;
      state.furnished = "Any";
      state.query = "";
      state.sort = "newest";
      state.visible = 6;

      syncFilterControls();
      renderListings();
      document.getElementById("properties").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function syncFilterControls() {
    const chips = document.querySelectorAll("#filterStatus [data-filter-status]");
    chips.forEach(function (chip) {
      const active = chip.getAttribute("data-filter-status") === state.status;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });

    const typeSelect = document.getElementById("filterType");
    const locationSelect = document.getElementById("filterLocation");
    const bedsSelect = document.getElementById("filterBeds");
    const bathsSelect = document.getElementById("filterBaths");
    const furnishedSelect = document.getElementById("filterFurnished");
    const sortSelect = document.getElementById("filterSort");
    const search = document.getElementById("filterSearch");

    if (typeSelect) typeSelect.value = state.type;
    if (locationSelect) locationSelect.value = state.location;
    if (bedsSelect) bedsSelect.value = String(state.beds);
    if (bathsSelect) bathsSelect.value = String(state.baths);
    if (furnishedSelect) furnishedSelect.value = state.furnished;
    if (sortSelect) sortSelect.value = state.sort;
    if (search) search.value = state.query;

    updatePriceScale();
  }

  function updatePriceScale() {
    const range = document.getElementById("priceRange");
    const label = document.getElementById("priceLabel");
    if (!range) return;

    const isRent = state.status === "Rent";
    range.min = "0";
    range.max = String(isRent ? RENT_MAX : SALE_MAX);
    range.step = String(isRent ? 5000 : 500000);

    if (state.maxPrice > Number(range.max)) state.maxPrice = Number(range.max);
    range.value = String(state.maxPrice);

    if (label) {
      label.textContent =
        state.maxPrice >= Number(range.max) ? "No limit" : "Up to " + sliderPrice(state.maxPrice);
    }
    const fill = ((state.maxPrice - Number(range.min)) / (Number(range.max) - Number(range.min))) * 100;
    range.style.setProperty("--fill", fill + "%");
  }

  /* Filter bar listeners */
  document.querySelectorAll("#filterStatus [data-filter-status]").forEach(function (button) {
    button.addEventListener("click", function () {
      state.status = button.getAttribute("data-filter-status");
      state.maxPrice = state.status === "Rent" ? RENT_MAX : SALE_MAX;
      state.visible = 6;
      syncFilterControls();
      renderListings();
    });
  });

  [
    ["filterType", "type"],
    ["filterLocation", "location"],
    ["filterFurnished", "furnished"],
    ["filterSort", "sort"]
  ].forEach(function (pair) {
    const node = document.getElementById(pair[0]);
    if (!node) return;
    node.addEventListener("change", function () {
      state[pair[1]] = node.value;
      state.visible = 6;
      renderListings();
    });
  });

  [
    ["filterBeds", "beds"],
    ["filterBaths", "baths"]
  ].forEach(function (pair) {
    const node = document.getElementById(pair[0]);
    if (!node) return;
    node.addEventListener("change", function () {
      state[pair[1]] = Number(node.value);
      state.visible = 6;
      renderListings();
    });
  });

  const priceRange = document.getElementById("priceRange");
  if (priceRange) {
    priceRange.addEventListener("input", function () {
      state.maxPrice = Number(priceRange.value);
      state.visible = 6;
      updatePriceScale();
      renderListings();
    });
  }

  const filterSearch = document.getElementById("filterSearch");
  if (filterSearch) {
    filterSearch.addEventListener("input", function () {
      state.query = filterSearch.value;
      state.visible = 6;
      renderListings();
    });
  }

  const resetButton = document.getElementById("resetFilters");
  if (resetButton) {
    resetButton.addEventListener("click", function () {
      state.status = "All";
      state.type = "All";
      state.location = "All";
      state.maxPrice = SALE_MAX;
      state.beds = 0;
      state.baths = 0;
      state.furnished = "Any";
      state.query = "";
      state.sort = "newest";
      state.visible = 6;
      syncFilterControls();
      renderListings();
    });
  }

  /* ---------------------------------------------------------------
     Listings render
     --------------------------------------------------------------- */
  const grid = document.getElementById("listingsGrid");

  function renderListings() {
    if (!grid) return;
    const results = listingFiltered();
    const shown = results.slice(0, state.visible);

    grid.innerHTML = shown.map(propertyCardHTML).join("");

    const count = document.getElementById("listingsCount");
    if (count) {
      count.innerHTML =
        "Showing <strong>" +
        shown.length +
        "</strong> of <strong>" +
        results.length +
        "</strong> properties";
    }

    const empty = document.getElementById("listingsEmpty");
    if (empty) empty.hidden = results.length !== 0;

    const loadMore = document.getElementById("loadMore");
    if (loadMore) {
      const remaining = results.length - shown.length;
      loadMore.hidden = remaining <= 0;
      loadMore.innerHTML =
        'Load more properties <span class="load-count">(' + Math.min(remaining, 6) + ")</span>";
    }

    initTilt(grid);
    initReveal(grid);
    refreshIcons();
  }

  const loadMore = document.getElementById("loadMore");
  if (loadMore) {
    loadMore.addEventListener("click", function () {
      state.visible += 6;
      renderListings();
    });
  }

  /* Type tiles */
  document.querySelectorAll("[data-type-tile]").forEach(function (tile) {
    const type = tile.getAttribute("data-type-tile");
    const count = PROPERTIES.filter(function (property) {
      return property.type === type;
    }).length;
    const countNode = tile.querySelector("[data-type-count]");
    if (countNode) countNode.textContent = count + (count === 1 ? " listing" : " listings");

    tile.addEventListener("click", function (event) {
      event.preventDefault();
      state.type = type;
      state.status = "All";
      state.location = "All";
      state.maxPrice = SALE_MAX;
      state.beds = 0;
      state.baths = 0;
      state.furnished = "Any";
      state.query = "";
      state.sort = "newest";
      state.visible = 6;
      syncFilterControls();
      renderListings();
      document.getElementById("properties").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ---------------------------------------------------------------
     Featured carousel
     --------------------------------------------------------------- */
  function renderFeatured() {
    const track = document.getElementById("featuredTrack");
    if (!track) return;
    const featured = PROPERTIES.filter(function (property) {
      return property.featured;
    });
    track.innerHTML = featured.map(propertyCardHTML).join("");
    initTilt(track);
    initReveal(track);
    refreshIcons();
  }

  const track = document.getElementById("featuredTrack");
  if (track) {
    const prev = document.getElementById("featuredPrev");
    const next = document.getElementById("featuredNext");
    const step = function () {
      const card = track.querySelector(".property-card");
      return card ? card.getBoundingClientRect().width + 24 : 360;
    };
    if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
  }

  /* ---------------------------------------------------------------
     Animated counters
     --------------------------------------------------------------- */
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const run = function (node) {
      const target = Number(node.getAttribute("data-count"));
      const duration = 1600;
      const start = performance.now();

      const tick = function (now) {
        const progress = reduceMotion ? 1 : Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = groupNumber(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(run);
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            run(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  /* ---------------------------------------------------------------
     EMI calculator
     --------------------------------------------------------------- */
  function initEmi() {
    const price = document.getElementById("emiPrice");
    const down = document.getElementById("emiDown");
    const rate = document.getElementById("emiRate");
    const years = document.getElementById("emiYears");
    if (!price || !down || !rate || !years) return;

    const monthlyNode = document.getElementById("emiMonthly");
    const loanNode = document.getElementById("emiLoan");
    const interestNode = document.getElementById("emiInterest");
    const totalNode = document.getElementById("emiTotal");
    const downLabel = document.getElementById("emiDownLabel");
    const downValue = document.getElementById("emiDownValue");
    const yearsLabel = document.getElementById("emiYearsLabel");
    const monthsLabel = document.getElementById("emiYearsLabel2");
    const advisor = document.getElementById("emiAdvisor");

    function money(value) {
      return CONFIG.currency + groupNumber(Math.round(value));
    }

    function calculate() {
      const totalPrice = Math.max(Number(price.value) || 0, 0);
      const downPercent = Math.min(Math.max(Number(down.value) || 0, 0), 90);
      const annualRate = Math.min(Math.max(Number(rate.value) || 0, 0), 30);
      const tenure = Math.min(Math.max(Number(years.value) || 1, 1), 40);

      const downPayment = (totalPrice * downPercent) / 100;
      const loan = Math.max(totalPrice - downPayment, 0);
      const monthlyRate = annualRate / 100 / 12;
      const months = tenure * 12;

      let emi = 0;
      if (loan > 0) {
        emi =
          monthlyRate === 0
            ? loan / months
            : (loan * monthlyRate * Math.pow(1 + monthlyRate, months)) /
              (Math.pow(1 + monthlyRate, months) - 1);
      }

      const totalPayable = emi * months;
      const interest = Math.max(totalPayable - loan, 0);

      if (monthlyNode) monthlyNode.textContent = money(emi);
      if (loanNode) loanNode.textContent = money(loan);
      if (interestNode) interestNode.textContent = money(interest);
      if (totalNode) totalNode.textContent = money(totalPayable);

      if (downLabel) downLabel.textContent = downPercent + "%";
      if (downValue) downValue.textContent = money(downPayment);
      if (yearsLabel) yearsLabel.textContent = tenure + (tenure === 1 ? " year" : " years");
      if (monthsLabel) monthsLabel.textContent = months + " months";

      down.style.setProperty("--fill", downPercent + "%");
      years.style.setProperty("--fill", ((tenure - 1) / 29) * 100 + "%");

      if (advisor) {
        advisor.setAttribute(
          "href",
          whatsappLink(
            "Hi, I used your EMI calculator:\n\nProperty price: " +
              money(totalPrice) +
              "\nDown payment: " +
              money(downPayment) +
              "\nInterest rate: " +
              annualRate +
              "%\nTenure: " +
              tenure +
              " years\nEstimated monthly EMI: " +
              money(emi) +
              "\n\nCould you help me find a matching property?"
          )
        );
        advisor.setAttribute("target", "_blank");
        advisor.setAttribute("rel", "noopener");
      }
    }

    [price, down, rate, years].forEach(function (input) {
      input.addEventListener("input", calculate);
      input.addEventListener("change", calculate);
    });

    calculate();
  }

  /* ---------------------------------------------------------------
     Testimonials
     --------------------------------------------------------------- */
  function initTestimonials() {
    const slides = Array.from(document.querySelectorAll("[data-testimonial]"));
    if (!slides.length) return;
    const dotsHost = document.getElementById("testimonialDots");
    const prev = document.getElementById("testimonialPrev");
    const next = document.getElementById("testimonialNext");
    let index = 0;
    let timer = null;

    const dots = slides.map(function (_, dotIndex) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "testimonial-dot";
      button.setAttribute("aria-label", "Show testimonial " + (dotIndex + 1));
      button.addEventListener("click", function () {
        show(dotIndex);
        restart();
      });
      if (dotsHost) dotsHost.appendChild(button);
      return button;
    });

    function show(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle("is-active", slideIndex === index);
      });
      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle("is-active", dotIndex === index);
      });
    }

    function restart() {
      if (timer) clearInterval(timer);
      timer = setInterval(function () {
        show(index + 1);
      }, 6500);
    }

    if (prev) prev.addEventListener("click", function () { show(index - 1); restart(); });
    if (next) next.addEventListener("click", function () { show(index + 1); restart(); });

    show(0);
    restart();
  }

  /* ---------------------------------------------------------------
     FAQ accordion
     --------------------------------------------------------------- */
  function initFaq() {
    document.querySelectorAll("[data-faq-item]").forEach(function (item) {
      const button = item.querySelector("[data-faq-button]");
      if (!button) return;
      button.addEventListener("click", function () {
        const isOpen = item.classList.contains("is-open");
        document.querySelectorAll("[data-faq-item]").forEach(function (other) {
          other.classList.remove("is-open");
          const otherButton = other.querySelector("[data-faq-button]");
          if (otherButton) otherButton.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          button.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------------------------------------------------------------
     Neighbourhood tiles
     --------------------------------------------------------------- */
  function initLocations() {
    document.querySelectorAll("[data-location-key]").forEach(function (tile) {
      const key = tile.getAttribute("data-location-key");
      const count = PROPERTIES.filter(function (property) {
        return property.location.toLowerCase().indexOf(key.toLowerCase()) === 0;
      }).length;
      const label = tile.querySelector("[data-location-count]");
      if (label) label.textContent = count + (count === 1 ? " listing" : " listings");

      tile.addEventListener("click", function () {
        state.status = "All";
        state.type = "All";
        state.location = "All";
        state.maxPrice = SALE_MAX;
        state.beds = 0;
        state.baths = 0;
        state.furnished = "Any";
        state.query = key;
        state.sort = "newest";
        state.visible = 6;
        syncFilterControls();
        renderListings();
      });
    });
  }

  /* ---------------------------------------------------------------
     Boot
     --------------------------------------------------------------- */
  renderHeroCards();
  initHeroVideo();
  initHeroParallax();
  setStatus("Buy");
  syncFilterControls();
  renderFeatured();
  renderListings();
  initCounters();
  initEmi();
  initTestimonials();
  initFaq();
  initLocations();
  refreshIcons();
});
