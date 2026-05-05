# ModernCart - Modern E-Commerce Website

A clean, minimal, modern e-commerce website built with **HTML, CSS, and Vanilla JavaScript** (no frameworks). The website fetches product data dynamically from the [DummyJSON API](https://dummyjson.com).

## 🎯 Features

### ✨ Core Functionality
- **Home Page (Product Listing)**
  - Browse products with a clean, modern design
  - Real-time product search and filtering
  - Filter by category
  - Sort by price and rating
  - Responsive grid layout (4 columns on desktop, 2 on tablet, 1 on mobile)

- **Product Details Page**
  - Large product image
  - Full product information (title, description, price, rating, stock)
  - Quantity selector
  - Add to cart functionality

- **Shopping Cart**
  - View all cart items
  - Update quantities
  - Remove items
  - Automatic total calculation (with tax and shipping)
  - Cart persistence using localStorage

### 🎨 Design Features
- Clean, minimal design inspired by Apple and modern SaaS
- Generous white space
- Smooth animations and transitions
- Dark mode toggle
- Responsive design (mobile, tablet, desktop)
- Professional color palette
- Google Fonts (Poppins)

### ⚙️ Technical Features
- Fetch API with async/await
- Real-time search and filtering
- localStorage for cart persistence
- Modular JavaScript architecture
- CSS Flexbox and Grid
- Loading spinners and error handling
- Toast notifications
- Escape HTML to prevent XSS attacks

## 📁 Project Structure

```
project1/
├── index.html          # Home page (product listing)
├── product.html        # Product details page
├── cart.html          # Shopping cart page
├── style.css          # Global styles with dark mode support
├── app.js             # Home page logic (fetch, search, filter, sort)
├── product.js         # Product details page logic
├── cart.js            # Cart management logic
└── README.md          # This file
```

## 🚀 How to Run Locally

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (required to avoid CORS issues with fetch API)

### Option 1: Using Python (Recommended)

**Python 3.x:**
```bash
cd d:\project1
python -m http.server 8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

**Python 2.x:**
```bash
python -m SimpleHTTPServer 8000
```

### Option 2: Using Node.js (http-server)

Install http-server globally:
```bash
npm install -g http-server
```

Run the server:
```bash
cd d:\project1
http-server -p 8000
```

Then open:
```
http://localhost:8000
```

### Option 3: Using Node.js (Live Server Extension)

If you're using VS Code:
1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 4: Using PHP

```bash
cd d:\project1
php -S localhost:8000
```

Then open:
```
http://localhost:8000
```

## 🎮 Usage Guide

### Home Page
1. **Search Products**: Use the search bar to find products by name or description
2. **Filter by Category**: Select a category from the category dropdown
3. **Sort Products**: Sort by price (low to high / high to low) or rating
4. **View Details**: Click on any product card to view full details
5. **Dark Mode**: Click the moon icon in the header to toggle dark mode

### Product Details Page
1. **View Information**: See full product details, images, and ratings
2. **Select Quantity**: Use the +/- buttons or type directly to select quantity
3. **Add to Cart**: Click "Add to Cart" button
4. **Return Home**: Click "Back to Products" to continue shopping

### Shopping Cart
1. **View Items**: See all items added to your cart
2. **Update Quantity**: Use +/- buttons to change quantities
3. **Remove Items**: Click "Remove" to delete items from cart
4. **View Summary**: See subtotal, tax, shipping, and total
5. **Checkout**: Click "Checkout" (demo) to complete purchase
6. **Continue Shopping**: Click "Continue Shopping" to return to home

## 🎨 Design Highlights

### Color Palette
- **Background**: White (light) / Dark grey (dark mode)
- **Text**: Black (light) / White (dark mode)
- **Accent**: Blue (#007aff)
- **Success**: Green (#34c759)
- **Error**: Red (#ff3b30)

### Typography
- Font Family: **Poppins** (Google Fonts)
- Clean, modern, and readable
- Proper font weights for hierarchy

### Responsive Breakpoints
- **Desktop**: 1280px (4-column grid)
- **Tablet**: 768px (2-column grid)
- **Mobile**: 480px (1-column grid)

## 💾 Local Storage

The application uses browser localStorage to persist cart data:
- **Key**: `cart`
- **Format**: JSON array of cart items
- **Persistence**: Data survives page refreshes and browser restarts

### Theme Preference
- **Key**: `theme`
- **Values**: `light` or `dark`

## 🔧 Customization

### Change Accent Color
Edit the `--accent-primary` variable in `style.css`:
```css
:root {
    --accent-primary: #007aff; /* Change this color */
}
```

### Change Font
Edit the font-family in `style.css`:
```css
--font-family: 'Poppins', sans-serif; /* Change this font */
```

### Change API Endpoint
Edit the API URL in `app.js`:
```javascript
const response = await fetch('https://dummyjson.com/products?limit=100');
```

## 🐛 Troubleshooting

### CORS Error
Make sure you're running the application through a local web server, not opening the HTML file directly in the browser.

### Images Not Loading
The application has a fallback for missing images. If images still don't load, check your internet connection.

### Cart Data Not Persisting
Make sure localStorage is enabled in your browser settings.

### Dark Mode Not Working
Clear your browser cache or delete the stored theme from localStorage.

## 📊 API Details

This project uses the **DummyJSON API** (free, no authentication required):
- **Endpoint**: `https://dummyjson.com/products`
- **Limit**: 100 products per request
- **Rate Limit**: Generous (suitable for development)
- **Documentation**: https://dummyjson.com/docs

## 🎓 Learning Value

This project demonstrates:
- Modern vanilla JavaScript (ES6+)
- Async/await and Fetch API
- DOM manipulation
- CSS Grid and Flexbox
- Responsive design techniques
- LocalStorage API
- Component-based architecture
- Error handling and validation
- UX best practices (notifications, loading states)

## 📝 Code Quality

- **Well-commented code**: Each function is documented
- **Meaningful variable names**: Easy to understand
- **Modular architecture**: Separate concerns
- **DRY principle**: Reusable functions
- **XSS prevention**: HTML escaping
- **Accessibility**: Semantic HTML, ARIA labels

## 🌟 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is provided as-is for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project for your own learning!

## 📞 Support

If you encounter any issues, try:
1. Clearing your browser cache
2. Restarting the local web server
3. Using a different browser
4. Checking the browser console for errors (F12)

---

**Happy coding! 🎉**
