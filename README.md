# DFN Store - Game Top-up Service

DFN Store adalah aplikasi web full-stack untuk layanan top-up game yang memungkinkan pengguna membeli kredit dalam game dengan integrasi pembayaran Midtrans yang aman.

## 🚀 Fitur Utama

### User Features
- **Autentikasi Pengguna**: Registrasi dan login dengan JWT
- **Katalog Produk**: Jelajahi berbagai game dan item top-up
- **Keranjang & Checkout**: Sistem pembelian yang lengkap
- **Pembayaran Midtrans**: Integrasi payment gateway yang aman
- **Riwayat Transaksi**: Tracking status pembelian real-time
- **Profil User**: Manajemen akun dan data pribadi

### Admin Features
- **Dashboard Admin**: Panel kontrol dengan statistik lengkap
- **Manajemen Produk**: CRUD operations untuk game products
- **Manajemen Item**: Kelola item top-up dan pricing
- **Manajemen Orders**: Monitor dan update status transaksi
- **Laporan PDF**: Generate laporan transaksi dan revenue

## 🏗️ Arsitektur Aplikasi

### Frontend (React.js)
```
frontend/
├── src/
│   ├── components/          # Komponen reusable
│   │   ├── AdminNavbar.jsx  # Navigation bar untuk admin panel
│   │   ├── AdminSidebar.jsx # Sidebar navigation admin
│   │   ├── Alert.jsx        # Komponen notifikasi
│   │   ├── Footer.jsx       # Footer website
│   │   ├── LoadingSpinner.jsx # Loading indicator
│   │   ├── Navbar.jsx       # Navigation bar utama
│   │   └── ProtectedRoute.jsx # Route protection middleware
│   │
│   ├── pages/               # Halaman-halaman aplikasi
│   │   ├── admin/           # Halaman admin panel
│   │   │   ├── Dashboard.jsx # Dashboard statistik admin
│   │   │   ├── Items.jsx    # Manajemen item top-up
│   │   │   ├── Orders.jsx   # Manajemen pesanan
│   │   │   └── Products.jsx # Manajemen produk game
│   │   │
│   │   ├── auth/            # Halaman autentikasi
│   │   │   ├── Login.jsx    # Halaman login
│   │   │   └── Register.jsx # Halaman registrasi
│   │   │
│   │   └── user/            # Halaman user
│   │       ├── Home.jsx     # Homepage dengan katalog
│   │       ├── Payment.jsx  # Halaman pembayaran Midtrans
│   │       ├── ProductDetail.jsx # Detail produk game
│   │       ├── Profile.jsx  # Profil pengguna
│   │       └── Transactions.jsx # Riwayat transaksi
│   │
│   ├── context/             # React Context untuk state management
│   │   └── AuthContext.jsx  # Context untuk autentikasi
│   │
│   ├── utils/               # Utility functions
│   │   ├── api.js          # Konfigurasi axios dan API calls
│   │   └── helpers.js      # Helper functions (formatters, etc.)
│   │
│   ├── css/                 # Styling files
│   └── App.jsx             # Root component dengan routing
```

### Backend (Node.js + Express)
```
backend/
├── src/
│   ├── config/              # Konfigurasi aplikasi
│   │   ├── database.js      # Konfigurasi MySQL connection
│   │   ├── database.sql     # Schema database dan sample data
│   │   └── app.js          # Konfigurasi Express app
│   │
│   ├── controllers/         # HTTP request handlers
│   │   ├── AuthController.js    # Authentication endpoints
│   │   ├── ItemController.js    # Item management endpoints
│   │   ├── OrderController.js   # Order & payment endpoints
│   │   ├── ProductController.js # Product management endpoints
│   │   ├── ReportController.js  # Report generation endpoints
│   │   └── UserController.js    # User management endpoints
│   │
│   ├── middlewares/         # Custom middleware
│   │   ├── auth.js         # JWT authentication & role-based access
│   │   ├── upload.js       # File upload handling (multer)
│   │   └── validation.js   # Request validation middleware
│   │
│   ├── models/              # Data models (MySQL queries)
│   │   ├── Item.js         # Item model untuk top-up items
│   │   ├── Order.js        # Order model untuk transaksi
│   │   ├── Product.js      # Product model untuk game products
│   │   └── User.js         # User model untuk autentikasi
│   │
│   ├── repositories/        # Data access layer
│   │   ├── ItemRepository.js    # Item database operations
│   │   ├── OrderRepository.js   # Order database operations
│   │   ├── ProductRepository.js # Product database operations
│   │   └── UserRepository.js    # User database operations
│   │
│   ├── routes/              # API route definitions
│   │   ├── auth.js         # Authentication routes (/api/auth)
│   │   ├── items.js        # Item routes (/api/items)
│   │   ├── orders.js       # Order routes (/api/orders)
│   │   ├── products.js     # Product routes (/api/products)
│   │   ├── reports.js      # Report routes (/api/reports)
│   │   └── users.js        # User routes (/api/users)
│   │
│   ├── services/            # Business logic layer
│   │   ├── AuthService.js      # Authentication business logic
│   │   ├── ItemService.js      # Item management logic
│   │   ├── OrderService.js     # Order & payment logic
│   │   ├── ProductService.js   # Product management logic
│   │   └── ReportService.js    # Report generation logic
│   │
│   └── utils/               # Utility functions
│       ├── helpers.js      # General helper functions
│       ├── midtrans.js     # Midtrans payment integration
│       ├── pdfGenerator.js # PDF report generation
│       └── response.js     # Standardized API response format
│
├── uploads/                 # File upload storage
└── package.json            # Dependencies dan scripts
```

## 🛠️ Tech Stack

### Frontend
- **React.js 18** - UI Framework
- **Vite** - Build tool dan dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client untuk API calls
- **Tailwind CSS** - Utility-first CSS framework
- **SweetAlert2** - Beautiful popup alerts
- **Midtrans Snap** - Payment gateway frontend SDK

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database (migrated from PostgreSQL)
- **JWT** - Token-based authentication
- **bcrypt** - Password hashing
- **multer** - File upload handling
- **PDFKit** - PDF report generation
- **Midtrans Node.js** - Payment gateway backend SDK

## 📋 Prerequisites

Sebelum menjalankan aplikasi, pastikan Anda memiliki:

- **Node.js** (v16 atau lebih tinggi)
- **MySQL** server
- **Midtrans Account** (Sandbox untuk development)

## ⚙️ Installation & Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd dfn-store
```

### 2. Setup Backend
```bash
cd backend
npm install

# Copy environment variables
cp .env.example .env

# Edit .env file dengan konfigurasi Anda:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=dfn_store
MIDTRANS_SERVER_KEY=your_midtrans_server_key
MIDTRANS_CLIENT_KEY=your_midtrans_client_key
JWT_SECRET=your_jwt_secret
```

### 3. Setup Database
```bash
# Import schema ke MySQL
mysql -u root -p dfn_store < src/config/database.sql
```

### 4. Setup Frontend
```bash
cd frontend
npm install

# Update Midtrans Client Key di index.html
# Ganti "SB-Mid-client-placeholder" dengan client key Midtrans Anda
```

### 5. Run Application
```bash
# Terminal 1 - Backend (port 3000)
cd backend
npm run dev

# Terminal 2 - Frontend (port 5000)
cd frontend
npm run dev
```

## 🔐 Authentication & Authorization

### Role-Based Access Control
- **User**: Akses ke homepage, product detail, payment, transactions, profile
- **Admin**: Akses ke admin dashboard, product/item/order management, reports

### Login Redirection Logic
- **Admin login** → Redirect ke `/admin/dashboard`
- **User login** → Redirect ke homepage `/`

## 💳 Payment Integration

### Midtrans Implementation
- **Sandbox Environment** untuk development
- **Snap Payment** untuk popup payment
- **Hosted Payment Page** sebagai fallback
- **Webhook Notification** untuk update status otomatis
- **SweetAlert2** untuk user-friendly notifications

### Supported Payment Status
- `pending` - Menunggu pembayaran
- `success` - Pembayaran berhasil
- `failed` - Pembayaran gagal
- `cancelled` - Pembayaran dibatalkan

## 📊 Admin Dashboard Features

### Dashboard Statistics
- Total Revenue dengan breakdown bulanan
- Jumlah total pesanan
- Pesanan hari ini
- Pengguna aktif
- Status sistem (Database, Payment Gateway, API Server)

### Management Modules
- **Products**: Kelola game products dengan upload gambar
- **Items**: Kelola item top-up dengan pricing
- **Orders**: Monitor dan update status transaksi
- **Reports**: Generate PDF laporan transaksi dan revenue

## 🎨 UI/UX Design

### Design Principles
- **Clean & Modern**: Interface yang bersih dan profesional
- **Responsive**: Optimized untuk desktop dan mobile
- **User-Friendly**: Navigasi yang intuitif
- **Accessible**: Mengikuti best practices accessibility

### Color Scheme
- **Primary**: Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)
- **Neutral**: Gray (#6B7280)

## 🔧 Development Workflow

### Code Structure
- **Clean Architecture**: Separation of concerns dengan layers yang jelas
- **RESTful API**: Standar REST untuk semua endpoints
- **Component-Based**: Reusable React components
- **Modular Backend**: Organized dalam controllers, services, repositories

### Development Scripts
```bash
# Backend
npm run dev          # Start development server with nodemon
npm start           # Start production server

# Frontend  
npm run dev         # Start Vite dev server
npm run build       # Build untuk production
npm run preview     # Preview build results
```

## 🚀 Deployment

### Environment Variables
Pastikan semua environment variables ter-set dengan benar:

```env
# Database
DB_HOST=your_database_host
DB_USER=your_database_user  
DB_PASSWORD=your_database_password
DB_NAME=dfn_store

# Midtrans
MIDTRANS_SERVER_KEY=your_server_key
MIDTRANS_CLIENT_KEY=your_client_key
MIDTRANS_IS_PRODUCTION=false

# Security
JWT_SECRET=your_jwt_secret_key
```

### Production Considerations
- Gunakan **Midtrans Production** environment
- Setup **HTTPS** untuk secure payment
- Configure **CORS** policy
- Setup **Database backup** strategy
- Monitor **error logs** dan performance

## 🤝 Kontributor

### Struktur Tim Pengembangan
- **Frontend Developer**: Bertanggung jawab atas UI/UX, React components, payment integration
- **Backend Developer**: Mengelola API, database design, business logic, security
- **Full-Stack Developer**: Mengintegrasikan frontend dan backend, deployment setup

### Kontribusi Guidelines
1. Follow **clean code principles**
2. Maintain **consistent naming conventions**
3. Write **meaningful commit messages**
4. Test semua features sebelum merge
5. Update dokumentasi untuk changes yang significant

## 📝 API Documentation

### Authentication Endpoints
```
POST /api/auth/register    # User registration
POST /api/auth/login       # User login
GET  /api/auth/profile     # Get user profile
PUT  /api/auth/profile     # Update user profile
```

### Product & Item Endpoints
```
GET    /api/products       # Get all products
GET    /api/products/:id   # Get product by ID
POST   /api/products       # Create product (admin)
PUT    /api/products/:id   # Update product (admin)
DELETE /api/products/:id   # Delete product (admin)

GET    /api/items          # Get items by product
POST   /api/items          # Create item (admin)
PUT    /api/items/:id      # Update item (admin)
DELETE /api/items/:id      # Delete item (admin)
```

### Order & Payment Endpoints
```
POST   /api/orders              # Create new order
GET    /api/orders/my-orders    # Get user orders
GET    /api/orders/:id          # Get order by ID
POST   /api/orders/:id/payment  # Create payment token
POST   /api/orders/midtrans/notification # Webhook endpoint

# Admin only
GET    /api/orders              # Get all orders
PUT    /api/orders/:id/status   # Update order status
GET    /api/orders/admin/dashboard-stats # Dashboard statistics
```

## 🐛 Troubleshooting

### Common Issues
1. **Database Connection Error**
   - Pastikan MySQL service running
   - Verify credentials di .env file
   - Check database name sudah dibuat

2. **Midtrans Payment Tidak Muncul**
   - Verify Midtrans keys di .env dan index.html
   - Check browser console untuk error
   - Pastikan server key dan client key match

3. **Admin Dashboard Force Close**
   - Check user role di database (harus 'admin')
   - Verify JWT token masih valid
   - Check console untuk authentication errors

4. **File Upload Gagal**
   - Pastikan uploads/ directory ada dan writable
   - Check file size limits di config
   - Verify multer middleware configuration

## 📞 Support & Contact

Untuk pertanyaan teknis atau bug reports:
1. Check dokumentasi ini terlebih dahulu
2. Review error logs di browser console dan server logs
3. Pastikan semua dependencies ter-install dengan benar
4. Verify environment configuration

---

**DFN Store** - Professional Game Top-up Service Platform
*Built with ❤️ using modern web technologies*