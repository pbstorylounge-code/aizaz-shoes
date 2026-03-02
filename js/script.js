document.addEventListener('DOMContentLoaded', () => {

    /* --- Mock Data --- */
    const productsData = {
        ladies: [
            { id: 'L1', name: 'Elegant Stiletto', price: 'Rs. 4,500', img: 'assets/images/ladies-1.jpg' },
            { id: 'L2', name: 'Classic Loafers', price: 'Rs. 3,200', img: 'assets/images/ladies-2.jpg' },
            { id: 'L3', name: 'Chic Wedge Sandals', price: 'Rs. 3,800', img: 'assets/images/ladies-3.jpg' },
            { id: 'L4', name: 'Premium Leather Pumps', price: 'Rs. 5,100', img: 'assets/images/ladies-4.jpg' }
        ],
        gents: [
            { id: 'G1', name: 'Oxford Formal Shoes', price: 'Rs. 6,500', img: 'assets/images/gents-1.jpg' },
            { id: 'G2', name: 'Casual Leather Sneakers', price: 'Rs. 5,200', img: 'assets/images/gents-2.jpg' },
            { id: 'G3', name: 'Suede Chelsea Boots', price: 'Rs. 7,800', img: 'assets/images/gents-3.jpg' },
            { id: 'G4', name: 'Comfort Moccasins', price: 'Rs. 4,600', img: 'assets/images/gents-4.jpg' }
        ],
        children: [
            { id: 'C1', name: 'Playful Light-Up Sneakers', price: 'Rs. 2,500', img: 'assets/images/children-1.jpg' },
            { id: 'C2', name: 'Durable School Shoes', price: 'Rs. 2,100', img: 'assets/images/children-2.jpg' },
            { id: 'C3', name: 'Cozy Winter Boots', price: 'Rs. 3,000', img: 'assets/images/children-3.jpg' },
            { id: 'C4', name: 'Summer Sport Sandals', price: 'Rs. 1,800', img: 'assets/images/children-4.jpg' }
        ]
    };

    /* --- DOM Elements --- */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');

    /* --- Mobile Menu Toggle --- */
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    /* --- Navbar Scroll Effect --- */
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            navbar.style.background = 'rgba(253, 251, 247, 0.98)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
            navbar.style.background = 'rgba(253, 251, 247, 0.95)';
        }
    });

    /* --- Product Rendering --- */
    function renderProducts(category, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const products = productsData[category];

        products.forEach((product, index) => {
            // Using a fallback incase images aren't generated yet or missing
            const bgDefault = `background-color: ${category === 'gents' ? '#333' : '#f0f0f0'}; aspect-ratio: 1/1; display:flex; align-items:center; justify-content:center; color: #888; font-size:0.8rem`;

            const cardHTML = `
                <div class="product-card" style="animation: fadeInUp ${0.5 + (index * 0.1)}s ease-out forwards; opacity: 0;">
                    <div style="position:relative;">
                        <img src="${product.img}" alt="${product.name}" class="product-image" onerror="this.onerror=null; this.src=''; this.style='${bgDefault}'; this.insertAdjacentText('afterEnd', 'Image pending');" />
                        <div class="product-overlay">
                            <span class="view-btn">Quick View</span>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-price">${product.price}</p>
                    </div>
                </div>
            `;
            container.innerHTML += cardHTML;
        });
    }

    renderProducts('ladies', 'ladies-grid');
    renderProducts('gents', 'gents-grid');
    renderProducts('children', 'children-grid');
});
