/* ==========================================================================
   ENQUIRY PAGE (/shortlist)
   Shortlisted list, contact form with validation, saved details,
   WhatsApp enquiry message and success state.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const listHost = document.getElementById("enquiryList");
  const emptyState = document.getElementById("enquiryEmpty");
  const form = document.getElementById("enquiryForm");
  const summary = document.getElementById("enquirySummary");
  const summaryCount = document.getElementById("summaryCount");
  const submitButton = document.getElementById("enquirySubmit");
  const formPanel = document.getElementById("enquiryFormPanel");
  const clearSaved = document.getElementById("clearSaved");
  const formNote = document.getElementById("formNote");
  const successPanel = document.getElementById("enquirySuccess");
  const mainPanel = document.getElementById("enquiryMain");
  const savedRow = document.getElementById("savedRow");

  function showSavedRow(show) {
    if (savedRow) savedRow.hidden = !show;
  }

  const fields = {
    name: document.getElementById("enqName"),
    phone: document.getElementById("enqPhone"),
    email: document.getElementById("enqEmail"),
    budget: document.getElementById("enqBudget"),
    note: document.getElementById("enqNote"),
    visit: document.getElementById("enqVisit")
  };

  const savedKey = CONFIG.storageKeys.contact;

  /* ---------------------------------------------------------------
     Shortlist rendering
     --------------------------------------------------------------- */
  function renderList() {
    if (!listHost) return;
    const items = shortlistProperties();

    listHost.innerHTML = items
      .map(function (property, index) {
        return (
          '<li class="enquiry-item">' +
          '<span class="enquiry-index">' +
          (index + 1) +
          "</span>" +
          '<a class="enquiry-thumb" href="/property?id=' +
          encodeURIComponent(property.id) +
          '" tabindex="-1" aria-hidden="true"><img src="' +
          property.images[0] +
          '" alt="" /></a>' +
          '<div class="enquiry-info">' +
          '<a class="enquiry-title" href="/property?id=' +
          encodeURIComponent(property.id) +
          '">' +
          escapeHTML(property.title) +
          "</a>" +
          '<p class="enquiry-meta">' +
          escapeHTML(property.location) +
          " · " +
          escapeHTML(property.type) +
          " · Ref " +
          property.id +
          "</p>" +
          '<div class="enquiry-price-row"><strong>' +
          priceLabel(property) +
          '</strong><span class="status-badge ' +
          (property.status === "Rent" ? "is-rent" : "is-sale") +
          '">For ' +
          property.status +
          "</span></div>" +
          "</div>" +
          '<button class="enquiry-remove" type="button" data-remove="' +
          property.id +
          '" aria-label="Remove ' +
          escapeHTML(property.title) +
          '">' +
          '<i data-lucide="trash-2" aria-hidden="true"></i>' +
          "</button>" +
          "</li>"
        );
      })
      .join("");

    const hasItems = items.length > 0;
    if (emptyState) emptyState.hidden = hasItems;
    if (form) form.hidden = !hasItems;
    if (formPanel) formPanel.hidden = !hasItems;
    if (mainPanel) mainPanel.classList.toggle("is-empty", !hasItems);
    if (summary) summary.hidden = !hasItems;
    if (summaryCount) {
      summaryCount.textContent = items.length + (items.length === 1 ? " property" : " properties");
    }
    if (submitButton) {
      submitButton.disabled = !hasItems;
      submitButton.setAttribute("aria-disabled", String(!hasItems));
    }
    refreshIcons();
  }

  /* ---------------------------------------------------------------
     Saved contact details
     --------------------------------------------------------------- */
  const saved = readStorage(savedKey, null);

  function restoreSaved() {
    if (!saved) return;
    if (fields.name) fields.name.value = saved.name || "";
    if (fields.phone) fields.phone.value = saved.phone || "";
    if (fields.email) fields.email.value = saved.email || "";
    if (fields.budget) fields.budget.value = saved.budget || "";
    if (fields.note) fields.note.value = saved.note || "";
    showSavedRow(true);
  }

  function persistDetails() {
    writeStorage(savedKey, {
      name: fields.name ? fields.name.value.trim() : "",
      phone: fields.phone ? fields.phone.value.trim() : "",
      email: fields.email ? fields.email.value.trim() : "",
      budget: fields.budget ? fields.budget.value : "",
      note: fields.note ? fields.note.value.trim() : ""
    });
    showSavedRow(true);
  }

  if (clearSaved) {
    clearSaved.addEventListener("click", function () {
      try {
        localStorage.removeItem(savedKey);
      } catch (error) {
        /* ignore */
      }
      Object.keys(fields).forEach(function (key) {
        if (fields[key] && key !== "visit") fields[key].value = "";
      });
      showSavedRow(false);
      toast("Saved details cleared", "eraser");
    });
  }

  /* ---------------------------------------------------------------
     Validation
     --------------------------------------------------------------- */
  function normalizePhone(value) {
    let digits = String(value || "").replace(/[\s\-()]/g, "");
    if (digits.indexOf("+880") === 0) digits = "0" + digits.slice(4);
    else if (digits.indexOf("880") === 0) digits = "0" + digits.slice(3);
    return digits;
  }

  function setError(name, message) {
    const input = fields[name];
    const error = document.getElementById("err-" + name);
    if (input) {
      input.classList.toggle("has-error", Boolean(message));
      input.setAttribute("aria-invalid", String(Boolean(message)));
    }
    if (error) error.textContent = message || "";
  }

  function validate() {
    let firstInvalid = null;
    const trimmedName = fields.name ? fields.name.value.trim() : "";
    const phone = normalizePhone(fields.phone ? fields.phone.value : "");
    const email = fields.email ? fields.email.value.trim() : "";
    const visit = fields.visit ? fields.visit.value : "";

    setError("name", "");
    setError("phone", "");
    setError("email", "");
    setError("visit", "");

    if (trimmedName.length < 2) {
      setError("name", "Please enter your full name.");
      firstInvalid = firstInvalid || fields.name;
    }

    if (!/^01[3-9]\d{8}$/.test(phone)) {
      setError("phone", "Enter a valid BD mobile number, e.g. 01712345678.");
      firstInvalid = firstInvalid || fields.phone;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("email", "That email address doesn't look right.");
      firstInvalid = firstInvalid || fields.email;
    }

    if (visit) {
      const date = new Date(visit);
      if (isNaN(date.getTime())) {
        setError("visit", "Choose a valid date and time.");
        firstInvalid = firstInvalid || fields.visit;
      } else if (date.getTime() < Date.now() - 60000) {
        setError("visit", "Please pick a time in the future.");
        firstInvalid = firstInvalid || fields.visit;
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }

    return {
      name: trimmedName,
      phone: phone,
      email: email,
      budget: fields.budget ? fields.budget.value : "",
      note: fields.note ? fields.note.value.trim() : "",
      visit: visit
    };
  }

  /* ---------------------------------------------------------------
     Build + send WhatsApp enquiry
     --------------------------------------------------------------- */
  function buildMessage(details, items) {
    const lines = [];
    const when = details.visit
      ? new Date(details.visit).toLocaleString("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit"
        })
      : "—";

    lines.push("🏠 NEW PROPERTY ENQUIRY");
    lines.push("");
    lines.push("👤 Name: " + details.name);
    lines.push("📞 Phone: " + details.phone);
    lines.push("✉️ Email: " + (details.email || "—"));
    lines.push("📅 Preferred visit: " + when);
    lines.push(
      "💰 Budget: " +
        (details.budget
          ? fields.budget.options[fields.budget.selectedIndex].textContent
          : "—")
    );
    lines.push("📝 Note: " + (details.note || "—"));
    lines.push("");
    lines.push("🏘️ Properties:");
    items.forEach(function (property, index) {
      lines.push(
        index +
          1 +
          ". " +
          property.title +
          " (" +
          property.status +
          ") [ID: " +
          property.id +
          "] — " +
          property.location +
          " — " +
          priceLabel(property)
      );
    });
    lines.push("");
    lines.push(
      "Enquiry time: " +
        new Date().toLocaleString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit"
        })
    );

    return lines.join("\n");
  }

  function showSuccess(items, message) {
    if (mainPanel) mainPanel.hidden = true;
    if (successPanel) {
      successPanel.hidden = false;
      const count = document.getElementById("successCount");
      if (count) count.textContent = String(items.length);
      const successWa = document.getElementById("successWa");
      if (successWa) {
        successWa.href = whatsappLink(message);
        successWa.setAttribute("target", "_blank");
        successWa.setAttribute("rel", "noopener");
      }
      successPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    refreshIcons();
  }

  const sendAnother = document.getElementById("sendAnother");
  if (sendAnother) {
    sendAnother.addEventListener("click", function () {
      if (successPanel) successPanel.hidden = true;
      if (mainPanel) mainPanel.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (formNote) formNote.textContent = "";

      const items = shortlistProperties();
      if (!items.length) {
        if (formNote) formNote.textContent = "Add at least one property to your shortlist first.";
        return;
      }

      const details = validate();
      if (!details) return;

      persistDetails();

      const message = buildMessage(details, items);
      showSuccess(items, message);
      window.open(whatsappLink(message), "_blank", "noopener");
    });
  }

  ["name", "phone", "email", "visit"].forEach(function (key) {
    const input = fields[key];
    if (!input) return;
    input.addEventListener("input", function () {
      setError(key, "");
    });
  });

  document.addEventListener("shortlist:change", renderList);

  restoreSaved();
  renderList();
  refreshIcons();
});
