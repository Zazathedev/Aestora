(function () {
  var root = document.documentElement;
  var path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/collections/indoor-infrared-saunas") {
    window.location.replace("/collections/indoor-infrared-sauna");
    return;
  }
  var pageMatch = path.match(/\/(?:pages|collections)\/([^/]+)$/);
  if (pageMatch) {
    var storePage = document.querySelector('[data-page="' + pageMatch[1] + '"]');
    var missing = document.getElementById("not-found");
    if (storePage && missing) {
      missing.hidden = true;
      storePage.hidden = false;
    }
  }

  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function toggle(id, open) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle("is-open", open);
    el.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }

  qsa("[data-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      toggle(btn.getAttribute("data-open"), true);
    });
  });
  qsa("[data-close]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-close");
      toggle(id, false);
    });
  });
  qsa(".drawer-root").forEach(function (panel) {
    panel.addEventListener("click", function (event) {
      if (event.target === panel) toggle(panel.id, false);
    });
  });
  var searchBtn = qs("[data-search-toggle]");
  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      var panel = qs("#search-panel");
      if (!panel) return;
      var open = !panel.classList.contains("is-open");
      panel.classList.toggle("is-open", open);
      searchBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var input = qs("input", panel);
        if (input) input.focus();
      }
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    qsa(".drawer-root.is-open").forEach(function (panel) { toggle(panel.id, false); });
    var panel = qs("#search-panel");
    if (panel) panel.classList.remove("is-open");
  });

  function formatMoney(cents) {
    var format = (window.Aestora && window.Aestora.moneyFormat) || "${{amount}}";
    var amount = (cents / 100).toFixed(2);
    var noDec = String(Math.round(cents / 100));
    return format
      .replace(/\{\{\s*amount\s*\}\}/g, amount)
      .replace(/\{\{\s*amount_no_decimals\s*\}\}/g, noDec)
      .replace(/\{\{\s*amount_with_comma_separator\s*\}\}/g, amount.replace(".", ","))
      .replace(/<[^>]*>/g, "");
  }

  function refreshCartCount(cart) {
    qsa("[data-cart-count]").forEach(function (node) {
      node.textContent = cart.item_count;
      node.hidden = cart.item_count < 1;
    });
  }

  function renderCart(cart) {
    refreshCartCount(cart);
    var body = qs("[data-cart-body]");
    if (!body) return;
    if (!cart.items.length) {
      body.innerHTML = '<p class="empty">Your cart is empty.</p><a class="btn" href="/collections/outdoor-saunas">Explore saunas</a>';
      var foot = qs("[data-cart-foot]");
      if (foot) foot.hidden = true;
      return;
    }
    var html = cart.items.map(function (item) {
      return (
        '<article class="cart-line">' +
          '<a href="' + item.url + '"><img src="' + (item.image || "") + '" alt=""></a>' +
          '<div style="flex:1">' +
            '<a href="' + item.url + '">' + item.product_title + '</a>' +
            '<p class="muted">' + (item.variant_title && item.variant_title !== "Default Title" ? item.variant_title : "") + '</p>' +
            '<div class="qty">' +
              '<button type="button" data-qty-change="' + item.key + '" data-qty="' + (item.quantity - 1) + '" aria-label="Decrease quantity">−</button>' +
              '<span>' + item.quantity + '</span>' +
              '<button type="button" data-qty-change="' + item.key + '" data-qty="' + (item.quantity + 1) + '" aria-label="Increase quantity">+</button>' +
            '</div>' +
          '</div>' +
          '<p>' + formatMoney(item.final_line_price) + '</p>' +
        '</article>'
      );
    }).join("");
    body.innerHTML = html;
    var total = qs("[data-cart-total]");
    if (total) total.textContent = formatMoney(cart.total_price);
    var foot = qs("[data-cart-foot]");
    if (foot) foot.hidden = false;
  }

  function getCart() {
    return fetch("/cart.js", { headers: { Accept: "application/json" } }).then(function (r) { return r.json(); });
  }

  function changeLine(key, qty) {
    return fetch("/cart/change.js", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ id: key, quantity: qty })
    }).then(function (r) { return r.json(); }).then(renderCart);
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-qty-change]");
    if (!btn) return;
    changeLine(btn.getAttribute("data-qty-change"), Number(btn.getAttribute("data-qty")));
  });

  qsa("form[data-product-form], form[action*='/cart/add']").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      if (event.submitter && event.submitter.hasAttribute("data-buy-now")) return;
      event.preventDefault();
      var data = new FormData(form);
      fetch("/cart/add.js", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      }).then(function (r) {
        if (!r.ok) throw new Error("Could not add to cart");
        return getCart();
      }).then(function (cart) {
        renderCart(cart);
        toggle("cart-drawer", true);
      }).catch(function () {
        form.submit();
      });
    });
  });

  var buy = qs("[data-buy-now]");
  if (buy) {
    buy.addEventListener("click", function () {
      var form = buy.closest("form");
      if (!form) return;
      var data = new FormData(form);
      fetch("/cart/add.js", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      }).then(function (r) {
        if (!r.ok) throw new Error("add failed");
        window.location.href = "/checkout";
      }).catch(function () {
        var input = document.createElement("input");
        input.type = "hidden";
        input.name = "return_to";
        input.value = "/checkout";
        form.appendChild(input);
        form.submit();
      });
    });
  }

  var productJson = qs("[data-product-json]");
  if (productJson) {
    var product = JSON.parse(productJson.textContent);
    var select = qs("[data-variant-select]");
    function applyVariant() {
      if (!select) return;
      var id = Number(select.value);
      var variant = product.variants.filter(function (v) { return v.id === id; })[0];
      if (!variant) return;
      qsa("[data-product-price]").forEach(function (money) {
        money.textContent = formatMoney(variant.price);
      });
      var atc = qs("[data-add-to-cart]");
      if (atc) {
        atc.disabled = !variant.available;
        atc.textContent = variant.available ? "Add to cart" : "Sold out";
      }
      if (buy) buy.disabled = !variant.available;
      if (variant.featured_media) {
        qsa("[data-media-id]").forEach(function (node) {
          var match = String(node.getAttribute("data-media-id")) === String(variant.featured_media.id);
          node.hidden = !match && node.hasAttribute("data-main");
          if (match && node.hasAttribute("data-thumb")) node.click();
        });
        var main = qs("[data-main-photo]");
        var matchImg = qs('[data-thumb][data-media-id="' + variant.featured_media.id + '"] img');
        if (main && matchImg) main.src = matchImg.src;
      }
      var url = new URL(window.location.href);
      url.searchParams.set("variant", String(variant.id));
      window.history.replaceState({}, "", url);
    }
    if (select) select.addEventListener("change", applyVariant);
    qsa("[data-option]").forEach(function (label) {
      label.addEventListener("click", function () {
        qsa("[data-option]").forEach(function (node) { node.classList.remove("is-selected"); });
        label.classList.add("is-selected");
      });
    });
    qsa("[data-thumb]").forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        var img = qs("img", thumb);
        var main = qs("[data-main-photo]");
        if (main && img) {
          main.src = img.currentSrc || img.src;
          main.alt = img.alt;
        }
        qsa("[data-thumb]").forEach(function (node) { node.setAttribute("aria-current", "false"); });
        thumb.setAttribute("aria-current", "true");
      });
    });
  }

  var rec = qs("[data-recommendations]");
  if (rec) {
    fetch(rec.getAttribute("data-url"))
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var next = doc.querySelector("[data-recommendations]");
        if (next && next.innerHTML.trim()) rec.innerHTML = next.innerHTML;
      })
      .catch(function () {});
  }

  document.addEventListener("click", function (event) {
    var step = event.target.closest("[data-qty-input]");
    if (!step) return;
    var input = step.parentElement.querySelector("input[name='quantity']");
    if (!input) return;
    var next = Math.max(1, Number(input.value || 1) + Number(step.getAttribute("data-qty-input")));
    input.value = String(next);
  });

  var sort = qs("[data-sort]");
  if (sort) {
    sort.addEventListener("change", function () {
      var url = new URL(window.location.href);
      url.searchParams.set("sort_by", sort.value);
      window.location = url.toString();
    });
  }

  getCart().then(refreshCartCount).catch(function () {});
  root.dataset.themeReady = "true";
})();
