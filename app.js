// ==========================================
// 1. DATA: 22 COUNTRIES, BRANDS, 180 LAPTOPS
// ==========================================
const COUNTRIES = [
  { name: "USA", flag: "🇺🇸", manufactureHub: "China & Vietnam", originNote: "Headquarters in USA; assemblies primarily in China & Vietnam." },
  { name: "China", flag: "🇨🇳", manufactureHub: "Shenzhen & Suzhou", originNote: "Domestic design & world-leading full-scale manufacturing." },
  { name: "Japan", flag: "🇯🇵", manufactureHub: "Japan & Malaysia", originNote: "Precision engineering in Japan; select lines assembled in Malaysia." },
  { name: "South Korea", flag: "🇰🇷", manufactureHub: "Vietnam & South Korea", originNote: "Display & system R&D in South Korea; mass assembly in Vietnam." },
  { name: "Taiwan", flag: "🇹🇼", manufactureHub: "Taiwan & China", originNote: "Core ODM/OEM motherboard & laptop hub in Taiwan." },
  { name: "Germany", flag: "🇩🇪", manufactureHub: "Germany & China", originNote: "Industrial & workstation engineering in Germany." },
  { name: "United Kingdom", flag: "🇬🇧", manufactureHub: "China & UK", originNote: "UK industrial design & specialty builds." },
  { name: "France", flag: "🇫🇷", manufactureHub: "France & China", originNote: "European design & enterprise customization." },
  { name: "Italy", flag: "🇮🇹", manufactureHub: "Italy & China", originNote: "Sleek Italian chassis aesthetics & regional distribution." },
  { name: "Switzerland", flag: "🇨🇭", manufactureHub: "Switzerland & Taiwan", originNote: "High-reliability precision & workstation standards." },
  { name: "Sweden", flag: "🇸🇪", manufactureHub: "Sweden & China", originNote: "Minimalist Nordic design & sustainable packaging." },
  { name: "Netherlands", flag: "🇳🇱", manufactureHub: "Netherlands & China", originNote: "European logistics & modular electronics focus." },
  { name: "Canada", flag: "🇨🇦", manufactureHub: "Canada & China", originNote: "Creative & developer-focused engineering." },
  { name: "India", flag: "🇮🇳", manufactureHub: "India (PLI Hub)", originNote: "Rapidly expanding domestic assembly & software ecosystem." },
  { name: "Singapore", flag: "🇸🇬", manufactureHub: "Singapore & Malaysia", originNote: "APAC regional HQ & precision component hub." },
  { name: "Australia", flag: "🇦🇺", manufactureHub: "Australia & China", originNote: "Rugged & education-ready configurations." },
  { name: "Austria", flag: "🇦🇹", manufactureHub: "Austria & Taiwan", originNote: "Acoustic & thermal engineering heritage." },
  { name: "Finland", flag: "🇫🇮", manufactureHub: "Finland & China", originNote: "Clean Nordic ergonomics & enterprise mobility." },
  { name: "Spain", flag: "🇪🇸", manufactureHub: "Spain & China", originNote: "European retail & creator editions." },
  { name: "Turkey", flag: "🇹🇷", manufactureHub: "Istanbul & China", originNote: "Regional gaming & performance assembly." },
  { name: "Vietnam", flag: "🇻🇳", manufactureHub: "Bac Ninh & Hai Phong", originNote: "Major global laptop & OLED panel manufacturing center." },
  { name: "Malaysia", flag: "🇲🇾", manufactureHub: "Penang & Kulim", originNote: "Key semiconductor testing & notebook assembly hub." }
];

const BRANDS = [
  "Apple", "ASUS", "Acer", "Lenovo", "HP", "Dell", "MSI", "Samsung",
  "Microsoft", "Huawei", "Xiaomi", "Gigabyte", "Razer", "LG", "Toshiba/Dynabook",
  "Fujitsu", "VAIO", "Framework", "System76", "Chuwi", "Clevo", "Alienware"
];

const CATEGORIES = ["Gaming", "Business", "Student", "Ultrabook", "Workstation", "Budget"];

const IMAGES = [
  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=80"
];

const SERIES_BY_CATEGORY = {
  Gaming: ["ROG Strix", "Predator Helios", "Legion Pro", "Katana", "Blade", "AORUS", "Nitro V"],
  Business: ["ThinkPad X1", "EliteBook", "Latitude", "ProBook", "ExpertBook", "Dynabook Portege"],
  Student: ["IdeaPad Slim", "Aspire Go", "VivoBook", "Pavilion Aero", "Inspiron", "MateBook D"],
  Ultrabook: ["MacBook Air", "Zenbook S", "XPS", "Gram", "Surface Laptop", "Swift X"],
  Workstation: ["MacBook Pro", "ThinkPad P16", "ZBook Studio", "Precision", "CreatorPro", "ConceptD"],
  Budget: ["Chromebook Plus", "Aspire 3", "IdeaPad 1", "VivoBook Go", "RedmiBook", "TravelMate"]
};

const CPUS = {
  "Apple Silicon": ["Apple M3", "Apple M3 Pro", "Apple M3 Max", "Apple M4", "Apple M4 Pro"],
  "Intel": ["Intel Core Ultra 7 155H", "Intel Core Ultra 9 185H", "Intel Core i7-14700HX", "Intel Core i9-14900HX", "Intel Core i5-1335U"],
  "AMD": ["AMD Ryzen 7 8845HS", "AMD Ryzen 9 8945HS", "AMD Ryzen 7 7730U", "AMD Ryzen 5 7520U", "AMD Ryzen AI 9 HX 370"]
};

const GPUS = [
  "NVIDIA RTX 4060 8GB", "NVIDIA RTX 4070 8GB", "NVIDIA RTX 4080 12GB", "NVIDIA RTX 4090 16GB",
  "NVIDIA RTX 3500 Ada", "Apple 10-Core GPU", "Apple 18-Core GPU", "Intel Arc Graphics", "AMD Radeon 780M"
];

const RAMS = ["8GB", "16GB", "32GB", "64GB"];
const SSDS = ["256GB SSD", "512GB SSD", "1TB SSD", "2TB SSD", "4TB SSD"];
const SCREENS = ['13.3"', '14"', '15.6"', '16"', '17.3"'];

function generate180Laptops() {
  const list = [];
  for (let i = 1; i <= 180; i++) {
    const brand = BRANDS[(i - 1) % BRANDS.length];
    const countryObj = COUNTRIES[(i - 1) % COUNTRIES.length];
    const category = CATEGORIES[(i - 1) % CATEGORIES.length];
    const seriesList = SERIES_BY_CATEGORY[category];
    const series = seriesList[i % seriesList.length];

    let cpuFamily = i % 3 === 0 ? "AMD" : "Intel";
    if (brand === "Apple") cpuFamily = "Apple Silicon";

    const cpuList = CPUS[cpuFamily];
    const cpu = cpuList[i % cpuList.length];
    const ram = RAMS[(i + 1) % RAMS.length];
    const ssd = SSDS[(i + 2) % SSDS.length];
    const screen = SCREENS[i % SCREENS.length];
    const gpu = brand === "Apple" ? GPUS[5 + (i % 2)] : GPUS[i % GPUS.length];

    const basePriceMap = {
      Budget: 360,
      Student: 620,
      Business: 1180,
      Ultrabook: 1290,
      Gaming: 1550,
      Workstation: 2350
    };
    const price = basePriceMap[category] + ((i * 47) % 950);
    const hasDiscount = i % 3 === 0;
    const oldPrice = hasDiscount ? Math.round(price * 1.16) : null;
    const discountPercent = hasDiscount ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

    const img1 = IMAGES[i % IMAGES.length];
    const img2 = IMAGES[(i + 1) % IMAGES.length];
    const img3 = IMAGES[(i + 2) % IMAGES.length];

    list.push({
      id: `NB-${String(i).padStart(3, "0")}`,
      name: `${brand} ${series} ${14 + (i % 6)}${category === "Gaming" ? " Pro" : ""}`,
      brand,
      country: countryObj.name,
      flag: countryObj.flag,
      manufactureHub: countryObj.manufactureHub,
      originNote: countryObj.originNote,
      category,
      price,
      oldPrice,
      discountPercent,
      cpuFamily,
      cpu,
      ram,
      ssd,
      gpu,
      screen,
      battery: `${55 + (i % 5) * 10}Wh Fast Charge`,
      os: brand === "Apple" ? "macOS Sequoia" : category === "Budget" ? "ChromeOS / Windows 11" : "Windows 11 Pro",
      rating: Number((4.2 + ((i * 7) % 8) * 0.1).toFixed(1)),
      reviewsCount: 18 + ((i * 13) % 240),
      popularity: 1000 - i * 4 + (i % 19) * 15,
      isNew: i <= 36,
      isBestSeller: i % 4 === 0,
      isFeatured: i % 5 === 0,
      images: [img1, img2, img3],
      description: `${brand} ${series} engineered for ${category.toLowerCase()} workflows with ${cpu}, ${ram} memory, ${ssd}, and a crisp ${screen} display.`
    });
  }
  return list;
}

const PRODUCTS = generate180Laptops();

const REVIEWS = [
  { author: "Daniel K.", product: "ASUS ROG Strix 16 Pro", rating: "★★★★★", comment: "Zero thermal throttling in AAA games and the display colors pop." },
  { author: "Elena M.", product: "Lenovo ThinkPad X1 15", rating: "★★★★★", comment: "Best keyboard on any laptop I have owned. Battery easily lasts a workday." },
  { author: "Kenji T.", product: "Apple MacBook Pro 17", rating: "★★★★★", comment: "Compiles large projects silently and stays cool on my lap." },
  { author: "Sonia R.", product: "Dell XPS 16", rating: "★★★★☆", comment: "Ultra-slim aluminum build, sharp screen, and fast thunderbolt ports." },
  { author: "Marcus B.", product: "Acer Aspire Go 18", rating: "★★★★★", comment: "Great value for university notes, spreadsheets, and streaming." },
  { author: "Hannah L.", product: "HP ZBook Studio 19", rating: "★★★★★", comment: "Handles 3D rendering and color grading effortlessly." }
];

const FAQS = [
  { q: "Are all 180 laptops unique in configuration and catalog listing?", a: "Yes, every laptop has its own SKU, pricing, hardware specs, country metadata, and dedicated product detail view." },
  { q: "How do you distinguish brand origin from country of manufacture?", a: "Each country card and product page shows both the brand/country association and the manufacturing/assembly hub." },
  { q: "Is my cart, wishlist, theme, and account saved across refreshes?", a: "Yes, cart items, wishlist items, dark/light theme preference, user session, and orders are persisted in localStorage." }
];

// ==========================================
// 2. STATE & STORAGE HELPERS
// ==========================================
const STORAGE_KEYS = {
  CART: "nb_store_cart_v1",
  WISHLIST: "nb_store_wishlist_v1",
  THEME: "nb_store_theme_v1",
  USER: "nb_store_user_v1",
  ORDERS: "nb_store_orders_v1"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const state = {
  route: "home",
  cart: loadJSON(STORAGE_KEYS.CART, []),
  wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
  user: loadJSON(STORAGE_KEYS.USER, null),
  orders: loadJSON(STORAGE_KEYS.ORDERS, []),
  selectedProductId: PRODUCTS[0].id,
  visibleLimit: 24,
  filters: {
    search: "",
    category: "",
    brand: "",
    country: "",
    maxPrice: 5000,
    processor: "",
    ram: "",
    ssd: "",
    screen: "",
    sort: "popularity"
  }
};

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

// ==========================================
// 3. NAVIGATION & THEME
// ==========================================
function navigateTo(routeName) {
  state.route = routeName;
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById(`view-${routeName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.route === routeName);
  });

  document.getElementById("navLinks").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (routeName === "catalog") renderCatalog();
  if (routeName === "countries") renderCountries();
  if (routeName === "brands") renderBrands();
  if (routeName === "categories") renderCategories();
  if (routeName === "details") renderProductDetails(state.selectedProductId);
  if (routeName === "wishlist") renderWishlist();
  if (routeName === "checkout") renderCheckout();
  if (routeName === "profile") renderProfile();
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  document.getElementById("themeToggleBtn").textContent = theme === "dark" ? "☀️" : "🌙";
}

// ==========================================
// 4. PRODUCT CARD & CAROUSEL BUILDERS
// ==========================================
function createProductCard(item) {
  const isWished = state.wishlist.includes(item.id);
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-media">
      <img src="${item.images[0]}" alt="${item.name}" loading="lazy" />
      ${item.discountPercent > 0 ? `<span class="discount-badge">-${item.discountPercent}%</span>` : ""}
      <button class="wishlist-mini-btn ${isWished ? "active" : ""}" data-wish="${item.id}" title="Add to Wishlist">
        ${isWished ? "♥" : "♡"}
      </button>
    </div>
    <div class="product-body">
      <div class="product-meta-row">
        <span><strong>${item.brand}</strong> • ${item.category}</span>
        <span title="${item.country}">${item.flag} ${item.country}</span>
      </div>
      <h3 class="product-title">${item.name}</h3>
      <div class="product-specs">
        <div>⚙️ ${item.cpu}</div>
        <div>💾 ${item.ram} • ${item.ssd}</div>
        <div>🖥️ ${item.screen} • 🎮 ${item.gpu}</div>
      </div>
      <div class="product-price-row">
        <div class="price-wrap">
          <span class="price-now">$${item.price.toLocaleString()}</span>
          ${item.oldPrice ? `<span class="price-old">$${item.oldPrice.toLocaleString()}</span>` : ""}
        </div>
        <span class="rating-text">★ ${item.rating}</span>
      </div>
      <div class="product-actions">
        <button class="btn btn-outline btn-xs" data-details="${item.id}">View Details</button>
        <button class="btn btn-primary btn-xs" data-add-cart="${item.id}">Add to Cart</button>
      </div>
    </div>
  `;
  return card;
}

function buildCarousel({ containerId, title, subtitle, items, autoMs = 4500 }) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const slideCount = Math.min(6, Math.max(1, Math.ceil(items.length / 4)));
  container.innerHTML = `
    <div class="carousel-wrap">
      <div class="carousel-top">
        <div>
          <h2>${title}</h2>
          <p class="muted">${subtitle}</p>
        </div>
        <div class="carousel-controls">
          <button class="icon-btn prev-btn" aria-label="Previous">‹</button>
          <button class="icon-btn next-btn" aria-label="Next">›</button>
        </div>
      </div>
      <div class="carousel-track"></div>
      <div class="carousel-dots"></div>
    </div>
  `;

  const track = container.querySelector(".carousel-track");
  const dotsWrap = container.querySelector(".carousel-dots");
  const prevBtn = container.querySelector(".prev-btn");
  const nextBtn = container.querySelector(".next-btn");

  items.slice(0, 12).forEach(prod => {
    const slide = document.createElement("div");
    slide.className = "carousel-item";
    slide.appendChild(createProductCard(prod));
    track.appendChild(slide);
  });

  let currentDot = 0;
  for (let i = 0; i < slideCount; i++) {
    const dot = document.createElement("button");
    dot.className = `dot-btn ${i === 0 ? "active" : ""}`;
    dot.setAttribute("aria-label", `Slide ${i + 1}`);
    dot.addEventListener("click", () => {
      currentDot = i;
      const step = track.clientWidth * 0.85;
      track.scrollTo({ left: i * step, behavior: "smooth" });
      updateDots();
    });
    dotsWrap.appendChild(dot);
  }

  function updateDots() {
    dotsWrap.querySelectorAll(".dot-btn").forEach((d, idx) => {
      d.classList.toggle("active", idx === currentDot);
    });
  }

  function slideNext() {
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) {
      track.scrollTo({ left: 0, behavior: "smooth" });
      currentDot = 0;
    } else {
      track.scrollBy({ left: Math.max(300, track.clientWidth * 0.75), behavior: "smooth" });
      currentDot = (currentDot + 1) % slideCount;
    }
    updateDots();
  }

  function slidePrev() {
    if (track.scrollLeft <= 8) {
      track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
      currentDot = slideCount - 1;
    } else {
      track.scrollBy({ left: -Math.max(300, track.clientWidth * 0.75), behavior: "smooth" });
      currentDot = (currentDot - 1 + slideCount) % slideCount;
    }
    updateDots();
  }

  nextBtn.addEventListener("click", slideNext);
  prevBtn.addEventListener("click", slidePrev);

  let timer = setInterval(slideNext, autoMs);
  container.addEventListener("mouseenter", () => clearInterval(timer));
  container.addEventListener("mouseleave", () => {
    timer = setInterval(slideNext, autoMs);
  });
}

function renderHome() {
  buildCarousel({
    containerId: "carousel-featured",
    title: "Featured Laptops",
    subtitle: "Hand-picked flagship performers",
    items: PRODUCTS.filter(p => p.isFeatured),
    autoMs: 4200
  });

  buildCarousel({
    containerId: "carousel-brands",
    title: "Popular Brands Showcase",
    subtitle: "Apple, ASUS, Lenovo, HP, Dell, MSI, Samsung, Razer & more",
    items: PRODUCTS.filter(p => ["Apple", "ASUS", "Lenovo", "HP", "Dell", "MSI", "Razer", "Samsung"].includes(p.brand)),
    autoMs: 4800
  });

  buildCarousel({
    containerId: "carousel-gaming",
    title: "Gaming Laptops",
    subtitle: "High-refresh displays & dedicated RTX graphics",
    items: PRODUCTS.filter(p => p.category === "Gaming"),
    autoMs: 4500
  });

  buildCarousel({
    containerId: "carousel-bestsellers",
    title: "Best-Selling Laptops",
    subtitle: "Most popular choices across our marketplace",
    items: PRODUCTS.filter(p => p.isBestSeller),
    autoMs: 5000
  });

  buildCarousel({
    containerId: "carousel-offers",
    title: "Special Offers",
    subtitle: "Limited-time discounts on selected models",
    items: PRODUCTS.filter(p => p.discountPercent > 0),
    autoMs: 4600
  });

  const reviewsGrid = document.getElementById("homeReviewsGrid");
  reviewsGrid.innerHTML = REVIEWS.map(r => `
    <div class="card">
      <div class="rating-text">${r.rating}</div>
      <p style="margin: 10px 0;">“${r.comment}”</p>
      <strong>${r.author}</strong>
      <div class="muted" style="font-size: 0.82rem;">Bought: ${r.product}</div>
    </div>
  `).join("");
}

// ==========================================
// 5. CATALOG, FILTERS & LOAD MORE
// ==========================================
function initFilterOptions() {
  const brandSelect = document.getElementById("filterBrand");
  brandSelect.innerHTML = `<option value="">All Brands</option>` +
    BRANDS.map(b => `<option value="${b}">${b}</option>`).join("");

  const countrySelect = document.getElementById("filterCountry");
  countrySelect.innerHTML = `<option value="">All Countries (22)</option>` +
    COUNTRIES.map(c => `<option value="${c.name}">${c.flag} ${c.name}</option>`).join("");
}

function getFilteredProducts() {
  const f = state.filters;
  let result = PRODUCTS.filter(p => {
    if (f.search && !p.name.toLowerCase().includes(f.search.toLowerCase()) &&
        !p.brand.toLowerCase().includes(f.search.toLowerCase()) &&
        !p.cpu.toLowerCase().includes(f.search.toLowerCase())) {
      return false;
    }
    if (f.category && p.category !== f.category) return false;
    if (f.brand && p.brand !== f.brand) return false;
    if (f.country && p.country !== f.country) return false;
    if (p.price > Number(f.maxPrice)) return false;
    if (f.processor && p.cpuFamily !== f.processor) return false;
    if (f.ram && p.ram !== f.ram) return false;
    if (f.ssd && p.ssd !== f.ssd) return false;
    if (f.screen && p.screen !== f.screen) return false;
    return true;
  });

  if (f.sort === "cheapest") result.sort((a, b) => a.price - b.price);
  else if (f.sort === "expensive") result.sort((a, b) => b.price - a.price);
  else if (f.sort === "newest") result.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity);
  else result.sort((a, b) => b.popularity - a.popularity);

  return result;
}

function renderCatalog() {
  const filtered = getFilteredProducts();
  const grid = document.getElementById("catalogGrid");
  const subtitle = document.getElementById("catalogSubtitle");
  const loadMoreWrap = document.getElementById("loadMoreWrap");

  subtitle.textContent = `Showing ${Math.min(state.visibleLimit, filtered.length)} of ${filtered.length} matching laptops (180 total)`;
  grid.innerHTML = "";

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p>No notebooks matched your current filters. Try resetting filters.</p></div>`;
    loadMoreWrap.classList.add("hidden");
    return;
  }

  filtered.slice(0, state.visibleLimit).forEach(prod => {
    grid.appendChild(createProductCard(prod));
  });

  if (state.visibleLimit < filtered.length) {
    loadMoreWrap.classList.remove("hidden");
  } else {
    loadMoreWrap.classList.add("hidden");
  }
}

function syncFiltersFromUI() {
  state.filters.search = document.getElementById("filterSearch").value.trim();
  state.filters.category = document.getElementById("filterCategory").value;
  state.filters.brand = document.getElementById("filterBrand").value;
  state.filters.country = document.getElementById("filterCountry").value;
  state.filters.maxPrice = document.getElementById("filterMaxPrice").value;
  state.filters.processor = document.getElementById("filterProcessor").value;
  state.filters.ram = document.getElementById("filterRam").value;
  state.filters.ssd = document.getElementById("filterSsd").value;
  state.filters.screen = document.getElementById("filterScreen").value;
  state.filters.sort = document.getElementById("sortSelect").value;
  document.getElementById("priceRangeValue").textContent = state.filters.maxPrice;
  state.visibleLimit = 24;
  renderCatalog();
}

// ==========================================
// 6. COUNTRIES, BRANDS & CATEGORIES VIEWS
// ==========================================
function renderCountries() {
  const grid = document.getElementById("countriesGrid");
  grid.innerHTML = COUNTRIES.map(c => {
    const countryProducts = PRODUCTS.filter(p => p.country === c.name);
    const brandsInCountry = [...new Set(countryProducts.map(p => p.brand))];
    return `
      <div class="card country-card">
        <h3><span>${c.flag}</span> ${c.name}</h3>
        <div class="muted" style="font-size:0.84rem;">
          <strong>Manufacture Hub:</strong> ${c.manufactureHub}
        </div>
        <p class="country-origin-note">${c.originNote}</p>
        <div class="chip-list">
          ${brandsInCountry.map(b => `<span class="chip">${b}</span>`).join("")}
        </div>
        <button class="btn btn-outline btn-sm" data-filter-country="${c.name}">
          View ${countryProducts.length} Notebooks
        </button>
      </div>
    `;
  }).join("");
}

function renderBrands() {
  const grid = document.getElementById("brandsGrid");
  grid.innerHTML = BRANDS.map(brand => {
    const count = PRODUCTS.filter(p => p.brand === brand).length;
    return `
      <div class="card">
        <h3>${brand}</h3>
        <p class="muted" style="margin:8px 0 14px;">${count} unique models available</p>
        <button class="btn btn-primary btn-sm" data-filter-brand="${brand}">Explore ${brand}</button>
      </div>
    `;
  }).join("");
}

function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  grid.innerHTML = CATEGORIES.map(cat => {
    const count = PRODUCTS.filter(p => p.category === cat).length;
    return `
      <div class="card">
        <h3>${cat} Laptops</h3>
        <p class="muted" style="margin:8px 0 14px;">${count} curated notebooks in ${cat}</p>
        <button class="btn btn-primary btn-sm" data-filter-category="${cat}">Browse ${cat}</button>
      </div>
    `;
  }).join("");
}

// ==========================================
// 7. PRODUCT DETAILS & RELATED PRODUCTS
// ==========================================
function renderProductDetails(productId) {
  const prod = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
  state.selectedProductId = prod.id;
  const related = PRODUCTS.filter(p => p.category === prod.category && p.id !== prod.id).slice(0, 4);

  const container = document.getElementById("productDetailsContainer");
  container.innerHTML = `
    <button class="btn btn-ghost btn-sm mb-12" id="backToCatalogBtn">← Back to Catalog</button>
    <div class="details-grid">
      <div>
        <img src="${prod.images[0]}" alt="${prod.name}" class="gallery-main" id="mainDetailImg" />
        <div class="gallery-thumbs">
          ${prod.images.map((src, idx) => `
            <img src="${src}" alt="${prod.name} view ${idx + 1}" class="${idx === 0 ? "active" : ""}" data-thumb="${src}" />
          `).join("")}
        </div>
      </div>
      <div>
        <span class="pill">${prod.brand} • ${prod.category} • ${prod.flag} ${prod.country}</span>
        <h1 style="font-size:1.85rem; margin-bottom:8px;">${prod.name}</h1>
        <div class="rating-text" style="margin-bottom:12px;">★ ${prod.rating} (${prod.reviewsCount} verified reviews)</div>
        <div style="margin-bottom:14px;">
          <span class="price-now" style="font-size:1.6rem;">$${prod.price.toLocaleString()}</span>
          ${prod.oldPrice ? `<span class="price-old" style="font-size:1rem;">$${prod.oldPrice.toLocaleString()}</span>` : ""}
        </div>
        <p class="muted" style="margin-bottom:16px;">${prod.description}</p>

        <table class="specs-table">
          <tr><td>Processor</td><td>${prod.cpu} (${prod.cpuFamily})</td></tr>
          <tr><td>RAM</td><td>${prod.ram}</td></tr>
          <tr><td>Storage</td><td>${prod.ssd}</td></tr>
          <tr><td>Graphics Card</td><td>${prod.gpu}</td></tr>
          <tr><td>Display</td><td>${prod.screen}</td></tr>
          <tr><td>Battery</td><td>${prod.battery}</td></tr>
          <tr><td>Operating System</td><td>${prod.os}</td></tr>
          <tr><td>Country &amp; Hub</td><td>${prod.flag} ${prod.country} (Manufacture: ${prod.manufactureHub})</td></tr>
        </table>

        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <input type="number" id="detailQty" class="input" value="1" min="1" max="10" style="width:80px;" />
          <button class="btn btn-primary" id="detailAddCartBtn">Add to Cart</button>
          <button class="btn btn-outline" id="detailWishBtn">
            ${state.wishlist.includes(prod.id) ? "♥ In Wishlist" : "♡ Add to Wishlist"}
          </button>
        </div>
      </div>
    </div>

    <div class="mt-40">
      <h2>Related Notebooks</h2>
      <div class="products-grid" id="relatedProductsGrid" style="margin-top:16px;"></div>
    </div>
  `;

  container.querySelectorAll("[data-thumb]").forEach(thumb => {
    thumb.addEventListener("click", () => {
      document.getElementById("mainDetailImg").src = thumb.dataset.thumb;
      container.querySelectorAll("[data-thumb]").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  document.getElementById("backToCatalogBtn").addEventListener("click", () => navigateTo("catalog"));
  document.getElementById("detailAddCartBtn").addEventListener("click", () => {
    const qty = Math.max(1, Number(document.getElementById("detailQty").value) || 1);
    addToCart(prod.id, qty);
  });
  document.getElementById("detailWishBtn").addEventListener("click", () => {
    toggleWishlist(prod.id);
    renderProductDetails(prod.id);
  });

  const relGrid = document.getElementById("relatedProductsGrid");
  related.forEach(r => relGrid.appendChild(createProductCard(r)));
}

// ==========================================
// 8. CART, WISHLIST, CHECKOUT & PROFILE
// ==========================================
function addToCart(productId, qty = 1) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      image: prod.images[0],
      qty
    });
  }
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateCartUI();
  showToast(`${prod.name} added to cart`);
}

function updateCartQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(i => i.id !== productId);
  }
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateCartUI();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.id !== productId);
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateCartUI();
}

function updateCartUI() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("cartCount").textContent = totalCount;
  document.getElementById("drawerCartCount").textContent = totalCount;
  document.getElementById("cartSubtotal").textContent = `$${subtotal.toLocaleString()}`;
  document.getElementById("cartTotal").textContent = `$${subtotal.toLocaleString()}`;

  const container = document.getElementById("cartItemsContainer");
  if (state.cart.length === 0) {
    container.innerHTML = `<div class="muted" style="text-align:center; padding:40px 10px;">Your cart is empty. Explore 180+ laptops to add items.</div>`;
    return;
  }

  container.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <div style="font-weight:700; font-size:0.88rem;">${item.name}</div>
        <div class="price-now" style="font-size:0.9rem;">$${(item.price * item.qty).toLocaleString()}</div>
        <div class="qty-controls">
          <button class="btn btn-outline btn-xs" data-qty-dec="${item.id}">-</button>
          <span>${item.qty}</span>
          <button class="btn btn-outline btn-xs" data-qty-inc="${item.id}">+</button>
        </div>
      </div>
      <button class="btn btn-ghost btn-xs" data-remove-cart="${item.id}">✕</button>
    </div>
  `).join("");
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast("Removed from wishlist");
  } else {
    state.wishlist.push(productId);
    showToast("Saved to wishlist");
  }
  saveJSON(STORAGE_KEYS.WISHLIST, state.wishlist);
  document.getElementById("wishlistCount").textContent = state.wishlist.length;
  if (state.route === "wishlist") renderWishlist();
  if (state.route === "catalog") renderCatalog();
  if (state.route === "home") renderHome();
}

function renderWishlist() {
  const grid = document.getElementById("wishlistGrid");
  const items = PRODUCTS.filter(p => state.wishlist.includes(p.id));
  grid.innerHTML = "";
  if (items.length === 0) {
    grid.innerHTML = `<div class="card"><p>Your wishlist is currently empty.</p></div>`;
    return;
  }
  items.forEach(p => grid.appendChild(createProductCard(p)));
}

function renderCheckout() {
  const container = document.getElementById("checkoutContainer");
  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  if (state.cart.length === 0) {
    container.innerHTML = `<div class="card"><p>No items in cart for checkout.</p><button class="btn btn-primary" style="margin-top:12px;" data-route="catalog">Go to Catalog</button></div>`;
    return;
  }

  container.innerHTML = `
    <form class="card form-stack" id="checkoutForm">
      <h3>Shipping &amp; Payment Details</h3>
      <input type="text" class="input" id="shipName" value="${state.user ? state.user.name : ""}" placeholder="Full Name" required />
      <input type="email" class="input" id="shipEmail" value="${state.user ? state.user.email : ""}" placeholder="Email" required />
      <input type="text" class="input" id="shipAddress" placeholder="Shipping Address (Street, City, Country)" required />
      <button type="submit" class="btn btn-primary btn-lg">Place Order ($${subtotal.toLocaleString()})</button>
    </form>
    <div class="card">
      <h3>Order Summary</h3>
      ${state.cart.map(i => `<div class="cart-summary-row"><span>${i.name} × ${i.qty}</span><strong>$${(i.price * i.qty).toLocaleString()}</strong></div>`).join("")}
      <div class="cart-summary-row total"><span>Total</span><strong>$${subtotal.toLocaleString()}</strong></div>
    </div>
  `;

  document.getElementById("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    const order = {
      id: "ORD-" + Date.now().toString().slice(-6),
      date: new Date().toLocaleDateString(),
      total: subtotal,
      itemsCount: state.cart.reduce((s, i) => s + i.qty, 0),
      status: "Confirmed"
    };
    state.orders.unshift(order);
    saveJSON(STORAGE_KEYS.ORDERS, state.orders);
    state.cart = [];
    saveJSON(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
    showToast(`Order ${order.id} placed successfully!`);
    navigateTo("profile");
  });
}

function renderProfile() {
  const container = document.getElementById("profileContainer");
  const user = state.user;
  container.innerHTML = `
    <div class="card" style="margin-bottom:24px;">
      <h1>${user ? `Welcome, ${user.name}` : "Guest Account"}</h1>
      <p class="muted">${user ? `${user.email} • ${user.phone}` : "Sign in via Login / Register to personalize your profile."}</p>
      ${user ? `<button class="btn btn-outline btn-sm" style="margin-top:12px;" id="logoutBtn">Logout</button>` : `<button class="btn btn-primary btn-sm" style="margin-top:12px;" id="openAuthFromProfile">Login / Register</button>`}
    </div>

    <h2>Order History (${state.orders.length})</h2>
    <div style="display:grid; gap:12px; margin-top:14px;">
      ${state.orders.length === 0
        ? `<div class="card"><p class="muted">No completed orders yet.</p></div>`
        : state.orders.map(o => `
          <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <strong>${o.id}</strong> • <span class="muted">${o.date}</span>
              <div class="muted" style="font-size:0.86rem;">${o.itemsCount} item(s) • Status: ${o.status}</div>
            </div>
            <strong class="price-now">$${o.total.toLocaleString()}</strong>
          </div>
        `).join("")}
    </div>
  `;

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      state.user = null;
      localStorage.removeItem(STORAGE_KEYS.USER);
      document.getElementById("authBtn").textContent = "Login / Register";
      showToast("Logged out");
      renderProfile();
    });
  }
  const openBtn = document.getElementById("openAuthFromProfile");
  if (openBtn) openBtn.addEventListener("click", openAuthModal);
}

// ==========================================
// 9. AUTH MODAL & EVENT LISTENERS
// ==========================================
function openAuthModal() {
  document.getElementById("authModalBackdrop").classList.add("open");
}

function closeAuthModal() {
  document.getElementById("authModalBackdrop").classList.remove("open");
}

function openCartDrawer() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartBackdrop").classList.add("open");
}

function closeCartDrawer() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartBackdrop").classList.remove("open");
}

function initEventListeners() {
  document.body.addEventListener("click", e => {
    const routeEl = e.target.closest("[data-route]");
    if (routeEl) {
      e.preventDefault();
      navigateTo(routeEl.dataset.route);
      return;
    }

    const detailsBtn = e.target.closest("[data-details]");
    if (detailsBtn) {
      renderProductDetails(detailsBtn.dataset.details);
      navigateTo("details");
      return;
    }

    const addCartBtn = e.target.closest("[data-add-cart]");
    if (addCartBtn) {
      addToCart(addCartBtn.dataset.addCart, 1);
      return;
    }

    const wishBtn = e.target.closest("[data-wish]");
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.wish);
      return;
    }

    const incBtn = e.target.closest("[data-qty-inc]");
    if (incBtn) return updateCartQty(incBtn.dataset.qtyInc, 1);

    const decBtn = e.target.closest("[data-qty-dec]");
    if (decBtn) return updateCartQty(decBtn.dataset.qtyDec, -1);

    const remBtn = e.target.closest("[data-remove-cart]");
    if (remBtn) return removeFromCart(remBtn.dataset.removeCart);

    const countryFilterBtn = e.target.closest("[data-filter-country]");
    if (countryFilterBtn) {
      state.filters.country = countryFilterBtn.dataset.filterCountry;
      document.getElementById("filterCountry").value = state.filters.country;
      state.visibleLimit = 24;
      navigateTo("catalog");
      return;
    }

    const brandFilterBtn = e.target.closest("[data-filter-brand]");
    if (brandFilterBtn) {
      state.filters.brand = brandFilterBtn.dataset.filterBrand;
      document.getElementById("filterBrand").value = state.filters.brand;
      state.visibleLimit = 24;
      navigateTo("catalog");
      return;
    }

    const catFilterBtn = e.target.closest("[data-filter-category]");
    if (catFilterBtn) {
      state.filters.category = catFilterBtn.dataset.filterCategory;
      document.getElementById("filterCategory").value = state.filters.category;
      state.visibleLimit = 24;
      navigateTo("catalog");
    }
  });

  document.getElementById("heroExploreBtn").addEventListener("click", () => navigateTo("catalog"));
  document.getElementById("heroShopNowBtn").addEventListener("click", () => {
    state.filters.sort = "cheapest";
    document.getElementById("sortSelect").value = "cheapest";
    navigateTo("catalog");
  });

  document.getElementById("hamburgerBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  document.getElementById("quickSearchBtn").addEventListener("click", () => {
    const drawer = document.getElementById("searchDrawer");
    drawer.classList.toggle("open");
    if (drawer.classList.contains("open")) document.getElementById("globalSearchInput").focus();
  });

  document.getElementById("closeSearchDrawer").addEventListener("click", () => {
    document.getElementById("searchDrawer").classList.remove("open");
  });

  document.getElementById("applyGlobalSearch").addEventListener("click", () => {
    const q = document.getElementById("globalSearchInput").value.trim();
    state.filters.search = q;
    document.getElementById("filterSearch").value = q;
    document.getElementById("searchDrawer").classList.remove("open");
    navigateTo("catalog");
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  document.getElementById("cartBtn").addEventListener("click", openCartDrawer);
  document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
  document.getElementById("cartBackdrop").addEventListener("click", closeCartDrawer);
  document.getElementById("wishlistBtn").addEventListener("click", () => navigateTo("wishlist"));
  document.getElementById("goToCheckoutBtn").addEventListener("click", () => {
    closeCartDrawer();
    navigateTo("checkout");
  });

  ["filterSearch", "filterCategory", "filterBrand", "filterCountry", "filterMaxPrice", "filterProcessor", "filterRam", "filterSsd", "filterScreen", "sortSelect"]
    .forEach(id => {
      document.getElementById(id).addEventListener("input", syncFiltersFromUI);
      document.getElementById(id).addEventListener("change", syncFiltersFromUI);
    });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.filters = {
      search: "", category: "", brand: "", country: "", maxPrice: 5000,
      processor: "", ram: "", ssd: "", screen: "", sort: "popularity"
    };
    document.getElementById("filterSearch").value = "";
    document.getElementById("filterCategory").value = "";
    document.getElementById("filterBrand").value = "";
    document.getElementById("filterCountry").value = "";
    document.getElementById("filterMaxPrice").value = 5000;
    document.getElementById("priceRangeValue").textContent = "5000";
    document.getElementById("filterProcessor").value = "";
    document.getElementById("filterRam").value = "";
    document.getElementById("filterSsd").value = "";
    document.getElementById("filterScreen").value = "";
    document.getElementById("sortSelect").value = "popularity";
    state.visibleLimit = 24;
    renderCatalog();
  });

  document.getElementById("loadMoreBtn").addEventListener("click", () => {
    state.visibleLimit += 24;
    renderCatalog();
  });

  document.getElementById("authBtn").addEventListener("click", openAuthModal);
  document.getElementById("closeAuthModal").addEventListener("click", closeAuthModal);
  document.getElementById("tabLoginBtn").addEventListener("click", () => {
    document.getElementById("tabLoginBtn").classList.add("active");
    document.getElementById("tabRegisterBtn").classList.remove("active");
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("registerForm").classList.add("hidden");
  });

  document.getElementById("tabRegisterBtn").addEventListener("click", () => {
    document.getElementById("tabRegisterBtn").classList.add("active");
    document.getElementById("tabLoginBtn").classList.remove("active");
    document.getElementById("registerForm").classList.remove("hidden");
    document.getElementById("loginForm").classList.add("hidden");
  });

  document.querySelectorAll(".eye-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      input.type = input.type === "password" ? "text" : "password";
    });
  });

  document.getElementById("forgotPasswordLink").addEventListener("click", e => {
    e.preventDefault();
    showToast("Password reset link sent (demo mode)");
  });

  document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPassword").value;
    const errEl = document.getElementById("loginError");
    if (pass.length < 6) {
      errEl.textContent = "Password must be at least 6 characters.";
      return;
    }
    errEl.textContent = "";
    state.user = { name: email.split("@")[0], email, phone: "+1 555 010 9999" };
    saveJSON(STORAGE_KEYS.USER, state.user);
    document.getElementById("authBtn").textContent = state.user.name;
    closeAuthModal();
    showToast(`Signed in as ${state.user.name}`);
  });

  document.getElementById("registerForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const pass = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirmPassword").value;
    const errEl = document.getElementById("registerError");

    if (name.length < 2) {
      errEl.textContent = "Please enter your full name.";
      return;
    }
    if (pass.length < 6) {
      errEl.textContent = "Password must be at least 6 characters.";
      return;
    }
    if (pass !== confirm) {
      errEl.textContent = "Passwords do not match.";
      return;
    }

    errEl.textContent = "";
    state.user = { name, email, phone };
    saveJSON(STORAGE_KEYS.USER, state.user);
    document.getElementById("authBtn").textContent = name;
    closeAuthModal();
    showToast(`Account created for ${name}`);
  });

  document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    showToast("Message sent! Our support team will reply shortly.");
    e.target.reset();
  });

  document.getElementById("newsletterForm").addEventListener("submit", e => {
    e.preventDefault();
    showToast("Subscribed to NOTEBOOK STORE newsletter!");
    e.target.reset();
  });

  document.getElementById("faqList").innerHTML = FAQS.map(item => `
    <div class="faq-item">
      <strong>${item.q}</strong>
      <p class="muted" style="margin-top:6px;">${item.a}</p>
    </div>
  `).join("");
}

// ==========================================
// 10. INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  initFilterOptions();
  initEventListeners();
  renderHome();
  renderCatalog();
  updateCartUI();
  document.getElementById("wishlistCount").textContent = state.wishlist.length;
  if (state.user) {
    document.getElementById("authBtn").textContent = state.user.name;
  }
});