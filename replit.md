# DFN Store - Game Top-up Service

## Overview
DFN Store is a comprehensive full-stack web application for game top-up services. The application allows users to purchase in-game credits for various games with secure payment processing through Midtrans integration.

## Project Architecture

### Frontend
- **Framework**: React.js (JavaScript, not TypeScript)
- **State Management**: React Hooks (useState, useEffect, useContext)
- **Routing**: react-router-dom
- **HTTP Client**: axios
- **Styling**: Tailwind CSS (responsive design)
- **Port**: 5000

### Backend  
- **Framework**: Node.js with Express.js
- **Architecture**: Clean Architecture principles
- **API Style**: RESTful API
- **Database**: MySQL (external database as per user requirement)
- **Authentication**: JWT with bcrypt password hashing
- **File Upload**: multer for image handling
- **PDF Generation**: pdfkit for reports
- **Payment Gateway**: Midtrans Sandbox integration
- **Port**: 3000

## Key Features
1. **User Authentication**: Registration/login with JWT tokens
2. **Role-based Access**: Admin and User roles
3. **Product Catalog**: Game products with purchasable items
4. **Shopping Cart & Checkout**: Complete purchasing flow
5. **Payment Integration**: Midtrans Sandbox for secure payments
6. **Admin Panel**: Full CRUD operations for products, items, and orders
7. **File Management**: Image uploads for products and profiles
8. **PDF Reports**: Generate transaction reports
9. **Transaction History**: User order tracking

## Project Structure

```
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── auth/ (login, register)
│   │   │   ├── user/ (home, product details, payments, etc.)
│   │   │   └── admin/ (dashboard, CRUD operations)
│   │   ├── components/ (reusable components)
│   │   └── css/ (styling files)
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/ (database, app configuration)
│   │   ├── controllers/ (HTTP request handlers)
│   │   ├── middlewares/ (auth, validation)
│   │   ├── models/ (data schemas)
│   │   ├── repositories/ (database interactions)
│   │   ├── routes/ (API endpoints)
│   │   ├── services/ (business logic)
│   │   └── utils/ (helper functions)
│   ├── uploads/ (file storage)
│   └── package.json
```

## Current Status
- ✅ Project structure setup complete
- ✅ Frontend React app with Tailwind CSS configured
- ✅ Backend Express server configured for MySQL (external connection)
- ✅ Development workflows configured and running
- ✅ Database schema MySQL ready (connects to user's local MySQL)
- ✅ Authentication system implemented
- ✅ Separate admin authentication system implemented with enhanced security
- ✅ API endpoints configured (both user and admin)
- ✅ Frontend pages complete (including admin login/register pages)
- ✅ Login redirection logic fixed (admin → dashboard, user → home)
- ✅ Payment verification system with Midtrans status checking
- ✅ Admin pages created (Dashboard, Products, Items, Orders) with proper routing
- ✅ Authentication system unified for both users and admins via Login.jsx/Register.jsx
- 🚧 Payment integration pending (requires Midtrans keys for full functionality)
- 🚧 Database connection pending (awaiting user's local MySQL setup)

## Recent Changes
- Created separate admin authentication system (September 9, 2025)
  - Dedicated admin backend: AdminAuthController, adminAuth routes, separate validation
  - Separate admin frontend pages: AdminLogin.jsx, AdminRegister.jsx with visual distinction
  - Admin-specific API endpoints and stronger password requirements
  - Clear routing separation: /admin/login and /admin/register
- Fixed payment verification system with direct Midtrans status checking
- Improved Payment.jsx component with better status verification after successful payments
- Configured for MySQL database as per user specification (September 8, 2025)
- Fixed login redirection: admin users go to Dashboard, regular users go to Home
- Completed project structure with all required files and folders
- Configured Vite for Replit proxy compatibility
- Added proper environment variable examples
- Updated database schema for MySQL with proper foreign keys and indexes
- Server configured to run gracefully without database connection
- All workflows running successfully

## User Preferences
- Strictly follow Indonesian specification requirements
- Use JavaScript (not TypeScript) for React frontend
- Implement Clean Architecture principles in backend
- Maintain light mode, professional UI design
- Use SVG icons instead of emojis