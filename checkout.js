// CHECKOUT PAGE LOGIC

let currentStep = 1;
let subtotal = 0;
let discount = 0;
let delivery = 0;
let cartItems = [];

document.addEventListener('DOMContentLoaded', () => {
    cartItems = JSON.parse(localStorage.getItem('universal_cart') || '[]');
    renderStep();
});

function calculateTotals() {
    subtotal = 0;
    let totalQty = 0;

    cartItems.forEach(item => {
        const product = window.universalDB.find(p => p.id === item.id);
        if (product) {
            subtotal += product.price * item.qty;
            totalQty += item.qty;
        }
    });

    delivery = (subtotal > 0 && subtotal < 2500) ? 150 : 0;
    const finalTotal = subtotal + delivery - discount;

    document.getElementById('summary-qty').innerText = totalQty;
    document.getElementById('summary-subtotal').innerText = window.formatPrice(subtotal).replace('Rs. ', '');

    if (delivery === 0 && subtotal > 0) {
        document.getElementById('summary-delivery').innerText = 'Free';
        document.getElementById('summary-delivery').style.color = '#27AE60';
    } else {
        document.getElementById('summary-delivery').innerText = window.formatPrice(delivery);
        document.getElementById('summary-delivery').style.color = 'inherit';
    }

    if (discount > 0) {
        document.getElementById('discount-row').style.display = 'flex';
        document.getElementById('summary-discount').innerText = window.formatPrice(discount).replace('Rs. ', '');
    }

    document.getElementById('summary-total').innerText = window.formatPrice(finalTotal).replace('Rs. ', '');
}

function renderStep() {
    const mainArea = document.getElementById('checkout-main-area');
    const nextBtn = document.getElementById('checkout-next-btn');
    const couponArea = document.getElementById('coupon-area');

    // Update Indicators
    document.querySelectorAll('.step-item').forEach((el, idx) => {
        el.classList.remove('active', 'completed');
        if (idx + 1 < currentStep) el.classList.add('completed');
        if (idx + 1 === currentStep) el.classList.add('active');
    });

    if (currentStep === 1) {
        // STEP 1: CART REVIEW
        couponArea.style.display = 'flex';
        nextBtn.innerHTML = 'Proceed to Delivery <i class="fas fa-arrow-right"></i>';

        if (cartItems.length === 0) {
            mainArea.innerHTML = `
                <div class="text-center py-5">
                    <i class="fas fa-shopping-cart mb-3" style="font-size: 50px; color: var(--gray-light);"></i>
                    <h3>Your Cart is Empty</h3>
                    <p class="mb-4">Looks like you haven't added anything to your cart yet.</p>
                    <button class="btn btn-primary" onclick="window.location.href='index.html'">Start Shopping</button>
                </div>
            `;
            nextBtn.style.display = 'none';
            calculateTotals();
            return;
        }

        let cartHTML = `<table class="cart-table mb-4">
            <thead>
                <tr>
                    <th data-translate="Product">Product</th>
                    <th data-translate="Price">Price</th>
                    <th data-translate="Quantity">Quantity</th>
                    <th data-translate="Total">Total</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>`;

        cartItems.forEach((item, index) => {
            const product = window.universalDB.find(p => p.id === item.id);
            if (!product) return;

            cartHTML += `
                <tr>
                    <td>
                        <div class="cart-item-info">
                            <img src="${product.images[0]}" class="cart-item-img" onclick="window.location.href='product.html?id=${product.id}'">
                            <div>
                                <div class="cart-item-title" onclick="window.location.href='product.html?id=${product.id}'">${product.nameEn}</div>
                                <div style="font-size: 14px; color: var(--gray-dark);">Seller: ${product.seller}</div>
                            </div>
                        </div>
                    </td>
                    <td>${window.formatPrice(product.price)}</td>
                    <td>
                        <div class="qty-selector" style="height: 35px; width: 100px;">
                            <button class="qty-btn" style="width: 30px;" onclick="updateCartQty(${index}, -1)">-</button>
                            <input type="number" class="qty-input" style="width: 40px; font-size:14px;" value="${item.qty}" readonly>
                            <button class="qty-btn" style="width: 30px;" onclick="updateCartQty(${index}, 1)">+</button>
                        </div>
                    </td>
                    <td style="font-weight: 600;">${window.formatPrice(product.price * item.qty)}</td>
                    <td>
                        <button class="remove-btn" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></button>
                    </td>
                </tr>
            `;
        });

        cartHTML += `</tbody></table>`;
        mainArea.innerHTML = cartHTML;
        calculateTotals();
    }
    else if (currentStep === 2) {
        // STEP 2: DELIVERY ADDRESS
        couponArea.style.display = 'none';
        nextBtn.innerHTML = 'Proceed to Payment <i class="fas fa-arrow-right"></i>';

        mainArea.innerHTML = `
            <div class="form-card">
                <h3 class="mb-4">Delivery Address</h3>
                <form id="address-form" onsubmit="event.preventDefault(); nextStep();">
                    <div class="form-row">
                        <div class="form-group">
                            <label>Full Name *</label>
                            <input type="text" id="dl-name" required placeholder="Ali Mohammad">
                        </div>
                        <div class="form-group">
                            <label>Mobile Number *</label>
                            <input type="tel" id="dl-mobile" required placeholder="03XXXXXXXXX" pattern="[0-9]{11}">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group" style="flex: 2;">
                            <label>Address (House No, Building, Street) *</label>
                            <textarea rows="3" id="dl-addr" required></textarea>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>City *</label>
                            <select id="dl-city" required class="form-control" style="width:100%; padding:10px;">
                                <option value="">Select City</option>
                                <option>Karachi</option>
                                <option>Lahore</option>
                                <option>Islamabad</option>
                                <option>Rawalpindi</option>
                                <option>Faisalabad</option>
                                <option>Multan</option>
                                <option>Gujranwala</option>
                                <option>Peshawar</option>
                                <option>Quetta</option>
                                <option>Sialkot</option>
                                <option>Hyderabad</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Province *</label>
                            <select id="dl-state" required class="form-control" style="width:100%; padding:10px;">
                                <option value="">Select Province</option>
                                <option>Sindh</option>
                                <option>Punjab</option>
                                <option>KPK</option>
                                <option>Balochistan</option>
                                <option>Federal Capital</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <button type="submit" style="display:none" id="hidden-submit-addr"></button>
                    </div>
                </form>
            </div>
        `;
    }
    else if (currentStep === 3) {
        // STEP 3: PAYMENT
        nextBtn.innerHTML = 'Place Order <i class="fas fa-check"></i>';

        mainArea.innerHTML = `
            <div class="form-card">
                <h3 class="mb-4">Payment Options</h3>
                
                <!-- EasyPaisa -->
                <div class="payment-option">
                    <div class="payment-header" onclick="togglePayment('easypaisa')">
                        <input type="radio" name="payment_method" value="easypaisa" checked>
                        <span><i class="fas fa-mobile-alt" style="color:#27AE60"></i> EasyPaisa</span>
                    </div>
                    <div class="payment-body" id="pay-easypaisa" style="display: block;">
                        <input type="text" class="form-control mb-3" placeholder="Enter EasyPaisa Mobile Account Number (03XXXXXXXXX)" pattern="[0-9]{11}" style="width: 100%; padding: 10px; border: 1px solid var(--gray-light); border-radius: 4px;">
                        <p class="text-sm text-muted">A payment request will be sent to your EasyPaisa app. Please approve it to confirm your order.</p>
                    </div>
                </div>

                <!-- JazzCash -->
                <div class="payment-option">
                    <div class="payment-header" onclick="togglePayment('jazzcash')">
                        <input type="radio" name="payment_method" value="jazzcash">
                        <span><i class="fas fa-mobile" style="color:#E74C3C"></i> JazzCash</span>
                    </div>
                    <div class="payment-body" id="pay-jazzcash">
                        <input type="text" placeholder="Enter JazzCash Mobile Number (03XXXXXXXXX)" class="form-control mb-3" style="width: 100%; padding: 10px; border: 1px solid var(--gray-light); border-radius: 4px;">
                        <input type="text" placeholder="Last 6 Digits of CNIC" class="form-control mb-3" style="width: 100%; padding: 10px; border: 1px solid var(--gray-light); border-radius: 4px;">
                    </div>
                </div>

                <!-- Credit/Debit Card -->
                <div class="payment-option">
                    <div class="payment-header" onclick="togglePayment('cc')">
                        <input type="radio" name="payment_method" value="card">
                        <span><i class="far fa-credit-card"></i> Credit / Debit Card (Visa/MC)</span>
                    </div>
                    <div class="payment-body" id="pay-cc">
                        <input type="text" class="form-control mb-3" placeholder="Card Number" style="width: 100%; padding: 10px; border: 1px solid var(--gray-light); border-radius: 4px;">
                        <div style="display: flex; gap: 15px;">
                            <input type="text" placeholder="MM/YY" style="flex: 1; padding: 10px; border: 1px solid var(--gray-light); border-radius: 4px;">
                            <input type="password" placeholder="CVV" style="flex: 1; padding: 10px; border: 1px solid var(--gray-light); border-radius: 4px;">
                        </div>
                    </div>
                </div>

                <!-- Bank Transfer -->
                <div class="payment-option">
                    <div class="payment-header" onclick="togglePayment('bank')">
                        <input type="radio" name="payment_method" value="bank">
                        <span><i class="fas fa-university"></i> Direct Bank Transfer</span>
                    </div>
                    <div class="payment-body" id="pay-bank">
                        <div style="background:#f8f9fa; padding:15px; border-radius:5px; margin-bottom:15px;">
                            <strong>Bank:</strong> HBL (Habib Bank Limited)<br>
                            <strong>Account Title:</strong> UniversalCart Pvt Ltd<br>
                            <strong>Account No/IBAN:</strong> PK36 HABB 0123 4567 8901 23<br>
                        </div>
                        <input type="text" class="form-control" placeholder="Sender Account Title / Transaction Reference" style="width: 100%; padding: 10px; border: 1px solid var(--gray-light); border-radius: 4px;">
                    </div>
                </div>

                <!-- COD -->
                <div class="payment-option">
                    <div class="payment-header" onclick="togglePayment('cod')">
                        <input type="radio" name="payment_method" value="cod">
                        <span><i class="far fa-money-bill-alt"></i> Cash on Delivery (COD)</span>
                    </div>
                    <div class="payment-body" id="pay-cod">
                        <p style="color: var(--gray-dark);">Jab product milay, tab paise dein. (Extra charges of Rs. 150 may apply below Rs. 2,500)</p>
                    </div>
                </div>

            </div>
        `;
    }
    else if (currentStep === 4) {
        // STEP 4: SUCCESS
        document.querySelector('.checkout-steps').style.display = 'none';
        document.querySelector('.checkout-summary').style.display = 'none';
        document.getElementById('checkout-main-area').style.gridColumn = '1 / -1';

        const orderId = '#UC' + new Date().getFullYear() + Math.floor(1000 + Math.random() * 9000);

        mainArea.innerHTML = `
            <div class="form-card success-msg">
                <i class="fas fa-check-circle success-icon"></i>
                <h2 data-translate="Order Placed Successfully!">Order Placed Successfully!</h2>
                <div class="order-number">Order ID: ${orderId}</div>
                <p class="mb-4" style="color: var(--gray-dark);">Thank you for shopping with UniversalCart Pakistan. We have sent an order confirmation to your email and mobile.</p>
                <div style="display: flex; justify-content: center; gap: 15px;">
                    <button class="btn btn-outline" onclick="window.location.href='account.html'">Track Order</button>
                    <button class="btn btn-primary" onclick="window.location.href='index.html'">Continue Shopping</button>
                </div>
            </div>
        `;

        // Clear Cart
        localStorage.setItem('universal_cart', JSON.stringify([]));
        window.updateCounters();
    }

    // Refresh translation if currentLang is set
    const lang = localStorage.getItem('selectedLang');
    if (lang && window.applyTranslation) window.applyTranslation(lang);
}

window.nextStep = function () {
    if (currentStep === 1) {
        if (cartItems.length === 0) return;
        currentStep++;
        renderStep();
    }
    else if (currentStep === 2) {
        // Validate form
        const form = document.getElementById('address-form');
        if (!form.checkValidity()) {
            document.getElementById('hidden-submit-addr').click(); // Trigger native validation
            return;
        }
        currentStep++;
        renderStep();
    }
    else if (currentStep === 3) {
        // Place Order
        currentStep++;
        renderStep();
    }
}

window.updateCartQty = function (index, change) {
    cartItems[index].qty += change;
    if (cartItems[index].qty <= 0) {
        cartItems.splice(index, 1);
    }
    localStorage.setItem('universal_cart', JSON.stringify(cartItems));
    window.updateCounters();
    renderStep();
}

window.removeFromCart = function (index) {
    cartItems.splice(index, 1);
    localStorage.setItem('universal_cart', JSON.stringify(cartItems));
    window.showToast('Item removed from cart');
    window.updateCounters();
    renderStep();
}

window.applyCoupon = function () {
    const code = document.getElementById('coupon-code').value.trim().toUpperCase();
    if (code === 'SAVE10') {
        discount = Math.floor(subtotal * 0.10);
        window.showToast('Coupon applied successfully!', 'success');
        calculateTotals();
    } else {
        window.showToast('Invalid coupon code', 'error');
    }
}

window.togglePayment = function (id) {
    document.querySelectorAll('.payment-body').forEach(el => el.style.display = 'none');
    document.getElementById(`pay-${id}`).style.display = 'block';

    document.querySelectorAll('input[name="payment_method"]').forEach(r => r.checked = false);
    const methodMap = { cc: 'card', easypaisa: 'easypaisa', jazzcash: 'jazzcash', bank: 'bank', cod: 'cod' };
    const radio = document.querySelector(`input[value="${methodMap[id]}"]`);
    if (radio) radio.checked = true;
}
