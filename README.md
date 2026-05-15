# E-Commerce Application with React and Redux

A modern, fully-functional e-commerce application built with React, Redux Toolkit, and integrated with the DummyJSON API.

## Features

✅ **User Authentication**

- Login system with JWT token storage
- Secure authentication using DummyJSON API
- Demo credentials provided for easy testing
- Persistent login state

✅ **Product Display**

- Browse all products from the API
- Beautiful, responsive product grid
- Product cards with ratings and images
- Quick product information display

✅ **Category Filters**

- Filter products by category
- Dynamic category loading
- Easy-to-use radio button filters
- Real-time product updates

✅ **Pagination**

- Navigate through product pages
- Adjustable items per page
- Previous/Next buttons
- Direct page number selection

✅ **Shopping Cart**

- Add/remove products
- Update product quantities
- Cart item count in navbar
- Persistent cart state (localStorage)
- Order summary with total price

✅ **Modern UI/UX**

- Responsive design for all devices
- Smooth animations and transitions
- Intuitive navigation
- Professional color scheme
- Loading states and error handling

## Tech Stack

- **Frontend**: React 18.2.0
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3 with custom styles
- **API**: DummyJSON (https://dummyjson.com)

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navbar.js       # Navigation bar
│   └── ProductCard.js  # Product card component
├── pages/              # Page components
│   ├── Login.js        # Login page
│   ├── Home.js         # Home page with products
│   └── Cart.js         # Shopping cart page
├── redux/              # Redux store configuration
│   ├── store.js        # Redux store
│   └── slices/         # Redux slices
│       ├── authSlice.js      # Authentication slice
│       ├── productsSlice.js  # Products slice
│       └── cartSlice.js      # Shopping cart slice
├── services/           # API services
│   └── api.js          # API endpoints
├── styles/             # CSS styles
│   └── styles.css      # Global styles
├── App.js              # Main App component
└── index.js            # React entry point
```

## Installation

1. **Navigate to the project directory**

   ```bash
   cd c:\Users\Jaimin\OneDrive\Desktop\jenyaExam
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Running the Application

Start the development server:

```bash
npm start
```

The application will open in your default browser at `http://localhost:3000`

## Demo Credentials

For testing without creating an account:

- **Username**: emilys
- **Password**: emilyspass

Or use any credentials from the DummyJSON users list.

## Usage Guide

### 1. Login

- Navigate to the login page (you'll be redirected here by default)
- Enter your credentials or click "Use Demo Credentials"
- Successfully logged-in users are redirected to the home page

### 2. Browse Products

- View all products on the home page
- Use the category filter on the left sidebar to filter by category
- Products are paginated with 10 items per page

### 3. Add to Cart

- Click "Add to Cart" on any product card
- Button will show "✓ Added" confirmation
- Cart count updates in the navbar

### 4. Manage Cart

- Click the cart icon in the navbar to view your cart
- Update product quantities using the input field
- Remove individual items with the Remove button
- View order summary with total price
- Clear entire cart if needed

### 5. Logout

- Click the "Logout" button in the navbar
- You'll be redirected to the login page

## State Management (Redux)

### Auth Slice

- Manages user authentication state
- Handles login/logout operations
- Stores JWT token and user info
- Handles auth errors

### Products Slice

- Manages product list and categories
- Handles pagination and category filtering
- Manages loading and error states
- Stores current page and selected category

### Cart Slice

- Manages shopping cart items
- Handles add/remove/update operations
- Persists cart to localStorage
- Tracks cart count

## API Integration

The application uses the free DummyJSON API:

- **Authentication**: https://dummyjson.com/auth/login
- **Products**: https://dummyjson.com/products
- **Categories**: https://dummyjson.com/products/categories
- **Search**: https://dummyjson.com/products/search

## Features in Detail

### Authentication

- POST request to DummyJSON auth endpoint
- JWT token stored in localStorage
- Automatic redirect to login if not authenticated
- Secure token handling

### Products

- GET all products with pagination
- GET products by category
- Category list fetched on app load
- Product images from thumbnail URLs
- Rating display with star visualization

### Cart

- Items stored in Redux and localStorage
- Quantity management per product
- Real-time total price calculation
- Persistent across browser sessions

### UI Components

- Responsive navigation bar
- Filter sidebar with category options
- Product grid with hover effects
- Pagination controls
- Cart summary panel
- Loading spinners
- Error messages
- Empty state displays

## Responsive Design

The application is fully responsive and works on:

- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (480px - 767px)
- Small Mobile (<480px)

## Future Enhancements

- [ ] Search functionality
- [ ] Product detail pages
- [ ] Wishlist feature
- [ ] User profile page
- [ ] Order history
- [ ] Payment integration
- [ ] Product reviews and ratings
- [ ] Checkout process
- [ ] Email notifications

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy loading of categories and products
- Optimized re-renders with Redux
- CSS optimizations
- Efficient state management

## Troubleshooting

### Products not loading?

- Check your internet connection
- Ensure DummyJSON API is accessible
- Check browser console for errors

### Cart not persisting?

- Clear browser cache and localStorage
- Check if localStorage is enabled
- Try logging out and back in

### Images not showing?

- Check if image URLs are accessible
- Placeholder images are used as fallback
- Check browser console for CORS errors

## License

This project is created for educational purposes.

## Support

For issues or questions, check:

1. Browser console for error messages
2. Network tab to verify API calls
3. Redux DevTools for state inspection

---

**Created**: May 2026
**Last Updated**: May 2026
