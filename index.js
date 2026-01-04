// Product Data
const products = [
    {
        id: 1,
        title: "AMZON Whey Protein",
        category: "protein",
        description: "Premium whey protein isolate with 24g of high-quality protein per serving.",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s1.jpg",
        specifications: [
            "24g protein per serving",
            "Low in carbs and fat",
            "Instant mixing formula",
            "Great taste options available",
            "Gluten-free and lactose-free",
            "30 servings per container"
        ],
        featured: true
    },
    {
        id: 2,
        title: "AMZON Multi-Vitamin",
        category: "energy",
        description: "Comprehensive multivitamin formula with essential vitamins and minerals.",
        price: "$29.99",
        originalPrice: "$34.99",
        image: "s2.jpg",
        specifications: [
            "30 essential vitamins and minerals",
            "Supports immune system",
            "Boosts energy levels",
            "Easy-to-swallow capsules",
            "30-day supply (60 capsules)",
            "No artificial colors or flavors"
        ],
        featured: true
    },
    {
        id: 3,
        title: "Creatine Monohydrate",
        category: "creatine",
        description: "Pure creatine monohydrate powder for increased strength and muscle mass.",
        price: "$24.99",
        originalPrice: "$29.99",
        image: "s3.jpg",
        specifications: [
            "100% pure creatine monohydrate",
            "Increases strength and power by up to 15%",
            "Supports muscle growth and recovery",
            "Unflavored and easy to mix",
            "No additives or fillers",
            "200 servings per container"
        ],
        featured: true
    },
    {
        id: 4,
        title: "BCAA Amino Acids",
        category: "amino",
        description: "Branched-chain amino acids in optimal 2:1:1 ratio to support muscle recovery.",
        price: "$34.99",
        originalPrice: "$39.99",
        image: "s3.jpg",
        specifications: [
            "Optimal 2:1:1 ratio (Leucine, Isoleucine, Valine)",
            "Supports muscle recovery and reduces soreness",
            "Reduces exercise fatigue",
            "Available in multiple flavors",
            "Instantized for easy mixing",
            "30 servings per container"
        ],
        featured: true
    },
    {
        id: 5,
        title: "Pre-Workout Energy Boost",
        category: "energy",
        description: "Advanced pre-workout formula designed to boost energy and focus.",
        price: "$39.99",
        originalPrice: "$44.99",
        image: "s1.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "Great tasting flavors",
            "30 servings per container"
        ],
        featured: true
    },
    {
        id: 6,
        title: "Casein Protein",
        category: "protein",
        description: "Slow-digesting casein protein for sustained amino acid release.",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s1.jpg",
        specifications: [
            "Slow-digesting protein (7-8 hour release)",
            "Ideal for nighttime use",
            "24g protein per serving",
            "Promotes muscle recovery during sleep",
            "28 servings per container"
        ],
        featured: false
    },
    {
        id: 7,
        title: "L-Glutamine Powder",
        category: "amino",
        description: "Pure L-Glutamine powder to support muscle recovery and immune function.",
        price: "$19.99",
        originalPrice: "$24.99",
        image: "s2.jpg",
        specifications: [
            "Supports muscle recovery and reduces soreness",
            "Boosts immune system function",
            "Promotes gut health and digestion",
            "Unflavored and easy to mix",
            "60 servings per container"
        ],
        featured: false
    },
    {
        id: 8,
        title: "Creatine HCL",
        category: "creatine",
        description: "Creatine hydrochloride with enhanced solubility and absorption.",
        price: "$29.99",
        originalPrice: "$34.99",
        image: "s2.jpg",
        specifications: [
            "Enhanced solubility and absorption",
            "Smaller serving size required",
            "No bloating or stomach discomfort",
            "Highly effective formula",
            "100 servings per container"
        ],
        featured: false
    }
];

// DOM Elements
const productsGrid = document.querySelector('.products-grid');
const featuredSwiperWrapper = document.querySelector('.featuredSwiper .swiper-wrapper');
const categoryTabs = document.querySelectorAll('.tab-btn');
const modal = document.querySelector('.product-modal');
const closeModal = document.querySelector('.close-modal');
const mobileToggle = document.querySelector('.mobile-toggle');
const navList = document.querySelector('.nav-list');
const dropdowns = document.querySelectorAll('.dropdown');

// Category Translations
const categoryTranslations = {
    protein: "Protein",
    creatine: "Creatine",
    energy: "Energy",
    amino: "Amino Acids"
};

// Swiper instance
let featuredSwiper = null;

// Initialize Swiper
function initSwiper() {
    if (document.querySelector('.featuredSwiper')) {
        featuredSwiper = new Swiper('.featuredSwiper', {
            slidesPerView: 1,
            spaceBetween: 15,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                480: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 25,
                }
            },
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            observer: true,
            observeParents: true,
        });
    }
}

// Display Featured Products in Slider
function displayFeaturedProducts() {
    if (!featuredSwiperWrapper) return;
    
    featuredSwiperWrapper.innerHTML = '';
    
    const featuredProducts = products.filter(product => product.featured);
    
    if (featuredProducts.length === 0) {
        featuredSwiperWrapper.innerHTML = '<div class="no-featured">No featured products available</div>';
        return;
    }
    
    featuredProducts.forEach(product => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        
        slide.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${categoryTranslations[product.category] || product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">
                    <span class="price">${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                </div>
                <button class="view-details" data-id="${product.id}">View Details</button>
            </div>
        `;
        
        featuredSwiperWrapper.appendChild(slide);
    });
    
    // Update Swiper if it exists
    if (featuredSwiper) {
        featuredSwiper.update();
    }
    
    // Add event listeners to view details buttons in slider
    document.querySelectorAll('.featured-slider .view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
}

// Display Products in Grid
function displayProducts(category = 'all') {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">No products found in this category</div>';
        return;
    }
    
    filteredProducts.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-category', product.category);
        productCard.style.opacity = '0';
        productCard.style.transform = 'translateY(20px)';
        
        productCard.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${categoryTranslations[product.category] || product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">
                    <span class="price">${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                </div>
                <button class="view-details" data-id="${product.id}">View Details</button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
        
        // Animate each product card
        setTimeout(() => {
            productCard.style.transition = 'all 0.4s ease';
            productCard.style.opacity = '1';
            productCard.style.transform = 'translateY(0)';
        }, index * 80);
    });
    
    // Add event listeners to the new buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
}

// Open Product Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // Fill product data in modal
    const modalImg = document.getElementById('modal-product-img');
    const modalTitle = document.getElementById('modal-product-title');
    const modalCategory = document.getElementById('modal-product-category');
    const modalPrice = document.getElementById('modal-product-price');
    const modalOriginalPrice = document.getElementById('modal-product-original-price');
    const modalSpecs = document.getElementById('modal-product-specs');
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    
    if (!modalImg || !modalTitle || !modalCategory || !modalPrice || !modalSpecs || !whatsappBtn) {
        console.error('Modal elements not found');
        return;
    }
    
    modalImg.src = product.image;
    modalImg.alt = product.title;
    modalTitle.textContent = product.title;
    modalCategory.textContent = categoryTranslations[product.category] || product.category;
    modalCategory.className = 'product-category';
    
    // Original price
    if (product.originalPrice) {
        modalOriginalPrice.textContent = product.originalPrice;
        modalOriginalPrice.style.display = 'inline';
    } else {
        modalOriginalPrice.style.display = 'none';
    }
    
    // Price
    modalPrice.textContent = product.price;
    
    // Specifications
    modalSpecs.innerHTML = '';
    product.specifications.forEach(spec => {
        const li = document.createElement('li');
        li.textContent = spec;
        modalSpecs.appendChild(li);
    });
    
    // Update WhatsApp link
    const productName = encodeURIComponent(product.title);
    const price = encodeURIComponent(product.price);
    whatsappBtn.href = `https://wa.me/7800925175?text=I'm%20interested%20in%20${productName}%20(${price})`;
    
    // Show modal with animation
    modal.style.display = 'flex';
    modal.style.opacity = '0';
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        modal.style.transition = 'opacity 0.3s ease';
        modal.style.opacity = '1';
    }, 10);
}

// Close Product Modal
function closeProductModal() {
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Filter Products by Category
categoryTabs.forEach(tab => {
    tab.addEventListener('click', function() {
        // Remove active class from all tabs
        categoryTabs.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked tab
        this.classList.add('active');
        
        // Filter products
        const category = this.getAttribute('data-category');
        displayProducts(category);
        
        // Scroll to products section
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Mobile Menu Toggle
if (mobileToggle) {
    mobileToggle.addEventListener('click', function() {
        navList.classList.toggle('active');
    });
}

// Mobile Dropdowns
dropdowns.forEach(dropdown => {
    const link = dropdown.querySelector('a');
    
    if (link) {
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }
});

// Close modal when clicking outside
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeProductModal();
    }
});

// Close modal with close button
closeModal.addEventListener('click', closeProductModal);

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
            
            // Close dropdowns on mobile
            if (window.innerWidth <= 768) {
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.main-nav') && !e.target.closest('.mobile-toggle')) {
        navList.classList.remove('active');
    }
});

// Add active class to nav links on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-list a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Swiper
    initSwiper();
    
    // Display featured products in slider
    displayFeaturedProducts();
    
    // Display all products in grid
    displayProducts();
    
    // Touch events for better mobile experience
    document.addEventListener('touchstart', function() {}, {passive: true});
    
    console.log('AMZON Premium Supplements website loaded successfully');
});