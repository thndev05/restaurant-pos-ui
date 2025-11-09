// Tables Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Search Functionality
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const tables = document.querySelectorAll('.table-card');
        
        tables.forEach(table => {
            const tableName = table.querySelector('.table-circle').textContent.toLowerCase();
            if (tableName.includes(searchTerm)) {
                table.style.display = '';
            } else {
                table.style.display = 'none';
            }
        });
    });

    // Table Click - Show Details
    const tableCards = document.querySelectorAll('.table-card');
    tableCards.forEach(card => {
        card.addEventListener('click', function() {
            const tableCircle = this.querySelector('.table-circle');
            const tableName = tableCircle.textContent;
            const status = tableCircle.classList.contains('available') ? 'Available' :
                          tableCircle.classList.contains('occupied') ? 'Occupied' : 'Reserved';
            
            // Visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Show table details (you can customize this)
            if (status === 'available') {
                if (confirm(`Table ${tableName} is available. Do you want to mark it as occupied?`)) {
                    tableCircle.classList.remove('available');
                    tableCircle.classList.add('occupied');
                }
            } else if (status === 'occupied') {
                if (confirm(`Table ${tableName} is occupied. Do you want to view the order?`)) {
                    window.location.href = 'home.html';
                }
            } else {
                alert(`Table ${tableName} is reserved.`);
            }
        });
    });

    // Filter tables by status
    const legendItems = document.querySelectorAll('.legend-item');
    legendItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function() {
            const status = this.textContent.trim().toLowerCase();
            const tables = document.querySelectorAll('.table-card');
            
            tables.forEach(table => {
                const tableCircle = table.querySelector('.table-circle');
                if (status === 'available' && tableCircle.classList.contains('available')) {
                    table.style.display = '';
                } else if (status === 'occupied' && tableCircle.classList.contains('occupied')) {
                    table.style.display = '';
                } else if (status === 'reserved' && tableCircle.classList.contains('reserved')) {
                    table.style.display = '';
                } else if (status === 'available' || status === 'occupied' || status === 'reserved') {
                    table.style.display = 'none';
                }
            });
            
            // Visual feedback
            legendItems.forEach(i => i.style.fontWeight = 'normal');
            this.style.fontWeight = 'bold';
        });
    });

    // Double click to reset filter
    document.addEventListener('dblclick', function() {
        const tables = document.querySelectorAll('.table-card');
        tables.forEach(table => {
            table.style.display = '';
        });
        legendItems.forEach(i => i.style.fontWeight = 'normal');
    });
});
