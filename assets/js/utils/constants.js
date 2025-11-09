// Constants and Configuration
// Sẵn sàng để chuyển sang React/Next.js

// Currency Settings
export const CURRENCY = {
    CODE: 'VND',
    SYMBOL: '₫',
    NAME: 'Vietnamese Dong',
    LOCALE: 'vi-VN'
};

// Tax Settings
export const TAX_RATE = 0.05; // 5% VAT (có thể thay đổi thành 10% cho VN)

// Order Types
export const ORDER_TYPES = {
    DINE_IN: 'dine-in',
    TAKEAWAY: 'takeaway',
    DELIVERY: 'delivery'
};

// Order Status
export const ORDER_STATUS = {
    PENDING: 'pending',
    PREPARING: 'preparing',
    READY: 'ready',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
    ON_HOLD: 'on-hold'
};

// Table Status
export const TABLE_STATUS = {
    AVAILABLE: 'available',
    OCCUPIED: 'occupied',
    RESERVED: 'reserved',
    CLEANING: 'cleaning'
};

// Payment Methods
export const PAYMENT_METHODS = {
    CASH: 'cash',
    CREDIT_CARD: 'credit',
    DEBIT_CARD: 'debit',
    MOMO: 'momo',
    ZALOPAY: 'zalopay',
    BANKING: 'banking'
};

// Product Categories
export const PRODUCT_CATEGORIES = {
    ALL: 'all',
    BURGER: 'burger',
    PIZZA: 'pizza',
    DRINK: 'drink',
    DESSERT: 'dessert',
    APPETIZER: 'appetizer',
    MAIN_COURSE: 'main-course',
    SEAFOOD: 'seafood',
    VEGETARIAN: 'vegetarian'
};

// Category Display Names (Vietnamese)
export const CATEGORY_NAMES = {
    [PRODUCT_CATEGORIES.ALL]: 'Tất cả',
    [PRODUCT_CATEGORIES.BURGER]: 'Burger',
    [PRODUCT_CATEGORIES.PIZZA]: 'Pizza',
    [PRODUCT_CATEGORIES.DRINK]: 'Đồ uống',
    [PRODUCT_CATEGORIES.DESSERT]: 'Tráng miệng',
    [PRODUCT_CATEGORIES.APPETIZER]: 'Khai vị',
    [PRODUCT_CATEGORIES.MAIN_COURSE]: 'Món chính',
    [PRODUCT_CATEGORIES.SEAFOOD]: 'Hải sản',
    [PRODUCT_CATEGORIES.VEGETARIAN]: 'Chay'
};

// Status Colors
export const STATUS_COLORS = {
    [ORDER_STATUS.COMPLETED]: 'green',
    [ORDER_STATUS.ON_HOLD]: 'yellow',
    [ORDER_STATUS.CANCELLED]: 'red',
    [ORDER_STATUS.PREPARING]: 'blue',
    [TABLE_STATUS.AVAILABLE]: 'blue',
    [TABLE_STATUS.OCCUPIED]: 'red',
    [TABLE_STATUS.RESERVED]: 'yellow'
};

// Pagination
export const ITEMS_PER_PAGE = {
    CUSTOMERS: 10,
    ORDERS: 10,
    PRODUCTS: 20
};

// Price Ranges (for filters)
export const PRICE_RANGES = [
    { min: 0, max: 50000, label: 'Dưới 50.000đ' },
    { min: 50000, max: 100000, label: '50.000đ - 100.000đ' },
    { min: 100000, max: 200000, label: '100.000đ - 200.000đ' },
    { min: 200000, max: 500000, label: '200.000đ - 500.000đ' },
    { min: 500000, max: Infinity, label: 'Trên 500.000đ' }
];

// Restaurant Info
export const RESTAURANT_INFO = {
    NAME: 'Foody Restaurant',
    ADDRESS: '123 Đường ABC, Quận XYZ, TP.HCM',
    PHONE: '0123 456 789',
    EMAIL: 'contact@foody.vn',
    WEBSITE: 'www.foody.vn'
};

// Time Formats
export const DATE_FORMAT = 'DD/MM/YYYY';
export const TIME_FORMAT = 'HH:mm';
export const DATETIME_FORMAT = 'DD/MM/YYYY HH:mm';

// API Endpoints (for future backend integration)
export const API_ENDPOINTS = {
    PRODUCTS: '/api/products',
    CATEGORIES: '/api/categories',
    ORDERS: '/api/orders',
    CUSTOMERS: '/api/customers',
    TABLES: '/api/tables',
    PAYMENTS: '/api/payments',
    RECEIPTS: '/api/receipts'
};

// Local Storage Keys
export const STORAGE_KEYS = {
    CART: 'restaurant_cart',
    USER: 'restaurant_user',
    SETTINGS: 'restaurant_settings',
    DRAFT_ORDER: 'restaurant_draft_order'
};

// Validation Rules
export const VALIDATION = {
    PHONE: {
        REGEX: /^(0|\+84)[0-9]{9,10}$/,
        MESSAGE: 'Số điện thoại không hợp lệ'
    },
    EMAIL: {
        REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        MESSAGE: 'Email không hợp lệ'
    },
    NAME: {
        MIN_LENGTH: 2,
        MAX_LENGTH: 100,
        MESSAGE: 'Tên phải có từ 2-100 ký tự'
    }
};

// Default Values
export const DEFAULTS = {
    TABLE_COUNT: 20,
    ORDER_TYPE: ORDER_TYPES.DINE_IN,
    PAYMENT_METHOD: PAYMENT_METHODS.CASH,
    CATEGORY: PRODUCT_CATEGORIES.ALL
};

// Feature Flags (for gradual feature rollout)
export const FEATURES = {
    ONLINE_PAYMENT: true,
    DELIVERY: false,
    LOYALTY_PROGRAM: false,
    RESERVATION: true,
    KITCHEN_DISPLAY: false
};

// Export for CommonJS (Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CURRENCY,
        TAX_RATE,
        ORDER_TYPES,
        ORDER_STATUS,
        TABLE_STATUS,
        PAYMENT_METHODS,
        PRODUCT_CATEGORIES,
        CATEGORY_NAMES,
        STATUS_COLORS,
        ITEMS_PER_PAGE,
        PRICE_RANGES,
        RESTAURANT_INFO,
        DATE_FORMAT,
        TIME_FORMAT,
        DATETIME_FORMAT,
        API_ENDPOINTS,
        STORAGE_KEYS,
        VALIDATION,
        DEFAULTS,
        FEATURES
    };
}

// Usage in React:
/*
import { CURRENCY, TAX_RATE, ORDER_STATUS } from '@/utils/constants';

function OrderCard({ order }) {
    const statusColor = STATUS_COLORS[order.status];
    
    return (
        <div className={`order-card status-${statusColor}`}>
            <h3>Order #{order.id}</h3>
            <p>Status: {order.status}</p>
            <p>Total: {order.total} {CURRENCY.CODE}</p>
        </div>
    );
}
*/
