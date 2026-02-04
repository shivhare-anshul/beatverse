// Global variables
let cart = [];

// Product data with detailed descriptions
const products = {
    1: {
        name: '© ANOMALY [DRUMKIT]',
        subtitle: 'otherworldly organica / imperfect perfections / controlled chaos',
        price: 29.99,
        description: 'ANOMALY represents a departure from conventional sound design, embracing the beauty found in imperfection and the unexpected. This collection features 250+ meticulously crafted sounds that blend organic textures with digital precision. Each sample has been processed through analog gear and digital manipulation to create a unique sonic character. The kit includes 270 WAV files spanning from subtle textures to powerful impacts, all designed to inspire creativity and push production boundaries.',
        specs: {
            'Total Sounds': '250+',
            'WAV Files': '270',
            'File Size': '166MB',
            'Format': 'WAV 24-bit',
            'BPM': 'Various',
            'Genre': 'Experimental, Trap, Hip-Hop'
        }
    },
    2: {
        name: 'Dark Trap Essentials',
        subtitle: 'Heavy 808s and dark melodies',
        price: 24.99,
        description: 'A comprehensive collection of dark, moody trap sounds designed for producers who want to create atmospheric and powerful tracks. This kit features deep 808s, crisp hi-hats, dark melodies, and haunting pads. Every sound has been carefully processed to maintain clarity while delivering maximum impact. Perfect for trap, drill, and dark hip-hop productions.',
        specs: {
            'Total Sounds': '180+',
            'WAV Files': '200',
            'File Size': '120MB',
            'Format': 'WAV 24-bit',
            'BPM': '140-160',
            'Genre': 'Trap, Drill, Dark Hip-Hop'
        }
    },
    3: {
        name: 'Lo-Fi Dreams Collection',
        subtitle: 'Chill vibes and smooth beats',
        price: 19.99,
        description: 'Transport yourself to a world of relaxation with this carefully curated lo-fi collection. Featuring warm, analog-sounding drums, jazzy chords, and ambient textures, this kit is perfect for creating those chill, study-friendly beats. Each sound has been processed with vintage gear emulation to achieve that classic lo-fi aesthetic.',
        specs: {
            'Total Sounds': '150+',
            'WAV Files': '175',
            'File Size': '95MB',
            'Format': 'WAV 24-bit',
            'BPM': '70-90',
            'Genre': 'Lo-Fi, Chillhop, Jazz'
        }
    },
    4: {
        name: 'Hip-Hop Master Pack',
        subtitle: 'Classic boom bap and modern trap',
        price: 39.99,
        description: 'The ultimate collection for hip-hop producers. This comprehensive pack combines classic boom bap sounds with modern trap elements, giving you everything you need to create authentic hip-hop tracks. From vintage drum machine samples to modern 808s, from soulful chops to aggressive synths - this pack has it all.',
        specs: {
            'Total Sounds': '300+',
            'WAV Files': '350',
            'File Size': '220MB',
            'Format': 'WAV 24-bit',
            'BPM': '80-100',
            'Genre': 'Hip-Hop, Boom Bap, Trap'
        }
    },
    5: {
        name: 'EDM Banger Kit',
        subtitle: 'High energy drops and synths',
        price: 27.99,
        description: 'Get ready to create festival anthems with this high-energy EDM collection. Packed with powerful kicks, massive synths, explosive risers, and earth-shattering drops, this kit is designed for producers who want to make music that moves crowds. Every sound has been professionally mixed and mastered to cut through any mix.',
        specs: {
            'Total Sounds': '220+',
            'WAV Files': '250',
            'File Size': '180MB',
            'Format': 'WAV 24-bit',
            'BPM': '128-140',
            'Genre': 'EDM, House, Progressive'
        }
    },
    6: {
        name: 'R&B Smooth Beats',
        subtitle: 'Soulful melodies and grooves',
        price: 22.99,
        description: 'Smooth, soulful, and sophisticated - this collection captures the essence of modern R&B. Featuring lush pads, groovy basslines, smooth drums, and melodic elements, this kit is perfect for creating tracks that ooze with emotion and style. Every sound has been crafted to inspire and elevate your R&B productions.',
        specs: {
            'Total Sounds': '190+',
            'WAV Files': '210',
            'File Size': '140MB',
            'Format': 'WAV 24-bit',
            'BPM': '70-90',
            'Genre': 'R&B, Neo-Soul, Contemporary'
        }
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('BeatVerse initialized!');
    updateCartDisplay();
    
    // Make cart button open cart
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', openCart);
    }
});

// Update cart display
function updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
    
    // Update cart items in modal
    updateCartItems();
    updateCartTotal();
}

// Update cart items in modal
function updateCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
                <p class="empty-cart-hint">Add some beats to get started!</p>
            </div>
        `;
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${index})">Remove</button>
        </div>
    `).join('');
}

// Update cart total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const cartTotal = document.getElementById('cartTotal');
    if (cartTotal) {
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }
    
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
}

// Open cart
function openCart() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.add('show');
    }
}

// Close cart
function closeCart() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.remove('show');
    }
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add items to cart first!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    
    // Clear cart
    cart = [];
    updateCartDisplay();
    closeCart();
    
    // Show success message
    alert(`Thank you for your purchase!\n\nTotal: $${total.toFixed(2)}\n\nYour order has been processed.`);
}

// Hero section functions
function scrollToProducts() {
    const productsSection = document.getElementById('products-section');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Show product details modal
function showProductDetails(productId) {
    const product = products[productId];
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    // Build specs HTML
    const specsHTML = Object.entries(product.specs).map(([key, value]) => `
        <div class="spec-item">
            <span class="spec-label">${key}</span>
            <span class="spec-value">${value}</span>
        </div>
    `).join('');
    
    modalBody.innerHTML = `
        <h2 class="modal-product-title">${product.name}</h2>
        <p class="modal-product-subtitle">${product.subtitle}</p>
        <div class="modal-product-description">${product.description}</div>
        <div class="modal-product-specs">
            ${specsHTML}
        </div>
        <div class="modal-product-footer">
            <div class="modal-product-price">$${product.price.toFixed(2)}</div>
            <button class="modal-add-to-cart" onclick="addToCartFromModal(${productId})">Add to Cart</button>
        </div>
    `;
    
    modal.classList.add('show');
}

// Close product modal
function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// Add to cart from modal
function addToCartFromModal(productId) {
    const product = products[productId];
    if (!product) return;
    
    addToCart(productId, product.name, product.price);
    closeProductModal();
}

// Add to cart function
function addToCart(productId, productName, price) {
    const product = {
        id: productId,
        name: productName,
        price: price
    };
    
    cart.push(product);
    updateCartDisplay();
    
    // Animate cart button
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.style.transform = 'scale(1.05)';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1)';
        }, 200);
    }
}
