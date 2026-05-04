// SELLER PORTAL LOGIC

document.addEventListener('DOMContentLoaded', () => {
    // Check if seller is already logged in
    const isSeller = localStorage.getItem('universal_seller_auth');
    if (isSeller) {
        document.getElementById('view-login').style.display = 'none';
        document.getElementById('view-dashboard').style.display = 'flex';
    } else {
        document.getElementById('view-login').style.display = 'block';
        document.getElementById('view-dashboard').style.display = 'none';
    }
});

function loginSeller() {
    localStorage.setItem('universal_seller_auth', 'true');
    window.showToast('Seller registration successful!', 'success');

    // Switch views
    document.getElementById('view-login').style.display = 'none';
    document.getElementById('view-dashboard').style.display = 'flex';
}

function logoutSeller() {
    localStorage.removeItem('universal_seller_auth');
    window.showToast('Logged out successfully', 'info');

    // Switch views
    document.getElementById('view-dashboard').style.display = 'none';
    document.getElementById('view-login').style.display = 'block';
}

function switchSellerTab(event, tabId) {
    if (event) event.preventDefault();

    // Update active nav link
    document.querySelectorAll('.sidebar-nav li a').forEach(a => a.classList.remove('active'));
    if (event) event.currentTarget.classList.add('active');

    // Show correct tab
    document.querySelectorAll('.seller-tab-content').forEach(content => {
        content.style.display = 'none';
    });
    document.getElementById(`tab-${tabId}`).style.display = 'block';
}

function simulateAddProduct() {
    // Show success message and reset form
    window.showToast('Product submitted for approval!', 'success');
    document.querySelector('#add-product-form-container form').reset();

    // Switch back to dashboard to simulate completion
    switchSellerTab(null, 'dash');
    document.querySelector('.sidebar-nav li a').classList.add('active'); // reselect dash
}
