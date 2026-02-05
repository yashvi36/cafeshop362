// Menu Page Shared JavaScript

// Search Functionality
const searchInput = document.getElementById('searchInput');
const menuItems = document.querySelectorAll('.menu-item');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        menuItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                item.style.display = 'grid';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// Filter Functionality
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        const sort = btn.dataset.sort;

        if (filter) {
            menuItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'grid';
                } else {
                    item.style.display = 'none';
                }
            });
        } else if (sort) {
            const menuGrid = document.getElementById('menuGrid');
            const itemsArray = Array.from(menuItems);
            
            itemsArray.sort((a, b) => {
                const priceA = parseInt(a.dataset.price);
                const priceB = parseInt(b.dataset.price);
                
                return sort === 'price-low' ? priceA - priceB : priceB - priceA;
            });
            
            itemsArray.forEach(item => menuGrid.appendChild(item));
        }
    });
});

// Add to cart animation
document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Change button text and style
        this.innerHTML = '<i class="fas fa-check"></i> Added!';
        this.style.background = 'linear-gradient(135deg, #7CB342, #8BC34A)';
        
        // Update cart count in header
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            let currentCount = parseInt(cartCount.textContent);
            cartCount.textContent = currentCount + 1;
            
            // Animate cart icon
            const cartIcon = document.querySelector('.cart-icon');
            if (cartIcon) {
                cartIcon.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    cartIcon.style.transform = 'scale(1)';
                }, 300);
            }
        }
        
        // Reset button after 2 seconds
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-plus"></i> Add';
            this.style.background = 'linear-gradient(135deg, var(--primary), var(--accent))';
        }, 2000);
    });
});

console.log('Menu Page Loaded Successfully! 🍕☕');