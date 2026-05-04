// MOCK DATABASE FOR UNIVERSALCART - PAKISTAN EDITION

const products = [
    // 0. Homepage Featured
    {
        id: 'fash-shoes',
        category: 'Fashion & Lifestyle',
        subcategory: 'Footwear',
        nameEn: 'Premium Running Shoes (Red/Black)',
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 3999, price: 1999, discount: 50, stock: 100, rating: 4.8, reviews: 1245,
        description: 'Lightweight premium running shoes for everyday jogging and sports.',
        specifications: { 'Material': 'Mesh', 'Sole': 'Rubber', 'Type': 'Sports' },
        seller: 'Shoe Planet', returnPolicy: '15 days', brand: 'RunMax', sizes: ['8', '9', '10']
    },
    {
        id: 'elec-smartwatch',
        category: 'Electronics & Gadgets',
        subcategory: 'Wearables',
        nameEn: 'Fitness Smartwatch with Heart Rate Monitor',
        images: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 2142, price: 1499, discount: 30, stock: 45, rating: 4.5, reviews: 890,
        description: 'Track your steps, heart rate, and notifications on this sleek fitness smartwatch.',
        specifications: { 'Screen': '1.4 inch LCD', 'Battery': '7 Days', 'Waterproof': 'IP67' },
        seller: 'TechStore PK', returnPolicy: '7 days', brand: 'FitPro'
    },
    {
        id: 'elec-earbuds',
        category: 'Electronics & Gadgets',
        subcategory: 'Audio',
        nameEn: 'Pro Wireless Earbuds Extra Bass',
        images: ['https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 1999, price: 1199, discount: 40, stock: 200, rating: 4.5, reviews: 3421,
        description: 'True wireless earbuds with touch controls and extra bass.',
        specifications: { 'Bluetooth': '5.1', 'Playtime': '20 hours with case' },
        seller: 'Audio Plus', returnPolicy: '7 days', brand: 'SoundBuds'
    },
    {
        id: 'elec-laptop',
        category: 'Electronics & Gadgets',
        subcategory: 'Laptops',
        nameEn: 'Pro Creator Laptop 16GB RAM',
        images: ['https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 85000, price: 65990, discount: 22, stock: 15, rating: 5.0, reviews: 12,
        description: 'High performance laptop for creators. Comes with 16GB RAM and fast SSD.',
        specifications: { 'Processor': 'Core i7 11th Gen', 'RAM': '16GB', 'Storage': '512GB SSD' },
        seller: 'TechStore PK', returnPolicy: '15 days', warranty: '1 Year', brand: 'Dell'
    },
    {
        id: 'elec-smartphone',
        category: 'Electronics & Gadgets',
        subcategory: 'Mobiles',
        nameEn: 'Ultra Smartphone 5G',
        images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 35000, price: 29999, discount: 14, stock: 50, rating: 4.8, reviews: 456,
        description: 'Next Gen 5G smartphone with an ultra-clear camera and fast processor.',
        specifications: { 'Display': '6.5 inch OLED', 'RAM': '8GB', 'Camera': '48MP' },
        seller: 'Mobile City', returnPolicy: '7 days', warranty: '1 Year', brand: 'Xiaomi'
    },
    {
        id: 'elec-camera',
        category: 'Electronics & Gadgets',
        subcategory: 'Cameras',
        nameEn: 'Professional DSLR Camera',
        images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 160000, price: 145000, discount: 9, stock: 5, rating: 4.9, reviews: 32,
        description: 'Capture stunning photos and 4K videos with this professional-grade DSLR.',
        specifications: { 'Sensor': '24.2 MP CMOS', 'Video': '4K UHD' },
        seller: 'Camera World', returnPolicy: '15 days', warranty: '1 Year official', brand: 'Canon'
    },
    {
        id: 'elec-headphones-nc',
        category: 'Electronics & Gadgets',
        subcategory: 'Audio',
        nameEn: 'Noise Cancelling Headphones',
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 6500, price: 4500, discount: 30, stock: 25, rating: 4.7, reviews: 89,
        description: 'Over-ear headphones with active noise cancellation technology.',
        specifications: { 'ANC': 'Yes', 'Battery Life': '25 hours' },
        seller: 'Audio Plus', returnPolicy: '7 days', warranty: '6 Months', brand: 'Sony'
    },
    {
        id: 'beau-perfume',
        category: 'Beauty & Personal Care',
        subcategory: 'Fragrances',
        nameEn: 'Luxury Oud Perfume 100ml',
        images: ['https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 1500, price: 899, discount: 40, stock: 200, rating: 4.6, reviews: 231,
        description: 'Long-lasting signature oud fragrance for formal wear.',
        specifications: { 'Volume': '100ml', 'Type': 'Eau De Parfum' },
        seller: 'Fragrance Shop', returnPolicy: 'Non-returnable', brand: 'Local'
    },
    {
        id: 'beau-serum',
        category: 'Beauty & Personal Care',
        subcategory: 'Skin Care',
        nameEn: 'Organic Face Serum Vit C',
        images: ['https://images.unsplash.com/photo-1512496015851-a1cbfc38deee?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 800, price: 450, discount: 43, stock: 150, rating: 4.8, reviews: 104,
        description: 'Vitamin C face serum for glowing and clear skin. 100% natural ingredients.',
        specifications: { 'Skin Type': 'All', 'Volume': '30ml' },
        seller: 'Nature Beauty', returnPolicy: 'Non-returnable', brand: 'Organic'
    },
    {
        id: 'fash-men-bag',
        category: 'Fashion & Lifestyle',
        subcategory: 'Accessories',
        nameEn: 'Leather Office Bag for Men',
        images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 2500, price: 1599, discount: 36, stock: 30, rating: 4.5, reviews: 56,
        description: 'Premium faux leather briefcase bag suitable for office use.',
        specifications: { 'Material': 'Vegan Leather', 'Size': '14 inch laptop compatible' },
        seller: 'Bags & Co', returnPolicy: '15 days', brand: 'Local'
    },
    {
        id: 'beau-lipstick',
        category: 'Beauty & Personal Care',
        subcategory: 'Makeup',
        nameEn: 'Matte Lipstick Set of 3',
        images: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80'],
        originalPrice: 900, price: 499, discount: 44, stock: 450, rating: 4.2, reviews: 67,
        description: 'Set of 3 long-lasting matte lipsticks in daily wear shades.',
        specifications: { 'Finish': 'Matte', 'Shades': 'Red, Pink, Nude' },
        seller: 'Beauty Hub', returnPolicy: 'Non-returnable', brand: 'Medora'
    },

    // 1. Education & Books
    {
        id: 'book-ptb-10',
        category: 'Education & Books',
        subcategory: 'School Supplies',
        nameEn: 'PTB Books Set Class 10',
        images: [
            'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 1899,
        price: 1299,
        discount: 32,
        stock: 50,
        rating: 4.8,
        reviews: 2150,
        description: 'Official PTB textbook set for Class 10 Matric students. Latest edition with updated syllabus and clear explanations of concepts.',
        specifications: {
            'Language': 'English/Urdu',
            'Publisher': 'Punjab Textbook Board',
            'Edition': '2026',
            'Items': '8 Books'
        },
        seller: 'UniversalEducation Bookstore',
        returnPolicy: '7 days',
        warranty: 'No Warranty',
        brand: 'PTB'
    },
    {
        id: 'book-quran',
        category: 'Education & Books',
        subcategory: 'Islamic Books',
        nameEn: 'Quran with Urdu Translation',
        images: [
            'https://images.unsplash.com/photo-1609599006353-e629aaab31ce?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1579621970222-1dcd1b3bc29c?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 1800,
        price: 1299,
        discount: 28,
        stock: 300,
        rating: 4.9,
        reviews: 5000,
        description: 'Holy Quran with easy-to-understand Urdu translation. Premium paper quality and hardbound cover.',
        specifications: {
            'Language': 'Arabic & Urdu',
            'Cover': 'Hardbound Premium',
            'Pages': '1200'
        },
        seller: 'Islamic Book Centre',
        returnPolicy: '7 days',
        warranty: 'No Warranty',
        brand: 'Taj Company'
    },
    // 2. Fashion
    {
        id: 'fash-wom-stitched',
        category: 'Fashion & Lifestyle',
        subcategory: "Women's Wear",
        nameEn: "Women's Stitched Suit",
        images: [
            'https://images.unsplash.com/photo-1610189013233-0c4e09f53805?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1610189013083-d021c60a221f?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 6999,
        price: 3999,
        discount: 43,
        stock: 25,
        rating: 4.8,
        reviews: 126,
        description: 'Premium embroidered lawn stitched suit, perfect for summer gathering and events. Comes with a beautifully printed chiffon dupatta.',
        specifications: {
            'Fabric': 'Lawn',
            'Pattern': 'Embroidered',
            'Dupatta': 'Chiffon',
            'Fit': 'Regular Fit'
        },
        seller: 'Khaadi Authorized',
        returnPolicy: '15 days',
        warranty: 'No Warranty',
        colors: ['#FF0000', '#008000', '#FFD700'],
        sizes: ['S', 'M', 'L', 'XL'],
        brand: 'Khaadi'
    },
    {
        id: 'fash-men-kameez',
        category: 'Fashion & Lifestyle',
        subcategory: "Men's Wear",
        nameEn: "Men's Shalwar Kameez (Ready Made)",
        images: [
            'https://images.unsplash.com/photo-1596455607563-ad6193f76b19?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1596455607319-f5ce8c8c5c7b?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 3500,
        price: 2499,
        discount: 28,
        stock: 40,
        rating: 4.7,
        reviews: 98,
        description: 'Wash & wear fabric Shalwar Kameez. Highly stitched and comfortable for daily and casual wear.',
        specifications: {
            'Fabric': 'Wash & Wear',
            'Occasion': 'Casual/Festive',
            'Collar': 'Ban Collar'
        },
        seller: 'J. Authorized',
        returnPolicy: '15 days',
        warranty: 'No Warranty',
        colors: ['#000000', '#FFFFFF', '#000080'],
        sizes: ['S', 'M', 'L', 'XL'],
        brand: 'Junaid Jamshed'
    },
    {
        id: 'fash-chappal',
        category: 'Fashion & Lifestyle',
        subcategory: "Footwear",
        nameEn: "Original Peshawari Chappal",
        images: [
            'https://images.unsplash.com/photo-1601633519894-3ee1e6c3dcba?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 1999,
        price: 1299,
        discount: 35,
        stock: 60,
        rating: 4.6,
        reviews: 215,
        description: 'Handcrafted pure leather Peshawari Chappal with a durable tire sole for ultimate comfort and longevity.',
        specifications: {
            'Material': 'Pure Leather',
            'Sole': 'Tire Sole',
            'Stitching': 'Handstitched'
        },
        seller: 'Charsadda Leathers',
        returnPolicy: '15 days',
        warranty: '6 Months',
        sizes: ['7', '8', '9', '10', '11'],
        brand: 'Charsadda'
    },

    // 3. Electronics
    {
        id: 'elec-mob-a32',
        category: 'Electronics & Gadgets',
        subcategory: 'Mobiles',
        nameEn: 'Samsung Galaxy A32',
        images: [
            'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 54999,
        price: 42999,
        discount: 22,
        stock: 12,
        rating: 4.5,
        reviews: 128,
        description: 'Awesome screen, really smooth scrolling. 64MP Multi-lens Camera system to capture every moment clearly.',
        specifications: {
            'Screen': '6.4 inch Super AMOLED',
            'RAM/Storage': '6GB / 128GB',
            'Battery': '5000 mAh',
            'Camera': '64MP + 8MP + 5MP / 20MP Front'
        },
        seller: 'Samsung Pakistan',
        returnPolicy: '7 days replacement',
        warranty: '1 Year Official Warranty',
        brand: 'Samsung'
    },
    {
        id: 'elec-headphones',
        category: 'Electronics & Gadgets',
        subcategory: 'Audio',
        nameEn: 'Audio Headphones Extra Bass',
        images: [
            'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 4999,
        price: 2799,
        discount: 44,
        stock: 150,
        rating: 4.2,
        reviews: 560,
        description: 'Wireless Bluetooth headphones with extra bass, 30 hours of battery life, and fast charging.',
        specifications: {
            'Type': 'Over Ear',
            'Connectivity': 'Bluetooth 5.0',
            'Battery': '30 Hours'
        },
        seller: 'TechStore PK',
        returnPolicy: '7 days',
        warranty: '6 Months',
        brand: 'Sony'
    },

    // 4. Home & Kitchen
    {
        id: 'home-kadhai',
        category: 'Home & Kitchen',
        subcategory: 'Cookware',
        nameEn: 'Non-stick Kadhai Set (3 Pieces)',
        images: [
            'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 3999,
        price: 2299,
        discount: 42,
        stock: 45,
        rating: 4.6,
        reviews: 312,
        description: 'Teflon coated non-stick cookware set including Kadhai, Tawa, and Fry Pan. Requires less oil and easy to wash.',
        specifications: {
            'Material': 'Non-stick Aluminum',
            'Items': '3 Pieces including Glass Lid'
        },
        seller: 'Kitchen Needs',
        returnPolicy: '7 days',
        warranty: '1 Year',
        brand: 'Sonex'
    },
    {
        id: 'home-truckart',
        category: 'Home & Kitchen',
        subcategory: 'Home Decor',
        nameEn: 'Truck Art Home Decor Welcome Sign',
        images: [
            'https://images.unsplash.com/photo-1582285125301-4470bcfe652f?auto=format&fit=crop&w=800&q=80' // Placeholder
        ],
        originalPrice: 1500,
        price: 899,
        discount: 40,
        stock: 20,
        rating: 4.9,
        reviews: 89,
        description: 'Hand-painted beautiful Pakistani truck art wall decor. Ideal for giving an ethnic touch to your living room.',
        specifications: {
            'Material': 'Wood and Chamakpatti',
            'Art Type': 'Hand-painted Truck Art',
            'Size': '12x12 inches'
        },
        seller: 'Cultural Crafts',
        returnPolicy: '15 days',
        brand: 'Local Crafts'
    },

    // 5. Beauty
    {
        id: 'beau-makeup-set',
        category: 'Beauty & Personal Care',
        subcategory: 'Makeup',
        nameEn: 'Makeup Gift Set Essentials',
        images: [
            'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 2499,
        price: 1499,
        discount: 40,
        stock: 80,
        rating: 4.5,
        reviews: 420,
        description: 'Complete makeup essentials gift set including foundation, lipsticks, and an eyeshadow palette.',
        specifications: {
            'Skin Type': 'All Skin Types',
            'Includes': '5 Items'
        },
        seller: 'Beauty Hub',
        returnPolicy: 'Non-returnable',
        brand: 'Medora'
    },

    // 6. Health
    {
        id: 'heal-first-aid',
        category: 'Health & Medical',
        subcategory: 'First Aid',
        nameEn: 'Complete First Aid Kit Box',
        images: [
            'https://images.unsplash.com/photo-1603398938378-e54e49ae8a25?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 899,
        price: 499,
        discount: 44,
        stock: 200,
        rating: 4.7,
        reviews: 150,
        description: 'Essential items for emergency care at home or travel. Includes Pyodine, bandages, pain relief spray, and cotton.',
        specifications: {
            'Items Count': '24 Pieces',
            'Usage': 'Home / Travel / Car'
        },
        seller: 'Sehat Pharmacy',
        returnPolicy: 'Non-returnable',
        brand: 'FirstAid Plus'
    },

    // 7. Special
    {
        id: 'spec-eid-hamper',
        category: 'Special & Seasonal',
        subcategory: 'Festival Special',
        nameEn: 'Eid Gift Hamper (Premium Dry Fruits)',
        images: [
            'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 6499,
        price: 3999,
        discount: 38,
        stock: 100,
        rating: 4.8,
        reviews: 310,
        description: 'Beautifully packed Eid gift tray containing 1KG premium mixed dry fruits and chocolates.',
        specifications: {
            'Contents': 'Almonds, Cashews, Pistachios, Dates, Chocolates',
            'Weight': '1.5 KG Total'
        },
        seller: 'Ajwa Sweets',
        returnPolicy: 'Non-returnable',
        brand: 'Ajwa'
    },
    {
        id: 'spec-dates',
        category: 'Special & Seasonal',
        subcategory: 'Ramazan Special',
        nameEn: 'Premium Irani Dates (500g Box)',
        images: [
            'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80'
        ],
        originalPrice: 800,
        price: 499,
        discount: 37,
        stock: 500,
        rating: 4.9,
        reviews: 845,
        description: 'Soft, sweet, and pure Irani Dates, perfect for Iftar during Ramazan.',
        specifications: {
            'Weight': '500g',
            'Type': 'Irani Mazafati'
        },
        seller: 'Khajoor Wala',
        returnPolicy: 'Non-returnable',
        brand: 'DryFruits PK'
    }
];

// Sample Reviews Dataset for the above products
const sampleReviews = [
    {
        productId: 'elec-mob-a32',
        id: 'rev-1',
        userName: 'Ayesha K.',
        rating: 5,
        title: "Bohot hi umda mobile hai",
        text: "Maine ye mobile apne bhai ke liye liya tha. Camera bohat acha hai, battery bhi 2 din chalti hai. Delivery bhi time par aa gayi. Bohat khush hun.",
        date: "15 March 2026",
        verified: true,
        helpfulCount: 45
    },
    {
        productId: 'fash-wom-stitched',
        id: 'rev-2',
        userName: 'Fatima Z.',
        rating: 4,
        title: "Quality achi hai lekin size thoda chota",
        text: "Fabric bohat soft hai, design bhi umda hai. Lekin size thoda chota hai, isliye ek star kam diya. Exchange policy use kiya to bohat acha response mila.",
        date: "10 March 2026",
        verified: true,
        helpfulCount: 23
    },
    {
        productId: 'book-ptb-10',
        id: 'rev-3',
        userName: 'Muhammad A.',
        rating: 5,
        title: "Original books, sahi price",
        text: "Mujhe apne bachon ke liye books chahiye thin. Yahan original PTB books mil gain. Price bhi market se kam hai. Bohat shukria.",
        date: "5 March 2026",
        verified: true,
        helpfulCount: 67
    },
    {
        productId: 'home-kadhai',
        id: 'rev-4',
        userName: 'Saima B.',
        rating: 4,
        title: "Achi quality, lekin thoda heavy",
        text: "Kadhai set bohat acha hai, non-stick bohat umda kaam kar raha hai. Lekin thoda heavy hai, mere liye uthana mushkil hota hai. Baqi sab theek.",
        date: "1 March 2026",
        verified: true,
        helpfulCount: 12
    },
    {
        productId: 'spec-eid-hamper',
        id: 'rev-5',
        userName: 'Usman R.',
        rating: 5,
        title: "Eid gift ke liye perfect",
        text: "Maine ye hamper apne dost ko Eid gift bheja. Wo bohat khush hua. Packaging bohat achi thi, dry fruits fresh the. Next time bhi yahan se lunga.",
        date: "20 February 2026",
        verified: true,
        helpfulCount: 89
    }
];

// Helper to save to local storage
const setStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};
const getStorage = (key) => {
    return localStorage.getItem(key) ? JSON.parse(localStorage.getItem(key)) : null;
};

// State Initialization
if (!getStorage('universal_cart')) setStorage('universal_cart', []);
if (!getStorage('universal_wishlist')) setStorage('universal_wishlist', []);
if (!getStorage('universal_user')) setStorage('universal_user', null);
if (!getStorage('universal_reviews')) setStorage('universal_reviews', sampleReviews);
if (!getStorage('universal_products')) setStorage('universal_products', products);

window.universalDB = getStorage('universal_products');
