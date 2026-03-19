import React, { useState } from 'react';
import Navbar from './components/navbar';
import Home from './components/Home';
import Products from './components/Products';
import Cart from './components/Cart';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);

  // Función para agregar al carrito
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        if (existingItem.quantity < product.stock) {
          return prevCart.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          alert('No hay más stock disponible');
          return prevCart;
        }
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Función para actualizar cantidad
  const updateQuantity = (productId, change) => {
    setCart(prevCart => {
      const item = prevCart.find(item => item.id === productId);
      const product = item;
      
      if (change > 0 && item.quantity >= product.stock) {
        alert('No hay más stock disponible');
        return prevCart;
      }
      
      return prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      ).filter(item => item.quantity > 0);
    });
  };

  // Función para eliminar item
  const removeItem = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  // Calcular total de items en el carrito
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'products':
        return <Products onAddToCart={addToCart} />;
      case 'cart':
        return (
          <Cart 
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            setCurrentPage={setCurrentPage}
          />
        );
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        cartCount={cartCount}
      />
      <main>
        {renderPage()}
      </main>
      <footer style={{
        backgroundColor: '#1a1a2e',
        color: 'white',
        textAlign: 'center',
        padding: '2rem',
        marginTop: '3rem'
      }}>
        <p style={{fontSize: '1.1rem'}}>
          © 2024 TechStore - Proyecto Académico React 🚀
        </p>
        <p style={{color: '#a0a0a0', marginTop: '0.5rem'}}>
          Desarrollado con ❤️ usando React y useState
        </p>
      </footer>
    </div>
  );
}

export default App;
