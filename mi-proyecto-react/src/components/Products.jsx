import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { products, categories } from '../data/products';

function Products({ onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  };

  const filtersStyle = {
    backgroundColor: '#16213e',
    padding: '2rem',
    borderRadius: '15px',
    marginBottom: '2rem',
    color: 'white'
  };

  const searchInputStyle = {
    width: '100%',
    padding: '1rem',
    fontSize: '1rem',
    border: '2px solid #0f3460',
    borderRadius: '10px',
    marginBottom: '1.5rem',
    backgroundColor: '#0f3460',
    color: 'white',
    outline: 'none'
  };

  const categoriesStyle = {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    justifyContent: 'center'
  };

  const categoryButtonStyle = (category) => ({
    padding: '0.8rem 1.5rem',
    border: '2px solid',
    borderColor: selectedCategory === category ? '#e94560' : '#0f3460',
    backgroundColor: selectedCategory === category ? '#e94560' : 'transparent',
    color: 'white',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s',
    textTransform: 'capitalize'
  });

  const productsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '2rem'
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'todos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={containerStyle}>
      <h1 style={{color: 'white', textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem'}}>
         Nuestros Productos
      </h1>

      <div style={filtersStyle}>
        <input
          type="text"
          placeholder="🔍 Buscar productos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={searchInputStyle}
        />
        
        <div style={categoriesStyle}>
          {categories.map(category => (
            <button
              key={category}
              style={categoryButtonStyle(category)}
              onClick={() => setSelectedCategory(category)}
              onMouseEnter={(e) => {
                if (selectedCategory !== category) {
                  e.target.style.borderColor = '#e94560';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== category) {
                  e.target.style.borderColor = '#0f3460';
                }
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div style={productsGridStyle}>
        {filteredProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div style={{textAlign: 'center', color: 'white', fontSize: '1.5rem', marginTop: '3rem'}}>
          😕 No se encontraron productos
        </div>
      )}
    </div>
  );
}

export default Products;