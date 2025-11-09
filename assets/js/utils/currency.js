// Currency Formatter Utility
// Sẵn sàng để chuyển sang React/Next.js

/**
 * Format số tiền theo chuẩn Việt Nam
 * @param {number} amount - Số tiền cần format
 * @param {boolean} showCurrency - Hiển thị VND hay không
 * @returns {string} Chuỗi tiền đã format
 */
function formatCurrency(amount, showCurrency = true) {
    if (typeof amount !== 'number') {
        amount = parseFloat(amount) || 0;
    }

    // Format với dấu phẩy ngăn cách hàng nghìn
    const formatted = amount.toLocaleString('vi-VN');
    
    return showCurrency ? `${formatted} VND` : formatted;
}

/**
 * Format số tiền với dấu chấm (style cũ)
 * @param {number} amount
 * @returns {string}
 */
function formatCurrencyDot(amount) {
    if (typeof amount !== 'number') {
        amount = parseFloat(amount) || 0;
    }
    
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " VND";
}

/**
 * Parse chuỗi tiền về số
 * @param {string} currencyString - Chuỗi tiền (ví dụ: "1.000.000 VND")
 * @returns {number}
 */
function parseCurrency(currencyString) {
    if (typeof currencyString === 'number') {
        return currencyString;
    }
    
    // Loại bỏ chữ VND, dấu chấm và khoảng trắng
    const cleaned = currencyString
        .replace(/VND/gi, '')
        .replace(/\./g, '')
        .replace(/,/g, '')
        .trim();
    
    return parseFloat(cleaned) || 0;
}

/**
 * Calculate tax (VAT 10% for Vietnam)
 * @param {number} amount - Số tiền gốc
 * @param {number} taxRate - Tỷ lệ thuế (default 10%)
 * @returns {number}
 */
function calculateTax(amount, taxRate = 0.1) {
    return Math.round(amount * taxRate);
}

/**
 * Calculate total with tax
 * @param {number} subtotal
 * @param {number} taxRate
 * @returns {object} { subtotal, tax, total }
 */
function calculateTotal(subtotal, taxRate = 0.1) {
    const tax = calculateTax(subtotal, taxRate);
    const total = subtotal + tax;
    
    return {
        subtotal,
        tax,
        total
    };
}

/**
 * Calculate discount
 * @param {number} amount
 * @param {number} discountPercent - Phần trăm giảm giá
 * @returns {number}
 */
function calculateDiscount(amount, discountPercent) {
    return Math.round(amount * (discountPercent / 100));
}

// Export for React/Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatCurrency,
        formatCurrencyDot,
        parseCurrency,
        calculateTax,
        calculateTotal,
        calculateDiscount
    };
}

// Example usage in React:
/*
import { formatCurrency, calculateTotal } from '@/utils/currency';

function OrderSummary({ items }) {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const { tax, total } = calculateTotal(subtotal);
    
    return (
        <div>
            <div>Subtotal: {formatCurrency(subtotal)}</div>
            <div>Tax (10%): {formatCurrency(tax)}</div>
            <div>Total: {formatCurrency(total)}</div>
        </div>
    );
}
*/
