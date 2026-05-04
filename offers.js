// OFFERS & DEALS LOGIC

document.addEventListener('DOMContentLoaded', () => {
    // Start Mega Timer
    startTimer();

    // Load Flash Deals
    loadFlashDeals();
});

function startTimer() {
    let days = 2, hours = 15, mins = 30, secs = 45;

    setInterval(() => {
        secs--;
        if (secs < 0) { secs = 59; mins--; }
        if (mins < 0) { mins = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }

        document.getElementById('t-days').innerText = days.toString().padStart(2, '0');
        document.getElementById('t-hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('t-mins').innerText = mins.toString().padStart(2, '0');
        document.getElementById('t-secs').innerText = secs.toString().padStart(2, '0');
    }, 1000);
}

window.switchOfferTab = function (tabId, btn) {
    // Update active state
    document.querySelectorAll('.offer-tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Show content
    document.querySelectorAll('.offer-tab-content').forEach(content => {
        content.style.display = 'none';
    });
    document.getElementById(`tab-${tabId}`).style.display = 'block';
}

function loadFlashDeals() {
    const grid = document.getElementById('flash-grid');
    // Get products with highest discounts (> 30%)
    const highDiscount = window.universalDB.filter(p => p.discount >= 30).slice(0, 8);

    let html = '';
    highDiscount.forEach(p => {
        html += `
            <div class="product-card">
                <div class="discount-badge">${p.discount}% OFF</div>
                <img src="${p.images[0]}" alt="${p.nameEn}" class="product-img" style="cursor:pointer" onclick="window.location.href='product.html?id=${p.id}'">
                <div class="product-info">
                    <h3 class="product-title" style="cursor:pointer" onclick="window.location.href='product.html?id=${p.id}'">${p.nameEn}</h3>
                    <div class="product-price">
                        <span class="current-price">${window.formatPrice(p.price)}</span>
                        <span class="old-price">${window.formatPrice(p.originalPrice)}</span>
                    </div>
                    <div class="progress-bar-container" style="margin-top:15px; margin-bottom:5px;">
                        <div style="font-size:12px; display:flex; justify-content:space-between; margin-bottom:5px; color:var(--gray-dark);">
                            <span>Sold: ${Math.floor(Math.random() * 80) + 20}%</span>
                            <span>Hurry!</span>
                        </div>
                        <div style="height:6px; background:var(--gray-light); border-radius:3px; overflow:hidden;">
                            <div style="height:100%; width:${Math.floor(Math.random() * 80) + 20}%; background:var(--primary);"></div>
                        </div>
                    </div>
                    <div class="product-btns mt-3">
                        <button class="btn btn-outline btn-block add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
}

window.copyCoupon = function (code) {
    navigator.clipboard.writeText(code).then(() => {
        window.showToast(`Coupon ${code} copied!`, 'success');
    });
}
