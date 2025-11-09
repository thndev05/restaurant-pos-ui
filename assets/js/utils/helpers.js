// Helper Functions
// Utility functions sẵn sàng để chuyển sang React/Next.js

/**
 * Format date theo chuẩn Việt Nam
 * @param {Date|string} date
 * @returns {string} DD/MM/YYYY
 */
function formatDate(date) {
    if (typeof date === 'string') {
        date = new Date(date);
    }
    
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    return `${day}/${month}/${year}`;
}

/**
 * Format time
 * @param {Date|string} date
 * @returns {string} HH:mm
 */
function formatTime(date) {
    if (typeof date === 'string') {
        date = new Date(date);
    }
    
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${hours}:${minutes}`;
}

/**
 * Format datetime
 * @param {Date|string} date
 * @returns {string} DD/MM/YYYY HH:mm
 */
function formatDateTime(date) {
    return `${formatDate(date)} ${formatTime(date)}`;
}

/**
 * Debounce function (for search inputs)
 * @param {Function} func
 * @param {number} wait - Milliseconds
 * @returns {Function}
 */
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function (for scroll, resize)
 * @param {Function} func
 * @param {number} limit - Milliseconds
 * @returns {Function}
 */
function throttle(func, limit = 100) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Generate unique ID
 * @returns {string}
 */
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Deep clone object
 * @param {Object} obj
 * @returns {Object}
 */
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

/**
 * Check if object is empty
 * @param {Object} obj
 * @returns {boolean}
 */
function isEmpty(obj) {
    return Object.keys(obj).length === 0;
}

/**
 * Get query parameters from URL
 * @param {string} param
 * @returns {string|null}
 */
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

/**
 * Set query parameter in URL
 * @param {string} param
 * @param {string} value
 */
function setQueryParam(param, value) {
    const url = new URL(window.location);
    url.searchParams.set(param, value);
    window.history.pushState({}, '', url);
}

/**
 * Validate email
 * @param {string} email
 * @returns {boolean}
 */
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Validate phone number (Vietnam)
 * @param {string} phone
 * @returns {boolean}
 */
function validatePhone(phone) {
    const regex = /^(0|\+84)[0-9]{9,10}$/;
    return regex.test(phone.replace(/\s/g, ''));
}

/**
 * Format phone number
 * @param {string} phone
 * @returns {string}
 */
function formatPhone(phone) {
    // Remove all non-digits
    phone = phone.replace(/\D/g, '');
    
    // Format: 0123 456 789
    if (phone.length === 10 && phone[0] === '0') {
        return phone.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3');
    }
    
    return phone;
}

/**
 * Truncate text
 * @param {string} text
 * @param {number} length
 * @returns {string}
 */
function truncate(text, length = 50) {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
}

/**
 * Capitalize first letter
 * @param {string} str
 * @returns {string}
 */
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Get initials from name
 * @param {string} name
 * @returns {string}
 */
function getInitials(name) {
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
}

/**
 * Local storage helpers
 */
const storage = {
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return defaultValue;
        }
    },
    
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Error writing to localStorage:', error);
            return false;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    },
    
    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    }
};

/**
 * Show toast notification
 * @param {string} message
 * @param {string} type - success|error|warning|info
 */
function showToast(message, type = 'info') {
    // Có thể implement toast library hoặc custom
    console.log(`[${type.toUpperCase()}] ${message}`);
    
    // Example implementation:
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * Confirm dialog wrapper
 * @param {string} message
 * @returns {Promise<boolean>}
 */
function confirmDialog(message) {
    return new Promise((resolve) => {
        const result = confirm(message);
        resolve(result);
    });
}

/**
 * Sort array of objects
 * @param {Array} array
 * @param {string} key
 * @param {string} direction - asc|desc
 * @returns {Array}
 */
function sortBy(array, key, direction = 'asc') {
    return [...array].sort((a, b) => {
        const aVal = a[key];
        const bVal = b[key];
        
        if (aVal < bVal) return direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return direction === 'asc' ? 1 : -1;
        return 0;
    });
}

/**
 * Filter array of objects
 * @param {Array} array
 * @param {string} searchTerm
 * @param {Array} searchKeys - Keys to search in
 * @returns {Array}
 */
function searchFilter(array, searchTerm, searchKeys) {
    const term = searchTerm.toLowerCase();
    
    return array.filter(item => {
        return searchKeys.some(key => {
            const value = item[key];
            if (typeof value === 'string') {
                return value.toLowerCase().includes(term);
            }
            if (typeof value === 'number') {
                return value.toString().includes(term);
            }
            return false;
        });
    });
}

// Export for CommonJS
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatDate,
        formatTime,
        formatDateTime,
        debounce,
        throttle,
        generateId,
        deepClone,
        isEmpty,
        getQueryParam,
        setQueryParam,
        validateEmail,
        validatePhone,
        formatPhone,
        truncate,
        capitalize,
        getInitials,
        storage,
        showToast,
        confirmDialog,
        sortBy,
        searchFilter
    };
}

// Usage in React:
/*
import { formatDate, debounce, storage } from '@/utils/helpers';

function SearchInput() {
    const handleSearch = debounce((term) => {
        // API call
        console.log('Searching for:', term);
    }, 300);
    
    return (
        <input 
            type="text"
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search..."
        />
    );
}

// Save to localStorage
storage.set('cart', cartItems);

// Get from localStorage
const cart = storage.get('cart', []);
*/
