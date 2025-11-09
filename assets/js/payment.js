// Payment Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    let activeInput = null;

    // Payment Method Selection
    const paymentMethods = document.querySelectorAll('.payment-method');
    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            paymentMethods.forEach(m => m.classList.remove('active'));
            this.classList.add('active');
            activeInput = this.querySelector('.payment-method-amount');
            activeInput.focus();
        });

        // Set active input when clicking on amount field
        const amountInput = method.querySelector('.payment-method-amount');
        amountInput.addEventListener('focus', function() {
            paymentMethods.forEach(m => m.classList.remove('active'));
            method.classList.add('active');
            activeInput = this;
        });
    });

    // Set initial active input
    activeInput = document.querySelector('.payment-method.active .payment-method-amount');

    // Numpad Functionality
    const numpadBtns = document.querySelectorAll('.numpad-btn');
    numpadBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (!activeInput) {
                activeInput = document.querySelector('.payment-method.active .payment-method-amount');
            }

            const btnText = this.textContent.trim();
            const currentValue = activeInput.value;

            if (this.querySelector('.fa-backspace')) {
                // Backspace
                activeInput.value = currentValue.slice(0, -1);
            } else if (btnText === '.') {
                // Decimal point
                if (!currentValue.includes('.')) {
                    activeInput.value = currentValue + '.';
                }
            } else {
                // Number
                activeInput.value = currentValue + btnText;
            }

            // Calculate remaining
            updateRemainingAmount();
        });
    });

    // Calculate remaining amount
    function updateRemainingAmount() {
        const totalAmount = 800; // From the page
        const cashAmount = parseFloat(document.querySelector('[data-method="cash"] .payment-method-amount').value) || 0;
        const creditAmount = parseFloat(document.querySelector('[data-method="credit"] .payment-method-amount').value) || 0;
        
        const paidAmount = cashAmount + creditAmount;
        const remaining = totalAmount - paidAmount;
        
        const infoEl = document.querySelector('.payment-info');
        if (remaining > 0) {
            infoEl.textContent = `${remaining.toFixed(2)} EGP of ${totalAmount} EGP will be remaining after this payment`;
            infoEl.style.background = 'rgba(66, 133, 244, 0.1)';
            infoEl.style.color = 'var(--primary-blue)';
        } else if (remaining < 0) {
            infoEl.textContent = `Change to return: ${Math.abs(remaining).toFixed(2)} EGP`;
            infoEl.style.background = 'var(--green-light)';
            infoEl.style.color = 'var(--green-dark)';
        } else {
            infoEl.textContent = 'Payment complete!';
            infoEl.style.background = 'var(--green-light)';
            infoEl.style.color = 'var(--green-dark)';
        }
    }

    // Confirm Payment
    const confirmBtn = document.querySelector('.confirm-payment-btn');
    confirmBtn.addEventListener('click', function() {
        const cashAmount = parseFloat(document.querySelector('[data-method="cash"] .payment-method-amount').value) || 0;
        const creditAmount = parseFloat(document.querySelector('[data-method="credit"] .payment-method-amount').value) || 0;
        const totalPaid = cashAmount + creditAmount;
        const totalAmount = 800;

        if (totalPaid >= totalAmount) {
            // Redirect to receipt page
            if (confirm('Payment confirmed! Show receipt?')) {
                window.location.href = 'receipt.html';
            }
        } else {
            alert(`Insufficient payment! Remaining: ${(totalAmount - totalPaid).toFixed(2)} EGP`);
        }
    });

    // Choose Customer
    const chooseCustomerBtn = document.querySelector('.choose-customer-btn');
    chooseCustomerBtn.addEventListener('click', function() {
        window.location.href = 'customers.html';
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
            updateOrderTotal();
        }
        
        // Delete Item
        if (e.target.closest('.action-icon.delete')) {
            const orderItem = e.target.closest('.order-item');
            if (confirm('Remove this item from order?')) {
                orderItem.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    orderItem.remove();
                    updateOrderTotal();
                }, 300);
            }
        }
    });

    function updateOrderTotal() {
        // Placeholder for updating order total
        console.log('Order total updated');
    }

    // Initialize
    updateRemainingAmount();
});
