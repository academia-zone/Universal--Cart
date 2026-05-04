// ACCOUNT PAGE LOGIC

document.addEventListener('DOMContentLoaded', () => {
    checkUserAuth();
});

function checkUserAuth() {
    const userStr = localStorage.getItem('universal_user');
    const overlay = document.getElementById('auth-overlay');
    const dashboard = document.getElementById('account-dashboard-view');

    if (userStr) {
        // User is logged in
        const user = JSON.parse(userStr);
        if (overlay) overlay.style.display = 'none';
        if (dashboard) dashboard.style.display = 'block';

        // Populate specific fields
        if (document.getElementById('acc-name')) document.getElementById('acc-name').innerText = user.name;
        if (document.getElementById('acc-email')) document.getElementById('acc-email').innerText = user.email;
        if (document.getElementById('acc-avatar')) document.getElementById('acc-avatar').innerText = user.name.charAt(0).toUpperCase();

        if (document.getElementById('prof-email')) document.getElementById('prof-email').value = user.email;

        loadMyReviews(user.name);
    } else {
        // Show login modal
        if (overlay) overlay.style.display = 'flex';
        if (dashboard) dashboard.style.display = 'none';
    }
}

window.loginUser = function () {
    const email = document.getElementById('auth-email').value;
    // Mock user login
    const mockUser = {
        name: email.split('@')[0] || 'User',
        email: email,
        token: 'mock-jwt-token-abc-123'
    };

    localStorage.setItem('universal_user', JSON.stringify(mockUser));
    window.showToast('Login successful!', 'success');
    checkUserAuth();
}

window.logoutUser = function () {
    localStorage.removeItem('universal_user');
    window.showToast('Logged out successfully', 'info');
    checkUserAuth();
}

window.switchAccTab = function (event, tabId) {
    if (event) event.preventDefault();

    // Quick routing for wishlist
    if (tabId === 'wishlist') {
        window.location.href = 'wishlist.html';
        return;
    }

    // Update active nav link
    document.querySelectorAll('.account-nav li a').forEach(a => a.classList.remove('active'));
    if (event) event.currentTarget.classList.add('active');

    // Show correct tab
    document.querySelectorAll('.acc-tab-content').forEach(content => {
        content.style.display = 'none';
    });

    const targetTab = document.getElementById(`acc-tab-${tabId}`);
    if (targetTab) targetTab.style.display = 'block';
}

function loadMyReviews(userName) {
    const cont = document.getElementById('my-reviews-container');
    if (!cont) return;

    let allRev = JSON.parse(localStorage.getItem('universal_reviews') || '[]');
    let myRev = allRev.filter(r => r.userName.toLowerCase() === userName.toLowerCase());

    if (myRev.length === 0) {
        cont.innerHTML = '<div class="text-center text-muted" style="padding:40px 0;"><i class="fas fa-star text-warning" style="font-size:40px;margin-bottom:15px;opacity:0.5"></i><br>You haven\'t reviewed any products yet.</div>';
        return;
    }

    let h = '';
    myRev.forEach(r => {
        let stars = '';
        for (let i = 1; i <= 5; i++) stars += (i <= r.rating) ? '<i class="fas fa-star text-warning"></i>' : '<i class="far fa-star text-warning"></i>';

        // Find product name if available
        let pName = 'Product';
        if (window.universalDB) {
            let p = window.universalDB.find(prod => prod.id === r.productId);
            if (p) pName = p.nameEn;
        }

        h += `
        <div class="review-item mb-3" style="border:1px solid #eee; padding:15px; border-radius:8px;">
            <div style="font-size:12px; color:var(--primary); margin-bottom:5px;">Review for: <a href="product.html?id=${r.productId}" style="color:inherit; font-weight:600;">${pName}</a></div>
            <div class="d-flex justify-content-between mb-2">
                <div>${stars} <strong class="ml-2">${r.title}</strong></div>
                <div class="text-muted text-sm">${r.date}</div>
            </div>
            <p style="margin-bottom:10px;">${r.text}</p>
            <div style="font-size:12px; color:var(--gray-dark);">👍 ${r.helpfulCount || 0} people found this helpful</div>
        </div>
        `;
    });
    cont.innerHTML = h;
}
