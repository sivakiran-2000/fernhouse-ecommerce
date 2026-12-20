(function () {
  var $ = function (s) { return document.querySelector(s); };
  var money = function (n) { return "$" + n.toFixed(2); };
  var FREE_SHIPPING_OVER = 60, SHIPPING = 6;
  var cart = load();

  function load() {
    try { return JSON.parse(localStorage.getItem("fernhouse-cart")) || {}; } catch (e) { return {}; }
  }
  function save() {
    try { localStorage.setItem("fernhouse-cart", JSON.stringify(cart)); } catch (e) {}
  }

  function art(p) {
    var s = '<svg class="art" viewBox="0 0 100 100" role="img" aria-label="' + p.name + '" xmlns="http://www.w3.org/2000/svg">';
    var c = p.plant, i, a;
    if (p.shape === "leaf") {
      for (i = -2; i <= 2; i++) s += '<ellipse cx="50" cy="48" rx="8" ry="22" fill="' + c + '" transform="rotate(' + (i * 28) + ' 50 66)" opacity="' + (i % 2 ? .85 : 1) + '"/>';
    } else if (p.shape === "spike") {
      for (i = -2; i <= 2; i++) s += '<path d="M50 70 L' + (50 + i * 9) + ' ' + (22 + Math.abs(i) * 8) + ' L' + (54 + i * 9) + ' 70Z" fill="' + c + '"/>';
    } else if (p.shape === "cactus") {
      s += '<ellipse cx="42" cy="52" rx="12" ry="18" fill="' + c + '"/><ellipse cx="60" cy="48" rx="11" ry="16" fill="' + c + '" opacity=".85"/>';
    } else {
      for (i = -3; i <= 3; i++) s += '<path d="M50 66 Q' + (50 + i * 14) + ' 40 ' + (50 + i * 18) + ' 74" stroke="' + c + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    }
    s += '<path d="M30 66 H70 L65 90 H35Z" fill="' + p.pot + '"/><rect x="28" y="62" width="44" height="7" rx="2" fill="' + p.pot + '"/></svg>';
    return s;
  }

  function renderGrid(filter) {
    var list = window.PRODUCTS.filter(function (p) {
      return filter === "all" || (filter === "pet" ? p.pet : p.light === filter);
    });
    $("#grid").innerHTML = list.map(function (p) {
      return '<article class="card">' + art(p) +
        '<h3>' + p.name + '</h3><p class="meta">' + p.size + (p.pet ? ", pet safe" : "") + '</p>' +
        '<div class="buy"><span class="price">' + money(p.price) + '</span>' +
        '<button class="add" data-id="' + p.id + '">Add to cart</button></div></article>';
    }).join("");
  }

  function totals() {
    var sub = 0, count = 0;
    Object.keys(cart).forEach(function (id) {
      var p = find(id); if (p) { sub += p.price * cart[id]; count += cart[id]; }
    });
    var ship = sub === 0 || sub >= FREE_SHIPPING_OVER ? 0 : SHIPPING;
    return { sub: sub, ship: ship, count: count };
  }
  function find(id) { return window.PRODUCTS.filter(function (p) { return p.id === id; })[0]; }

  function renderCart() {
    var ids = Object.keys(cart).filter(find);
    $("#cart-items").innerHTML = ids.length ? ids.map(function (id) {
      var p = find(id);
      return '<div class="line">' + art(p) +
        '<div><div class="name">' + p.name + '</div><div class="muted small">' + money(p.price) + ' each</div>' +
        '<div class="qty"><button data-dec="' + id + '" aria-label="Remove one ' + p.name + '">−</button><span>' + cart[id] +
        '</span><button data-inc="' + id + '" aria-label="Add one ' + p.name + '">+</button></div></div>' +
        '<strong>' + money(p.price * cart[id]) + '</strong></div>';
    }).join("") : '<p class="empty">Your cart is empty. Add a plant to get started.</p>';
    var t = totals();
    $("#cart-count").textContent = t.count;
    $("#subtotal").textContent = money(t.sub);
    $("#shipping").textContent = t.ship ? money(t.ship) : (t.sub ? "Free" : "$0.00");
    $("#checkout").disabled = t.count === 0;
  }

  function openCart(open) {
    $("#drawer").classList.toggle("open", open);
    $("#drawer").setAttribute("aria-hidden", String(!open));
    $("#scrim").hidden = !open;
    if (open) $("#close-cart").focus(); else $("#open-cart").focus();
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.dataset.id) { cart[t.dataset.id] = (cart[t.dataset.id] || 0) + 1; save(); renderCart(); openCart(true); }
    else if (t.dataset.inc) { cart[t.dataset.inc]++; save(); renderCart(); }
    else if (t.dataset.dec) { if (--cart[t.dataset.dec] <= 0) delete cart[t.dataset.dec]; save(); renderCart(); }
    else if (t.dataset.filter) {
      document.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("active", c === t); });
      renderGrid(t.dataset.filter);
    }
  });
  $("#open-cart").onclick = function () { openCart(true); };
  $("#close-cart").onclick = $("#scrim").onclick = function () { openCart(false); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") openCart(false); });
  $("#checkout").onclick = function () { $("#checkout-dialog").showModal(); };
  $("#cancel-checkout").onclick = function () { $("#checkout-dialog").close(); };
  $("#checkout-form").addEventListener("submit", function () {
    var t = totals(), name = new FormData(this).get("name");
    $("#done-text").textContent = "Thanks, " + name + ". Your order of " + t.count + " plant" + (t.count > 1 ? "s" : "") +
      " (" + money(t.sub + t.ship) + ") is confirmed. This is a demo, so no payment was taken.";
    cart = {}; save(); renderCart(); openCart(false);
    $("#checkout-dialog").close(); $("#done-dialog").showModal();
  });
  $("#done-close").onclick = function () { $("#done-dialog").close(); };

  renderGrid("all");
  renderCart();
})();
