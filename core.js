// GLOBAL SCRIPT FOR STATE MANAGEMENT, UI & PAKISTAN EDITION FEATURES

// Translation Dictionaries
const dictUrdu = {
    // Nav & Common
    "Home": "صفحہ اول",
    "Categories": "اقسام",
    "Education & Books": "تعلیم و کتب",
    "Fashion & Lifestyle": "فیشن",
    "Electronics & Gadgets": "الیکٹرانکس",
    "Home & Kitchen": "گھر و باورچی خانہ",
    "Beauty & Care": "خوبصورتی",
    "Health & Medical": "صحت",
    "Special & Seasonal": "خصوصی",
    "Deals": "ڈیلز",
    "Sell": "بیچیں",
    "Contact": "رابطہ کریں",
    "Cart": "کارٹ",
    "Account": "اکاؤنٹ",
    "Search": "تلاش کریں",
    "Add to Cart": "کارٹ میں شامل کریں",
    "Buy Now": "ابھی خریدیں",
    "Wishlist": "پسندیدہ",
    "Price": "قیمت",
    "Discount": "رعایت",
    "Delivery": "ڈلیوری",
    "Free Delivery": "مفت ڈلیوری",
    "Cash on Delivery": "نقد ادائیگی",
    "Order": "آرڈر",
    "Track Order": "آرڈر ٹریک کریں",
    "Return": "واپسی",
    "Quantity": "تعداد",
    "Total": "کل",
    "Checkout": "چیک آؤٹ",
    "Login": "لاگ ان",
    "Sign Up": "سائن اپ",
    "Profile": "پروفائل",
    "Logout": "لاگ آؤٹ",
    // Reviews
    "Write a Review": "ریویو لکھیں",
    "Customer Reviews": "کسٹمر ریویوز",
    "Rating": "درجہ بندی",
    "5 stars": "پانچ ستارے",
    "4 stars": "چار ستارے",
    "Verified Purchase": "تصدیق شدہ خریداری",
    "Helpful": "مفید",
    "Not Helpful": "غیر مفید",
    "Report": "رپورٹ کریں",
    "Photos": "تصاویر",
    "Submit Review": "ریویو جمع کروائیں",
    "Your Name": "آپ کا نام",
    "Review Title": "ریویو کا عنوان",
    "Write your review": "اپنا ریویو لکھیں",
    "Upload Photos": "تصاویر اپ لوڈ کریں",
    "Thank you for review": "ریویو کا شکریہ",
    "Pending Approval": "زیر التواء منظوری",
    "Approved": "منظور شدہ",
    // Customer Service
    "Customer Service": "کسٹمر سروس",
    "Help Center": "مدد کا مرکز",
    "Returns & Refunds": "واپسی اور رقم واپسی",
    "Payment Options": "ادائیگی کے طریقے",
    "FAQs": "اکثر پوچھے گئے سوالات",
    "Live Chat": "لائیو چیٹ",
    "Contact Us": "رابطہ کریں",
    "Call Support": "کال سپورٹ",
    "Email Support": "ای میل سپورٹ",
    "WhatsApp": "واٹس ایپ",
    "Order ID": "آرڈر آئی ڈی",
    "Tracking Number": "ٹریکنگ نمبر",
    "Delivery Address": "ڈلیوری ایڈریس",
    "Refund Status": "رقم واپسی کی حالت",
    "Return Request": "واپسی کی درخواست",
    "Submit": "جمع کروائیں",
    "Cancel": "منسوخ کریں",
    "Confirm": "تصدیق کریں",
    // Context sentences
    "Apka swagat hai UniversalCart mein": "یونیورسل کارٹ میں آپ کا استقبال ہے",
    "Jo chahiye, woh milega - Sab kuch ek hi jagah": "جو چاہیے، وہ ملے گا - سب کچھ ایک ہی جگہ",
    "Kya dhundh rahe hain? Search for products...": "کیا ڈھونڈ رہے ہیں؟ مصنوعات تلاش کریں...",
    "Shop Abhi": "ابھی خریداری کریں",
    "Deals Dekhein": "ڈیلز دیکھیں",
    "Aaj Ke Khas Deals ⚡": "آج کی خاص ڈیلز ⚡",
    "Deal khatam hone mein:": "ڈیل ختم ہونے میں:",
    "Aapke Liye Recommendations": "آپ کے لیے سفارشات",
    "Aapke City Mein Trending 🔥": "آپ کے شہر میں مقبول 🔥",
    "Customers Ke Favorites ⭐": "خریدداروں کی پسند ⭐",
    "Desi Cheezein, Dil Se 🇮🇳": "دیسی چیزیں، دل سے 🇵🇰", // Adjusted to PK
    "Festival Special Collection ✨": "تہوار کی خصوصی کولیکشن ✨"
};

const dictRomanUrdu = {
    // Nav & Common
    "Home": "Home",
    "Categories": "Aqsaam",
    "Education & Books": "Taleem o Kutub",
    "Fashion & Lifestyle": "Fashion",
    "Electronics & Gadgets": "Electronics",
    "Home & Kitchen": "Ghar o Bawarchi Khana",
    "Beauty & Care": "Khubsurti",
    "Health & Medical": "Sehat",
    "Special & Seasonal": "Khasoos",
    "Deals": "Deals",
    "Sell": "Bechein",
    "Contact": "Rabta Karein",
    "Cart": "Cart",
    "Account": "Account",
    "Search": "Talash Karein",
    "Add to Cart": "Cart mein shamil karein",
    "Buy Now": "Abhi khareedein",
    "Wishlist": "Pasandeeda",
    "Price": "Qeemat",
    "Discount": "Riyaayat",
    "Delivery": "Delivery",
    "Free Delivery": "Muft Delivery",
    "Cash on Delivery": "Naqad Adaigi",
    "Order": "Order",
    "Track Order": "Order track karein",
    "Return": "Wapsi",
    "Quantity": "Tadaad",
    "Total": "Kal",
    "Checkout": "Checkout",
    "Login": "Login",
    "Sign Up": "Sign Up",
    "Profile": "Profile",
    "Logout": "Logout",
    // Reviews
    "Write a Review": "Review likhein",
    "Customer Reviews": "Customer reviews",
    "Rating": "Rating",
    "Verified Purchase": "Tasdeeq shuda khareedari",
    "Helpful": "Mufeed",
    "Not Helpful": "Ghair mufeed",
    "Submit Review": "Review jama karwain",
    "Thank you for review": "Review ka shukria",
};

window.formatPrice = (amount) => {
    return 'Rs. ' + parseInt(amount).toLocaleString('en-PK');
};

document.addEventListener('DOMContentLoaded', () => {

    // 1. Theme Toggle & Sticky Nav
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    if (themeToggleBtn) {
        const icon = themeToggleBtn.querySelector('i');
        if (localStorage.getItem('universal_theme') === 'dark') {
            body.setAttribute('data-theme', 'dark');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }

        themeToggleBtn.addEventListener('click', () => {
            if (body.getAttribute('data-theme') === 'dark') {
                body.removeAttribute('data-theme');
                localStorage.setItem('universal_theme', 'light');
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            } else {
                body.setAttribute('data-theme', 'dark');
                localStorage.setItem('universal_theme', 'dark');
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
        });
    }

    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');

    if (navbar) {
        const stickyPoint = navbar.offsetTop;
        window.addEventListener('scroll', () => {
            if (window.scrollY > stickyPoint + 100) navbar.classList.add('sticky');
            else navbar.classList.remove('sticky');

            if (backToTop) {
                if (window.scrollY > 300) backToTop.classList.add('show');
                else backToTop.classList.remove('show');
            }
        });
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 2. Setup Scrolling Marquee Strip
    const marqueeHTML = `
        <div class="top-marquee">
            <div class="marquee-content">
                <span>Welcome to UniversalCart! ⚡ Use Code FEST26 for 15% OFF! ⚡ Free Delivery on orders above Rs. 499 ⚡ Desi Cheezein, Dil Se 🇵🇰 ⚡ Premium D2C Experience ⚡</span>
                <span>Welcome to UniversalCart! ⚡ Use Code FEST26 for 15% OFF! ⚡ Free Delivery on orders above Rs. 499 ⚡ Desi Cheezein, Dil Se 🇵🇰 ⚡ Premium D2C Experience ⚡</span>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('afterbegin', marqueeHTML);

    // 3. Global State Updaters
    window.updateCounters = function () {
        const cartBadge = document.getElementById('cart-badge');
        const wishBadge = document.getElementById('wishlist-badge');
        const cart = JSON.parse(localStorage.getItem('universal_cart') || '[]');
        const wishlist = JSON.parse(localStorage.getItem('universal_wishlist') || '[]');

        let cartTotalItems = 0;
        cart.forEach(item => cartTotalItems += item.qty);
        if (cartBadge) cartBadge.innerText = cartTotalItems;
        if (wishBadge) wishBadge.innerText = wishlist.length;
    }
    window.updateCounters();

    // 4. Cart Logic
    document.body.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart-btn')) {
            e.preventDefault();
            const btn = e.target.closest('.add-to-cart-btn');
            const productId = btn.getAttribute('data-id');
            if (!productId) return;
            const qtyInput = document.getElementById('qty-input');
            const qty = qtyInput ? parseInt(qtyInput.value) : 1;

            let cart = JSON.parse(localStorage.getItem('universal_cart') || '[]');
            const existing = cart.find(i => i.id === productId);
            if (existing) existing.qty += qty;
            else cart.push({ id: productId, qty: qty });

            localStorage.setItem('universal_cart', JSON.stringify(cart));
            window.updateCounters();
            window.showToast('Product cart mein add ho gaya!', 'success');
        }

        if (e.target.closest('.add-to-wishlist-btn')) {
            e.preventDefault();
            const btn = e.target.closest('.add-to-wishlist-btn');
            const productId = btn.getAttribute('data-id');
            const icon = btn.querySelector('i');
            if (!productId) return;

            let wishlist = JSON.parse(localStorage.getItem('universal_wishlist') || '[]');
            const index = wishlist.indexOf(productId);

            if (index > -1) {
                wishlist.splice(index, 1);
                icon.className = 'far fa-heart';
            } else {
                wishlist.push(productId);
                icon.className = 'fas fa-heart';
                icon.style.color = '#E74C3C';
            }
            localStorage.setItem('universal_wishlist', JSON.stringify(wishlist));
            window.updateCounters();
        }
    });

    // 5. Toast Notification
    window.showToast = function (message, type = 'success') {
        const toastContainer = document.getElementById('toast-container') || document.createElement('div');
        if (!toastContainer.id) {
            toastContainer.id = 'toast-container';
            toastContainer.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:10px;';
            document.body.appendChild(toastContainer);
        }

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.style.cssText = `background-color:${type === 'success' ? '#27AE60' : '#E74C3C'};color:#fff;padding:12px 24px;border-radius:25px;box-shadow:0 4px 12px rgba(0,0,0,0.15);animation:slideUpFade 0.3s forwards;`;
        toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i> ${message}`;
        toastContainer.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    // 6. Search Functionality
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('search-input');
            if (input && input.value.trim() !== '') {
                window.location.href = `category.html?search=${encodeURIComponent(input.value.trim())}`;
            }
        });
    }

    // 7. REAL-TIME SYNC & THEME MANAGEMENT
    function applyThemeColors(colors) {
        if (!colors) return;
        const root = document.documentElement;
        if (colors.primary) root.style.setProperty('--primary', colors.primary);
        if (colors.secondary) root.style.setProperty('--secondary', colors.secondary);
        if (colors.bg) root.style.setProperty('--background', colors.bg);
        if (colors.text) root.style.setProperty('--text', colors.text);
    }

    function applySiteContent() {
        // Get current page filename
        let path = window.location.pathname;
        let page = path.split("/").pop() || 'index.html';
        
        const allContent = JSON.parse(localStorage.getItem('universal_site_content_map')) || {};
        const content = allContent[page] || (page === 'index.html' ? JSON.parse(localStorage.getItem('universal_site_content')) : null);
        
        if (!content) return;

        const h1 = document.querySelector('.hero h1');
        const p = document.querySelector('.hero p');
        const heroVid = document.getElementById('hero-bg-video');
        const heroOverlay = document.querySelector('.hero-overlay');
        const heroImg = document.querySelector('.hero-bg-img') || document.querySelector('.hero img');
        
        if (h1 && content.heroTitle) h1.innerText = content.heroTitle;
        if (p && content.heroDesc) p.innerText = content.heroDesc;
        
        if (content.heroVideo && heroVid) {
            heroVid.style.display = 'block';
            if (heroImg) heroImg.style.display = 'none';
            heroVid.muted = true;
            heroVid.autoplay = true;
            heroVid.loop = true;
            if (heroVid.src !== content.heroVideo) {
                heroVid.src = content.heroVideo;
                heroVid.load();
            }
            heroVid.play().catch(err => console.warn("Video play failed:", err));
        } else if (content.heroImage) {
            if (heroVid) heroVid.style.display = 'none';
            if (heroImg) {
                heroImg.src = content.heroImage;
                heroImg.style.display = 'block';
            }
        }
    }

    window.addEventListener('storage', (e) => {
        if (e.key === 'universal_products') {
            window.universalDB = JSON.parse(e.newValue);
            if (window.renderHomeProducts) window.renderHomeProducts();
            if (window.renderCategoryProducts) window.renderCategoryProducts();
        }
        if (e.key === 'universal_theme_colors') {
            applyThemeColors(JSON.parse(e.newValue));
        }
        if (e.key === 'universal_site_content') {
            applySiteContent(JSON.parse(e.newValue));
        }
    });

    // Initial load
    const savedColors = JSON.parse(localStorage.getItem('universal_theme_colors'));
    applyThemeColors(savedColors);

    const savedContent = JSON.parse(localStorage.getItem('universal_site_content'));
    applySiteContent(savedContent);

});
