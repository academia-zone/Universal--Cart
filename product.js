// PRODUCT PAGE SCRIPT WITH PAKISTAN REVIEWS SYSTEM

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId || !window.universalDB) {
        document.getElementById('product-container').innerHTML = '<div class="container text-center py-5"><h2>Product Not Found</h2><a href="index.html" class="btn btn-primary mt-3">Back to Store</a></div>';
        document.getElementById('details-section').style.display = 'none';
        return;
    }

    const product = window.universalDB.find(p => p.id === productId);
    if (!product) {
        document.getElementById('product-container').innerHTML = '<div class="container text-center py-5"><h2>Product Not Found</h2><a href="index.html" class="btn btn-primary mt-3">Back to Store</a></div>';
        document.getElementById('details-section').style.display = 'none';
        return;
    }

    // Populate Info
    document.getElementById('pd-cat-crumb').innerText = product.category;
    if (document.getElementById('pd-cat-crumb').parentElement) document.getElementById('pd-cat-crumb').parentElement.href = `category.html?cat=${encodeURIComponent(product.category)}`;
    document.getElementById('pd-name-crumb').innerText = product.nameEn;
    document.getElementById('pd-title').innerHTML = `${product.nameEn} <br><small style="color:var(--gray-dark); font-size:16px">${product.nameHi || ''}</small>`;

    // Dynamic price from global DB
    document.getElementById('pd-price').innerText = window.formatPrice(product.price);
    document.getElementById('pd-original-price').innerText = window.formatPrice(product.originalPrice);
    document.getElementById('pd-discount-percent').innerText = `${product.discount}`;

    // Images
    const mainImg = document.getElementById('pd-main-img');
    const thumbContainer = document.getElementById('pd-thumbnails');
    
    if (product.images && product.images.length > 0) {
        mainImg.src = product.images[0];
        thumbContainer.innerHTML = '';
        product.images.forEach((imgSrc, idx) => {
            const thumb = document.createElement('div');
            thumb.className = `thumbnail ${idx === 0 ? 'active' : ''}`;
            thumb.innerHTML = `<img src="${imgSrc}" alt="Thumbnail">`;
            thumb.onclick = () => {
                document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                mainImg.src = imgSrc;
            };
            thumbContainer.appendChild(thumb);
        });
    }

    // Interactive Zoom Effect
    const imgContainer = document.getElementById('pd-main-img-container');
    imgContainer.addEventListener('mousemove', (e) => {
        const rect = imgContainer.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mainImg.style.transformOrigin = `${x}% ${y}%`;
        mainImg.style.transform = 'scale(2)';
    });
    imgContainer.addEventListener('mouseleave', () => {
        mainImg.style.transform = 'scale(1)';
        mainImg.style.transformOrigin = 'center center';
    });

    // Variants (Colors)
    if (product.colors && product.colors.length > 0) {
        document.getElementById('pd-colors-section').style.display = 'block';
        const cCont = document.getElementById('pd-colors');
        product.colors.forEach((col, idx) => {
            const cir = document.createElement('div');
            cir.className = `color-circle ${idx === 0 ? 'active' : ''}`;
            cir.style.backgroundColor = col;
            cir.onclick = () => {
                document.querySelectorAll('.color-circle').forEach(c => c.classList.remove('active'));
                cir.classList.add('active');
            };
            cCont.appendChild(cir);
        });
    }

    // Variants (Sizes)
    if (product.sizes && product.sizes.length > 0) {
        document.getElementById('pd-sizes-section').style.display = 'block';
        const sCont = document.getElementById('pd-sizes');
        product.sizes.forEach((sz, idx) => {
            const sBtn = document.createElement('button');
            sBtn.className = `size-btn ${idx === 0 ? 'active' : ''}`;
            sBtn.innerText = sz;
            sBtn.onclick = () => {
                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                sBtn.classList.add('active');
            };
            sCont.appendChild(sBtn);
        });
    }

    // Seller Info
    document.getElementById('pd-seller').innerText = product.seller;
    document.getElementById('pd-return').innerText = product.returnPolicy;
    document.getElementById('pd-warranty').innerText = product.warranty || 'No Warranty';
    document.getElementById('pd-description').innerText = product.description;

    let specHtml = '';
    for (let key in product.specifications) {
        specHtml += `<tr><td>${key}</td><td>${product.specifications[key]}</td></tr>`;
    }
    document.getElementById('pd-specs-table').innerHTML = specHtml;

    // Actions
    document.getElementById('pd-addToCart').setAttribute('data-id', product.id);
    document.getElementById('pd-addToWishlist').setAttribute('data-id', product.id);

    const wishlist = JSON.parse(localStorage.getItem('universal_wishlist') || '[]');
    if (wishlist.includes(product.id)) {
        const icon = document.getElementById('pd-addToWishlist').querySelector('i');
        icon.className = 'fas fa-heart';
        icon.style.color = '#E74C3C';
    }

    // Recommendations
    const related = window.universalDB.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    const relatedCont = document.getElementById('pd-related');
    if (related.length === 0) relatedCont.innerHTML = '<p>No related products found.</p>';
    else {
        related.forEach(p => {
            relatedCont.innerHTML += `
                <div class="product-card">
                    <img src="${p.images[0]}" class="product-img" style="cursor:pointer" onclick="window.location.href='product.html?id=${p.id}'">
                    <div class="product-info">
                        <h3 class="product-title" style="cursor:pointer" onclick="window.location.href='product.html?id=${p.id}'">${p.nameEn}</h3>
                        <div class="product-price">
                            <span class="current-price">${window.formatPrice(p.price)}</span>
                        </div>
                        <div class="product-btns">
                            <button class="btn btn-outline btn-block add-to-cart-btn" data-id="${p.id}"><i class="fas fa-cart-plus"></i></button>
                        </div>
                    </div>
                </div>`;
        });
    }

    // --- REVIEWS SYSTEM ---
    let reviewsList = JSON.parse(localStorage.getItem('universal_reviews') || '[]').filter(r => r.productId === product.id && r.verified !== 'rejected');
    let currentFilter = 0;

    function renderReviews() {
        // Calculate Breakdown
        let total = reviewsList.length;
        let sum = reviewsList.reduce((acc, r) => acc + r.rating, 0);
        let avg = total > 0 ? (sum / total).toFixed(1) : parseFloat(product.rating || 0).toFixed(1);

        let counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        reviewsList.forEach(r => counts[r.rating]++);

        // Update top summary
        document.getElementById('pd-rating').innerText = avg;
        document.getElementById('avg-rating').innerText = avg;
        document.getElementById('pd-reviews-count').innerText = total > 0 ? total : product.reviews;
        document.getElementById('total-reviews').innerText = total;

        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(avg)) starsHtml += '<i class="fas fa-star"></i>';
            else if (i - avg < 1) starsHtml += '<i class="fas fa-star-half-alt"></i>';
            else starsHtml += '<i class="far fa-star"></i>';
        }
        document.getElementById('avg-stars').innerHTML = starsHtml;

        // Render Bars
        let barsHtml = '';
        for (let i = 5; i >= 1; i--) {
            let pct = total > 0 ? (counts[i] / total) * 100 : 0;
            barsHtml += `
                <div style="display:flex; align-items:center; margin-bottom:5px; font-size:14px;">
                    <span style="width:20px;">${i} <i class="fas fa-star text-warning text-sm"></i></span>
                    <div style="flex:1; margin:0 10px; background:#eee; height:8px; border-radius:4px; overflow:hidden;">
                        <div style="background:var(--accent); height:100%; width:${pct}%;"></div>
                    </div>
                    <span style="width:30px; text-align:right;">${Math.round(pct)}%</span>
                </div>
            `;
        }
        document.getElementById('rating-bars').innerHTML = barsHtml;

        // Render List
        let filtered = currentFilter === 0 ? reviewsList : reviewsList.filter(r => r.rating === currentFilter);
        const cont = document.getElementById('reviews-container');
        if (filtered.length === 0) {
            cont.innerHTML = '<p class="text-muted mt-3">Be the first to review this product!</p>';
            return;
        }

        let listHtml = '';
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(r => {
            let rStars = '';
            for (let i = 1; i <= 5; i++) rStars += (i <= r.rating) ? '<i class="fas fa-star text-warning"></i>' : '<i class="far fa-star text-warning"></i>';

            listHtml += `
                <div class="review-item" style="border-bottom:1px solid #eee; padding:15px 0;">
                    <div class="review-header" style="display:flex; justify-content:space-between; margin-bottom:5px;">
                        <strong><i class="fas fa-user-circle"></i> ${r.userName} 
                            ${r.verified ? '<span class="text-success ml-2" style="font-size:12px; font-weight:normal;"><i class="fas fa-check-circle"></i> Verified Purchase</span>' : ''}
                        </strong>
                        <span class="text-muted text-sm">${r.date}</span>
                    </div>
                    <div class="mb-2">${rStars} <b class="ml-2">${r.title}</b></div>
                    <p style="color:var(--text);">${r.text}</p>
                    <div class="review-actions mt-2">
                        <button class="btn btn-outline btn-sm" onclick="voteHelpful('${r.id}')">👍 Helpful (<span id="help-${r.id}">${r.helpfulCount || 0}</span>)</button>
                        <button class="btn btn-outline btn-sm ml-2">👎</button>
                        <span class="ml-3 text-muted" style="cursor:pointer;" title="Report Review"><i class="fas fa-flag"></i></span>
                    </div>
                </div>
            `;
        });
        cont.innerHTML = listHtml;
    }

    window.filterReviews = function (star) {
        currentFilter = star;
        // Update styling
        document.querySelectorAll('.review-filters button').forEach(b => b.classList.remove('active-filter'));
        event.currentTarget.classList.add('active-filter');
        renderReviews();
    }

    window.voteHelpful = function (reviewId) {
        // Mock helpful vote logic
        let countSpan = document.getElementById(`help-${reviewId}`);
        countSpan.innerText = parseInt(countSpan.innerText) + 1;
        window.showToast('Thanks for your feedback!', 'success');
    }

    renderReviews();

    // Modal Logic
    const rModal = document.getElementById('review-modal');
    window.openReviewModal = () => rModal.style.display = 'flex';
    window.closeReviewModal = () => rModal.style.display = 'none';

    // Star Input Rating Logic
    const starInputContainer = document.getElementById('star-rating-input');
    const rValInput = document.getElementById('review-rating-val');
    starInputContainer.addEventListener('mouseover', (e) => {
        if (e.target.tagName === 'I') {
            const v = parseInt(e.target.getAttribute('data-val'));
            Array.from(starInputContainer.children).forEach(s => {
                const sv = parseInt(s.getAttribute('data-val'));
                s.style.color = (sv <= v) ? '#f1c40f' : '#ddd';
            });
        }
    });
    starInputContainer.addEventListener('mouseleave', () => {
        const selected = parseInt(rValInput.value) || 0;
        Array.from(starInputContainer.children).forEach(s => {
            const sv = parseInt(s.getAttribute('data-val'));
            s.style.color = (sv <= selected) ? '#f1c40f' : '#ddd';
        });
    });
    starInputContainer.addEventListener('click', (e) => {
        if (e.target.tagName === 'I') {
            const v = parseInt(e.target.getAttribute('data-val'));
            rValInput.value = v;
        }
    });

    // Form submission
    document.getElementById('write-review-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const rating = parseInt(rValInput.value);
        if (!rating) return window.showToast('Please provide a star rating', 'error');

        const newReview = {
            id: 'rev-' + Date.now(),
            productId: product.id,
            userName: document.getElementById('review-name').value,
            rating: rating,
            title: document.getElementById('review-title').value,
            text: document.getElementById('review-text').value,
            date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
            verified: document.getElementById('review-verified').checked,
            helpfulCount: 0
        };

        let globReviews = JSON.parse(localStorage.getItem('universal_reviews') || '[]');
        globReviews.push(newReview);
        localStorage.setItem('universal_reviews', JSON.stringify(globReviews));

        // Push local memory and re-render
        reviewsList.push(newReview);
        renderReviews();

        // Check if there is a pending state logic. We'll bypass pending for instant gratification on UI.
        window.showToast('Review submitted successfully!', 'success');
        closeReviewModal();
        e.target.reset();
        rValInput.value = '';
        Array.from(starInputContainer.children).forEach(s => s.style.color = '#ddd');
    });

    // Global Functions
    window.switchTab = function (tabName) {
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.getElementById(`tab-${tabName}`).classList.add('active');
        event.target.classList.add('active');
    };
    window.updateQty = function (change) {
        const input = document.getElementById('qty-input');
        let val = parseInt(input.value) + change;
        if (val < 1) val = 1;
        input.value = val;
    };
    window.checkDelivery = function () {
        const pin = document.getElementById('pin-input').value;
        const status = document.getElementById('pin-status');
        status.style.display = 'block';
        if (pin.length === 5) {
            status.innerText = 'Delivery available in Pakistan! Expect delivery via TCS/Leopards in 3-5 days.';
            status.style.color = '#27AE60';
        } else {
            status.innerText = 'Please enter a valid 5-digit Pakistani Zipcode.';
            status.style.color = '#E74C3C';
        }
    };
});
