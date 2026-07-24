# ARD Eco Organics

An e-commerce web application for organic agricultural products built with Next.js. Features a product catalog, shopping cart, Stripe payment integration, user authentication, admin dashboard, and PWA support.

## Tech Stack

| Category | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (Pages Router) |
| **UI Library** | [Material UI 5](https://mui.com/) (MUI Core, Joy UI, Lab, X-Date-Pickers) |
| **Styling** | Emotion (CSS-in-JS), Custom CSS with CSS variables |
| **State Management** | [Redux Toolkit](https://redux-toolkit.js.org/) |
| **Authentication** | [NextAuth.js](https://next-auth.js.org/) v4 (Credentials + Google OAuth) |
| **Payment** | [Stripe](https://stripe.com/) (Payment Intents API, Elements) |
| **Database** | [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/) |
| **Email** | [Nodemailer](https://nodemailer.com/) (Gmail SMTP) |
| **PWA** | [@ducanh2912/next-pwa](https://www.npmjs.com/package/@ducanh2912/next-pwa) |
| **CMS** | [CloudCannon](https://cloudcannon.com/) (visual content editing) |
| **Content** | Markdown via [gray-matter](https://www.npmjs.com/package/gray-matter) |
| **Icons** | Font Awesome 6, MUI Icons |
| **Animations** | [AOS](https://michalsnik.github.io/aos/) (Animate on Scroll) |
| **Carousel** | [React Slick](https://react-slick.neostack.com/) |
| **Forms** | [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup) validation |
| **Charts** | [Recharts](https://recharts.org/) |
| **Internationalization** | [i18next](https://www.i18next.com/) / [next-i18next](https://github.com/i18next/next-i18next) |
| **Security** | [sanitize-html](https://www.npmjs.com/package/sanitize-html) |
| **Deployment** | [Vercel](https://vercel.com/) |
| **SEO** | [next-sitemap](https://github.com/iamvishnusankar/next-sitemap) |

## Features

### User-Facing
- Product catalog with categories (Coconut Oil, Cocopeat, Vermi Compost, Coconut)
- Product detail pages with images, pricing, and descriptions
- Shopping cart with localStorage persistence and MongoDB sync
- Stripe checkout with Card + UPI payment methods
- User registration and login (email/password + Google OAuth)
- Password reset with OTP verification
- Responsive design for mobile and desktop
- PWA support (offline-ready service worker)
- Order confirmation emails
- Contact form

### Admin
- Admin dashboard (`/admin/dashboard`)
- Admin login (`/admin/login`)
- Product management (add, edit, delete products)
- Image upload for products
- Order management via MongoDB

### Content Management
- Page content managed via Markdown files with frontmatter
- Visual content editing through CloudCannon CMS
- Dynamic page components (Banner, Content Section, Product Slider, CTA, Tabs, etc.)
- Layout managed through header/footer Markdown files

## Project Structure

```
├── src/
│   ├── _layout/           # Header & footer markdown files
│   ├── _pages/            # Page markdown content (about, contact, index, product)
│   ├── _product/          # Product markdown files organized by category
│   ├── _productCategory/  # Product category definitions
│   ├── components/        # Reusable React components
│   │   ├── Layout/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── BannerSection/
│   │   ├── ProductCard/
│   │   ├── Productslider/
│   │   ├── ContentSection/
│   │   ├── CallToActionSection/
│   │   ├── ContactForm/
│   │   ├── LoginForm/
│   │   ├── SignupForm/
│   │   ├── Seo/
│   │   └── ...
│   ├── pages/             # Next.js Pages Router
│   │   ├── api/           # API routes
│   │   │   ├── auth/      # Authentication endpoints
│   │   │   ├── admin/     # Admin endpoints
│   │   │   ├── cart.js
│   │   │   ├── create-payment-intent.js
│   │   │   ├── orders.js
│   │   │   ├── sendEmail.js
│   │   │   └── users.js
│   │   ├── checkout.js
│   │   ├── thank-you.js
│   │   ├── login.js
│   │   ├── signup.js
│   │   ├── add-product.js
│   │   ├── [pageSlug].js
│   │   ├── product/[productslug].js
│   │   ├── products/[category].js
│   │   ├── admin/dashboard.js
│   │   ├── admin/login.js
│   │   └── ...
│   └── styles/            # Global and component CSS
├── models/                # Mongoose schemas (User, Product, Order)
├── lib/                   # Shared utilities (mongodb, pages, product)
├── utils/                 # Utility functions (layoutData, markdown, sanitize)
├── redux/                 # Redux store and slices (cart, counter, tag)
├── data/                  # CSV data files
├── middleware/            # Multer upload middleware
├── routes/                # Express-style routes
├── public/                # Static assets (images, icons, manifest)
└── next.config.js         # Next.js config with PWA + security headers
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Email (Gmail SMTP)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
RECEIVER_EMAIL=your-receiver-email@gmail.com

# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
NEXTAUTH_SECRET=generate-a-random-secret
NEXTAUTH_URL=https://your-domain.vercel.app

# Stripe
STRIPE_SECRET_KEY=sk_test_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint
npm run lint
```

## API Routes

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/[...nextauth]` | `*` | NextAuth authentication (Google OAuth + Credentials) |
| `/api/auth/login` | `POST` | Email/password login |
| `/api/auth/register` | `POST` | User registration |
| `/api/auth/forgot-password` | `POST` | Request password reset OTP |
| `/api/auth/reset-password` | `POST` | Reset password with OTP |
| `/api/auth/verify-otp` | `POST` | Verify OTP code |
| `/api/cart` | `GET/POST` | Fetch or update user cart |
| `/api/create-payment-intent` | `POST` | Create Stripe payment intent |
| `/api/orders` | `GET/POST` | List or create orders |
| `/api/sendEmail` | `POST` | Send order confirmation emails |
| `/api/users` | `GET` | List all users |
| `/api/add-product` | `POST` | Add new product (with image upload) |
| `/api/admin/products` | `GET/POST/DELETE` | Admin product CRUD |
| `/api/admin/upload-image` | `POST` | Upload product image |

## Pages

| Route | Type | Description |
|---|---|---|
| `/` | SSG | Home page with product showcase |
| `/[slug]` | SSG | Dynamic pages (about, contact, product) |
| `/product/[slug]` | SSG | Product detail page |
| `/products/[category]` | SSG | Category product listing |
| `/checkout` | SSG | Shopping cart & Stripe checkout |
| `/thank-you` | SSG | Order success page |
| `/login` | SSG | User login |
| `/signup` | SSG | User registration |
| `/reset-password` | SSG | Password reset |
| `/add-product` | SSG | Product management |
| `/admin/dashboard` | SSG | Admin dashboard |
| `/admin/login` | SSG | Admin login |

## Database Models

### User
- `name`, `email`, `password` (hashed), `resetToken`, `resetTokenExpiry`
- `profilePicture`, `gender`, `dateOfBirth`, `phoneNumber`
- `address` (embedded: address1, address2, city, state, zipCode, country)
- `latitude`, `longitude`, `wishlist`, `cart`
- `lastLogin`, `isVerified`, `otp`, `otpExpires`, `createdAt`

### Product
- `name`, `Category`, `Quantity`, `Description`
- `Price`, `Weight`, `Slug`, `ProductImage`

### Order
- `orderId` (unique), `customerName`, `email`, `amount`
- `status`, `date`, `items` (array of product objects)

## Deployment

The site is deployed on Vercel. Ensure all environment variables are configured in the Vercel dashboard under Settings → Environment Variables.
