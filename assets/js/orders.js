// Orders Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Tab Switching
    const ordersTabs = document.querySelectorAll('.orders-tab');
    ordersTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            ordersTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filter orders based on tab
            const isHistory = this.textContent.includes('history');
            filterOrdersByStatus(isHistory);
        });
    });

    function filterOrdersByStatus(showHistory) {
        const rows = document.querySelectorAll('tbody tr');
        rows.forEach(row => {
            const statusBadge = row.querySelector('.order-status-badge');
            const isOnHold = statusBadge.classList.contains('on-hold');
            
            if (showHistory && !isOnHold) {
                row.style.display = '';
            } else if (!showHistory && isOnHold) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }

    // Search Functionality
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('tbody tr');
        
        rows.forEach(row => {
            const orderId = row.cells[0].textContent.toLowerCase();
            const orderDetails = row.cells[1].textContent.toLowerCase();
            
            if (orderId.includes(searchTerm) || orderDetails.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });

    // Edit Order
    document.addEventListener('click', function(e) {
        if (e.target.closest('.order-action-btn:not(.delete)')) {
            const row = e.target.closest('tr');
            const orderId = row.cells[0].textContent;
            if (confirm(`Edit order ${orderId}?`)) {
                window.location.href = 'home.html';
            }
        }
        
        // Delete Order
        if (e.target.closest('.order-action-btn.delete')) {
            const row = e.target.closest('tr');
            const orderId = row.cells[0].textContent;
            if (confirm(`Delete order ${orderId}?`)) {
                row.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    row.remove();
                }, 300);
            }
        }
    });

    // Pagination
    const paginationBtns = document.querySelectorAll('.pagination-btn:not([disabled])');
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.textContent === 'Next' || this.textContent === 'Prev') {
                // Handle next/prev
                const currentActive = document.querySelector('.pagination-btn.active');
                let currentPage = parseInt(currentActive.textContent);
                
                if (this.textContent === 'Next' && currentPage < 10) {
                    currentPage++;
                } else if (this.textContent === 'Prev' && currentPage > 1) {
                    currentPage--;
                }
                
                paginationBtns.forEach(b => b.classList.remove('active'));
                const newActive = Array.from(paginationBtns).find(b => b.textContent === currentPage.toString());
                if (newActive) newActive.classList.add('active');
            } else if (!isNaN(parseInt(this.textContent))) {
                // Handle number click
                paginationBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Filter Dropdowns
    const filterDropdowns = document.querySelectorAll('.filter-dropdown');
    filterDropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function() {
            // This is a placeholder - you would implement actual filter logic here
            alert('Filter options would appear here');
        });
    });

    // Sort table by clicking headers
    const tableHeaders = document.querySelectorAll('th');
    let sortDirection = 1;
    
    tableHeaders.forEach((header, index) => {
        if (index < 7) { // Don't sort the actions column
            header.style.cursor = 'pointer';
            header.addEventListener('click', function() {
                const tbody = document.querySelector('tbody');
                const rows = Array.from(tbody.querySelectorAll('tr'));
                
                rows.sort((a, b) => {
                    const aValue = a.cells[index].textContent.trim();
                    const bValue = b.cells[index].textContent.trim();
                    
                    if (!isNaN(aValue) && !isNaN(bValue)) {
                        return sortDirection * (parseFloat(aValue) - parseFloat(bValue));
                    }
                    return sortDirection * aValue.localeCompare(bValue);
                });
                
                rows.forEach(row => tbody.appendChild(row));
                sortDirection *= -1;
            });
        }
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(-20px); }
    }
    @keyframes slideOut {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(20px); }
    }
`;
document.head.appendChild(style);
