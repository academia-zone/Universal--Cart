const fs = require('fs');

const files = [
    'index.html', 'product.html', 'category.html', 'checkout.html',
    'offers.html', 'account.html', 'seller.html', 'support.html',
    'wishlist.html', 'rental.html', 'festival.html', 'blog.html'
];

files.forEach(file => {
    if (!fs.existsSync(file)) return;
    let content = fs.readFileSync(file, 'utf8');

    // Header Logo
    content = content.replace(/<div class="logo">\s*<a href="#">Universal<span>Cart<\/span><\/a>/g, '<div class="logo">\n                <a href="index.html">Universal<span>Cart</span></a>');
    content = content.replace(/<a href="#" style="color: #fff;">Universal<span>Cart<\/span><\/a>/g, '<a href="index.html" style="color: #fff;">Universal<span>Cart</span></a>');

    // Lang nav
    content = content.replace(/<a href="#">English<\/a>/g, '<a href="javascript:void(0)" onclick="window.setLanguage(\'eng\')">English</a>');
    content = content.replace(/<a href="#">हिन्दी \(Hindi\)<\/a>/g, '<a href="javascript:void(0)" onclick="window.setLanguage(\'eng\')">हिन्दी (Hindi)</a>');
    content = content.replace(/<a href="#">اردو \(Urdu\)<\/a>/g, '<a href="javascript:void(0)" onclick="window.setLanguage(\'ur\')">اردو (Urdu)</a>');
    content = content.replace(/<a href="#">Roman Urdu<\/a>/g, '<a href="javascript:void(0)" onclick="window.setLanguage(\'r-ur\')">Roman Urdu</a>');

    // Navigation links
    content = content.replace(/<li><a href="#" class="active">Home<\/a><\/li>/g, '<li><a href="index.html" class="active">Home</a></li>');
    content = content.replace(/<li><a href="#">Home<\/a><\/li>/g, '<li><a href="index.html">Home</a></li>');

    content = content.replace(/<a href="#">Categories <i class="fas fa-chevron-down"/g, '<a href="category.html">Categories <i class="fas fa-chevron-down"');

    // Mega Menu links (all go to category)
    const megaMenuMatch = content.match(/<div class="mega-menu">([\s\S]*?)<\/div>/);
    if (megaMenuMatch) {
        const newD = megaMenuMatch[1].replace(/href="#"/g, 'href="category.html"');
        content = content.replace(/<div class="mega-menu">([\s\S]*?)<\/div>/, `<div class="mega-menu">${newD}</div>`);
    }

    content = content.replace(/<li><a href="#">Deals<\/a><\/li>/g, '<li><a href="offers.html">Deals</a></li>');
    content = content.replace(/<li><a href="#">Sell<\/a><\/li>/g, '<li><a href="seller.html">Sell</a></li>');
    content = content.replace(/<li><a href="#">Contact<\/a><\/li>/g, '<li><a href="support.html">Contact</a></li>');

    // Right Nav Icons
    content = content.replace(/<a href="#" class="nav-icon"><i class="fas fa-heart"><\/i><span class="badge">0<\/span><\/a>/g, '<a href="wishlist.html" class="nav-icon"><i class="fas fa-heart"></i><span class="badge" id="wishlist-badge">0</span></a>');
    content = content.replace(/<a href="#" class="nav-icon"><i class="fas fa-shopping-cart"><\/i><span class="badge">2<\/span><\/a>/g, '<a href="checkout.html" class="nav-icon"><i class="fas fa-shopping-cart"></i><span class="badge" id="cart-badge">2</span></a>');
    content = content.replace(/<a href="#" class="nav-icon"><i class="fas fa-user"><\/i> Account<\/a>/g, '<a href="account.html" class="nav-icon"><i class="fas fa-user"></i> Account</a>');

    content = content.replace(/<a href="#" class="nav-icon"><i class="fas fa-heart"><\/i>/g, '<a href="wishlist.html" class="nav-icon"><i class="fas fa-heart"></i>');
    content = content.replace(/<a href="#" class="nav-icon"><i class="fas fa-shopping-cart"><\/i>/g, '<a href="checkout.html" class="nav-icon"><i class="fas fa-shopping-cart"></i>');


    // Footer Links
    content = content.replace(/<li><a href="#">About Us<\/a><\/li>/g, '<li><a href="support.html#about">About Us</a></li>');
    content = content.replace(/<li><a href="#">Contact Us<\/a><\/li>/g, '<li><a href="support.html">Contact Us</a></li>');
    content = content.replace(/<li><a href="#">Careers<\/a><\/li>/g, '<li><a href="support.html#careers">Careers</a></li>');
    content = content.replace(/<li><a href="#">Blog<\/a><\/li>/g, '<li><a href="blog.html">Blog</a></li>');
    content = content.replace(/<li><a href="#">Sell With Us<\/a><\/li>/g, '<li><a href="seller.html">Sell With Us</a></li>');

    content = content.replace(/<li><a href="#">Help Center<\/a><\/li>/g, '<li><a href="support.html">Help Center</a></li>');
    content = content.replace(/<li><a href="#">Returns & Refunds<\/a><\/li>/g, '<li><a href="support.html">Returns & Refunds</a></li>');
    content = content.replace(/<li><a href="#">Track Order<\/a><\/li>/g, '<li><a href="account.html">Track Order</a></li>');
    content = content.replace(/<li><a href="#">Payment Options<\/a><\/li>/g, '<li><a href="support.html">Payment Options</a></li>');
    content = content.replace(/<li><a href="#">FAQs<\/a><\/li>/g, '<li><a href="support.html">FAQs</a></li>');

    // Index specific Links
    if (file === 'index.html') {
        content = content.replace(/href="#categories"/g, 'href="category.html"');
        content = content.replace(/href="#deals"/g, 'href="offers.html"');
    }

    fs.writeFileSync(file, content, 'utf8');
    console.log('Fixed', file);
});
