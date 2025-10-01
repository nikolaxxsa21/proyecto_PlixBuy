function getCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch (e) {
    return [];
  }
}
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (!el) return;
  el.textContent = String(getCart().length);
}

function showNotification(msg, type = "info") {
  const notif = document.getElementById("notification");
  if (!notif) return;

  notif.textContent = msg;
  notif.classList.remove("hidden");

  if (type === "success") {
    notif.style.background = "linear-gradient(90deg,#ff8c42,#ff6b00)";
    notif.style.color = "#fff";
  } else if (type === "error") {
    notif.style.background = "linear-gradient(90deg,#ff3b30,var(--accent))";
    notif.style.color = "#fff";
  } else {
    notif.style.background = "linear-gradient(90deg,#007aff,#0a84ff)";
    notif.style.color = "#fff";
  }

  if (notif._hideTimeout) clearTimeout(notif._hideTimeout);
  notif._hideTimeout = setTimeout(() => notif.classList.add("hidden"), 2500);
}

function addToCart(product) {
  const cart = getCart();
  cart.push(product);
  saveCart(cart);
  updateCartCount();
  showNotification("Producto agregado", "success");
}

function openModal(product) {
  const modal = document.getElementById("productModal");
  if (!modal) return;

  const nameEl = document.getElementById("modalName");
  const descEl = document.getElementById("modalDesc");
  const priceEl = document.getElementById("modalPrice");
  const imgEl = document.getElementById("carouselImg"); 

  if (nameEl) nameEl.textContent = product.name || "";
  if (descEl) descEl.textContent = product.desc || "";
  const priceNumber = Number(product.price) || 0;
  if (priceEl) priceEl.textContent = priceNumber.toFixed(2);

  if (imgEl) {
    imgEl.src = product.imgs && product.imgs.length ? product.imgs[0] : (product.imgFallback || "https://via.placeholder.com/200");
  }

  const btnAddCart = document.getElementById("btnAddCart");
  if (btnAddCart) {
    btnAddCart.onclick = () => addToCart({
      id: product.id || null,
      name: product.name || "",
      price: priceNumber,
      imgs: [imgEl.src],
      desc: product.desc || ""
    });
  }

  modal.classList.remove("hidden");
}

function closeModal() {
  const modal = document.getElementById("productModal");
  if (!modal) return;
  modal.classList.add("hidden");
}


function renderCatalog(products) {
  const container = document.getElementById("catalogoGrid");
  if (!container) return;

  container.innerHTML = "";

  if (!products.length) {
    container.innerHTML = "<p>No hay productos disponibles.</p>";
    return;
  }

  products.forEach((p, idx) => {
    const card = document.createElement("div");
    card.classList.add("card", "product");

    card.setAttribute("data-id", "prod-" + idx);
    card.setAttribute("data-name", p.name || "");
    card.setAttribute("data-price", p.price || "0");
    card.setAttribute("data-desc", p.desc || "");
    card.setAttribute("data-category", p.category || "");
    card.setAttribute("data-imgs", p.img || "");

    card.innerHTML = `
      <img src="${p.img || 'https://via.placeholder.com/200'}" alt="${p.name}">
      <h4>${p.name}</h4>
      <span class="price">$${p.price}</span>
    `;
    container.appendChild(card);
  });

  attachProductEvents();
}

function attachProductEvents() {
  const productEls = document.querySelectorAll(".product");
  const modal = document.getElementById("productModal");
  const closeBtn = document.getElementById("closeModal");

  productEls.forEach(el => {
    el.onclick = () => {
      const id = el.dataset.id || null;
      const name = el.dataset.name || el.querySelector("h4")?.textContent?.trim() || "Producto";
      let priceStr = el.dataset.price || el.querySelector(".price")?.textContent || "0";
      priceStr = priceStr.replace(/[^0-9.,]/g, "").replace(",", ".");
      const price = parseFloat(priceStr) || 0;
      const rawImgs = el.getAttribute("data-imgs") || "";
      const imgs = rawImgs ? [rawImgs.trim()] : [];
      const desc = el.dataset.desc || "";
      const imgFallback = el.querySelector("img") ? el.querySelector("img").src : "";

      const product = { id, name, price, imgs, desc, imgFallback };
      openModal(product);
    };
  });

  if (closeBtn) closeBtn.onclick = () => closeModal();
  if (modal) {
    modal.onclick = (ev) => { if (ev.target === modal) closeModal(); };
  }
  document.onkeydown = (e) => { if (e.key === "Escape") closeModal(); };
}


function getAllProducts() {
  return JSON.parse(localStorage.getItem("products")) || [];
}

function filterCatalog(category) {
  const allProducts = getAllProducts();
  const filtered = category === "todos" ? allProducts : allProducts.filter(p => p.category === category);
  renderCatalog(filtered);
}

function sortCatalog(type) {
  let products = getAllProducts();

  if (type === "precio-asc") {
    products.sort((a, b) => a.price - b.price);
  } else if (type === "precio-desc") {
    products.sort((a, b) => b.price - a.price);
  }

  renderCatalog(products);
}

function searchCatalog(query) {
  const allProducts = getAllProducts();
  const q = query.toLowerCase();
  const filtered = allProducts.filter(p =>
    (p.name && p.name.toLowerCase().includes(q)) ||
    (p.desc && p.desc.toLowerCase().includes(q))
  );
  renderCatalog(filtered);
}

document.addEventListener("DOMContentLoaded", () => {
  const btnLogin = document.getElementById("btnLogin");
  const btnRegister = document.getElementById("btnRegister");
  const btnCatalog = document.getElementById("btnCatalog");
  const btnCart = document.getElementById("btnCart");

  if (btnLogin) btnLogin.addEventListener("click", () => window.location.href = "login.html");
  if (btnRegister) btnRegister.addEventListener("click", () => window.location.href = "registro.html");
  if (btnCatalog) btnCatalog.addEventListener("click", () => window.location.href = "catalog.html");
  if (btnCart) {
    btnCart.addEventListener("click", () => window.location.href = "carrito.html");
    btnCart.style.cursor = "pointer";
  }

  // Registro simulado
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showNotification("Registro exitoso. Ahora inicia sesión.", "success");
      setTimeout(() => { window.location.href = "login.html"; }, 1500);
    });
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = loginForm.querySelector("input[type=email]").value;
      const pass = loginForm.querySelector("input[type=password]").value;

      if (email === "admin@plixbuy.com" && pass === "1234") {
        showNotification("Bienvenido Administrador!", "success");
        setTimeout(() => { window.location.href = "admin.html"; }, 1200);
      } else {
        showNotification("Inicio de sesión exitoso. Bienvenido!", "success");
        setTimeout(() => { window.location.href = "index.html"; }, 1500);
      }
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => filterCatalog(btn.dataset.category));
  });

  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      sortCatalog(sortSelect.value);
    });
  }


  const searchInput = document.querySelector(".search input");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim();
      if (q) {
        searchCatalog(q);
      } else {
        filterCatalog("todos"); 
      }
    });
  }

  filterCatalog("todos");

  updateCartCount();
});
document.addEventListener("DOMContentLoaded", () => {
  // ... botones, login, filtros, etc.

  // Mostrar todos al inicio en el catálogo
  if (document.getElementById("catalogoGrid")) {
    filterCatalog("todos");
  }

  // ⚡ importante: adjuntar eventos también para productos estáticos (index.html)
  attachProductEvents();

  updateCartCount();
});
