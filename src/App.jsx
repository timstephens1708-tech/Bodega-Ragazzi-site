import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Contact from './components/Contact';
import Cart from './components/Cart';
import Checkout from './components/Checkout';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleAddToCart = (productConfig) => {
    setCartItems([...cartItems, productConfig]);
    setIsCartOpen(true);
  };

  const currentCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handlePlaceOrder = (orderData) => {
    console.log('Order Placed:', orderData);
    alert(`Order geplaatst! Je ordernummer is: #${Math.floor(Math.random() * 9000) + 1000}`);
    setCartItems([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
  };

  const handleUpdateQuantity = (index, delta) => {
    const newItems = [...cartItems];
    const item = newItems[index];
    const unitPrice = item.totalPrice / item.quantity;

    item.quantity = Math.max(1, item.quantity + delta);
    item.totalPrice = unitPrice * item.quantity;

    setCartItems(newItems);
  };

  const handleRemoveItem = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  return (
    <div className="app-wrapper">
      <Header
        cartCount={currentCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />
      <main>
        <Hero />
        <Menu onAddToCart={handleAddToCart} />
        <About />
        <Contact />
      </main>
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />
      <Checkout
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}

export default App;
