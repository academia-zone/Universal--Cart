document.addEventListener('DOMContentLoaded', () => {
    // SECURITY CHECK
    if (!localStorage.getItem('universal_admin_session')) {
        window.location.href = 'login.html';
        return;
    }

    // Logout
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('universal_admin_session');
        window.location.href = 'login.html';
    });

    // State
    let products = JSON.parse(localStorage.getItem('universal_products')) || window.universalDB || [];
    let dynamicPages = JSON.parse(localStorage.getItem('universal_pages')) || [];
    
    // Elements
    const productsGrid = document.getElementById('products-grid');
    const addBtn = document.getElementById('add-product-btn');
    const saveAllBtn = document.getElementById('save-all-btn');
    const searchInput = document.getElementById('search-product');
    
    // Tabs Logic
    document.querySelectorAll('.sidebar nav li').forEach(li => {
        li.addEventListener('click', () => {
            if (li.id === 'logout-btn') return;
            document.querySelectorAll('.sidebar nav li').forEach(l => l.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
            
            li.classList.add('active');
            const tabId = li.getAttribute('data-tab') + '-tab';
            document.getElementById(tabId).classList.add('active');
        });
    });

    // --- PAGE MANAGEMENT ---
    const pagesList = document.getElementById('pages-list');
    const addPageBtn = document.getElementById('add-page-btn');
    const pageModal = document.getElementById('page-modal');
    const closePageModal = document.getElementById('close-page-modal');
    const pageForm = document.getElementById('page-form');

    function renderPages() {
        pagesList.innerHTML = '';
        
        // --- SYSTEM PAGES SECTION ---
        const systemHeader = document.createElement('h4');
        systemHeader.style = 'margin: 20px 0 10px; color: #64748b; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;';
        systemHeader.innerText = 'System Pages';
        pagesList.appendChild(systemHeader);

        const systemPages = [
            { id: 'sys-home', title: 'Home Page', slug: 'index.html', isSystem: true },
            { id: 'sys-checkout', title: 'Checkout Page', slug: 'checkout.html', isSystem: true },
            { id: 'sys-support', title: 'Support / Contact', slug: 'support.html', isSystem: true },
            { id: 'sys-seller', title: 'Seller Dashboard', slug: 'seller.html', isSystem: true },
            { id: 'sys-rental', title: 'Rental Section', slug: 'rental.html', isSystem: true },
            { id: 'sys-offers', title: 'Deals & Offers', slug: 'offers.html', isSystem: true },
            { id: 'sys-festival', title: 'Festival Special', slug: 'festival.html', isSystem: true }
        ];

        systemPages.forEach(page => {
            const div = document.createElement('div');
            div.className = 'page-item system-page';
            div.style = 'display: flex; justify-content: space-between; align-items: center; padding: 12px 15px; border-bottom: 1px solid #e2e8f0; background: #f8fafc;';
            div.innerHTML = `
                <div>
                    <h4 style="margin: 0; font-size: 15px;">${page.title} <span style="font-size: 10px; background: #e2e8f0; padding: 2px 6px; border-radius: 10px; margin-left: 5px;">Static</span></h4>
                    <small style="color: #64748b;">${page.slug}</small>
                </div>
                <div class="page-actions">
                    <button class="btn btn-sm btn-edit-sys-page" data-slug="${page.slug}" data-title="${page.title}"><i class="fas fa-edit"></i> Edit Content</button>
                    <a href="${page.slug}" target="_blank" class="btn btn-sm"><i class="fas fa-external-link-alt"></i></a>
                </div>
            `;
            pagesList.appendChild(div);
        });

        // --- DYNAMIC PAGES SECTION ---
        const dynamicHeader = document.createElement('h4');
        dynamicHeader.style = 'margin: 20px 0 10px; color: #64748b; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;';
        dynamicHeader.innerText = 'Custom Dynamic Pages';
        pagesList.appendChild(dynamicHeader);

        if (dynamicPages.length === 0) {
            const empty = document.createElement('p');
            empty.style = 'color: #64748b; font-size: 14px; text-align: center; padding: 10px;';
            empty.innerText = 'No custom pages created yet.';
            pagesList.appendChild(empty);
        }

        dynamicPages.forEach(page => {
            const div = document.createElement('div');
            div.className = 'page-item';
            div.style = 'display: flex; justify-content: space-between; align-items: center; padding: 15px; border-bottom: 1px solid #e2e8f0;';
            div.innerHTML = `
                <div>
                    <h4 style="margin: 0; font-size: 16px;">${page.title}</h4>
                    <small style="color: #64748b;">/dynamic-page.html?page=${page.slug}</small>
                </div>
                <div class="page-actions">
                    <button class="btn btn-sm btn-edit-page" data-id="${page.id}"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-delete-page" data-id="${page.id}" style="color: #ef4444;"><i class="fas fa-trash"></i></button>
                    <a href="dynamic-page.html?page=${page.slug}" target="_blank" class="btn btn-sm"><i class="fas fa-external-link-alt"></i></a>
                </div>
            `;
            pagesList.appendChild(div);
        });

        // Attach events for system pages
        document.querySelectorAll('.btn-edit-sys-page').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const slug = e.target.closest('button').getAttribute('data-slug');
                const title = e.target.closest('button').getAttribute('data-title');
                openSystemPageEditor(slug, title);
            });
        });

        // Attach events for dynamic pages
        document.querySelectorAll('.btn-edit-page').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.closest('button').getAttribute('data-id');
                const page = dynamicPages.find(p => p.id === id);
                openPageModal(page);
            });
        });
        document.querySelectorAll('.btn-delete-page').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.closest('button').getAttribute('data-id');
                if (confirm('Delete this page?')) {
                    dynamicPages = dynamicPages.filter(p => p.id !== id);
                    savePages();
                    renderPages();
                }
            });
        });
    }

    function openSystemPageEditor(slug, title) {
        // We reuse the site content tab but focus on the slug
        document.querySelectorAll('.sidebar nav li').forEach(l => l.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
        
        document.querySelector('[data-tab="content"]').classList.add('active');
        document.getElementById('content-tab').classList.add('active');
        
        // Update labels to show what we are editing
        document.querySelector('#content-tab h3').innerText = `Editing: ${title}`;
        
        // Load data for this specific slug
        const allContent = JSON.parse(localStorage.getItem('universal_site_content_map')) || {};
        const pageContent = allContent[slug] || {};
        
        heroTitleInput.value = pageContent.heroTitle || '';
        heroDescInput.value = pageContent.heroDesc || '';
        heroImageInput.value = pageContent.heroImage || '';
        heroVideoInput.value = pageContent.heroVideo || '';
        
        // Store the active slug on the save button
        saveContentBtn.setAttribute('data-active-slug', slug);
    }

    function openPageModal(page = null) {
        pageModal.style.display = 'block';
        if (page) {
            document.getElementById('page-modal-title').innerText = 'Edit Page';
            document.getElementById('page-id').value = page.id;
            document.getElementById('page-title').value = page.title;
            document.getElementById('page-slug').value = page.slug;
            document.getElementById('page-template').value = page.template || 'standard';
            document.getElementById('page-hero-title').value = page.heroTitle || '';
            document.getElementById('page-content').value = page.content || '';
        } else {
            document.getElementById('page-modal-title').innerText = 'Add New Page';
            pageForm.reset();
            document.getElementById('page-id').value = '';
        }
    }

    closePageModal.addEventListener('click', () => pageModal.style.display = 'none');

    pageForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('page-id').value || 'page-' + Date.now();
        const pageData = {
            id: id,
            title: document.getElementById('page-title').value,
            slug: document.getElementById('page-slug').value.toLowerCase().replace(/ /g, '-'),
            template: document.getElementById('page-template').value,
            heroTitle: document.getElementById('page-hero-title').value,
            content: document.getElementById('page-content').value
        };

        const idx = dynamicPages.findIndex(p => p.id === id);
        if (idx > -1) dynamicPages[idx] = pageData;
        else dynamicPages.unshift(pageData);

        savePages();
        pageModal.style.display = 'none';
        renderPages();
    });

    function savePages() {
        localStorage.setItem('universal_pages', JSON.stringify(dynamicPages));
        window.dispatchEvent(new Event('storage'));
    }

    addPageBtn.addEventListener('click', () => openPageModal());
    renderPages();

    // --- GLOBAL TOOLS ---
    const findWordInput = document.getElementById('find-word');
    const replaceWordInput = document.getElementById('replace-word');
    const globalReplaceBtn = document.getElementById('global-replace-btn');

    globalReplaceBtn.addEventListener('click', () => {
        const find = findWordInput.value;
        const replace = replaceWordInput.value;
        if (!find) return alert('Enter a word to find.');

        let count = 0;
        const regex = new RegExp(find, 'gi');

        // Replace in products
        products.forEach(p => {
            if (p.nameEn.match(regex)) { p.nameEn = p.nameEn.replace(regex, replace); count++; }
            if (p.descriptionEn && p.descriptionEn.match(regex)) { p.descriptionEn = p.descriptionEn.replace(regex, replace); count++; }
        });

        // Replace in Site Content
        const siteContent = JSON.parse(localStorage.getItem('universal_site_content')) || {};
        if (siteContent.heroTitle && siteContent.heroTitle.match(regex)) { siteContent.heroTitle = siteContent.heroTitle.replace(regex, replace); count++; }
        if (siteContent.heroDesc && siteContent.heroDesc.match(regex)) { siteContent.heroDesc = siteContent.heroDesc.replace(regex, replace); count++; }
        
        localStorage.setItem('universal_site_content', JSON.stringify(siteContent));
        saveToLocalStorage();
        renderProducts();
        alert(`Successfully replaced ${count} occurrences!`);
    });

    // --- EXPORT TOOLS ---
    const exportDataBtn = document.getElementById('export-data-btn');
    const exportJsonBtn = document.getElementById('export-json-btn');

    function downloadFile(content, fileName, contentType) {
        const a = document.createElement("a");
        const file = new Blob([content], { type: contentType });
        a.href = URL.createObjectURL(file);
        a.download = fileName;
        a.click();
    }

    exportDataBtn.addEventListener('click', () => {
        const dataJsContent = `// UNIVERSALCART EXPORTED DATA\nconst products = ${JSON.stringify(products, null, 4)};\n\nconst universalPages = ${JSON.stringify(dynamicPages, null, 4)};\n\nconst siteContent = ${localStorage.getItem('universal_site_content')};\n\nwindow.universalDB = products;`;
        downloadFile(dataJsContent, 'data.js', 'text/javascript');
    });

    exportJsonBtn.addEventListener('click', () => {
        const fullData = {
            products,
            pages: dynamicPages,
            content: JSON.parse(localStorage.getItem('universal_site_content')),
            theme: JSON.parse(localStorage.getItem('universal_theme_colors'))
        };
        downloadFile(JSON.stringify(fullData, null, 4), 'universal_cart_backup.json', 'application/json');
    });


    // --- EXISTING SITE CONTENT LOGIC ---
    const heroTitleInput = document.getElementById('hero-title');
    const heroDescInput = document.getElementById('hero-desc');
    const heroImageInput = document.getElementById('hero-image');
    const heroVideoInput = document.getElementById('hero-video');
    const saveContentBtn = document.getElementById('save-content-btn');

    const siteContent = JSON.parse(localStorage.getItem('universal_site_content')) || {
        heroTitle: 'Apka swagat hai UniversalCart mein',
        heroDesc: 'Jo chahiye, woh milega - Sab kuch ek hi jagah',
        heroImage: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1920&q=80',
        heroVideo: ''
    };
    heroTitleInput.value = siteContent.heroTitle;
    heroDescInput.value = siteContent.heroDesc;
    heroImageInput.value = siteContent.heroImage || '';
    heroVideoInput.value = siteContent.heroVideo || '';

    saveContentBtn.addEventListener('click', () => {
        const slug = saveContentBtn.getAttribute('data-active-slug') || 'index.html';
        const newContent = {
            heroTitle: heroTitleInput.value,
            heroDesc: heroDescInput.value,
            heroImage: heroImageInput.value,
            heroVideo: heroVideoInput.value
        };

        const allContent = JSON.parse(localStorage.getItem('universal_site_content_map')) || {};
        allContent[slug] = newContent;
        
        localStorage.setItem('universal_site_content_map', JSON.stringify(allContent));
        
        // For backwards compatibility with homepage
        if (slug === 'index.html') {
            localStorage.setItem('universal_site_content', JSON.stringify(newContent));
        }

        alert(`Content for ${slug} updated!`);
        window.dispatchEvent(new Event('storage'));
    });

    // --- PRODUCT CRUD ---
    function renderProducts(filter = '') {
        productsGrid.innerHTML = '';
        
        // Filter products
        let filtered = products.filter(p => 
            p.nameEn.toLowerCase().includes(filter.toLowerCase()) || 
            p.id.toLowerCase().includes(filter.toLowerCase()) ||
            p.category.toLowerCase().includes(filter.toLowerCase())
        );

        // Group by category
        const groups = {};
        filtered.forEach(p => {
            if (!groups[p.category]) groups[p.category] = [];
            groups[p.category].push(p);
        });

        // Render each group
        Object.keys(groups).sort().forEach(category => {
            // Add Category Header
            const header = document.createElement('div');
            header.className = 'category-header';
            header.style = 'grid-column: 1 / -1; margin-top: 20px; margin-bottom: 10px; border-bottom: 2px solid var(--primary); padding-bottom: 5px; color: var(--primary); font-weight: 700; font-size: 1.2rem; display: flex; align-items: center; gap: 10px;';
            header.innerHTML = `<i class="fas fa-layer-group"></i> ${category}`;
            productsGrid.appendChild(header);

            groups[category].forEach((prod) => {
                const div = document.createElement('div');
                div.className = 'product-card';
                div.innerHTML = `
                    <img src="${prod.images && prod.images[0] ? prod.images[0] : 'https://via.placeholder.com/150'}" alt="${prod.nameEn}">
                    <div class="product-details">
                        <h3>${prod.nameEn}</h3>
                        <p>${prod.category}</p>
                        <div class="product-price">Rs. ${prod.price}</div>
                        <div class="card-actions">
                            <button class="btn-edit" data-id="${prod.id}"><i class="fas fa-edit"></i> Edit</button>
                            <button class="btn-delete" data-id="${prod.id}"><i class="fas fa-trash"></i> Delete</button>
                        </div>
                    </div>
                `;
                productsGrid.appendChild(div);
            });
        });

        if (filtered.length === 0) {
            productsGrid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 50px; color: #64748b;">No products found matching your search.</div>';
        }

        document.querySelectorAll('.btn-edit').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.closest('button').getAttribute('data-id');
                openModal(products.find(p => p.id === id));
            });
        });
        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.closest('button').getAttribute('data-id');
                deleteProduct(id);
            });
        });
    }

    const modal = document.getElementById('product-modal');
    const closeBtn = document.querySelector('.close-btn');
    const form = document.getElementById('product-form');

    function openModal(prod = null) {
        modal.style.display = 'block';
        if (prod) {
            document.getElementById('modal-title').innerText = 'Edit Product';
            document.getElementById('prod-id').value = prod.id;
            document.getElementById('prod-name').value = prod.nameEn;
            document.getElementById('prod-category').value = prod.category;
            document.getElementById('prod-price').value = prod.price;
            document.getElementById('prod-original-price').value = prod.originalPrice || '';
            document.getElementById('prod-description').value = prod.descriptionEn || '';
            document.getElementById('prod-images').value = prod.images.join('\n');
            document.getElementById('prod-stock').value = prod.stock || 10;
            document.getElementById('prod-brand').value = prod.brand || '';
        } else {
            document.getElementById('modal-title').innerText = 'Add Product';
            form.reset();
            document.getElementById('prod-id').value = '';
        }
    }

    closeBtn.addEventListener('click', () => modal.style.display = 'none');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('prod-id').value || 'prod-' + Date.now();
        const imagesText = document.getElementById('prod-images').value;
        const imagesArray = imagesText.split('\n').map(url => url.trim()).filter(url => url !== '');

        const productData = {
            id: id,
            nameEn: document.getElementById('prod-name').value,
            nameUr: document.getElementById('prod-name').value, 
            category: document.getElementById('prod-category').value,
            price: parseFloat(document.getElementById('prod-price').value),
            originalPrice: parseFloat(document.getElementById('prod-original-price').value) || null,
            descriptionEn: document.getElementById('prod-description').value,
            descriptionUr: document.getElementById('prod-description').value,
            images: imagesArray.length > 0 ? imagesArray : ['https://via.placeholder.com/300'],
            stock: parseInt(document.getElementById('prod-stock').value) || 10,
            brand: document.getElementById('prod-brand').value,
            rating: 4.5,
            reviews: 0
        };

        const index = products.findIndex(p => p.id === id);
        if (index > -1) products[index] = productData;
        else products.unshift(productData);

        saveToLocalStorage();
        modal.style.display = 'none';
        renderProducts();
    });

    function deleteProduct(id) {
        if(confirm('Are you sure you want to delete this product?')) {
            products = products.filter(p => p.id !== id);
            saveToLocalStorage();
            renderProducts(searchInput.value);
        }
    }

    function saveToLocalStorage() {
        localStorage.setItem('universal_products', JSON.stringify(products));
        window.dispatchEvent(new Event('storage'));
    }

    addBtn.addEventListener('click', () => openModal());
    saveAllBtn.addEventListener('click', () => {
        saveToLocalStorage();
        savePages();
        alert('All changes saved and synced to website!');
    });
    
    searchInput.addEventListener('input', (e) => renderProducts(e.target.value));

    // Theme Colors
    const primaryColorInput = document.getElementById('primary-color');
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    const savedTheme = JSON.parse(localStorage.getItem('universal_theme_colors')) || { primary: '#FF6B35' };
    primaryColorInput.value = savedTheme.primary;

    saveSettingsBtn.addEventListener('click', () => {
        const themeColors = { primary: primaryColorInput.value };
        localStorage.setItem('universal_theme_colors', JSON.stringify(themeColors));
        alert('Theme settings applied!');
    });

    // Initial load
    renderProducts();
});
