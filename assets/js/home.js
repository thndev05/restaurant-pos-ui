// Home Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Import currency utilities (nếu dùng module)
    // Hoặc include script trong HTML

    // Currency formatter
    const formatCurrency = (amount) => {
        return amount.toLocaleString('vi-VN') + ' VND';
    };

    // Category Filter
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Order Type Toggle
    const orderTypeBtns = document.querySelectorAll('.order-type-btn');
    orderTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            orderTypeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Add Product to Order
    const productCards = document.querySelectorAll('.product-card');
    let orderItems = [];
    let itemCount = 0;

    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const productName = this.dataset.product;
            const productPrice = parseFloat(this.dataset.price);
            
            // Check if item already exists
            const existingItem = orderItems.find(item => item.name === productName);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                orderItems.push({
                    name: productName,
                    price: productPrice,
                    quantity: 1
                });
            }
            
            itemCount++;
            updateOrder();
            
            // Visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // Quantity Controls
    document.addEventListener('click', function(e) {
        if (e.target.closest('.quantity-btn')) {
            const btn = e.target.closest('.quantity-btn');
            const orderItem = btn.closest('.order-item');
            const quantityValue = orderItem.querySelector('.quantity-value');
            let quantity = parseInt(quantityValue.textContent);
            
            if (btn.querySelector('.fa-plus')) {
                quantity++;
            } else if (btn.querySelector('.fa-minus') && quantity > 1) {
                quantity--;
            }
            
            quantityValue.textContent = quantity;
            updateOrderSummary();
        }
        
        // Delete Item
        if (e.target.closest('.action-icon.delete')) {
            const orderItem = e.target.closest('.order-item');
            orderItem.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                orderItem.remove();
                updateOrderSummary();
            }, 300);
        }
    });

    function updateOrder() {
        const itemsCountEl = document.querySelector('.items-count');
        itemsCountEl.textContent = itemCount;
        updateOrderSummary();
    }

    function updateOrderSummary() {
        let subtotal = 0;
        const orderItemsEls = document.querySelectorAll('.order-item');
        
        orderItemsEls.forEach(item => {
            const quantity = parseInt(item.querySelector('.quantity-value').textContent);
            const priceText = item.querySelector('.order-item-price').textContent;
            const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
            subtotal += (price / quantity) * quantity;
        });
        
        const tax = subtotal * 0.05;
        const total = subtotal + tax;
        
        document.querySelector('.summary-row:nth-child(1) .summary-value').textContent = formatCurrency(subtotal);
        document.querySelector('.summary-row:nth-child(2) .summary-value').textContent = formatCurrency(tax);
        document.querySelector('.summary-row.total .summary-value').textContent = formatCurrency(total);
    }

    // Search Functionality
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const products = document.querySelectorAll('.product-card');
        
        products.forEach(product => {
            const productName = product.querySelector('.product-name').textContent.toLowerCase();
            if (productName.includes(searchTerm)) {
                product.style.display = '';
            } else {
                product.style.display = 'none';
            }
        });
    });

    // Continue Button
    const continueBtn = document.querySelector('.continue-btn');
    continueBtn.addEventListener('click', function() {
        alert('Order placed successfully!');
    });
});
