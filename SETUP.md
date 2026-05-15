# Setup Instructions

## Quick Start Guide

Follow these steps to get the e-commerce application up and running on your machine.

### Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 14.0 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for cloning)
- A modern web browser (Chrome, Firefox, Safari, or Edge)

### Step 1: Navigate to Project Directory

Open your terminal and navigate to the project folder:

```bash
cd c:\Users\Jaimin\OneDrive\Desktop\jenyaExam
```

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will install:

- React 18.2.0
- Redux Toolkit
- React Redux
- React Router
- Axios
- React Scripts

**Expected time**: 2-5 minutes (depends on your internet speed)

### Step 3: Start the Development Server

Run the development server:

```bash
npm start
```

The application will automatically:

- Compile the React code
- Start a local development server
- Open your default browser to `http://localhost:3000`

**Output should look like:**

```
Compiled successfully!

You can now view ecommerce-app in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

### Step 4: Test the Application

1. **Login Page**: You should see the login page
2. **Try Demo Login**: Click "Use Demo Credentials"
3. **Credentials**:
   - Username: `emilys`
   - Password: `emilyspass`

### Step 5: Explore Features

Once logged in, you can:

- ✅ Browse products
- ✅ Filter by category
- ✅ Paginate through products
- ✅ Add products to cart
- ✅ View cart
- ✅ Manage cart items

## Detailed Feature Testing

### 1. Authentication Flow

```
1. Navigate to http://localhost:3000
2. You'll be redirected to /login
3. Enter demo credentials
4. Click "Login"
5. You'll be redirected to /home
```

### 2. Browse Products

```
1. On the Home page, see product grid
2. Each product shows:
   - Product image
   - Product title
   - Description
   - Star rating
   - Price
   - "Add to Cart" button
```

### 3. Category Filtering

```
1. On the left sidebar, see categories
2. Click any category radio button
3. Products will update automatically
4. Click "All Categories" to reset filter
```

### 4. Pagination

```
1. Bottom of products grid shows pagination
2. Click page numbers to navigate
3. Use "Previous" and "Next" buttons
4. Products update based on selected page
```

### 5. Shopping Cart

```
1. Click "Add to Cart" on any product
2. Button shows "✓ Added" confirmation
3. Cart count increases in navbar
4. Click cart icon (🛒) in navbar
5. View all cart items with:
   - Product image
   - Product title
   - Price
   - Quantity input
   - Total per item
   - Remove button
6. See Order Summary:
   - Subtotal
   - Total items
   - Grand total
```

### 6. Cart Management

```
1. In cart page:
2. Increase/decrease quantity using input
3. Click "Remove" to delete item
4. Click "Clear Cart" to empty cart
5. "Proceed to Checkout" shows confirmation
6. "Continue Shopping" returns to products
```

### 7. Logout

```
1. Click "Logout" button in navbar
2. Redirected to login page
3. Cart data persists for next login
```

## File Structure Overview

```
jenyaExam/
│
├── public/
│   └── index.html              # HTML entry point
│
├── src/
│   ├── components/             # Reusable components
│   │   ├── Navbar.js
│   │   └── ProductCard.js
│   │
│   ├── pages/                  # Page components
│   │   ├── Login.js
│   │   ├── Home.js
│   │   └── Cart.js
│   │
│   ├── redux/                  # Redux store
│   │   ├── store.js
│   │   └── slices/
│   │       ├── authSlice.js
│   │       ├── productsSlice.js
│   │       └── cartSlice.js
│   │
│   ├── services/               # API services
│   │   └── api.js
│   │
│   ├── styles/                 # CSS styles
│   │   └── styles.css
│   │
│   ├── App.js                  # Root component
│   └── index.js                # React entry point
│
├── .env                        # Environment variables
├── .env.example                # Environment template
├── .gitignore                  # Git ignore rules
├── package.json                # Dependencies
├── README.md                   # Main documentation
├── SETUP.md                    # This file
└── FEATURES.md                 # Features documentation
```

## Troubleshooting

### Issue: "npm: command not found"

**Solution**: Install Node.js from https://nodejs.org/

### Issue: Port 3000 already in use

**Solution**:

```bash
# Option 1: Kill the process using port 3000
# Option 2: Use a different port
PORT=3001 npm start
```

### Issue: "React is not defined" error

**Solution**: This shouldn't happen. Clear node_modules and reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

### Issue: Products not loading

**Solution**:

1. Check internet connection
2. Open browser DevTools (F12)
3. Check Network tab for API failures
4. Verify DummyJSON API is accessible

### Issue: Cart not persisting

**Solution**:

1. Check browser's localStorage is enabled
2. Clear browser cache
3. Try incognito/private window
4. Check browser console for errors

### Issue: CORS errors

**Solution**:
DummyJSON API should allow CORS. If you see CORS errors:

1. Try a different browser
2. Check if VPN is blocking
3. Check DummyJSON API status

## Development Tools

### Browser DevTools

Press `F12` or `Ctrl+Shift+I` to open DevTools and check:

- **Console**: For JavaScript errors
- **Network**: For API calls
- **Application**: For localStorage/sessions

### Redux DevTools

Install Redux DevTools browser extension for better debugging:

- [Chrome](https://chrome.google.com/webstore/detail/redux-devtools/)
- [Firefox](https://addons.mozilla.org/firefox/addon/reduxdevtools/)

### Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (not recommended)
npm run eject
```

## Building for Production

To create an optimized production build:

```bash
npm run build
```

This creates a `build/` folder with optimized files ready for deployment.

## Environment Variables

The project uses these environment variables:

```env
REACT_APP_API_URL=https://dummyjson.com
```

You can modify these in the `.env` file.

## Performance Tips

1. **Use the production build for testing performance**
2. **Enable compression in your web server**
3. **Use CDN for static assets**
4. **Monitor network requests in DevTools**

## Testing Credentials

The DummyJSON API provides several test users:

| Username       | Password           |
| -------------- | ------------------ |
| emilys         | emilyspass         |
| michaelw       | michaelwpass       |
| sophiab        | sophiabpass        |
| jimhefferson   | jimheffersonpass   |
| shelleyteathes | shelleyteathespass |

[Full list available at DummyJSON Docs](https://dummyjson.com/docs/auth)

## Next Steps

1. ✅ Complete setup
2. ✅ Test all features
3. ✅ Review code structure
4. ✅ Customize styling
5. ✅ Deploy to production

## Getting Help

1. Check the README.md for features overview
2. Check FEATURES.md for detailed feature information
3. Review the code comments
4. Check browser console for error messages
5. Visit [DummyJSON Docs](https://dummyjson.com/docs)

## Support Resources

- [React Documentation](https://react.dev)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [React Router Documentation](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)
- [DummyJSON API Documentation](https://dummyjson.com/docs)

---

**Happy Coding! 🚀**
