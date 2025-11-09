// Customers Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Modal Controls
    const addCustomerBtn = document.getElementById('addCustomerBtn');
    const addCustomerModal = document.getElementById('addCustomerModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const addCustomerForm = document.getElementById('addCustomerForm');

    // Open Modal
    addCustomerBtn.addEventListener('click', function() {
        addCustomerModal.classList.add('active');
    });

    // Close Modal
    function closeModal() {
        addCustomerModal.classList.remove('active');
        addCustomerForm.reset();
    }

    closeModalBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    // Close modal when clicking outside
    addCustomerModal.addEventListener('click', function(e) {
        if (e.target === addCustomerModal) {
            closeModal();
        }
    });

    // Form Submit
    addCustomerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Add customer logic here
        alert('Customer added successfully!');
        closeModal();
    });

    // Tab Switching
    const customersTabs = document.querySelectorAll('.customers-tab');
    customersTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            customersTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filter logic here
            const isRecent = this.textContent.includes('Recent');
            filterCustomers(isRecent);
        });
    });

    function filterCustomers(showRecent) {
        // Placeholder for filter logic
        console.log('Filtering customers:', showRecent ? 'Recent' : 'All');
    }

    // Search Functionality
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('tbody tr');
        
        rows.forEach(row => {
            const name = row.cells[0].textContent.toLowerCase();
            const phone = row.cells[1].textContent.toLowerCase();
            const address = row.cells[2].textContent.toLowerCase();
            
            if (name.includes(searchTerm) || phone.includes(searchTerm) || address.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });

    // Edit Customer
    document.addEventListener('click', function(e) {
        if (e.target.closest('.customer-action-icon')) {
            const row = e.target.closest('tr');
            const customerName = row.cells[0].textContent;
            if (confirm(`Edit customer: ${customerName}?`)) {
                // Edit logic here
                addCustomerModal.classList.add('active');
            }
        }

        // Make Order
        if (e.target.closest('.make-order-btn')) {
            const row = e.target.closest('tr');
            const customerName = row.cells[0].textContent;
            if (confirm(`Create order for ${customerName}?`)) {
                window.location.href = 'home.html';
            }
        }
    });

    // Pagination
    const paginationBtns = document.querySelectorAll('.pagination-btn:not([disabled])');
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.textContent === 'Next' || this.textContent === 'Prev') {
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
                paginationBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Sort table by clicking headers
    const tableHeaders = document.querySelectorAll('th');
    let sortDirection = 1;
    
    tableHeaders.forEach((header, index) => {
        if (index < 6) {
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
