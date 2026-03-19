import React from 'react';

function Navbar({ currentPage, setCurrentPage, cartCount }) {
  const navStyle = {
    backgroundColor: '#1a1a2e',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
  };

  const logoStyle = {
    color: '#e94560',
    fontSize: '1.8rem',
    fontWeight: 'bold',
    cursor: 'pointer'
  };

  const navLinksStyle = {
    display: 'flex',
    gap: '2rem',
    listStyle: 'none',
    margin: 0,
    padding: 0
  };

  const linkStyle = (page) => ({
    color: currentPage === page ? '#e94560' : '#ffffff',
    textDecoration: 'none',
    cursor: 'pointer',
    fontSize: '1.1rem',
    fontWeight: currentPage === page ? 'bold' : 'normal',
    transition: 'color 0.3s',
    padding: '0.5rem 1rem',
    borderRadius: '5px'
  });

  const cartStyle = {
    backgroundColor: '#e94560',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: 'bold'
  };

  return (
    <nav style={navStyle}>
      <div style={logoStyle} onClick={() => setCurrentPage('home')}>
        🛒 TechStore
      </div>
      <ul style={navLinksStyle}>
        <li>
          <a 
            style={linkStyle('home')} 
            onClick={() => setCurrentPage('home')}
            onMouseEnter={(e) => e.target.style.color = '#e94560'}
            onMouseLeave={(e) => e.target.style.color = currentPage === 'home' ? '#e94560' : '#ffffff'}
          >
            Inicio
          </a>
        </li>
        <li>
          <a 
            style={linkStyle('products')}
            onClick={() => setCurrentPage('products')}
            onMouseEnter={(e) => e.target.style.color = '#e94560'}
            onMouseLeave={(e) => e.target.style.color = currentPage === 'products' ? '#e94560' : '#ffffff'}
          >
            Productos
          </a>
        </li>
        <li>
          <div style={cartStyle} onClick={() => setCurrentPage('cart')}>
            🛍️ Carrito ({cartCount})
          </div>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;