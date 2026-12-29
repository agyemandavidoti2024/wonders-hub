/*
  WONDERS HUB — app.js
  Renders products from config.js, handles search + filters,
  builds WhatsApp order links and the custom form.
  Plain JavaScript, no libraries, no build step.
*/

(function () {
  "use strict";

  var config = window.SHOP_CONFIG;
  if (!config) return;

  /* ---------- Helpers ---------- */

  function whatsappLink(message) {
    return "https://wa.me/" + config.whatsappNumber + "?text=" + encodeURIComponent(message);
  }

  function mailtoLink(subject, body) {
    return "mailto:" + config.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  function priceText(product) {
    if (typeof product.price === "number") return "GH₵" + product.price;
    return product.priceLabel || "Price on request";
  }

  function orderMessage(product) {
    var lines = [
      "Hello " + config.fullShopName + "!",
      "I want to order: " + product.name + " (" + product.badge + ")."
    ];
    if (typeof product.price === "number") {
      lines.push("Price shown on the site: GH₵" + product.price + ".");
    }
    if (product.id === "apple-itunes-codes") {
      lines.push("Please tell me today's price. The amount I need is: ");
    }
    if (product.id === "icloud-storage") {
      lines.push("If I need 200GB or 2TB instead, please tell me the price.");
    }
    lines.push("Please confirm availability, final price and delivery time.");
    return lines.join("\n");
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Fixed contact links ---------- */

  var generalMessage = "Hello " + config.fullShopName + "! I want to make an order / enquiry.";
  ["header-whatsapp", "hero-whatsapp", "floating-whatsapp", "footer-phone"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = whatsappLink(generalMessage);
  });

  var heroPhone = document.getElementById("hero-phone");
  if (heroPhone) heroPhone.textContent = config.whatsappDisplay;

  var icloudProduct = config.products.filter(function (p) { return p.id === "icloud-storage"; })[0];
  var icloudOrder = document.getElementById("icloud-order");
  if (icloudOrder && icloudProduct) icloudOrder.href = whatsappLink(orderMessage(icloudProduct));

  var icloudEmail = document.getElementById("icloud-email");
  if (icloudEmail) {
    icloudEmail.href = mailtoLink(
      "iCloud Storage enquiry — " + config.shopName,
      "Hello " + config.fullShopName + ",\n\nI am asking about iCloud Storage (50GB / 200GB / 2TB).\n"
    );
  }

  var customEmail = document.getElementById("custom-email");
  if (customEmail) {
    customEmail.href = mailtoLink(
      "Custom request — " + config.shopName,
      "Hello " + config.fullShopName + ",\n\nI need help with:\n"
    );
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Products, search and filters ---------- */

  var grid = document.getElementById("product-grid");
  var filtersEl = document.getElementById("filters");
  var searchInput = document.getElementById("search-input");
  var itemCount = document.getElementById("item-count");
  var emptyState = document.getElementById("empty-state");

  var availableProducts = config.products.filter(function (p) { return p.available !== false; });
  var categories = ["All", "Top picks"];
  availableProducts.forEach(function (p) {
    if (categories.indexOf(p.category) === -1) categories.push(p.category);
  });

  var activeCategory = "All";
  var searchTerm = "";

  function productButton(product) {
    if (product.isCustom) {
      return '<a class="btn btn-whatsapp" href="#custom">Make a Custom Request</a>';
    }
    return '<a class="btn btn-whatsapp" href="' + whatsappLink(orderMessage(product)) +
      '" target="_blank" rel="noopener">Order on WhatsApp</a>';
  }

  function findProduct(id) {
    return availableProducts.filter(function (p) { return p.id === id; })[0] || null;
  }

  function renderProducts() {
    var visible = availableProducts.filter(function (p) {
      var inCategory = activeCategory === "All" ||
        (activeCategory === "Top picks" ? p.topPick === true : p.category === activeCategory);
      var haystack = (p.name + " " + p.category + " " + p.badge + " " +
        p.description + " " + (p.benefit || "") + " " +
        ((p.features || []).join(" ")) + " " + (p.searchWords || "")).toLowerCase();
      var inSearch = !searchTerm || haystack.indexOf(searchTerm) !== -1;
      return inCategory && inSearch;
    });

    // In "All", show top picks first (stable order otherwise).
    if (activeCategory === "All" && !searchTerm) {
      visible = visible.slice().sort(function (a, b) {
        return (b.topPick === true) - (a.topPick === true);
      });
    }

    grid.innerHTML = visible.map(function (p, index) {
      return '' +
        '<article class="product-card">' +
          '<button type="button" class="product-image-btn" data-view-product="' + escapeHtml(p.id) +
            '" aria-label="View details for ' + escapeHtml(p.name) + '">' +
            '<img class="product-image" src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.imageAlt || p.name) +
              '" width="800" height="500" loading="' + (index < 2 ? "eager" : "lazy") + '" decoding="async" />' +
            (p.topPick ? '<span class="top-pick-badge">★ Top pick</span>' : '') +
          '</button>' +
          '<div class="product-body">' +
            '<div class="product-meta">' +
              '<p class="product-category">' + escapeHtml(p.category) + '</p>' +
              '<span class="badge">' + escapeHtml(p.badge) + '</span>' +
            '</div>' +
            '<h3>' + escapeHtml(p.name) + '</h3>' +
            '<p class="product-benefit">' + escapeHtml(p.benefit || p.description) + '</p>' +
            '<p class="product-price">' + escapeHtml(priceText(p)) + '</p>' +
            '<div class="product-actions">' +
              '<button type="button" class="btn btn-outline" data-view-product="' + escapeHtml(p.id) + '">View details</button>' +
              productButton(p) +
            '</div>' +
          '</div>' +
        '</article>';
    }).join("");

    itemCount.textContent = visible.length + (visible.length === 1 ? " item" : " items");
    emptyState.hidden = visible.length !== 0;
  }

  function renderFilters() {
    filtersEl.innerHTML = "";
    categories.forEach(function (category) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (category === activeCategory ? " active" : "");
      btn.textContent = category;
      btn.setAttribute("aria-pressed", category === activeCategory ? "true" : "false");
      btn.addEventListener("click", function () {
        activeCategory = category;
        renderFilters();
        renderProducts();
        // Keep the tapped filter visible in the swipeable filter row.
        var active = filtersEl.querySelector(".filter-btn.active");
        if (active && filtersEl.scrollWidth > filtersEl.clientWidth) {
          active.scrollIntoView({ block: "nearest", inline: "center" });
        }
      });
      filtersEl.appendChild(btn);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchTerm = searchInput.value.trim().toLowerCase();
      renderProducts();
    });
  }

  /* ---------- Product detail modal ---------- */

  var modal = document.getElementById("product-modal");
  var modalClose = document.getElementById("modal-close");
  var lastFocused = null;

  function openProduct(product, trigger) {
    if (!modal || !product) return;
    lastFocused = trigger || document.activeElement;

    var img = document.getElementById("modal-image");
    img.src = product.image;
    img.alt = product.imageAlt || product.name;
    document.getElementById("modal-category").textContent = product.category;
    document.getElementById("modal-badge").textContent = product.badge;
    document.getElementById("modal-top").hidden = product.topPick !== true;
    document.getElementById("modal-title").textContent = product.name;
    document.getElementById("modal-benefit").textContent = product.benefit || "";
    document.getElementById("modal-price").textContent = priceText(product);
    document.getElementById("modal-description").textContent = product.description;
    document.getElementById("modal-features").innerHTML =
      (product.features || []).map(function (f) {
        return "<li>" + escapeHtml(f) + "</li>";
      }).join("");
    document.getElementById("modal-actions").innerHTML = productButton(product);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (modalClose) modalClose.focus();
  }

  function closeProduct() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    lastFocused = null;
  }

  if (grid) {
    grid.addEventListener("click", function (event) {
      var trigger = event.target.closest ? event.target.closest("[data-view-product]") : null;
      if (!trigger) return;
      openProduct(findProduct(trigger.getAttribute("data-view-product")), trigger);
    });
  }

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target.hasAttribute && event.target.hasAttribute("data-close-modal")) closeProduct();
      // Custom-request button inside the modal jumps to the form.
      var link = event.target.closest ? event.target.closest('a[href="#custom"]') : null;
      if (link) closeProduct();
    });
    if (modalClose) modalClose.addEventListener("click", closeProduct);
    document.addEventListener("keydown", function (event) {
      if (modal.hidden) return;
      if (event.key === "Escape") { closeProduct(); return; }
      if (event.key === "Tab") {
        // Keep focus inside the dialog.
        var focusable = modal.querySelectorAll('button, a[href]');
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
    });
  }

  /* ---------- Custom request form ---------- */

  var form = document.getElementById("custom-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("custom-name").value.trim();
      var need = document.getElementById("custom-need").value.trim();
      var error = document.getElementById("custom-error");

      if (!need) {
        error.hidden = false;
        document.getElementById("custom-need").focus();
        return;
      }
      error.hidden = true;

      var message = [
        "Hello " + config.fullShopName + "!",
        name ? "My name is " + name + "." : "",
        "I need help with: " + need,
        "Please confirm availability, final price and delivery time."
      ].filter(Boolean).join("\n");

      window.open(whatsappLink(message), "_blank", "noopener");
    });
  }

  /* ---------- Start ---------- */
  renderFilters();
  renderProducts();
})();
