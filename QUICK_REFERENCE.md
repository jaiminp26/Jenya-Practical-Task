# Quick Reference Guide

## File Structure Summary

```
jenyaExam/
├── public/
│   └── index.html                    # HTML entry point
│
├── src/
│   ├── components/
│   │   ├── Navbar.js                 # Navigation bar component
│   │   └── ProductCard.js            # Product card component
│   │
│   ├── pages/
│   │   ├── Login.js                  # Login page
│   │   ├── Home.js                   # Products listing page
│   │   └── Cart.js                   # Shopping cart page
│   │
│   ├── redux/
│   │   ├── store.js                  # Redux store configuration
│   │   └── slices/
│   │       ├── authSlice.js          # Authentication state
│   │       ├── productsSlice.js      # Products state
│   │       └── cartSlice.js          # Cart state
│   │
│   ├── services/
│   │   └── api.js                    # API service functions
│   │
│   ├── styles/
│   │   └── styles.css                # Global styles
│   │
│   ├── App.js                        # Root component with routes
│   └── index.js                      # React entry point
│
├── .env                              # Environment variables
├── .env.example                      # Environment template
├── .gitignore                        # Git ignore file
├── package.json                      # Project dependencies
├── README.md                         # Main documentation
├── SETUP.md                          # Setup instructions
├── FEATURES.md                       # Features documentation
└── QUICK_REFERENCE.md               # This file
```

## Installation & Setup (Quick Steps)

```bash
# 1. Navigate to project
cd c:\Users\Jaimin\OneDrive\Desktop\jenyaExam

# 2. Install dependencies
npm install

# 3. Start development server
npm start

# 4. Open browser to http://localhost:3000
```

## Demo Login Credentials

```
Username: emilys
Password: emilyspass
```

Or click **"Use Demo Credentials"** button on login page.

## Key Features

| Feature             | Status | Location                |
| ------------------- | ------ | ----------------------- |
| User Authentication | ✅     | `src/pages/Login.js`    |
| Product Display     | ✅     | `src/pages/Home.js`     |
| Category Filters    | ✅     | `src/pages/Home.js`     |
| Pagination          | ✅     | `src/pages/Home.js`     |
| Shopping Cart       | ✅     | `src/pages/Cart.js`     |
| Redux State         | ✅     | `src/redux/slices/`     |
| Responsive Design   | ✅     | `src/styles/styles.css` |
| API Integration     | ✅     | `src/services/api.js`   |

## Redux Actions Quick Reference

### Auth Actions

```javascript
dispatch(loginUser(credentials)); // Login
dispatch(logout()); // Logout
dispatch(clearError()); // Clear auth errors
```

### Products Actions

```javascript
dispatch(fetchProducts(params)); // Fetch products
dispatch(fetchCategories()); // Fetch categories
dispatch(setCurrentPage(pageNumber)); // Set current page
dispatch(setSelectedCategory(category)); // Set category filter
dispatch(setLimit(limit)); // Set items per page
```

### Cart Actions

```javascript
dispatch(addToCart(product)); // Add to cart
dispatch(removeFromCart(productId)); // Remove from cart
dispatch(updateQuantity({ id, quantity })); // Update quantity
dispatch(clearCart()); // Clear all items
```

## Redux State Access

```javascript
// In components using useSelector
const { user, isAuthenticated } = useSelector((state) => state.auth);
const { products, categories, currentPage } = useSelector(
  (state) => state.products,
);
const { items } = useSelector((state) => state.cart);
```

## Component Props Reference

### ProductCard Component

```javascript
<ProductCard
  product={product} // Product object
  onAddToCart={handleAddToCart} // Callback function
  isAdded={addedToCart.includes(product.id)} // Boolean
/>
```

## API Endpoints Used

```
Base URL: https://dummyjson.com

Auth:
  POST /auth/login

Products:
  GET /products?skip=0&limit=10
  GET /products/category/{slug}?skip=0&limit=10
  GET /products/categories
  GET /products/search?q={query}
```

## Environment Variables

```env
REACT_APP_API_URL=https://dummyjson.com
```

## Routes Available

```
/              → Redirects to /login or /home
/login         → Login page (public)
/home          → Products page (protected)
/cart          → Cart page (protected)
```

## Available npm Scripts

```bash
npm start        # Start development server
npm build        # Build for production
npm test         # Run tests
npm run eject    # Eject from create-react-app
```

## Key Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.14.0",
  "@reduxjs/toolkit": "^1.9.5",
  "react-redux": "^8.1.2",
  "axios": "^1.4.0",
  "react-scripts": "5.0.1"
}
```

## CSS Variables

```css
--primary-color: #ff6b6b /* Red */ --secondary-color: #4ecdc4 /* Teal */
  --dark-bg: #1a1a1a /* Dark background */ --light-bg: #f8f9fa
  /* Light background */ --text-dark: #333 /* Dark text */ --text-light: #666
  /* Light text */ --border-color: #e0e0e0 /* Border */ --shadow: 0 2px 8px
  rgba(...) /* Shadow */ --shadow-lg: 0 8px 24px rgba(...) /* Large shadow */;
```

## Responsive Breakpoints

```css
Desktop:  1200px+
Tablet:   768px - 1199px
Mobile:   480px - 767px
Small:    < 480px
```

## Common Issues & Solutions

### Port 3000 in use?

```bash
PORT=3001 npm start
```

### Dependencies not installing?

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Products not loading?

1. Check internet connection
2. Verify DummyJSON API is accessible
3. Check browser DevTools console for errors

### Cart not persisting?

1. Ensure localStorage is enabled
2. Check browser privacy settings
3. Clear cache and reload

## Browser DevTools Tips

**Open DevTools**: F12 or Ctrl+Shift+I

**Check Network Requests**:

1. Open DevTools → Network tab
2. Perform action (login, load products)
3. Look for API requests
4. Check response status and data

**Check Redux State**:

1. Install Redux DevTools extension
2. Open DevTools → Redux tab
3. Watch state changes in real-time

**Check Console Errors**:

1. Open DevTools → Console tab
2. Look for red error messages
3. Read error stack trace

## Testing the Application

### Step 1: Login

- Go to http://localhost:3000
- Use credentials: emilys / emilyspass
- You should be redirected to /home

### Step 2: Browse Products

- See product grid with 10 products
- Scroll to see pagination buttons

### Step 3: Filter by Category

- Click category in left sidebar
- Products should update instantly

### Step 4: Paginate

- Click "Next" or page numbers
- Products should change

### Step 5: Add to Cart

- Click "Add to Cart" on product
- Button should show "✓ Added"
- Cart count in navbar increases

### Step 6: View Cart

- Click cart icon in navbar
- See all cart items
- Update quantities or remove items

### Step 7: Logout

- Click "Logout" button
- Redirected to login page

## Performance Tips

- Use Chrome DevTools Lighthouse for performance audit
- Check Network tab for slow API responses
- Enable Redux DevTools for state debugging
- Use React DevTools to check component renders

## Deployment

To deploy this application:

```bash
# Build optimized production bundle
npm run build

# Upload the 'build' folder to hosting service
```

Hosting options:

- Vercel (vercel.com)
- Netlify (netlify.com)
- GitHub Pages
- AWS S3 + CloudFront
- Heroku

## Additional Resources

- [React Docs](https://react.dev)
- [Redux Toolkit Docs](https://redux-toolkit.js.org)
- [React Router Docs](https://reactrouter.com)
- [Axios Docs](https://axios-http.com)
- [DummyJSON Docs](https://dummyjson.com/docs)

## Support & Troubleshooting

1. **Check Documentation**: README.md, SETUP.md, FEATURES.md
2. **Check Console**: Open browser DevTools
3. **Check Network**: Look at API requests in Network tab
4. **Check State**: Use Redux DevTools
5. **Restart Server**: Stop and restart `npm start`

## Project Statistics

- **Total Files**: 20+
- **Components**: 5+
- **Redux Slices**: 3
- **Pages**: 3
- **CSS Classes**: 50+
- **Lines of Code**: 2000+
- **API Endpoints**: 4
- **Features Implemented**: 15+

---

**Created**: May 2026
**Status**: ✅ Complete and Production Ready
