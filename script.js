// --- ÜRÜN VERİTABANI ---
const products = [
    {
        id: 1,
        brand: "Samsung",
        name: "Galaxy S24 Ultra",
        price: 84999,
        cat: "Telefon",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/galaxy-s24-ultra-highlights-color-titanium-blue-back-mo.jpg",
        rating: 4.9,
        specs: { "Ekran": '6.8" AMOLED', "İşlemci": "SD 8 Gen 3", RAM: "12GB", Batarya: "5000mAh" }
    },
    {
        id: 2,
        brand: "Apple",
        name: "iPhone 15 Pro Max",
        price: 89999,
        cat: "Telefon",
        img: "https://m.media-amazon.com/images/I/81dT7CUY6GL._AC_SL1500_.jpg",
        rating: 4.9,
        specs: { "Ekran": '6.7" Retina', "İşlemci": "A17 Pro", RAM: "8GB", Kasa: "Titanyum" }
    },
    {
        id: 3,
        brand: "Apple",
        name: "iPhone 14",
        price: 47999,
        cat: "Telefon",
        img: "https://m.media-amazon.com/images/I/61bK6PMOC3L._AC_SL1500_.jpg",
        rating: 4.7,
        specs: { "Ekran": '6.1" Retina', "İşlemci": "A15 Bionic", RAM: "6GB" }
    },
    {
        id: 4,
        brand: "Samsung",
        name: "Galaxy Z Fold5",
        price: 72000,
        cat: "Telefon",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/galaxy-z-fold-5.jpeg",
        rating: 4.6,
        specs: { "Ekran": '7.6" Katlanabilir', "İşlemci": "SD 8 Gen 2", RAM: "12GB" }
    },
    {
        id: 5,
        brand: "Xiaomi",
        name: "Redmi Note 13 Pro+",
        price: 21500,
        cat: "Telefon",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/1_org_zoom kopyası.jpg.webp",
        rating: 4.5,
        specs: { "Ekran": '6.67" AMOLED', Kamera: "200MP", Şarj: "120W" }
    },
    {
        id: 6,
        brand: "Nothing",
        name: "Phone (2)",
        price: 29500,
        cat: "Telefon",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/nothing-phone-2-d8c73e.png",
        rating: 4.4,
        specs: { "Ekran": '6.7" OLED', "İşlemci": "SD 8+ Gen 1", Arayüz: "Glyph" }
    },
    {
        id: 7,
        brand: "Apple",
        name: "iPhone 13",
        price: 38500,
        cat: "Telefon",
        img: "https://m.media-amazon.com/images/I/71GLMJ7TQiL._AC_SL1500_.jpg",
        rating: 4.8,
        specs: { "Ekran": '6.1" Retina', "İşlemci": "A15 Bionic", Depolama: "128GB" }
    },
    {
        id: 8,
        brand: "Samsung",
        name: "Galaxy A54 5G",
        price: 17400,
        cat: "Telefon",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/51+7ayyNsBL._AC_SL1000_.jpg",
        rating: 4.3,
        specs: { "Ekran": '6.4" Super AMOLED', RAM: "8GB", Batarya: "5000mAh" }
    },
    {
        id: 9,
        brand: "Google",
        name: "Pixel 8 Pro",
        price: 42000,
        cat: "Telefon",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/google_pixel_8.png.webp",
        rating: 4.5,
        specs: { "İşlemci": "Google Tensor G3", Kamera: "50MP Triple" }
    },
    {
        id: 10,
        brand: "Xiaomi",
        name: "13T Pro",
        price: 36000,
        cat: "Telefon",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/936823ab29ba43b0bf4e42f09d424903.png",
        rating: 4.6,
        specs: { Kamera: "Leica Lens", Ekran: "144Hz AMOLED", Şarj: "120W" }
    },
    {
        id: 11,
        brand: "Oppo",
        name: "Reno 10 Pro",
        price: 19800,
        cat: "Telefon",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/oppo-reno-10-5g.jpg.avif",
        rating: 4.2,
        specs: { Ekran: "3D Curved", Şarj: "80W SUPERVOOC" }
    },
    {
        id: 12,
        brand: "POCO",
        name: "X6 Pro 5G",
        price: 18500,
        cat: "Telefon",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/8184c94a71e0435ea7ab118543f68484.jpg.webp",
        rating: 4.5,
        specs: { "İşlemci": "Dimensity 8300-Ultra", Depolama: "512GB" }
    },
    {
        id: 13,
        brand: "Apple",
        name: 'iPad Pro M4 13"',
        price: 67499,
        cat: "Tablet",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/ipad-pro-model-select-gallery-1-202405_FMT_WHH.jpeg",
        rating: 5,
        specs: { "İşlemci": "M4 Chip", Ekran: "OLED", Hafıza: "256GB" }
    },
    {
        id: 14,
        brand: "Samsung",
        name: "Galaxy Tab S9 Ultra",
        price: 34500,
        cat: "Tablet",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/TabS9FE_KV_PC_1440x450.jpg",
        rating: 4.8,
        specs: { "Ekran": '14.6" AMOLED', "S-Pen": "Dahil" }
    },
    {
        id: 15,
        brand: "Apple",
        name: "iPad Air M2",
        price: 26999,
        cat: "Tablet",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/71iZr+qjKPL.jpg",
        rating: 4.7,
        specs: { "İşlemci": "M2 Chip", Ekran: '11" Liquid Retina' }
    },
    {
        id: 16,
        brand: "Xiaomi",
        name: "Pad 6",
        price: 12500,
        cat: "Tablet",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/Xiaomi-Pad-6-and-6-Pro-04.jpg.webp",
        rating: 4.4,
        specs: { Ekran: "144Hz WQHD+", "İşlemci": "SD 870" }
    },
    {
        id: 17,
        brand: "Huawei",
        name: "MatePad Pro 13.2",
        price: 29999,
        cat: "Tablet",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/images kopyası.jpeg",
        rating: 4.6,
        specs: { Ekran: "Flexible OLED", Şarj: "88W" }
    },
    {
        id: 18,
        brand: "Lenovo",
        name: "Tab P12",
        price: 13200,
        cat: "Tablet",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/612OIBlzHbL._AC_UF1000,1000_QL80_.jpg",
        rating: 4.1,
        specs: { Ekran: '12.7" 3K', Ses: "JBL" }
    },
    {
        id: 19,
        brand: "Apple",
        name: "iPad Mini 6",
        price: 21800,
        cat: "Tablet",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/ipad-mini-finish-unselect-gallery-2-202410_FMT_WHH.jpeg",
        rating: 4.8,
        specs: { Ekran: '8.3" Retina', "İşlemci": "A15 Bionic" }
    },
    {
        id: 20,
        brand: "Samsung",
        name: "Galaxy Tab A9+",
        price: 6800,
        cat: "Tablet",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/141972-1_large.jpg",
        rating: 4.2,
        specs: { Ekran: '11.0" TFT', RAM: "4GB" }
    },
    {
        id: 21,
        brand: "Apple",
        name: "MacBook Air M3",
        price: 48999,
        cat: "Laptop",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/images.jpeg",
        rating: 4.9,
        specs: { "İşlemci": "M3 Chip", RAM: "8GB", SSD: "256GB" }
    },
    {
        id: 22,
        brand: "Apple",
        name: "MacBook Pro M3 Max",
        price: 135000,
        cat: "Laptop",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/mbp14-spaceblack-select-202410_FMT_WHH.jpeg",
        rating: 5,
        specs: { "İşlemci": "M3 Max", RAM: "36GB" }
    },
    {
        id: 23,
        brand: "ASUS",
        name: "ROG Zephyrus G14",
        price: 65000,
        cat: "Laptop",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/144807-1-1_large.jpg",
        rating: 4.7,
        specs: { Ekran: "OLED 120Hz", "Ekran Kartı": "RTX 4060" }
    },
    {
        id: 24,
        brand: "Dell",
        name: "XPS 13 9315",
        price: 52000,
        cat: "Laptop",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/qSixb4PUnjszJKjh6zV9Nk.jpg",
        rating: 4.5,
        specs: { Ekran: '13.4" FHD', "İşlemci": "i7-1250U" }
    },
    {
        id: 25,
        brand: "Lenovo",
        name: "Legion Pro 5i",
        price: 58500,
        cat: "Laptop",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/66422d53c1d607.44229358_kmipgqlehjfno_500.webp",
        rating: 4.6,
        specs: { "İşlemci": "i9-14900HX", "Ekran Kartı": "RTX 4070" }
    },
    {
        id: 26,
        brand: "MSI",
        name: "Katana 17 B13V",
        price: 44500,
        cat: "Laptop",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/b2cab852de8e491a9e7a8e8db6e663bf.png.webp",
        rating: 4.3,
        specs: { Ekran: '17.3" 144Hz', "Ekran Kartı": "RTX 4050" }
    },
    {
        id: 27,
        brand: "HP",
        name: "Victus 16",
        price: 32800,
        cat: "Laptop",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/con-nb-roaree-23c1-victus-16-r0000-product-image.jpeg",
        rating: 4.2,
        specs: { "İşlemci": "Ryzen 5 7640HS", "Ekran Kartı": "RTX 4050" }
    },
    {
        id: 28,
        brand: "Huawei",
        name: "MateBook D16 2024",
        price: 28500,
        cat: "Laptop",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/huawei-matebook-d-16-2024-kv.jpg",
        rating: 4.4,
        specs: { Ekran: '16" IPS', RAM: "16GB" }
    },
    {
        id: 29,
        brand: "Sony",
        name: "WH-1000XM5",
        price: 12499,
        cat: "Ses",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/110000045002377.jpg",
        rating: 4.9
    },
    {
        id: 30,
        brand: "Apple",
        name: "AirPods Pro (2. Nesil)",
        price: 8249,
        cat: "Ses",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/ASSET_MMS_120875347.webp",
        rating: 4.9
    },
    {
        id: 31,
        brand: "Apple",
        name: "AirPods Max",
        price: 24500,
        cat: "Ses",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/airpods-max-select-202409-blue_FV1_FMT_WHH.jpeg",
        rating: 4.7
    },
    {
        id: 32,
        brand: "Bose",
        name: "QuietComfort Ultra",
        price: 14800,
        cat: "Ses",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/bose-soundlink-mini-ii-z.jpg.avif",
        rating: 4.8
    },
    {
        id: 33,
        brand: "Samsung",
        name: "Galaxy Buds3 Pro",
        price: 6999,
        cat: "Ses",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/galaxy-buds3-pro-new-design-video-endframe-mo_0710.jpg",
        rating: 4.6
    },
    {
        id: 34,
        brand: "JBL",
        name: "Tune 520BT",
        price: 1850,
        cat: "Ses",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/jbl-charge-3.png.avif",
        rating: 4.3
    },
    {
        id: 35,
        brand: "Sennheiser",
        name: "Momentum 4",
        price: 13200,
        cat: "Ses",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/sennheiser-ambeo-soundbarlar.jpg.webp",
        rating: 4.8
    },
    {
        id: 36,
        brand: "Marshall",
        name: "Major IV",
        price: 5400,
        cat: "Ses",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/ASSET_MMS_104883386.jpeg",
        rating: 4.5
    },
    {
        id: 37,
        brand: "Apple",
        name: "20W USB-C Adaptör",
        price: 849,
        cat: "Şarj Aleti",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/MNWP3_GEO_EMEA.jpeg",
        rating: 4.6
    },
    {
        id: 38,
        brand: "Samsung",
        name: "45W Hızlı Şarj",
        price: 950,
        cat: "Şarj Aleti",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/tr-45w-power-adapter-ep-t4511-ep-t4511xbegww-541951657.avif",
        rating: 4.7
    },
    {
        id: 39,
        brand: "Spigen",
        name: "ArcStation 45W GaN",
        price: 1199,
        cat: "Şarj Aleti",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/1-3_min.webp",
        rating: 4.8
    },
    {
        id: 40,
        brand: "Anker",
        name: "735 Charger 65W",
        price: 1850,
        cat: "Şarj Aleti",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/fee_786_587_png.png",
        rating: 4.9
    },
    {
        id: 41,
        brand: "Ugreen",
        name: "Nexode 100W GaN",
        price: 2400,
        cat: "Şarj Aleti",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/fee_786_587_png kopyası.webp",
        rating: 4.7
    },
    {
        id: 42,
        brand: "Belkin",
        name: "BoostCharge MagSafe",
        price: 4800,
        cat: "Şarj Aleti",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/50tmkiqn.ghg_MP_2c7657a7-8fa3-45c3-9bfb-9568855b063c_1_44030024984745705554024353514_533.jpg",
        rating: 4.5
    },
    {
        id: 43,
        brand: "Xiaomi",
        name: "67W Hızlı Şarj",
        price: 750,
        cat: "Şarj Aleti",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/110000282896519.jpg",
        rating: 4.4
    },
    {
        id: 44,
        brand: "Anker",
        name: "737 Power Bank 140W",
        price: 4299,
        cat: "Powerbank",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/anker-737-dijital-ekran-gostergeli-24000-mah-hizli-sarj.jpg.avif",
        rating: 4.9
    },
    {
        id: 45,
        brand: "Xiaomi",
        name: "Redmi 20000mAh",
        price: 1299,
        cat: "Powerbank",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/pms_1655201365.68523387.png",
        rating: 4.5
    },
    {
        id: 46,
        brand: "Samsung",
        name: "Wireless 10000mAh",
        price: 1850,
        cat: "Powerbank",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/1_org_zoom.jpg.webp",
        rating: 4.6
    },
    {
        id: 47,
        brand: "Anker",
        name: "525 Power Bank 20000",
        price: 1750,
        cat: "Powerbank",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/ASSET_MMS_135492071.webp",
        rating: 4.7
    },
    {
        id: 48,
        brand: "Philips",
        name: "20000mAh 22.5W PD",
        price: 1450,
        cat: "Powerbank",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/fee_786_587_png.webp",
        rating: 4.4
    },
    {
        id: 49,
        brand: "Baseus",
        name: "Adaman 20000mAh",
        price: 1680,
        cat: "Powerbank",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/110000151204707.jpg",
        rating: 4.3
    },
    {
        id: 50,
        brand: "Anker",
        name: "PowerCore 10000",
        price: 980,
        cat: "Powerbank",
        img: "/Users/ogulcantepe/Desktop/ogi_proje/anker-737-dijital-ekran-gostergeli-24000-mah-hizli-sarj.jpg.avif",
        rating: 4.6
    }
];

// --- DEĞİŞKENLER VE AYARLAR ---
let users = JSON.parse(localStorage.getItem("tm_users") || "[]");
let currentUser = JSON.parse(localStorage.getItem("tm_current_user") || "null");
let cart = [];
let activeCat = 'All';
let activeBrand = 'All';
let maxPrice = 150000;
let currentSlide = 0;

// --- YARDIMCI FONKSİYONLAR ---
const $ = id => document.getElementById(id);

function showToast(m) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerText = m;
    $('toast-container').appendChild(t);
    setTimeout(() => t.remove(), 3000);
}

function showPage(id) {
    document.querySelectorAll('.page').forEach(p => {
        p.classList.add('hidden');
        p.classList.remove('fade-in-active');
    });
    
    setTimeout(() => {
        $(id).classList.remove('hidden');
        $(id).classList.add('fade-in-active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        if (id === 'profilePage') renderDash('orders');
        if (id === 'cartPage') updateCartUI();
        if (id === 'paymentPage') {
            renderInstallments();
            if (currentUser) $('pAddressInput').value = currentUser.address;
        }
    }, 50);
}

function showProductDetail(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    
    let s = Object.entries(p.specs || {}).map(([k, v]) => 
        `<div class="spec-item"><strong>${k}</strong><span>${v}</span></div>`
    ).join('');
    
    let r = (p.reviews || [{ u: "Müşteri", r: "Kaliteli ürün, tavsiye ederim.", s: 5 }]).map(x => 
        `<div class="review-card"><strong>${x.u}</strong> <span style="color:gold">${"★".repeat(x.s)}</span><p style="margin-top:10px;opacity:.8">${x.r}</p></div>`
    ).join('');

    $('detailContent').innerHTML = `
        <div class="detail-grid">
            <div style="background:#fff;border-radius:32px;padding:40px;border:1px solid var(--border)">
                <img src="${p.img}" style="width:100%;height:450px;object-fit:contain">
            </div>
            <div>
                <span style="color:var(--s-blue);font-weight:800;text-transform:uppercase">${p.brand}</span>
                <h1 style="font-size:3rem;margin:10px 0">${p.name}</h1>
                <div style="font-size:1.5rem;font-weight:800;color:var(--s-blue);margin-bottom:30px">${p.price.toLocaleString()} TL</div>
                <div style="margin-bottom:40px">
                    <h3 style="margin-bottom:15px">Teknik Özellikler</h3>
                    ${s || "Detay yok."}
                </div>
                <button class="btn btn-s" style="width:100%;height:60px" onclick="addToCart(${p.id})">Sepete Ekle</button>
                <button class="btn btn-outline" style="width:100%;margin-top:15px" onclick="showPage('homePage')">Mağazaya Dön</button>
            </div>
        </div>
        <div style="max-width:1440px;margin:0 auto 80px;padding:0 50px">
            <h3>Yorumlar</h3>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">${r}</div>
        </div>`;
    showPage('detailPage');
}

function renderProducts(search = '') {
    let f = products.filter(p => 
        (activeCat === 'All' || p.cat === activeCat) &&
        (activeBrand === 'All' || p.brand === activeBrand) &&
        p.price <= maxPrice &&
        (p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())) &&
        (!$('ratingFilter').checked || p.rating >= 4.5)
    );

    if ($('sortFilter').value === 'low') f.sort((a, b) => a.price - b.price);
    if ($('sortFilter').value === 'high') f.sort((a, b) => b.price - a.price);

    $('productGrid').innerHTML = f.map(p => `
        <div class="card" onclick="showProductDetail(${p.id})">
            <img src="${p.img}">
            <div style="font-size:.8rem;opacity:.5;font-weight:700">${p.brand}</div>
            <h3>${p.name}</h3>
            <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="price">${p.price.toLocaleString()} TL</span>
                <span style="font-weight:700;font-size:.9rem">⭐ ${p.rating.toFixed(1)}</span>
            </div>
            <button class="btn btn-s" style="width:100%;margin-top:20px" onclick="event.stopPropagation();addToCart(${p.id})">Sepete Ekle</button>
        </div>
    `).join('');
}

function addToCart(id) {
    const p = products.find(x => x.id === id);
    if (p) {
        cart.push(p);
        $('cartCount').innerText = cart.length;
        showToast(`${p.name} eklendi.`);
    }
}

function renderDash(v) {
    if (!currentUser) return;
    $('profNameDisplay').innerText = currentUser.name;
    $('profEmailDisplay').innerText = currentUser.email;
    $('avatarIcon').innerText = currentUser.name[0].toUpperCase();
    
    let h = "";
    if (v === 'orders') {
        h = `<h2 style="margin-bottom:30px">📦 Siparişlerim</h2>` + 
            (currentUser.orders.length ? currentUser.orders.map(o => `
                <div style="padding:25px;border:1px solid var(--border);border-radius:20px;margin-bottom:15px;display:flex;justify-content:space-between;align-items:center">
                    <div>
                        <div style="font-weight:800;font-size:1.1rem">Sipariş #${o.id}</div>
                        <div style="opacity:.6;font-size:.85rem">${o.date}</div>
                    </div>
                    <div style="color:var(--s-blue);font-weight:800;font-size:1.2rem">${o.total}</div>
                </div>`).join('') : "<p>Yok.</p>");
    } else if (v === 'address') {
        h = `<h2>📍 Adres Bilgilerim</h2>
                <textarea id="profAddr" class="s-input" style="height:150px;margin:20px 0">${currentUser.address || ""}</textarea>
                <button class="btn btn-s" onclick="saveProf('address')">Kaydet</button>`;
    }
    $('dashContent').innerHTML = h;
}

function saveProf(t) {
    if (t === 'address') currentUser.address = $('profAddr').value;
    const i = users.findIndex(u => u.email === currentUser.email);
    users[i] = currentUser;
    localStorage.setItem("tm_users", JSON.stringify(users));
    localStorage.setItem("tm_current_user", JSON.stringify(currentUser));
    showToast("Güncellendi.");
}

function renderFilters() {
    const c = ['All', ...new Set(products.map(p => p.cat))];
    const b = ['All', ...new Set(products.map(p => p.brand))];
    
    $('categorySidebar').innerHTML = c.map(x => 
        `<div onclick="activeCat='${x}';renderFilters();renderProducts()" style="cursor:pointer;padding:8px 0;font-weight:${activeCat === x ? 800 : 400};color:${activeCat === x ? 'var(--s-blue)' : ''}">${x === 'All' ? 'Tüm Kategoriler' : x}</div>`
    ).join('');
    
    $('brandSidebar').innerHTML = b.map(x => 
        `<div onclick="activeBrand='${x}';renderFilters();renderProducts()" style="cursor:pointer;padding:8px 0;font-weight:${activeBrand === x ? 800 : 400};color:${activeBrand === x ? 'var(--s-blue)' : ''}">${x === 'All' ? 'Tüm Markalar' : x}</div>`
    ).join('');
}

function updateCartUI() {
    let s = cart.reduce((a, b) => a + b.price, 0);
    $('subTotal').innerText = s.toLocaleString() + " TL";
    $('taxTotal').innerText = (s * .2).toLocaleString() + " TL";
    $('grandTotal').innerText = (s * 1.2).toLocaleString() + " TL";
    
    $('cartItemsContainer').innerHTML = cart.length ? cart.map((p, i) => `
        <div class="summary-card" style="display:flex;align-items:center;gap:30px;padding:20px">
            <img src="${p.img}" style="width:100px;height:100px;object-fit:contain">
            <div style="flex:1">
                <h4>${p.name}</h4>
                <div style="color:var(--s-blue);font-weight:800">${p.price.toLocaleString()} TL</div>
            </div>
            <button class="btn" style="color:red" onclick="cart.splice(${i},1);updateCartUI();$('cartCount').innerText=cart.length">Sil</button>
        </div>`).join('') : "<div class='summary-card' style='text-align:center;padding:50px'>Boş.</div>";
}

function renderInstallments() {
    let t = cart.reduce((a, b) => a + b.price, 0) * 1.2;
    let h = "";
    [1, 3, 6, 9, 12].forEach(n => {
        h += `<div class="ins-row" onclick="this.parentElement.querySelectorAll('.ins-row').forEach(r=>r.classList.remove('active'));this.classList.add('active')">
                <span>${n === 1 ? 'Tek Çekim' : n + ' Taksit'}</span>
                <b>${(t / n).toLocaleString(undefined, { maximumFractionDigits: 2 })} TL</b>
                </div>`;
    });
    $('installmentList').innerHTML = h;
}

function processPayment() {
    const n = $('cardName').value, no = $('cardNumber').value, c = $('cardCvv').value, a = $('pAddressInput').value;
    if (!n || no.length < 16 || c.length < 3 || a.length < 10) return showToast("Eksik bilgi!");
    
    const id = Math.random().toString(36).substr(2, 6).toUpperCase();
    const gt = $('grandTotal').innerText;
    const o = { id: id, date: new Date().toLocaleDateString(), total: gt };
    
    if (currentUser) {
        currentUser.orders.push(o);
        const i = users.findIndex(u => u.email === currentUser.email);
        users[i] = currentUser;
        localStorage.setItem("tm_users", JSON.stringify(users));
        localStorage.setItem("tm_current_user", JSON.stringify(currentUser));
    }
    
    $('invoiceContent').innerHTML = `
        <div class="summary-card" style="max-width:800px;margin:40px auto;border-top:8px solid var(--s-blue)">
            <div style="display:flex;justify-content:space-between;margin-bottom:40px">
                <div><h2 style="color:var(--s-blue)">TECHMASTER PRO</h2><p>Fatura</p></div>
                <div style="text-align:right"><h3>#${id}</h3><p>${o.date}</p></div>
            </div>
            <div style="margin-bottom:30px"><strong>Adres:</strong><br>${a}</div>
            <table style="width:100%;border-collapse:collapse;margin-bottom:30px">
                <tr style="border-bottom:2px solid var(--border)"><th style="text-align:left;padding:10px">Ürün</th><th style="text-align:right;padding:10px">Fiyat</th></tr>
                ${cart.map(x => `<tr><td style="padding:10px;border-bottom:1px solid var(--border)">${x.name}</td><td style="padding:10px;border-bottom:1px solid var(--border);text-align:right">${x.price.toLocaleString()} TL</td></tr>`).join('')}
            </table>
            <div style="text-align:right"><p>KDV Dahil</p><h1 style="color:var(--s-blue)">${gt}</h1></div>
        </div>`;
    showPage('invoicePage');
    cart = [];
    $('cartCount').innerText = 0;
}

function handleAuth(t) {
    if (t === 'register') {
        users.push({ name: $('regName').value, email: $('regEmail').value, pass: $('regPass').value, address: "", orders: [] });
        localStorage.setItem("tm_users", JSON.stringify(users));
        showToast("Başarılı.");
        toggleAuth('login');
    } else if (t === 'login') {
        const u = users.find(x => x.email === $('loginEmail').value && x.pass === $('loginPass').value);
        if (u) {
            currentUser = u;
            localStorage.setItem("tm_current_user", JSON.stringify(u));
            location.reload();
        } else {
            showToast("Hatalı!");
        }
    }
}

function setSlide(n) {
    const s = document.querySelectorAll('.slide');
    const d = document.querySelectorAll('.dot');
    s[currentSlide].classList.remove('active');
    d[currentSlide].classList.remove('active');
    currentSlide = n;
    s[currentSlide].classList.add('active');
    d[currentSlide].classList.add('active');
}

function toggleAuth(t) {
    $('loginForm').classList.add('hidden');
    $('registerForm').classList.add('hidden');
    $(t + 'Form').classList.remove('hidden');
}

function logout() {
    localStorage.removeItem("tm_current_user");
    location.reload();
}

function resetFilters() {
    activeCat = 'All';
    activeBrand = 'All';
    maxPrice = 150000;
    $('priceRange').value = 150000;
    $('ratingFilter').checked = false;
    renderFilters();
    renderProducts();
}

function updatePriceFilter(v) {
    maxPrice = v;
    $('priceVal').innerText = parseInt(v).toLocaleString() + " TL";
    renderProducts();
}

function handleSearch() {
    showPage('homePage');
    renderProducts($('searchInput').value);
}

function toggleTheme() {
    document.body.setAttribute('data-theme', document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
}

window.onload = () => {
    renderFilters();
    renderProducts();
    const s = document.querySelectorAll('.slide');
    $('sliderDots').innerHTML = Array.from(s).map((_, i) => `<div class="dot ${i === 0 ? 'active' : ''}" onclick="setSlide(${i})"></div>`).join('');
    setInterval(() => {
        if (!$('landingPage').classList.contains('hidden')) setSlide((currentSlide + 1) % s.length);
    }, 6000);
};