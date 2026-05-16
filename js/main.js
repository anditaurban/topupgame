import products from './products.js';

document.addEventListener('DOMContentLoaded', () => {
    const gameGrid = document.querySelector('.grid');
    const searchInput = document.querySelector('input[placeholder="Cari game..."]');

    // Function to render products
    function renderProducts(filter = '') {
        if (!gameGrid) return;
        
        gameGrid.innerHTML = '';
        
        const filteredProducts = products.filter(p => 
            p.name.toLowerCase().includes(filter.toLowerCase())
        );

        filteredProducts.forEach(product => {
            const card = document.createElement('a');
            card.href = `#product/${product.id}`;
            card.className = 'rbx-card rounded-rbx p-4 group block animate-fade-in';
            
            card.innerHTML = `
                <div class="aspect-square rounded-lg overflow-hidden mb-4 relative ${product.id === 'roblox' ? 'border-2 border-roblox-blue' : ''}">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent ${product.id === 'roblox' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity flex items-center justify-center">
                        <span class="bg-roblox-blue px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                            ${product.id === 'roblox' ? 'Rekomendasi' : 'Top Up'}
                        </span>
                    </div>
                </div>
                <h4 class="font-bold text-center group-hover:text-roblox-blue transition-colors">${product.name}</h4>
                <p class="text-xs text-roblox-gray text-center mt-1">${product.developer}</p>
            `;
            
            gameGrid.appendChild(card);
        });
    }

    // Initial render
    renderProducts();

    // Search event
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderProducts(e.target.value);
        });
    }

    // Scroll reveal effect
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.rbx-card').forEach(el => {
        el.classList.add('transition-all', 'duration-500', 'opacity-0', 'translate-y-10');
        observer.observe(el);
    });
});
