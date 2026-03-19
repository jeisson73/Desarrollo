import React from 'react';

function ProductCard({ product, onAddToCart }) {
  const cardStyle = {
    backgroundColor: '#16213e',
    borderRadius: '15px',
    padding: '1.5rem',
    textAlign: 'center',
    color: 'white',
    transition: 'transform 0.3s, box-shadow 0.3s',
    boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  };

  const imageStyle = {
    fontSize: '5rem',
    marginBottom: '1rem',
    backgroundColor: '#0f3460',
    borderRadius: '10px',
    padding: '1rem'
  };

  const nameStyle = {
    fontSize: '1.3rem',
    marginBottom: '0.5rem',
    fontWeight: 'bold'
  };

  const descStyle = {
    fontSize: '0.9rem',
    color: '#a0a0a0',
    marginBottom: '1rem',
    flex: 1
  };

  const priceStyle = {
    fontSize: '1.8rem',
    color: '#e94560',
    fontWeight: 'bold',
    marginBottom: '1rem'
  };

  const buttonStyle = {
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    padding: '0.8rem 1.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1rem',
    width: '100%',
    transition: 'background-color 0.3s'
  };

  const stockStyle = {
    fontSize: '0.85rem',
    color: product.stock > 0 ? '#4ecca3' : '#e94560',
    marginTop: '0.5rem'
  };

  return (
    <div 
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
      }}
    >
      <div>
        <div style={imageStyle}>{product.image}</div>
        <h3 style={nameStyle}>{product.name}</h3>
        <p style={descStyle}>{product.description}</p>
        <div style={priceStyle}>${product.price.toFixed(2)}</div>
        <div style={stockStyle}>
          {product.stock > 0 ?  `✓ Stock: ${product.stock} disponibles` : '✗ Agotado'}
        </div>
      </div>
      <button 
        style={buttonStyle}
        onClick={() => onAddToCart(product)}S
        disabled={product.stock === 0}
        onMouseEnter={(e) => e.target.style.backgroundColor = '#ff6b6b'}
        onMouseLeave={(e) => e.target.style.backgroundColor = '#e94560'}
      >
        {product.stock > 0 ? '🛒 Agregar al Carrito' : 'Sin Stock'}
      </button>
    </div>
  );
}

export default ProductCard;