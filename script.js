document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle (Dark Mode)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggleBtn.querySelector('i');

    themeToggleBtn.addEventListener('click', () => {
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            body.setAttribute('data-theme', 'dark');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    });

    // 2. Sticky Navbar & Back to Top
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    const stickyPoint = navbar.offsetTop;

    window.addEventListener('scroll', () => {
        if (window.scrollY > stickyPoint + 100) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 3. Countdown Timer for Deals
    const timerElement = document.getElementById('timer');
    if (timerElement) {
        let timeInSeconds = 2 * 3600 + 15 * 60 + 30; // 02:15:30

        const updateTimer = () => {
            if (timeInSeconds <= 0) return;
            timeInSeconds--;

            const h = Math.floor(timeInSeconds / 3600);
            const m = Math.floor((timeInSeconds % 3600) / 60);
            const s = timeInSeconds % 60;

            timerElement.innerText =
                `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        };

        setInterval(updateTimer, 1000);
    }

    // 4. Dynamic Product Rendering
    function createProductCard(prod) {
        const discount = prod.discount || (prod.originalPrice ? Math.round((1 - prod.price / prod.originalPrice) * 100) : 0);
        return `
            <div class="product-card">
                ${discount > 0 ? `<div class="product-badge">${discount}% OFF</div>` : ''}
                <div class="product-actions">
                    <div class="action-btn add-to-wishlist-btn" data-id="${prod.id}" title="Add to Wishlist"><i class="far fa-heart"></i></div>
                    <div class="action-btn" title="Quick View"><i class="fas fa-eye"></i></div>
                </div>
                <a href="product.html?id=${prod.id}">
                    <img src="${prod.images[0]}" alt="${prod.nameEn}" class="product-img">
                </a>
                <div class="product-info">
                    <div class="product-rating">
                        ${Array(5).fill().map((_, i) => `<i class="${i < Math.floor(prod.rating || 5) ? 'fas' : 'far'} fa-star"></i>`).join('')}
                        <span>(${prod.reviews || 0})</span>
                    </div>
                    <a href="product.html?id=${prod.id}" style="color: inherit;">
                        <h3 class="product-title">${prod.nameEn}</h3>
                    </a>
                    <div class="product-price">
                        <span class="current-price">${window.formatPrice(prod.price)}</span>
                        ${prod.originalPrice && prod.originalPrice > prod.price ? `<span class="old-price">${window.formatPrice(prod.originalPrice)}</span>` : ''}
                    </div>
                    <div class="product-btns">
                        <button class="btn btn-outline btn-block add-to-cart-btn" data-id="${prod.id}"><i class="fas fa-cart-plus"></i></button>
                        <button class="btn btn-primary btn-block">Buy Now</button>
                    </div>
                </div>
            </div>
        `;
    }

    function renderHomeProducts() {
        const products = window.universalDB || [];
        
        // Deals: First 4
        const dealsGrid = document.getElementById('deals-product-grid');
        if (dealsGrid) dealsGrid.innerHTML = products.slice(0, 4).map(p => createProductCard(p)).join('');

        // Recommendations: Next 4
        const recoGrid = document.getElementById('recommendations-product-grid');
        if (recoGrid) recoGrid.innerHTML = products.slice(4, 8).map(p => createProductCard(p)).join('');

        // Trending: Next 4
        const trendGrid = document.getElementById('trending-product-grid');
        if (trendGrid) trendGrid.innerHTML = products.slice(8, 12).map(p => createProductCard(p)).join('');

        // Favorites: Best rated or last 4
        const favGrid = document.getElementById('favorites-product-grid');
        if (favGrid) favGrid.innerHTML = products.slice(12, 16).map(p => createProductCard(p)).join('');
    }

    renderHomeProducts();
});
