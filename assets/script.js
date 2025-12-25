// Data produk
const products = [
  {
    id: 1,
    name: "Ekstrak Kunyit",
    description: "Ekstrak kunyit kental dari kunyit pilihan, siap seduh untuk minuman hangat yang menenangkan dan menyehatkan.",
    image: "assets/img/product-1.jpeg",
    link: "https://wa.me/p/5744289718982994/6281327501679",
    price: "Rp 40.000",
  },
  {
    id: 2,
    name: "Ekstrak Jahe",
    description: "Ekstrak jahe siap seduh dengan rasa pedas hangat, praktis untuk wedang jahe harian dan penghangat tubuh.",
    image: "assets/img/product-2.jpeg",
    link: "https://wa.me/p/6180370931977441/6281327501679",
    price: "Rp 40.000",
  },
  {
    id: 3,
    name: "Ekstrak Seledri",
    description: "Ekstrak seledri segar untuk dukungan kesehatan, siap dicampur ke jus atau minuman herbal favorit.",
    image: "assets/img/product-3.jpeg",
    link: "https://wa.me/p/6240578066006421/6281327501679",
    price: "Rp 40.000",
  },
  {
    id: 4,
    name: "Ekstrak Kunyit Asam",
    description: "Ektrak kunyit asam MARIEOOO minuman serbuk yang dibuat dari bahan yang berkualitas tinggi dan gula murni yang di olah secara tradisional yang kaya akan manfaat buat tubuh, sehingga minuman MARIEOOO sangat baik untuk minuman sehari-hari",
    image: "assets/img/product-4.jpeg",
    link: "https://wa.me/p/5825236244204561/6281327501679",
    price: "Rp 40.000",
  },
];

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
const mobilePanel = document.getElementById("mobilePanel");
const productsGrid = document.getElementById("productsGrid");

function setMenu(open) {
  if (!menuBtn || !navbar || !mobilePanel) return;
  const isOpen = !!open;
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  navbar.classList.toggle("menu-open", isOpen);
  mobilePanel.style.display = isOpen ? "block" : "none";
}

function initMenu() {
  if (!menuBtn) return;
  setMenu(false);

  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    setMenu(!expanded);
  });

  // Tutup saat klik di luar navbar
  document.addEventListener("click", (e) => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    if (!expanded) return;
    const clickedInside = navbar && navbar.contains(e.target);
    if (!clickedInside) setMenu(false);
  });

  // Tutup dengan ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
}

function initSmoothScroll() {
  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-scroll]");
    if (!target) return;

    e.preventDefault();
    const href = target.getAttribute("data-scroll");
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });

    setMenu(false);
  });
}

function renderProducts() {
  if (!productsGrid) return;
  productsGrid.innerHTML = products
    .map((p, index) => {
      const delay = (index * 0.1).toFixed(1);
      const href = p.link || "#!";
      return `
        <a class="card product-card" style="text-decoration: none;" style="animation-delay:${delay}s" aria-label="${p.name}" href="${href}" target="_blank" rel="noopener noreferrer">
          <div class="media">
            <img src="${p.image}" alt="${p.name}">
            <div class="overlay" aria-hidden="true"></div>
          </div>
          <div class="body">
            <div class="row">
              <h3 class="name" style="width: 125px">${p.name}</h3>
              <div class="price-group">
                <span class="price-chip price-chip--outline">${p.price}</span>
              </div>
              </div>
            <p class="desc">${p.description}</p>
          </div>
        </a>
      `;
    })
    .join("");
}

function initContacts() {
  const waCard = document.getElementById("waCard");
  const igCard = document.getElementById("igCard");

  const whatsappNumber = "6287832829189";
  const whatsappMessage = "";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  const mapLink = "https://www.google.com/maps/search/?api=1&query=Kebonagung%2C%20Kec.%20Ngampel%2C%20Kabupaten%20Kendal%2C%20Jawa%20Tengah%2C%20Indonesia";

  if (waCard) waCard.href = whatsappLink;
  if (igCard) igCard.href = mapLink;
}

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

initMenu();
initSmoothScroll();
renderProducts();
initContacts();
initYear();
