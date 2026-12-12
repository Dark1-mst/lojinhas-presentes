// Coloque o WhatsApp da loja com país e DDD, só números. Ex.: "55DDNUMERO"
const WHATSAPP = "";

const productDialog = document.querySelector(".product-dialog");
const dialogImage = document.querySelector(".dialog-image");
const dialogMediaLabel = document.querySelector(".dialog-media-label");
const dialogCount = document.querySelector(".dialog-count");
const dialogPostLink = document.querySelector(".dialog-post-link");
const zoomButton = document.querySelector(".media-zoom");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector(".dialog-description");
const dialogClose = document.querySelector(".dialog-close");
const welcomeOverlay = document.querySelector(".welcome-overlay");
const welcomeClose = document.querySelector(".welcome-close");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const productCards = Array.from(document.querySelectorAll(".product-card"));
let currentProductCard = null;

productCards.forEach((card) => {
    const imageFrame = card.querySelector(".product-card__image");
    const button = card.querySelector(".product-card__button");

    button.addEventListener("click", () => {
        openProduct(card);
    });

    card.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const bounds = imageFrame.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        const rotateY = (x - 0.5) * 7;
        const rotateX = (0.5 - y) * 7;
        imageFrame.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("pointerleave", () => {
        imageFrame.style.transform = "";
    });
});

function openProduct(card) {
    currentProductCard = card;
    let list = productCards.filter((c) => !c.closest(".cat").hidden);
    dialogTitle.textContent = card.dataset.name;
    dialogDescription.textContent = card.dataset.description;
    dialogCount.textContent = `${list.indexOf(card) + 1} / ${list.length}`;
    dialogMediaLabel.textContent = "Foto de publicação";
    dialogImage.classList.remove("is-zoomed");
    zoomButton.firstChild.textContent = "Ampliar foto ";
    dialogImage.src = card.dataset.image;
    dialogImage.alt = card.querySelector("img").alt;
    dialogPostLink.href = WHATSAPP
        ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Tenho interesse em: " + card.dataset.name)}`
        : card.dataset.post;
    dialogPostLink.textContent = WHATSAPP ? "Pedir pelo WhatsApp" : "Abrir publicação original";
    if (!productDialog.open) productDialog.showModal();
}

function showAdjacentProduct(direction) {
    const visibleCards = productCards.filter((card) => !card.closest(".cat").hidden);
    if (visibleCards.length === 0) return;

    const currentIndex = visibleCards.indexOf(currentProductCard);
    const nextIndex = (currentIndex + direction + visibleCards.length) % visibleCards.length;
    openProduct(visibleCards[nextIndex]);
}

document.querySelectorAll(".filter").forEach((filter) => {
    filter.addEventListener("click", () => {
        const selectedCategory = filter.dataset.filter;

        document.querySelectorAll(".filter").forEach((button) => {
            const isSelected = button === filter;
            button.classList.toggle("is-active", isSelected);
            button.setAttribute("aria-pressed", String(isSelected));
        });

        document.querySelectorAll(".cat").forEach((section) => {
            section.hidden = selectedCategory !== "todos" && section.dataset.section !== selectedCategory;
        });
    });
});

dialogClose.addEventListener("click", () => productDialog.close());
productDialog.addEventListener("click", (event) => {
    if (event.target === productDialog) productDialog.close();
});
zoomButton.addEventListener("click", () => {
    const isZoomed = dialogImage.classList.toggle("is-zoomed");
    zoomButton.setAttribute("aria-label", isZoomed ? "Reduzir foto" : "Ampliar foto");
    zoomButton.firstChild.textContent = isZoomed ? "Reduzir foto " : "Ampliar foto ";
});

document.querySelector(".media-prev").addEventListener("click", () => showAdjacentProduct(-1));
document.querySelector(".media-next").addEventListener("click", () => showAdjacentProduct(1));
productDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showAdjacentProduct(-1);
    if (event.key === "ArrowRight") showAdjacentProduct(1);
});

document.querySelectorAll(".social__image").forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        const card = productCards[Number(link.dataset.productIndex)];
        if (card) openProduct(card);
    });
});

function closeWelcome() {
    welcomeOverlay.classList.remove("is-visible");
    window.sessionStorage.setItem("lojinha-welcome-seen", "true");
    window.setTimeout(() => {
        welcomeOverlay.hidden = true;
    }, 250);
}

welcomeClose.addEventListener("click", closeWelcome);
welcomeOverlay.addEventListener("click", (event) => {
    if (event.target === welcomeOverlay) closeWelcome();
});
welcomeOverlay.querySelector(".welcome-action").addEventListener("click", closeWelcome);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !welcomeOverlay.hidden) closeWelcome();
});

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    mainNav.classList.toggle("is-open", isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        mainNav.classList.remove("is-open");
    });
});

if (!window.sessionStorage.getItem("lojinha-welcome-seen")) {
    window.setTimeout(() => {
        welcomeOverlay.hidden = false;
        window.requestAnimationFrame(() => welcomeOverlay.classList.add("is-visible"));
    }, 1200);
}

const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Animações: aparecer ao rolar, neve, cabeçalho e botão de topo.
const reveal = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
}), { threshold: 0.18, rootMargin: "0px 0px -30px 0px" });
document.querySelectorAll(".reveal, .section-heading, .filters-label, .filters, .about__copy, .about__mark, .about__fact, .social__inner, .reel, .christmas__copy, .category-strip").forEach((el) => {
    el.classList.add("reveal");
    reveal.observe(el);
});
document.querySelectorAll(".filter").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".cat:not([hidden]) .reveal").forEach((el) => el.classList.add("in"));
    document.querySelector("#colecao").scrollIntoView({ behavior: "smooth", block: "start" });
}));
const xmas = document.querySelector(".christmas");
if (xmas && !calm) {
    for (let n = 0; n < 26; n++) {
        const flake = document.createElement("span");
        flake.className = "snow";
        flake.textContent = "❄";
        flake.style.cssText = `left:${Math.random() * 100}%;font-size:${8 + Math.random() * 12}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:${-Math.random() * 12}s;--dx:${(Math.random() - 0.5) * 80}px`;
        xmas.appendChild(flake);
    }
}
const header = document.querySelector(".site-header");
const toTop = document.querySelector(".to-top");
window.addEventListener("scroll", () => {
    header.classList.toggle("is-small", window.scrollY > 40);
    toTop.classList.toggle("show", window.scrollY > 700);
}, { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
