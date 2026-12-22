# E-commerce Platform API

This repository contains a MERN e-commerce platform with a React client and an Express/MongoDB server.

## Project Structure

```text
ecommerce-platform/
├── client/                 # React frontend
└── server/
    ├── server.js           # Express app entry point
    └── src/
        ├── config/         # Database configuration
        ├── controllers/    # Request handlers
        ├── middleware/     # Authentication and authorization
        ├── models/         # Mongoose models
        ├── routes/         # Express route definitions
        └── utils/          # Shared utilities
```

## Current Server Setup

The server currently mounts:

```text
/api/auth
/api/products
```

The server uses:

- Express
- MongoDB with Mongoose
- JWT authentication stored in an HTTP-only cookie
- bcrypt for password hashing
- Nodemailer for password reset emails

## Current API Routes

### Authentication

Base path: `/api/auth`

| Method | Route | Description | Access |
|---|---|---|---|
| POST | `/register` | Register a user | Public |
| POST | `/login` | Log in and set a token cookie | Public |
| POST | `/logout` | Clear the token cookie | Authenticated |
| POST | `/forget-password` | Send a password reset email | Public |
| PUT | `/reset-password/:token` | Reset a password using a reset token | Public |

Full example:

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/forget-password
PUT  /api/auth/reset-password/:token
```

### Products

Base path: `/api/products`

The product router currently contains a POST route for creating a product. Other product routes are planned in the route file.

| Method | Route | Description | Access |
|---|---|---|---|
| POST | `/` | Create a product | Admin/Seller |
| GET | `/` | Get products with filters | Public |
| GET | `/featured` | Get featured products | Public |
| GET | `/search` | Search products | Public |
| GET | `/:id` | Get product by ID | Public |
| GET | `/slug/:slug` | Get product by slug | Public |
| GET | `/:id/related` | Get related products | Public |
| PUT | `/:id` | Update a product | Admin/Seller |
| DELETE | `/:id` | Delete a product | Admin/Seller |
| PUT | `/:id/stock` | Update inventory | Admin/Seller |
| POST | `/bulk-delete` | Delete multiple products | Admin |
| PUT | `/bulk-status` | Update multiple product statuses | Admin |

> Important: Static routes such as `/featured`, `/search`, `/slug/:slug`, and `/bulk-delete` should be declared before `/:id`. Otherwise, Express may treat a static path as a product ID.

## Recommended Future Routes

### User Profile

Base path: `/api/users`

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/profile` | Get the logged-in user's profile | Authenticated |
| PUT | `/profile` | Update profile | Authenticated |
| DELETE | `/profile` | Delete account | Authenticated |
| POST | `/address` | Add address | Authenticated |
| PUT | `/address/:id` | Update address | Authenticated |
| DELETE | `/address/:id` | Delete address | Authenticated |
| GET | `/wishlist` | Get wishlist | Authenticated |
| POST | `/wishlist/:productId` | Add product to wishlist | Authenticated |
| DELETE | `/wishlist/:productId` | Remove product from wishlist | Authenticated |

### Categories

Base path: `/api/categories`

| Method | Route | Description | Access |
|---|---|---|---|
| POST | `/` | Create category | Admin |
| GET | `/` | Get categories | Public |
| GET | `/:id` | Get category | Public |
| PUT | `/:id` | Update category | Admin |
| DELETE | `/:id` | Delete category | Admin |

### Cart

Base path: `/api/cart`

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/` | Get current cart | Authenticated |
| POST | `/items` | Add item to cart | Authenticated |
| PUT | `/items/:productId` | Change item quantity | Authenticated |
| DELETE | `/items/:productId` | Remove item | Authenticated |
| DELETE | `/` | Clear cart | Authenticated |

### Orders

Base path: `/api/orders`

| Method | Route | Description | Access |
|---|---|---|---|
| POST | `/` | Place an order | Authenticated |
| GET | `/` | Get the user's orders | Authenticated |
| GET | `/:id` | Get one order | Authenticated |
| PUT | `/:id/cancel` | Cancel an order | Authenticated |
| GET | `/admin/all` | Get all platform orders | Admin |
| PUT | `/:id/status` | Update order status | Admin |

> Keep `/admin/all` before `/:id` to prevent Express from interpreting `admin` as an order ID.

### Payments

Base path: `/api/payments`

| Method | Route | Description | Access |
|---|---|---|---|
| POST | `/create-order` | Create a payment provider order | Authenticated |
| POST | `/verify` | Verify payment response | Authenticated |
| POST | `/webhook` | Receive payment provider webhook events | Provider |

Payment webhooks should verify the provider's signature and should not rely on browser authentication.

### Reviews

| Method | Route | Description | Access |
|---|---|---|---|
| POST | `/api/products/:id/reviews` | Add a review | Authenticated |
| GET | `/api/products/:id/reviews` | Get product reviews | Public |
| PUT | `/api/reviews/:id` | Update review | Review owner |
| DELETE | `/api/reviews/:id` | Delete review | Review owner/Admin |

### Admin

Base path: `/api/admin`

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/users` | Get all users | Admin |
| PUT | `/users/:id/role` | Change a user's role | Admin |
| PUT | `/users/:id/status` | Suspend or activate a user | Admin |
| GET | `/dashboard` | Get platform statistics | Admin |

### Seller

Base path: `/api/seller`

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/products` | Get seller's products | Seller |
| GET | `/orders` | Get seller's orders | Seller |
| GET | `/dashboard` | Get seller statistics | Seller |

### Additional Authentication Routes

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/api/auth/me` | Get logged-in user | Authenticated |
| POST | `/api/auth/refresh-token` | Refresh token | Authenticated |
| POST | `/api/auth/change-password` | Change password | Authenticated |
| GET | `/api/auth/verify-email/:token` | Verify email | Public |
| POST | `/api/auth/resend-verification` | Resend verification email | Public |

## Access Levels

| Level | Meaning |
|---|---|
| Public | Anyone can call the route |
| Authenticated | A valid JWT cookie is required |
| Admin | Authenticated user whose role is `admin` |
| Seller | Authenticated user whose role is `seller` or `admin` |
| Review owner | Only the user who created the review |
| Provider | Request comes from a payment provider webhook |

## Recommended Implementation Order

1. Fix and complete authentication middleware.
2. Complete product CRUD and search routes.
3. Add user profile, addresses, and wishlist.
4. Add categories.
5. Add cart.
6. Add orders.
7. Add payment integration and webhooks.
8. Add reviews and ratings.
9. Add admin and seller dashboards.
10. Add tests, validation, logging, and security hardening.

## Important Current Issues to Address

- `product.routes.js` uses `createProduct` without importing it.
- `product.routes.js` has several routes commented out.
- `user.middleware.js` uses `req.cookie` instead of `req.cookies`.
- `user.middleware.js` references `User` without importing the model.
- `genToken.js` creates a token but does not return it.
- `auth.controllers.js` uses `nodermailer` instead of `nodemailer`.
- The password reset error handler uses `user` even if it was never found.
- `createProduct` should return after validation errors and should use the authenticated seller/user.
- Product creation requires a `slug`, but the controller currently does not explicitly create or validate it.
- Authentication and authorization middleware should be completed before protecting routes.

## Suggested Route Naming Conventions

- Use plural resource names: `/api/products`, `/api/orders`, `/api/users`.
- Use kebab-case for multi-word routes: `/forget-password`, `/reset-password`.
- Use `/:id` for resource identifiers.
- Use `/me` for the current authenticated user.
- Keep static routes before dynamic routes.
- Use consistent JSON response fields such as `success`, `message`, and `data`.

## Environment Variables

The server currently expects variables similar to:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
VITE_FRONTEND_URL=http://localhost:5173
EMAIL=your_email
EMAIL_PASSWORD=your_email_app_password
```

Never commit real secrets or `.env` files.
