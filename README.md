# 🛒 SymfShop: Symfony + React E-commerce Platform

A premium, full-featured e-commerce platform built with **Symfony 7** and **React 19**. Features include product management, a persistent cart system, coupon discounts, and an integrated admin dashboard.

## 🚀 Quick Start (WAMP/Local)

### 1. Prerequisites
- **PHP 8.2+**
- **Composer**
- **Node.js & npm**
- **MySQL** (WAMP default: 127.0.0.1:3306, user: root, no password)

### 2. Installation

```bash
# Clone or enter the project directory
cd my-project

# Install PHP dependencies
composer install

# Install JS dependencies
npm install

# Build frontend assets
npm run dev
```

### 3. Database Setup
1. Open your `.env` file and ensure the `DATABASE_URL` matches your MySQL credentials:
   ```env
   DATABASE_URL="mysql://root:@127.0.0.1:3306/my_shop?serverVersion=8.0.32"
   ```
2. Run the initialization commands:
   ```bash
   # Create database
   php bin/console doctrine:database:create --if-not-exists

   # Create tables (Handles reserved 'order' keyword conflicts)
   php fix_schema.php
   ```

### 4. Seed Demo Data
Start the Symfony server:
```bash
symfony serve -d 
# OR
php -S 127.0.0.1:8000 -t public
```
Visit the seeding URL in your browser to populate the shop:
👉 `http://127.0.0.1:8000/api/seed`

## 🛠️ Usage

- **Storefront**: `http://127.0.0.1:8000/`
- **Admin Dashboard**: `http://127.0.0.1:8000/admin`
- **Demo Coupon**: Use `SAVE20` at checkout for 20% off.

## 🏗️ Architecture
- **Backend**: Symfony 7, Doctrine ORM, EasyAdmin 4.
- **Frontend**: React 19, React Router, Lucide Icons.
- **Styling**: Premium Glassmorphism UI (Vanilla CSS).
