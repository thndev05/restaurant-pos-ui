# Restaurant POS System - UI

Giao diện quản lý nhà hàng POS được thiết kế hiện đại và đẹp mắt.

## Cấu trúc Project

```
UI/
├── assets/
│   ├── css/
│   │   ├── base.css          # Base styles & CSS variables
│   │   ├── sidebar.css       # Sidebar navigation styles
│   │   ├── home.css          # Home page styles
│   │   ├── tables.css        # Tables page styles
│   │   ├── orders.css        # Orders page styles
│   │   ├── customers.css     # Customers page styles
│   │   ├── payment.css       # Payment page styles
│   │   ├── receipt.css       # Receipt page styles
│   │   └── styles.css        # Legacy combined file (deprecated)
│   └── js/
│       ├── home.js           # JavaScript cho trang Home
│       ├── tables.js         # JavaScript cho trang Tables
│       ├── orders.js         # JavaScript cho trang Orders
│       ├── customers.js      # JavaScript cho trang Customers
│       ├── payment.js        # JavaScript cho trang Payment
│       └── utils/            # ⭐ Utility functions (ready for React)
│           ├── currency.js   # Currency formatting
│           ├── constants.js  # App constants
│           └── helpers.js    # Helper functions
├── home.html                 # Trang đặt món và menu
├── tables.html               # Trang quản lý bàn
├── orders.html               # Trang lịch sử đơn hàng
├── customers.html            # Trang quản lý khách hàng
├── payment.html              # Trang thanh toán
├── receipt.html              # Trang hóa đơn/receipt
├── index.html                # Landing page
├── README.md
└── REACT_MIGRATION.md        # ⭐ Hướng dẫn migrate sang React
```

## Các trang đã hoàn thành

### 1. Home (home.html)
- Hiển thị menu món ăn với hình ảnh
- Phân loại theo categories (Burger, Pizza, Drink, Desert, Appetizer)
- Panel bên phải hiển thị chi tiết đơn hàng
- Chức năng tìm kiếm món ăn
- Thêm/xóa/chỉnh sửa món trong đơn hàng
- Tính toán tự động subtotal, tax và total
- Nút Continue để chuyển sang trang Payment

### 2. Tables (tables.html)
- Hiển thị danh sách các bàn
- 3 trạng thái: Available (xanh), Occupied (đỏ), Reserved (vàng)
- Tìm kiếm bàn
- Click vào bàn để xem chi tiết/thay đổi trạng thái
- Nút "Select & Pay" để thanh toán cho bàn đã chọn

### 3. Orders (orders.html)
- Hiển thị lịch sử đơn hàng dạng bảng
- 2 tab: Order history và Orders on hold
- Các trạng thái: Complete, On Hold, Canceled
- Chức năng tìm kiếm theo Order ID
- Filter theo Date và Order Status
- Phân trang
- Chỉnh sửa và xóa đơn hàng

### 4. Customers (customers.html) ⭐ NEW
- Hiển thị danh sách khách hàng
- Thông tin: Name, Mobile, Address, Orders, Last activity, Total spend
- 2 tab: All customers và Recent customers
- Tìm kiếm khách hàng
- Modal "Add Customer" với form đẹp
- Nút "Make order" cho từng khách hàng
- Chỉnh sửa thông tin khách hàng
- Phân trang

### 5. Payment (payment.html) ⭐ NEW
- Form thanh toán với nhiều phương thức
- Choose payment method: Cash, Credit
- Numpad để nhập số tiền
- Hiển thị số tiền còn thiếu/thừa
- Panel Order Details bên phải
- Nút "Choose Customer" để chọn khách hàng
- Add Discount 30%
- Nút "Confirm payment" để hoàn tất

### 6. Receipt (receipt.html) ⭐ NEW
- Hóa đơn in được (print-friendly)
- Thông tin: Restaurant name, Cashier, Order ID, Date, Time
- Bảng items với Quantity, Rate, Amount
- Tổng kết: Subtotal, Tax, Total amount
- Hiển thị các phương thức thanh toán đã dùng
- Nút "Print invoice" để in hóa đơn

## Tính năng

### Design Features
- ✅ Modern và clean interface
- ✅ Sidebar navigation với icons
- ✅ Responsive design
- ✅ Color-coded status badges
- ✅ Smooth animations và transitions
- ✅ Card-based layout
- ✅ Professional color scheme
- ✅ Modular CSS (chia thành nhiều file nhỏ)

### Interactive Features
- ✅ Category filtering
- ✅ Search functionality
- ✅ Add to cart
- ✅ Quantity controls
- ✅ Order management
- ✅ Table status management
- ✅ Order history tracking
- ✅ Customer management
- ✅ Payment processing với numpad
- ✅ Receipt generation
- ✅ Print invoice
- ✅ Pagination

## Cách sử dụng

1. Mở file `home.html` trong trình duyệt để xem trang chủ
2. Sử dụng sidebar để di chuyển giữa các trang:
   - 🏠 Home: Đặt món
   - 📋 Tables: Quản lý bàn
   - � Customers: Quản lý khách hàng
   - �📋 Orders: Xem lịch sử đơn hàng

### Quy trình làm việc:
1. **Home**: Chọn món ăn → Thêm vào giỏ hàng → Click "Continue"
2. **Payment**: Nhập số tiền thanh toán → Chọn phương thức → "Confirm payment"
3. **Receipt**: Xem hóa đơn → Click "Print invoice" để in

## Công nghệ sử dụng

- **HTML5**: Cấu trúc trang web (component-based structure)
- **CSS3**: Styling với modern features (Grid, Flexbox, Variables)
  - Chia thành các module: base, sidebar, home, tables, orders, customers, payment, receipt
- **JavaScript**: Interactive functionality + Utility functions
  - **Utils**: currency.js, constants.js, helpers.js (sẵn sàng cho React)
- **Font Awesome**: Icons
- **Unsplash**: Hình ảnh demo

## Đơn vị tiền tệ

- **Currency**: VND (Vietnamese Dong)
- **Format**: 1.000.000 VND (dấu chấm ngăn cách hàng nghìn)
- **Tax**: 5% VAT (có thể điều chỉnh trong constants.js)

## 🔄 React Migration Ready

Project đã được chuẩn bị sẵn sàng để migrate sang **React.js** (sử dụng Vite):

### Utils Ready to Import
- **currency.js**: `formatCurrency()`, `calculateTax()`, `calculateTotal()` - Hỗ trợ CommonJS và ES6 modules
- **constants.js**: Tất cả constants (ORDER_TYPES, TABLE_STATUS, PAYMENT_METHODS, PRODUCT_CATEGORIES, VALIDATION rules)
- **helpers.js**: Utility functions (formatDate, debounce, storage, validation, search/sort)

### Component-based HTML Structure
Mỗi page được chia thành các sections rõ ràng, dễ dàng chuyển thành React components:
- Sidebar → `<Sidebar />` component  
- Page header → `<PageHeader />` component
- Product grid → `<ProductGrid />` component
- Order panel → `<OrderPanel />` component
- Table cards → `<TableCard />` component
- ...

### Migration Guides
- **REACT_SETUP.md**: Complete setup guide với Vite + React (từ zero đến running app)
- **REACT_MIGRATION.md**: Chi tiết 35+ components cần tạo, props interfaces, folder structure
- **QUICK_START.md**: Best practices và step-by-step conversion examples

### Tech Stack cho React
- ⚡ **Vite** - Build tool nhanh
- 🎨 **CSS Modules** - Scoped styling
- 🧭 **React Router** - Client-side routing
- 🗃️ **Context API / Zustand** - State management
- 🔄 **React Query** - API & data fetching
- 🎭 **React Icons** - Icon library

Xem chi tiết trong `REACT_SETUP.md`, `REACT_MIGRATION.md` và `QUICK_START.md`!

## Màu sắc chủ đạo

- Primary Blue: #4285F4
- Background Gray: #F5F5F5
- White: #FFFFFF
- Text Dark: #1F2937
- Green (Complete): #10B981
- Red (Canceled): #EF4444
- Yellow (Reserved/On Hold): #F59E0B

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## CSS Architecture

CSS được tổ chức theo module:
- **base.css**: Reset, variables, common components (buttons, forms, modals)
- **sidebar.css**: Sidebar navigation styles
- **[page].css**: Page-specific styles (home, tables, orders, customers, payment, receipt)

Điều này giúp:
- ✅ Dễ maintain và debug
- ✅ Load faster (chỉ load CSS cần thiết)
- ✅ Tránh conflict giữa các trang
- ✅ Tái sử dụng code tốt hơn

## Notes

- Hình ảnh hiện đang sử dụng từ Unsplash (demo)
- Có thể thay thế bằng hình ảnh thật của nhà hàng
- JavaScript đã được implement cho các tương tác cơ bản
- Có thể mở rộng thêm backend API để lưu trữ dữ liệu thực
- Receipt page có print styles riêng
- **Đơn vị tiền**: VND (Vietnamese Dong)
- **Utility functions** sẵn sàng cho React migration

## 🚀 React Migration Ready

Project đã được cấu trúc để dễ dàng chuyển sang React:

- ✅ **Component structure** - HTML đã tổ chức theo components
- ✅ **Utility functions** - currency.js, helpers.js, constants.js
- ✅ **Modular CSS** - CSS Modules ready
- ✅ **Documentation** - Xem `REACT_MIGRATION.md` để biết chi tiết

### Các file utilities:
- **currency.js** - Format tiền tệ, tính tax, discount
- **constants.js** - Tất cả constants (status, categories, configs)
- **helpers.js** - Utility functions (date, validation, storage)

Tất cả đều có:
- ✅ JSDoc comments
- ✅ Export cho CommonJS và ES6
- ✅ Usage examples
- ✅ Sẵn sàng import vào React

## Tính năng có thể mở rộng

- [ ] Kết nối với backend API
- [ ] Authentication/Authorization
- [ ] Real-time order updates
- [ ] Payment gateway integration
- [ ] Kitchen display system
- [ ] Inventory management
- [ ] Reports and analytics
- [ ] Multi-language support
- [ ] Dark mode
- [ ] QR code for table ordering
- [ ] Loyalty program integration

---

Được thiết kế và phát triển cho Restaurant POS System
