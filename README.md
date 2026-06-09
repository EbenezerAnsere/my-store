# MyStore

A full-stack web store application with user authentication, product browsing, and a shopping cart — built with Node.js, Express, and vanilla HTML/CSS/JS.

---

## Project Structure

```
Store/
├── Backend/
│   └── server.js          # Express REST API
├── Frontend/
│   ├── index.html         # Login page
│   ├── index.js           # Opens login in headed browser
│   ├── register.html      # Sign-up page
│   ├── register.js        # Opens register in headed browser
│   ├── homepage.html      # Product listing page
│   ├── homepage.js        # Opens login → homepage in headed browser
│   ├── cart.html          # Shopping cart & checkout page
│   └── cart.js            # Opens login → cart in headed browser
├── node_modules/          # Shared dependencies
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- Google Chrome installed

### Install Dependencies

```bash
npm install
```

### Start the Backend Server

```bash
node Backend/server.js
```

Server runs on `http://localhost:3000`.

### Open the App in Browser

```bash
node Frontend/cart.js
```

---

## Features

### Authentication
- **Register** — create an account with first name, last name, email, username, and password
- **Login** — authenticate with username and password
- **Logout** — clears session and redirects to login

### Homepage
- 8 featured products with name, description, emoji image, and price
- **Add to Cart** button per product with a toast notification on add
- Navbar cart icon with a live red badge showing item count
- Footer: © 2026 Ebenezer

### Shopping Cart
- View all added items with emoji, name, unit price, and subtotal
- Adjust quantity with `+` / `−` buttons or remove items
- Order summary panel with per-item breakdown and grand total
- **Proceed to Checkout** button — places the order and clears the cart
- Footer: © 2026 Ebenezer

---

## API Endpoints

| Method | Endpoint        | Description              |
|--------|-----------------|--------------------------|
| POST   | `/register`     | Create a new user account |
| POST   | `/login`        | Authenticate a user       |
| GET    | `/login`        | Retrieve all users        |
| PUT    | `/login/:id`    | Update user credentials   |
| DELETE | `/login/:id`    | Delete a user             |

---

## Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Backend   | Node.js, Express, CORS      |
| Frontend  | HTML5, CSS3, Vanilla JS     |
| Browser   | Puppeteer (headed Chrome)   |
| Storage   | In-memory (users), localStorage (cart/session) |

---

## Author

**Ebenezer** &copy; 2026
