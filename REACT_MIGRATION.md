# React Migration Guide

## 📋 Tổng quan

Document này hướng dẫn chi tiết cách chuyển đổi Restaurant POS UI từ **Vanilla JavaScript** sang **React.js** (sử dụng Vite). Project hiện tại đã được thiết kế với component-based structure, giúp việc migration trở nên dễ dàng và có tổ chức.

## 🎯 Mục tiêu

- ✅ Giữ nguyên UI/UX design
- ✅ Component-based architecture với React
- ✅ Reusable & maintainable code
- ✅ Type-safe với TypeScript (optional)
- ✅ State management với Context API / Zustand
- ✅ Routing với React Router
- ✅ API integration ready

---

## 🏗️ Cấu trúc Components

### 1. **Layout Components** (Shared)

#### `Sidebar` Component
```
Location: Tất cả pages
HTML: <aside class="sidebar">...</aside>
Props cần thiết:
  - activeItem: string (home|tables|customers|orders)
  
React Structure:
├── Sidebar/
│   ├── index.jsx
│   ├── Sidebar.module.css
│   └── SidebarItem.jsx
```

**Data structure:**
```javascript
const navItems = [
  { id: 'home', icon: 'fa-home', title: 'Home', path: '/home' },
  { id: 'tables', icon: 'fa-table', title: 'Tables', path: '/tables' },
  { id: 'customers', icon: 'fa-users', title: 'Customers', path: '/customers' },
  { id: 'orders', icon: 'fa-receipt', title: 'Orders', path: '/orders' }
];
```

#### `SearchBar` Component
```
Location: home.html, tables.html, orders.html, customers.html
HTML: <div class="search-bar">...</div>
Props:
  - placeholder: string
  - onSearch: function
  - value: string
```

#### `PageHeader` Component
```
Location: Tất cả pages
Props:
  - title: string
  - children: React.ReactNode (actions, search bar)
```

---

### 2. **Home Page Components**

#### `CategoryFilter` Component
```
HTML: <div class="categories-filter">...</div>
Props:
  - categories: Category[]
  - activeCategory: string
  - onCategoryChange: function

interface Category {
  id: string;
  name: string;
  icon: string;
}
```

#### `ProductGrid` Component
```
HTML: <div class="products-grid">...</div>
Props:
  - products: Product[]
  - onProductClick: function

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}
```

#### `ProductCard` Component
```
HTML: <div class="product-card">...</div>
Props:
  - product: Product
  - onClick: function
```

#### `OrderPanel` Component (Right Panel)
```
HTML: <aside class="right-panel">...</aside>
Props:
  - orderType: 'dine-in' | 'takeaway'
  - orderId: string
  - date: string
  - items: OrderItem[]
  - onContinue: function

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  extras?: string[];
  note?: string;
}
```

#### `OrderItem` Component
```
HTML: <div class="order-item">...</div>
Props:
  - item: OrderItem
  - onQuantityChange: function
  - onEdit: function
  - onDelete: function
```

#### `OrderSummary` Component
```
HTML: <div class="order-summary">...</div>
Props:
  - subtotal: number
  - tax: number
  - total: number
```

---

### 3. **Tables Page Components**

#### `TableLegend` Component
```
HTML: <div class="tables-legend">...</div>
Props:
  - onFilterClick?: function
```

#### `TablesGrid` Component
```
HTML: <div class="tables-grid">...</div>
Props:
  - tables: Table[]
  - selectedTable: string | null
  - onTableClick: function

interface Table {
  id: string;
  name: string;
  status: 'available' | 'occupied' | 'reserved';
}
```

#### `TableCard` Component
```
HTML: <div class="table-card">...</div>
Props:
  - table: Table
  - isSelected: boolean
  - onClick: function
```

---

### 4. **Customers Page Components**

#### `CustomersTable` Component
```
HTML: <div class="customers-table">...</div>
Props:
  - customers: Customer[]
  - onEdit: function
  - onMakeOrder: function

interface Customer {
  id: string;
  name: string;
  mobile: string;
  address: string;
  orders: number;
  lastActivity: string;
  totalSpend: number;
}
```

#### `CustomerRow` Component
```
HTML: <tr>...</tr>
Props:
  - customer: Customer
  - onEdit: function
  - onMakeOrder: function
```

#### `AddCustomerModal` Component
```
HTML: <div class="modal-overlay">...</div>
Props:
  - isOpen: boolean
  - onClose: function
  - onSubmit: function

interface CustomerForm {
  name: string;
  phone: string;
  address: string;
}
```

#### `TabsFilter` Component
```
HTML: <div class="customers-tabs">...</div>
Props:
  - tabs: Tab[]
  - activeTab: string
  - onTabChange: function

interface Tab {
  id: string;
  label: string;
}
```

---

### 5. **Orders Page Components**

#### `OrdersTable` Component
```
HTML: <div class="orders-table">...</div>
Props:
  - orders: Order[]
  - onEdit: function
  - onDelete: function

interface Order {
  id: string;
  details: string;
  date: string;
  time: string;
  type: 'Dine in' | 'Takeaway';
  status: 'Complete' | 'On Hold' | 'Canceled';
  price: number;
}
```

#### `OrderRow` Component
```
HTML: <tr>...</tr>
Props:
  - order: Order
  - onEdit: function
  - onDelete: function
```

#### `StatusBadge` Component
```
HTML: <span class="order-status-badge">...</span>
Props:
  - status: string
  - variant: 'complete' | 'on-hold' | 'canceled'
```

#### `Pagination` Component
```
HTML: <div class="pagination">...</div>
Props:
  - currentPage: number
  - totalPages: number
  - onPageChange: function
```

---

### 6. **Payment Page Components**

#### `PaymentForm` Component
```
HTML: <div class="payment-left">...</div>
Props:
  - total: number
  - onConfirm: function
```

#### `PaymentMethod` Component
```
HTML: <div class="payment-method">...</div>
Props:
  - method: PaymentMethodType
  - amount: number
  - isActive: boolean
  - onAmountChange: function
  - onClick: function

interface PaymentMethodType {
  id: string;
  name: string;
  type: 'cash' | 'credit';
}
```

#### `Numpad` Component
```
HTML: <div class="numpad">...</div>
Props:
  - onNumberClick: function
  - onBackspace: function
  - onConfirm: function
```

#### `PaymentSummary` Component
```
HTML: <div class="payment-summary">...</div>
Props:
  - subtotal: number
  - tax: number
  - discount: number
  - total: number
```

---

### 7. **Receipt Page Components**

#### `Receipt` Component
```
HTML: <div class="receipt-container">...</div>
Props:
  - orderInfo: OrderInfo
  - items: ReceiptItem[]
  - summary: ReceiptSummary
  - paymentMethods: PaymentMethod[]

interface OrderInfo {
  cashier: string;
  orderId: string;
  date: string;
  time: string;
}

interface ReceiptItem {
  name: string;
  quantity: number;
  rate: number;
  amount: number;
}

interface ReceiptSummary {
  subtotal: number;
  tax: number;
  total: number;
}
```

#### `ReceiptTable` Component
```
HTML: <div class="receipt-table">...</div>
Props:
  - items: ReceiptItem[]
```

---

## 📁 Cấu trúc thư mục đề xuất cho React (Vite + React)

```
restaurant-pos/
├── public/                        # Static assets
│   ├── logo.png
│   └── favicon.ico
│
├── src/
│   ├── components/
│   │   ├── common/                # Shared components
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   └── Button.module.css
│   │   │   ├── SearchBar/
│   │   │   │   ├── SearchBar.jsx
│   │   │   │   └── SearchBar.module.css
│   │   │   ├── Modal/
│   │   │   │   ├── Modal.jsx
│   │   │   │   └── Modal.module.css
│   │   │   ├── Pagination/
│   │   │   │   ├── Pagination.jsx
│   │   │   │   └── Pagination.module.css
│   │   │   └── StatusBadge/
│   │   │       ├── StatusBadge.jsx
│   │   │       └── StatusBadge.module.css
│   │   │
│   │   ├── layout/                # Layout components
│   │   │   ├── Sidebar/
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Sidebar.module.css
│   │   │   ├── PageHeader/
│   │   │   │   ├── PageHeader.jsx
│   │   │   │   └── PageHeader.module.css
│   │   │   └── MainLayout/
│   │   │       ├── MainLayout.jsx
│   │   │       └── MainLayout.module.css
│   │   │
│   │   ├── home/                  # Home page components
│   │   │   ├── CategoryFilter/
│   │   │   ├── ProductGrid/
│   │   │   ├── ProductCard/
│   │   │   ├── OrderPanel/
│   │   │   ├── OrderItem/
│   │   │   └── OrderSummary/
│   │   │
│   │   ├── tables/                # Tables page components
│   │   │   ├── TableLegend/
│   │   │   ├── TablesGrid/
│   │   │   └── TableCard/
│   │   │
│   │   ├── customers/             # Customers page components
│   │   │   ├── CustomersTable/
│   │   │   ├── CustomerRow/
│   │   │   ├── AddCustomerModal/
│   │   │   └── TabsFilter/
│   │   │
│   │   ├── orders/                # Orders page components
│   │   │   ├── OrdersTable/
│   │   │   └── OrderRow/
│   │   │
│   │   ├── payment/               # Payment page components
│   │   │   ├── PaymentForm/
│   │   │   ├── PaymentMethod/
│   │   │   ├── Numpad/
│   │   │   └── PaymentSummary/
│   │   │
│   │   └── receipt/               # Receipt page components
│   │       ├── Receipt/
│   │       └── ReceiptTable/
│   │
│   ├── pages/                     # Page components (React Router)
│   │   ├── HomePage.jsx           # Menu ordering page
│   │   ├── TablesPage.jsx         # Tables management
│   │   ├── CustomersPage.jsx      # Customers list
│   │   ├── OrdersPage.jsx         # Orders history
│   │   ├── PaymentPage.jsx        # Payment processing
│   │   └── ReceiptPage.jsx        # Receipt display
│   │
│   ├── hooks/                     # Custom React hooks
│   │   ├── useCart.js
│   │   ├── useOrders.js
│   │   ├── useCustomers.js
│   │   ├── usePayment.js
│   │   ├── useTables.js
│   │   ├── useLocalStorage.js
│   │   └── useDebounce.js
│   │
│   ├── context/                   # Context API providers
│   │   ├── CartContext.jsx
│   │   ├── TablesContext.jsx
│   │   ├── CustomersContext.jsx
│   │   └── OrdersContext.jsx
│   │
│   ├── services/                  # API services
│   │   ├── api.js                 # Base API config
│   │   ├── productsService.js
│   │   ├── ordersService.js
│   │   ├── customersService.js
│   │   └── tablesService.js
│   │
│   ├── utils/                     # Utility functions
│   │   ├── currency.js            # From UI/assets/js/utils/
│   │   ├── constants.js           # From UI/assets/js/utils/
│   │   └── helpers.js             # From UI/assets/js/utils/
│   │
│   ├── styles/                    # Global styles
│   │   ├── globals.css            # Global styles (from base.css)
│   │   └── variables.css          # CSS variables
│   │
│   ├── App.jsx                    # Main App component with Router
│   ├── main.jsx                   # Entry point (ReactDOM.render)
│   └── index.css                  # Main CSS imports
│
├── .gitignore
├── package.json
├── vite.config.js                 # Vite configuration
├── eslint.config.js               # ESLint config
└── README.md
```

### 📝 File Structure Examples:

#### Component Example:
```
src/components/home/ProductCard/
├── ProductCard.jsx               # Component logic
└── ProductCard.module.css        # Scoped CSS
```

#### Page Example:
```
src/pages/
├── HomePage.jsx                  # Full page component
├── TablesPage.jsx
└── CustomersPage.jsx
```

---

## 🔄 Migration Strategy

### Phase 1: Setup & Base Components
1. Setup React/Next.js project
2. Install dependencies (React, Next.js, CSS Modules/Tailwind)
3. Create base components: Button, Modal, SearchBar
4. Setup routing

### Phase 2: Layout Components
1. Convert Sidebar → React component with React Router
2. Create PageHeader component
3. Create MainLayout wrapper

### Phase 3: Page by Page Migration
1. **Home page** (most complex, good starting point)
   - CategoryFilter
   - ProductGrid & ProductCard
   - OrderPanel & OrderItem
   - OrderSummary

2. **Tables page** (simpler)
   - TableLegend
   - TablesGrid & TableCard

3. **Customers page**
   - CustomersTable & CustomerRow
   - AddCustomerModal
   - TabsFilter

4. **Orders page**
   - OrdersTable & OrderRow
   - StatusBadge
   - Pagination

5. **Payment page**
   - PaymentForm
   - PaymentMethod
   - Numpad

6. **Receipt page**
   - Receipt component
   - Print functionality

### Phase 4: State Management
1. Implement Context API or Redux
2. Create custom hooks
3. Connect components to state

### Phase 5: API Integration
1. Create API services
2. Connect to backend
3. Handle loading & error states

---

## 💡 Key Considerations for React Migration

### State Management
```javascript
// Example: Cart Context
const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [orderType, setOrderType] = useState('dine-in');
  
  const addItem = (product) => {
    // Logic
  };
  
  const removeItem = (id) => {
    // Logic
  };
  
  const updateQuantity = (id, quantity) => {
    // Logic
  };
  
  const calculateTotal = () => {
    // Logic
  };
  
  return (
    <CartContext.Provider value={{
      items,
      orderType,
      addItem,
      removeItem,
      updateQuantity,
      calculateTotal
    }}>
      {children}
    </CartContext.Provider>
  );
}
```

### Custom Hooks
```javascript
// useCart.js
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}

// useFormatCurrency.js
export function useFormatCurrency() {
  return (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };
}
```

### Component Example
```jsx
// ProductCard.jsx
import styles from './ProductCard.module.css';
import { useCart } from '@/hooks/useCart';
import { useFormatCurrency } from '@/hooks/useFormatCurrency';

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const formatCurrency = useFormatCurrency();
  
  const handleClick = () => {
    addItem(product);
  };
  
  return (
    <div className={styles.card} onClick={handleClick}>
      <img 
        src={product.image} 
        alt={product.name}
        className={styles.image}
      />
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.price}>
        {formatCurrency(product.price)}
      </p>
    </div>
  );
}
```

---

## 🎯 Benefits of Current Structure

1. ✅ **Clear separation** - Mỗi phần UI đã độc lập
2. ✅ **Reusable** - Components có thể tái sử dụng
3. ✅ **Modular CSS** - Styles đã được tách riêng theo page
4. ✅ **Data attributes** - Sử dụng data-* cho props
5. ✅ **Semantic HTML** - Dễ convert sang JSX
6. ✅ **Event-driven** - JavaScript events → React handlers

---

## 📝 Checklist khi migrate một component

- [ ] Tạo folder component
- [ ] Tạo file JSX
- [ ] Tạo file CSS Module
- [ ] Define Props interface (TypeScript)
- [ ] Extract logic vào custom hooks
- [ ] Add prop validation (PropTypes/TypeScript)
- [ ] Test component độc lập
- [ ] Add to Storybook (optional)
- [ ] Update documentation

---

Với cấu trúc hiện tại, việc migrate sang React sẽ rất smooth và organized! 🚀
