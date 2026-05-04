# Mini Shop 🛍️

A modern, full-stack e-commerce application built with React and Node.js/Express featuring comprehensive shopping functionality with React hooks (useState, useEffect).

## 🚀 Features

- **🔐 User Authentication**: Secure registration and login with JWT tokens
- **🛍️ Product Catalog**: Browse products with search, filtering, and sorting
- **🛒 Shopping Cart**: Add/remove items, update quantities with real-time updates
- **📦 Order Management**: Complete order history and order placement
- **📱 Responsive Design**: Beautiful UI that works on all devices
- **⚡ Modern React**: Built with hooks (useState, useEffect) for state management
- **🎨 Professional UI**: Gradient backgrounds, smooth animations, and modern design

## 🛠️ Technologies Used

### Frontend
- **React 18** with modern hooks (useState, useEffect)
- **React Router DOM** for navigation
- **CSS3** with modern gradients and animations
- **Local Storage** for cart persistence
- **Component-based architecture**

### Backend
- **Node.js** with Express.js
- **JWT** for secure authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests
- **Middleware** for authentication

## 📁 Project Structure

```
mini-shop/
├── client/                    # Frontend (React)
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   │   ├── Header.js      # Navigation header
│   │   │   ├── ProductCard.js # Product display
│   │   │   ├── LoadingSpinner.js
│   │   │   └── ErrorMessage.js
│   │   ├── pages/
│   │   │   ├── LoginPage.js   # User login
│   │   │   ├── RegisterPage.js # User registration
│   │   │   ├── ShopPage.js    # Product browsing with search/sort
│   │   │   ├── CartPage.js    # Shopping cart management
│   │   │   └── OrdersPage.js  # Order history
│   │   ├── services/
│   │   │   └── api.js         # API service layer
│   │   ├── App.js             # Main app with hooks
│   │   └── index.js
│   ├── .env                   # Environment variables
│   └── package.json

├── server/                    # Backend (Node.js + Express)
│   ├── index.js               # Server entry point
│   ├── routes/
│   │   ├── auth.js            # Authentication endpoints
│   │   ├── products.js        # Product endpoints
│   │   └── orders.js          # Order endpoints
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verification
│   ├── .env                   # Environment variables
│   └── package.json

└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product by ID

### Orders
- `GET /api/orders` - Get all orders for a user
- `POST /api/orders` - Create a new order
- `GET /api/orders/:id` - Get single order by ID

## Usage

1. **Register/Locate**: Create an account or login with existing credentials
2. **Browse Products**: View available products in the shop
3. **Add to Cart**: Click "Add to Cart" on products you want to purchase
4. **Manage Cart**: View cart, update quantities, or remove items
5. **Checkout**: Place your order from the cart or orders page
6. **View Orders**: Check your order history

## Data Storage

This application uses in-memory storage for demonstration purposes. In a production environment, you would want to integrate a database like MongoDB or PostgreSQL.

## Environment Variables

For production, you can set the following environment variables:

- `PORT` - Server port (default: 5000)
- `JWT_SECRET` - Secret key for JWT token generation

## Development

To run the application in development mode with auto-reload:

**Backend:**
```bash
cd server
npm run dev
```

**Frontend:**
```bash
cd client
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
