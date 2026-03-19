import React from 'react';

function Home({ setCurrentPage }) {
  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  };

  const heroStyle = {
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '4rem 2rem',
    borderRadius: '20px',
    textAlign: 'center',
    marginBottom: '3rem',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
  };

  const titleStyle = {
    fontSize: '3rem',
    marginBottom: '1rem',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
  };

  const subtitleStyle = {
    fontSize: '1.3rem',
    marginBottom: '2rem',
    opacity: 0.9
  };

  const buttonStyle = {
    backgroundColor: '#e94560',
    color: 'white',
    padding: '1rem 2.5rem',
    border: 'none',
    borderRadius: '50px',
    fontSize: '1.2rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'transform 0.3s, box-shadow 0.3s',
    boxShadow: '0 4px 15px rgba(233, 69, 96, 0.4)'
  };

  const featuresStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginTop: '3rem'
  };

  const featureCardStyle = {
    backgroundColor: '#16213e',
    padding: '2rem',
    borderRadius: '15px',
    textAlign: 'center',
    color: 'white',
    transition: 'transform 0.3s',
    boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
  };

  const motivationStyle = {
    backgroundColor: '#0f3460',
    color: 'white',
    padding: '3rem 2rem',
    borderRadius: '15px',
    marginTop: '3rem',
    textAlign: 'center'
  };

  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <h1 style={titleStyle}>🚀 Bienvenidos a TechStore</h1>
        <p style={subtitleStyle}>
          Tu tienda de tecnología de confianza. Los mejores productos al mejor precio.
        </p>
        <button 
          style={buttonStyle}
          onClick={() => setCurrentPage('products')}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 6px 20px rgba(233, 69, 96, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(233, 69, 96, 0.4)';
          }}
        >
          Ver Productos →
        </button>
      </div>

      <div style={featuresStyle}>
        <div style={featureCardStyle}>
          <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🚚</div>
          <h3>Envío Gratis</h3>
          <p>En compras mayores a $500</p>
        </div>
        <div style={featureCardStyle}>
          <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🔒</div>
          <h3>Pago Seguro</h3>
          <p>100% protegido</p>
        </div>
        <div style={featureCardStyle}>
          <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💬</div>
          <h3>Soporte 24/7</h3>
          <p>Siempre disponibles</p>
        </div>
        <div style={featureCardStyle}>
          <div style={{fontSize: '3rem', marginBottom: '1rem'}}>↩️</div>
          <h3>Devoluciones</h3>
          <p>30 días de garantía</p>
        </div>
      </div>

      <div style={motivationStyle}>
        <h2>💡 ¿Por qué elegimos este proyecto?</h2>
        <p style={{fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '800px', margin: '1rem auto'}}>
          Nos motivó crear <strong>TechStore</strong> porque creemos en el poder de la tecnología 
          para transformar vidas. Queremos ofrecer una plataforma moderna, intuitiva y segura 
          donde los usuarios puedan encontrar los mejores productos tecnológicos con una 
          experiencia de compra excepcional. Este proyecto nos permite aplicar conocimientos 
          de React, manejo de estado con useState, validaciones, y buenas prácticas de desarrollo.
        </p>
      </div>
    </div>
  );
}

export default Home;