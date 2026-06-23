# FurniBiz — B2B Office Furniture Store

A full-stack e-commerce website built with **Next.js (App Router)**, **plain global CSS**
(no Tailwind), and **MongoDB**. Built from the FurniBiz BRD + homepage mockup.

> **⚠️ Progress checkpoint**: This zip contains everything built so far — homepage, shop/catalog,
> product detail, cart, wishlist, checkout (Razorpay + COD), auth (login/register), and the
> account dashboard. The **Admin Panel** (product/order/quote management) is being built next
> and will come in a follow-up zip. Everything below already works end-to-end.

---

## 1. What's included right now

- Homepage matching the reference image (header, search, hero, categories, best sellers, why-choose-us, footer)
- Full shop/catalog page with category, price, and material filters + sorting + pagination
- Product detail page with gallery, specs tabs, related products
- Cart (persisted in browser) and Wishlist
- Checkout with **Razorpay test mode** and **Cash on Delivery**
- Auth: Register / Login / Logout (JWT in HTTP-only cookie), Customer + Corporate roles
- Account dashboard: overview, order history (UI built; admin-side management coming next)
- Bulk Order / RFQ submission form (BRD's Corporate RFQ module — submission side)
- All data driven by MongoDB (Mongoose models for User, Product, Order, Quote)

## 2. What's NOT built yet (coming in the next zip)

- Admin Panel UI (manage products/orders/quotes, dashboard stats) — the API routes for this
  already exist and work; only the admin pages/UI are pending
- My Orders / My Quotes detail pages under `/account`
- Live third-party dropshipping integrations (Alibaba/IndiaMART/etc.) — out of scope per our
  earlier discussion; BRD's AI content rewriting is also out of scope

---

## 3. Requirements

- **Node.js** v18.18+ (v20 LTS recommended) — https://nodejs.org
- **MongoDB** — either:
  - Installed locally (MongoDB Community Server: https://www.mongodb.com/try/download/community), or
  - A free cloud cluster on MongoDB Atlas (easier, no install): https://www.mongodb.com/cloud/atlas/register
- A **Razorpay** account in **Test Mode** (free) — https://dashboard.razorpay.com

---

## 4. Install dependencies

Unzip the project, open a terminal inside the folder, then run:

```bash
npm install
```

This installs Next.js, React, Mongoose, bcryptjs, jsonwebtoken, razorpay, and react-icons.

---

## 5. Set up environment variables

A file called `.env.local` is already included with placeholder values. Open it and fill in:

```env
MONGODB_URI=mongodb://localhost:27017/furnibiz
JWT_SECRET=change_this_to_a_long_random_secret_string
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_test_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
```

### Getting `MONGODB_URI`
- **Local MongoDB**: if installed and running, use `mongodb://localhost:27017/furnibiz` (already set).
- **MongoDB Atlas** (no install needed):
  1. Sign up free at https://www.mongodb.com/cloud/atlas/register
  2. Create a free M0 cluster
  3. Click "Connect" → "Drivers" → copy the connection string
  4. It looks like `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/furnibiz`
  5. Replace `<user>` and `<password>` with your Atlas database user credentials
  6. Paste it as `MONGODB_URI`

### Getting `JWT_SECRET`
Any long random string works. Generate one with:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Getting Razorpay test keys
1. Sign up at https://dashboard.razorpay.com/signup
2. Make sure **Test Mode** toggle (top right of dashboard) is ON
3. Go to **Settings → API Keys → Generate Test Key**
4. Copy the **Key ID** and **Key Secret**
5. Put the same Key ID in both `RAZORPAY_KEY_ID` and `NEXT_PUBLIC_RAZORPAY_KEY_ID`
6. Test card for checkout: `4111 1111 1111 1111`, any future expiry, any CVV, any OTP

If you skip Razorpay setup, **Cash on Delivery still works fully** without any keys.

---

## 6. Seed the database (adds sample products + an admin login)

With MongoDB running and `.env.local` filled in, run:

```bash
npm run seed
```

This creates:
- An **admin** user → `admin@furnibiz.com` / `Admin@123`
- **8 sample products** across different categories so the homepage and shop aren't empty

You can re-run this anytime; it skips creating duplicates if data already exists.

---

## 7. Run the project

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

To build for production:
```bash
npm run build
npm run start
```

---

## 8. Adding your own product images

Right now every product/category/hero image is a **placeholder** (auto-generated, labeled
"Add Product Photo"). Replace them with real photos:

### Where to put images
```
public/images/products/      <- individual product photos
public/images/categories/    <- the 6 homepage category tiles
public/images/hero/          <- homepage hero banner
```

### Where to get free, usable furniture photos
| Source | Notes |
|---|---|
| https://unsplash.com/s/photos/office-furniture | Free, no attribution required |
| https://www.pexels.com/search/office%20chair/ | Free stock photos |
| https://pixabay.com/images/search/office%20furniture/ | Free stock photos |
| Your supplier's product catalog/website | Best for real SKUs you're actually selling |

Search terms that work well: `office chair`, `ergonomic chair`, `office desk`,
`workstation`, `filing cabinet`, `conference table`, `reception sofa`.

### How to wire up a new product image
1. Save the image into `public/images/products/`, e.g. `ergo-chair-1.jpg`
2. In the database (via MongoDB Compass, Atlas UI, or the seed file), set the product's
   `images` field to include the path: `"/images/products/ergo-chair-1.jpg"`
3. Recommended size: **square images, at least 800x800px**, under 300KB (compress with
   https://squoosh.app or https://tinypng.com first)

### Replacing the hero banner / category images
Just overwrite the file at the same path (e.g. `public/images/hero/hero-banner.jpg`) with
your own image of the same name — no code changes needed. Recommended hero size: **1200x700px**.

---

## 9. Default login credentials (after seeding)

| Role | Email | Password |
|---|---|---|
| Admin | admin@furnibiz.com | Admin@123 |

Register your own customer/corporate accounts via the **Register** page.

---

## 10. Project structure

```
furnibiz/
├── app/                     # Next.js App Router pages + API routes
│   ├── api/                 # Backend REST API (auth, products, orders, quotes, payment, admin)
│   ├── shop/, product/[id]/, cart/, wishlist/, checkout/
│   ├── login/, register/, account/, bulk-order/
│   └── page.js              # Homepage
├── components/              # Reusable UI components
├── context/                 # React Context: Auth, Cart, Wishlist
├── lib/                     # mongodb.js, auth.js (JWT), utils.js
├── models/                  # Mongoose schemas: User, Product, Order, Quote
├── scripts/seed.js          # Database seed script
└── public/images/           # Product/category/hero images (placeholders included)
```

---

## 11. Troubleshooting

- **"MongooseServerSelectionError: connect ECONNREFUSED"** -> MongoDB isn't running locally,
  or your Atlas connection string/IP allowlist is wrong. For Atlas, go to Network Access and
  allow your current IP (or `0.0.0.0/0` for testing).
- **Razorpay checkout doesn't open** -> double check `NEXT_PUBLIC_RAZORPAY_KEY_ID` is set and
  you restarted `npm run dev` after editing `.env.local` (env vars only reload on restart).
- **Homepage shows "No products yet"** -> run `npm run seed`.
- **Login doesn't persist / "Unauthorized" everywhere** -> make sure `JWT_SECRET` is set in
  `.env.local` and restart the dev server.
