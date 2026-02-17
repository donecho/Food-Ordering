import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Footer/Footer'

const App = () => {
  
  return (
  <div className="flex flex-col min-h-screen"> 
      {/* Navbar stays at top */}
      <Navbar />

      {/* Main content (flex-grow to push Footer down) */}
      <div className="flex-grow px-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>

      {/* Footer sticks at bottom */}
      <Footer />
    </div>
  )
}

export default App
