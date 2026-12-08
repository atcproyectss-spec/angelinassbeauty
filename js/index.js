// =========================================
// CATÁLOGO DE PRODUCTOS (CLOTHES & MAKEUP)
// =========================================
const products = [
    {
        id: 1,
        name: "Prestige Blouse",
        section: "clothes",
        category: "blusas",
        price: "$32.00",
        sizes: ["XS", "S", "M", "L"],
        image: "img/prestige-blouse.jpg",
        featured: true,
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Vestido Emperatriz",
        section: "clothes",
        category: "vestidos",
        price: "$45.00",
        sizes: ["XS", "S", "M", "L"],
        image: "img/vestido-emperatriz.jpg",
        featured: true,
        badge: "Nuevo"
    },
    {
        id: 3,
        name: "Monarca Skirt",
        section: "clothes",
        category: "faldas",
        price: "$35.00",
        sizes: ["XS", "S", "M", "L"],
        image: "img/monarca-skirt.jpg",
        featured: true,
        badge: "Exclusivo"
    },
    {
        id: 4,
        name: "Top Lentejuelas Burgundy",
        section: "clothes",
        category: "blusas",
        price: "$38.00",
        sizes: ["XS", "S", "M", "L"],
        image: "img/top-lentejuelas.jpg",
        featured: true,
        badge: "Edición Noche"
    },
    {
        id: 5,
        name: "Essential White Top",
        section: "clothes",
        category: "blusas",
        price: "$24.00",
        sizes: ["XS", "S", "M", "L"],
        image: "img/essential-white.jpg",
        featured: false,
        badge: "Básico"
    },
    {
        id: 6,
        name: "Velvet Lip Stain #83072D",
        section: "makeup",
        category: "labios",
        price: "$18.00",
        sizes: ["Tono Único"],
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
        featured: false,
        badge: "Signature"
    },
    {
        id: 7,
        name: "Silk Glow Highlighter",
        section: "makeup",
        category: "rostro",
        price: "$26.00",
        sizes: ["Champagne", "Rose"],
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
        featured: false,
        badge: "Nuevo"
    }
];

// =========================================
// ESTADO DE LA APLICACIÓN (FAVORITOS Y CUENTA)
// =========================================
let favorites = JSON.parse(localStorage.getItem("ab_favorites")) || [];
let currentUser = JSON.parse(localStorage.getItem("ab_user")) || null;

// APARTADO NÚMERO DE WHATSAPP
const WHATSAPP_NUMBER = "TUNUMEROAQUI";

// =========================================
// INICIALIZACIÓN
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    setupFilters();
    setupAccount();
    renderAllSections();
    updateFavoriteBadge();
});

// =========================================
// NAVEGACIÓN Y MENÚ HAMBURGUESA MÓVIL
// =========================================
function setupNavigation() {
    const navLinks = document.querySelectorAll("[data-section]");
    const sections = document.querySelectorAll(".page-section");
    const navMenu = document.getElementById("nav-menu");
    const hamburger = document.getElementById("hamburger");
    const hamburgerIcon = document.getElementById("hamburger-icon");

    function setMenuState(isOpen) {
        if (!navMenu || !hamburger) return;
        navMenu.classList.toggle("open", isOpen);
        hamburger.classList.toggle("active", isOpen);
        hamburger.setAttribute("aria-expanded", String(isOpen));

        if (hamburgerIcon) {
            hamburgerIcon.classList.toggle("fa-bars", !isOpen);
            hamburgerIcon.classList.toggle("fa-xmark", isOpen);
        }
    }

    function navigateTo(sectionId) {
        sections.forEach(sec => sec.classList.remove("active-section"));

        const target = document.getElementById(sectionId);
        if (target) {
            target.classList.add("active-section");
        }

        document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.toggle("active", link.dataset.section === sectionId);
        });

        if (sectionId === "favoritos") {
            renderFavorites();
        }

        setMenuState(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetSection = link.dataset.section;
            if (targetSection) {
                navigateTo(targetSection);
            }
        });
    });

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", (e) => {
            e.stopPropagation();
            const isCurrentlyOpen = navMenu.classList.contains("open");
            setMenuState(!isCurrentlyOpen);
        });

        document.addEventListener("click", (e) => {
            if (
                navMenu.classList.contains("open") &&
                !navMenu.contains(e.target) &&
                !hamburger.contains(e.target)
            ) {
                setMenuState(false);
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && navMenu.classList.contains("open")) {
                setMenuState(false);
            }
        });
    }
}

// =========================================
// RENDERIZADO DE PRODUCTOS Y FAVORITOS
// =========================================
function createProductCard(product) {
    const isFav = favorites.includes(product.id);
    const heartIcon = isFav ? "fa-solid fa-heart" : "fa-regular fa-heart";
    const activeClass = isFav ? "active" : "";

    const sizesHTML = product.sizes
        .map(size => `<span class="size-tag">${size}</span>`)
        .join("");

    const waMessage = encodeURIComponent(`Hola Angelina's Beauty, me interesa: ${product.name} (${product.price})`);
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

    return `
        <article class="product-card">
            <div class="product-img-wrapper">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
                <button class="fav-btn ${activeClass}" onclick="toggleFavorite(${product.id})" aria-label="Agregar a favoritos">
                    <i class="${heartIcon}"></i>
                </button>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${product.section} · ${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-sizes">${sizesHTML}</div>
                <div class="product-footer">
                    <span class="product-price">${product.price}</span>
                    <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn-wa-order">
                        <i class="fa-brands fa-whatsapp"></i> Pedir
                    </a>
                </div>
            </div>
        </article>
    `;
}

function renderAllSections(clothesFilter = "all") {
    const featuredGrid = document.getElementById("featured-grid");
    const featuredItems = products.filter(p => p.featured);
    featuredGrid.innerHTML = featuredItems.map(createProductCard).join("");

    const clothesGrid = document.getElementById("clothes-grid");
    const clothesItems = products.filter(p => {
        if (p.section !== "clothes") return false;
        if (clothesFilter === "all") return true;
        return p.category === clothesFilter;
    });
    clothesGrid.innerHTML = clothesItems.map(createProductCard).join("");

    const makeupGrid = document.getElementById("makeup-grid");
    const makeupItems = products.filter(p => p.section === "makeup");
    makeupGrid.innerHTML = makeupItems.map(createProductCard).join("");

    renderFavorites();
}

function renderFavorites() {
    const favGrid = document.getElementById("favorites-grid");
    const emptyState = document.getElementById("empty-favorites");

    const favProducts = products.filter(p => favorites.includes(p.id));

    if (favProducts.length === 0) {
        favGrid.innerHTML = "";
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
        favGrid.innerHTML = favProducts.map(createProductCard).join("");
    }
}

// =========================================
// LÓGICA DE FAVORITOS (CORAZÓN)
// =========================================
function toggleFavorite(productId) {
    const index = favorites.indexOf(productId);
    const product = products.find(p => p.id === productId);

    if (index === -1) {
        favorites.push(productId);
        showToast(`"${product.name}" añadido a Favoritos`);
    } else {
        favorites.splice(index, 1);
        showToast(`"${product.name}" eliminado de Favoritos`);
    }

    localStorage.setItem("ab_favorites", JSON.stringify(favorites));
    updateFavoriteBadge();

    const activeFilterBtn = document.querySelector(".filter-btn.active");
    const currentFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : "all";
    renderAllSections(currentFilter);
}

function updateFavoriteBadge() {
    const badge = document.getElementById("fav-count");
    badge.textContent = favorites.length;
}

// =========================================
// FILTROS DE ROPA
// =========================================
function setupFilters() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderAllSections(btn.dataset.filter);
        });
    });
}

// =========================================
// GESTIÓN DE CUENTA (LOGIN / REGISTRO)
// =========================================
function setupAccount() {
    const tabLogin = document.getElementById("tab-login");
    const tabRegister = document.getElementById("tab-register");
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const authBox = document.getElementById("auth-box");
    const profileBox = document.getElementById("profile-box");
    const logoutBtn = document.getElementById("logout-btn");

    tabLogin.addEventListener("click", () => {
        tabLogin.classList.add("active");
        tabRegister.classList.remove("active");
        loginForm.classList.remove("hidden");
        registerForm.classList.add("hidden");
    });

    tabRegister.addEventListener("click", () => {
        tabRegister.classList.add("active");
        tabLogin.classList.remove("active");
        registerForm.classList.remove("hidden");
        loginForm.classList.add("hidden");
    });

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value;
        const name = email.split("@")[0];
        currentUser = { name, email };
        localStorage.setItem("ab_user", JSON.stringify(currentUser));
        updateAccountUI();
        showToast("Sesión iniciada correctamente");
    });

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("reg-name").value;
        const email = document.getElementById("reg-email").value;
        currentUser = { name, email };
        localStorage.setItem("ab_user", JSON.stringify(currentUser));
        updateAccountUI();
        showToast(`¡Bienvenida, ${name}!`);
    });

    logoutBtn.addEventListener("click", () => {
        currentUser = null;
        localStorage.removeItem("ab_user");
        updateAccountUI();
        showToast("Has cerrado sesión");
    });

    function updateAccountUI() {
        if (currentUser) {
            authBox.classList.add("hidden");
            profileBox.classList.remove("hidden");
            document.getElementById("user-display-name").textContent = `Hola, ${currentUser.name}`;
            document.getElementById("user-display-email").textContent = currentUser.email;
        } else {
            authBox.classList.remove("hidden");
            profileBox.classList.add("hidden");
        }
    }

    updateAccountUI();
}

// =========================================
// NOTIFICACIÓN TOAST
// =========================================
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}