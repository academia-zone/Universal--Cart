// CATEGORY & SEARCH PAGE LOGIC

let currentProducts = [];
let allBrands = new Set();

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('cat');
    const qParam = urlParams.get('q');

    // Initial Filter
    if (qParam) {
        document.getElementById('cat-page-title').innerText = `Search Results`;
        document.getElementById('cat-page-desc').innerText = `Searched for: "${qParam}"`;
        document.getElementById('search-query-display').innerText = `for "${qParam}"`;

        const query = qParam.toLowerCase();
        currentProducts = window.universalDB.filter(p =>
            p.nameEn.toLowerCase().includes(query) ||
            p.nameHi.includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query)
        );
    } else if (catParam) {
        document.getElementById('cat-page-title').innerText = catParam;

        if (catParam === 'All') {
            currentProducts = [...window.universalDB];
        } else {
            currentProducts = window.universalDB.filter(p => p.category === catParam);
        }
    } else {
        currentProducts = [...window.universalDB];
    }

    // Generate Brands Filter
    const brandsContainer = document.getElementById('filter-brands');
    currentProducts.forEach(p => allBrands.add(p.brand));

    Array.from(allBrands).sort().forEach(brand => {
        const label = document.createElement('label');
        label.innerHTML = `<input type="checkbox" class="brand-filter" value="${brand}" onchange="applyFilters()"> ${brand}`;
        brandsContainer.appendChild(label);
    });

    // Render
    applyFilters();
});

window.updatePriceFilter = function (val) {
    document.getElementById('price-max-input').value = val;
    applyFilters();
}

window.applyFilters = function () {
    let filtered = [...currentProducts];

    // 1. Price
    const maxPrice = parseInt(document.getElementById('price-slider').value);
    filtered = filtered.filter(p => p.price <= maxPrice);

    // 2. Brands
    const checkedBrands = Array.from(document.querySelectorAll('.brand-filter:checked')).map(cb => cb.value);
    if (checkedBrands.length > 0) {
        filtered = filtered.filter(p => checkedBrands.includes(p.brand));
    }

    // 3. Ratings
    const ratingObj = document.querySelector('input[name="rating-filter"]:checked');
    if (ratingObj) {
        const minRating = parseFloat(ratingObj.value);
        filtered = filtered.filter(p => p.rating >= minRating);
    }

    // 4. Sort
    const sortVal = document.getElementById('sort-dropdown').value;
    if (sortVal === 'low') filtered.sort((a, b) => a.price - b.price);
    else if (sortVal === 'high') filtered.sort((a, b) => b.price - a.price);
    else if (sortVal === 'new') filtered.sort((a, b) => b.id.localeCompare(a.id));
    else if (sortVal === 'pop') filtered.sort((a, b) => b.reviews - a.reviews);

    renderGrid(filtered);
}

window.resetFilters = function () {
    document.getElementById('price-slider').value = 150000;
    document.getElementById('price-max-input').value = 150000;
    document.querySelectorAll('.brand-filter').forEach(cb => cb.checked = false);
    document.querySelector('input[name="rating-filter"][value="0"]').checked = true;
    document.getElementById('sort-dropdown').value = 'pop';
    applyFilters();
}

function renderGrid(products) {
    const grid = document.getElementById('cat-product-grid');
    document.getElementById('results-count').innerText = products.length;

    if (products.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 40px;"><i class="fas fa-search" style="font-size:40px; color:var(--gray-light); margin-bottom:15px;"></i><h3>No Products Found</h3><p>Try adjusting your search or filters.</p></div>';
        return;
    }

    grid.innerHTML = '';

    let html = '';
    products.forEach(p => {
        html += `
            <div class="product-card">
                <img src="${p.images[0]}" alt="${p.nameEn}" class="product-img" style="cursor:pointer" onclick="window.location.href='product.html?id=${p.id}'">
                <div class="product-info">
                    <div class="product-rating"><i class="fas fa-star"></i> <span>(${p.rating})</span></div>
                    <h3 class="product-title" style="cursor:pointer" onclick="window.location.href='product.html?id=${p.id}'">${p.nameEn}</h3>
                    <div class="product-price">
                        <span class="current-price">${window.formatPrice(p.price)}</span>
                        <span class="old-price">${window.formatPrice(p.originalPrice)}</span>
                    </div>
                    <div class="product-btns">
                        <button class="btn btn-outline btn-block add-to-cart-btn" data-id="${p.id}"><i class="fas fa-cart-plus"></i> Add</button>
                    </div>
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
}

window.swapView = function (viewType, btn) {
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const grid = document.getElementById('cat-product-grid');
    if (viewType === 'list') {
        grid.classList.add('list-view');
    } else {
        grid.classList.remove('list-view');
    }
}
