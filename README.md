# Myanmar Food Ordering App

A modern, responsive food ordering web application built with React and Vite, featuring Myanmar cuisine and a seamless shopping experience.

## 🌟 Features

- **Browse Food Items**: Explore a wide variety of Myanmar traditional foods and dishes
- **Category Filtering**: Filter food items by categories (Salad, Rolls, Deserts, Sandwich, Cake, Pure Veg, Pasta, Noodles)
- **Shopping Cart**: Add and remove items from your cart with real-time updates
- **Order Placement**: Complete your order through a streamlined checkout process
- **Responsive Design**: Fully responsive UI that works on desktop, tablet, and mobile devices
- **Modern UI**: Built with Tailwind CSS and Framer Motion for smooth animations
- **Myanmar Language Support**: Includes Myanmar language content in the header

## 🚀 Tech Stack

- **React 19.1.0** - Modern React with latest features
- **Vite 6.3.5** - Fast build tool and dev server
- **React Router DOM 7.6.2** - Client-side routing
- **Tailwind CSS 4.1.11** - Utility-first CSS framework
- **Framer Motion 12.23.9** - Animation library
- **React Icons 5.5.0** - Icon library

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and static files
│   │   └── images/     # Food images and icons
│   ├── components/     # Reusable React components
│   │   ├── AppDownload/
│   │   ├── ExploreMenu/
│   │   ├── FoodDisplay/
│   │   ├── FoodItem/
│   │   ├── Footer/
│   │   ├── Header/
│   │   └── Navbar/
│   ├── context/        # React Context for state management
│   │   └── StoreContext.jsx
│   ├── pages/          # Page components
│   │   ├── Cart/
│   │   ├── Home/
│   │   └── PlaceOrder/
│   ├── styles/          # Shared styles
│   ├── App.jsx          # Main App component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── package.json
└── vite.config.js
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Tommela/Myanmar-fooding-ordering-frontend.git
   cd Myanmar-fooding-ordering-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Key Components

### Home Page
- **Header**: Hero section with Myanmar food imagery and call-to-action
- **ExploreMenu**: Category selection for filtering food items
- **FoodDisplay**: Grid display of food items based on selected category
- **AppDownload**: Download links for mobile apps

### Cart Page
- View all items in your cart
- Adjust quantities
- Remove items
- Calculate total price

### Place Order Page
- Final order review
- Delivery information
- Order confirmation

## 🔧 State Management

The app uses React Context API (`StoreContext`) to manage:
- Food list data
- Cart items
- Add/remove cart functionality

## 🎯 Features in Detail

### Shopping Cart
- Add items to cart with a single click
- Increment/decrement item quantities
- Remove items from cart
- Real-time cart updates across all pages

### Category Navigation
- Filter food items by category
- "Show All" option to display all items
- Smooth category transitions

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly interface elements

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Mobile Support

The application is fully responsive and optimized for mobile devices with:
- Touch-friendly buttons and interactions
- Responsive images
- Mobile-optimized layouts

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Tommela**

## 🙏 Acknowledgments

- Built as part of a React course project
- Inspired by modern food delivery applications
- Features traditional Myanmar cuisine

---

**Note**: This is a frontend-only application. To make it fully functional, you would need to integrate it with a backend API for order processing, payment handling, and user authentication.
