import React, { useState } from 'react';

function Cart({ cart, onUpdateQuantity, onRemoveItem, setCurrentPage }) {
  const [showCheckout, setShowCheckout] = useState(false);

  const containerStyle = {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '2rem',
    color: 'white'
  };

  const itemStyle = {
    backgroundColor: '#16213e',
    padding: '1.5rem',
    borderRadius: '10px',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    boxShadow: '0 3px 10px rgba(0,0,0,0.2)'
  };

  const itemImageStyle = {
    fontSize: '3rem',
    backgroundColor: '#0f3460',
    padding: '1rem',
    borderRadius: '10px'
  };

  const itemInfoStyle = {
    flex: 1
  };

  const quantityStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginTop: '0.5rem'
  };

  const qtyButtonStyle = {
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    width: '30px',
    height: '30px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1.2rem',
    fontWeight: 'bold'
  };

  const removeButtonStyle = {
    backgroundColor: '#ff4757',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
  };

  const totalStyle = {
    backgroundColor: '#0f3460',
    padding: '2rem',
    borderRadius: '10px',
    textAlign: 'right',
    marginTop: '2rem',
    fontSize: '1.5rem'
  };

  const checkoutButtonStyle = {
    backgroundColor: '#4ecca3',
    color: '#1a1a2e',
    border: 'none',
    padding: '1rem 3rem',
    borderRadius: '10px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '1rem',
    marginLeft: '1rem'
  };

  const continueButtonStyle = {
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    padding: '1rem 3rem',
    borderRadius: '10px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '1rem'
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div style={{...containerStyle, textAlign: 'center', marginTop: '5rem'}}>
        <div style={{fontSize: '5rem', marginBottom: '1rem'}}>🛒</div>
        <h2 style={{fontSize: '2rem', marginBottom: '1rem'}}>Tu carrito está vacío</h2>
        <p style={{fontSize: '1.2rem', marginBottom: '2rem', color: '#a0a0a0'}}>
          ¡Agrega algunos productos!
        </p>
        <button 
          style={continueButtonStyle}
          onClick={() => setCurrentPage('products')}
        >
          Ir a Comprar →
        </button>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <h1 style={{fontSize: '2.5rem', marginBottom: '2rem'}}>🛍️ Tu Carrito</h1>
      
      {cart.map(item => (
        <div key={item.id} style={itemStyle}>
          <div style={itemImageStyle}>{item.image}</div>
          <div style={itemInfoStyle}>
            <h3 style={{fontSize: '1.3rem', marginBottom: '0.5rem'}}>{item.name}</h3>
            <p style={{color: '#e94560', fontSize: '1.4rem', fontWeight: 'bold'}}>
              ${item.price.toFixed(2)}
            </p>
            <div style={quantityStyle}>
              <span>Cantidad:</span>
              <button 
                style={qtyButtonStyle}
                onClick={() => onUpdateQuantity(item.id, -1)}
              >
                -
              </button>
              <span style={{fontSize: '1.2rem', fontWeight: 'bold', minWidth: '30px', textAlign: 'center'}}>
                {item.quantity}
              </span>
              <button 
                style={qtyButtonStyle}
                onClick={() => onUpdateQuantity(item.id, 1)}
              >
                +
              </button>
              <button 
                style={{...removeButtonStyle, marginLeft: '2rem'}}
                onClick={() => onRemoveItem(item.id)}
              >
                🗑️ Eliminar
              </button>
            </div>
          </div>
          <div style={{fontSize: '1.5rem', fontWeight: 'bold'}}>
            ${(item.price * item.quantity).toFixed(2)}
          </div>
        </div>
      ))}

      <div style={totalStyle}>
        <div style={{marginBottom: '1rem'}}>
          <span style={{color: '#a0a0a0'}}>Total: </span>
          <span style={{color: '#4ecca3', fontWeight: 'bold', fontSize: '2rem'}}>
            ${total.toFixed(2)}
          </span>
        </div>
        <button 
          style={checkoutButtonStyle}
          onClick={() => setShowCheckout(true)}
        >
          Proceder al Pago →
        </button>
        <button 
          style={continueButtonStyle}
          onClick={() => setCurrentPage('products')}
        >
          Seguir Comprando
        </button>
      </div>

      {showCheckout && (
        <Checkout 
          cart={cart} 
          total={total}
          onClose={() => setShowCheckout(false)}
          onClearCart={() => {}}
        />
      )}
    </div>
  );
}

// Componente Checkout (Formulario con validaciones)
function Checkout({ cart, total, onClose }) {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
    ciudad: '',
    codigoPostal: '',
    tarjeta: '',
    cvv: '',
    fechaVencimiento: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const modalStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000,
    padding: '2rem'
  };

  const contentStyle = {
    backgroundColor: '#16213e',
    padding: '3rem',
    borderRadius: '20px',
    maxWidth: '700px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    color: 'white'
  };

  const formGroupStyle = {
    marginBottom: '1.5rem'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
    color: '#4ecca3'
  };

  const inputStyle = (hasError) => ({
    width: '100%',
    padding: '1rem',
    border: `2px solid ${hasError ? '#e94560' : '#0f3460'}`,
    borderRadius: '8px',
    backgroundColor: '#0f3460',
    color: 'white',
    fontSize: '1rem',
    outline: 'none',
    boxSizing: 'border-box'
  });

  const errorStyle = {
    color: '#e94560',
    fontSize: '0.85rem',
    marginTop: '0.3rem'
  };

  const buttonGroupStyle = {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'flex-end',
    marginTop: '2rem'
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio';
    } else if (formData.nombre.trim().length < 3) {
      newErrors.nombre = 'El nombre debe tener al menos 3 caracteres';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es obligatorio';
    } else if (!/^\d{10}$/.test(formData.telefono.replace(/\D/g, ''))) {
      newErrors.telefono = 'El teléfono debe tener 10 dígitos';
    }

    if (!formData.direccion.trim()) {
      newErrors.direccion = 'La dirección es obligatoria';
    }

    if (!formData.ciudad.trim()) {
      newErrors.ciudad = 'La ciudad es obligatoria';
    }

    if (!formData.codigoPostal.trim()) {
      newErrors.codigoPostal = 'El código postal es obligatorio';
    }

    if (!formData.tarjeta.trim()) {
      newErrors.tarjeta = 'El número de tarjeta es obligatorio';
    } else if (!/^\d{16}$/.test(formData.tarjeta.replace(/\s/g, ''))) {
      newErrors.tarjeta = 'La tarjeta debe tener 16 dígitos';
    }

    if (!formData.cvv.trim()) {
      newErrors.cvv = 'El CVV es obligatorio';
    } else if (!/^\d{3,4}$/.test(formData.cvv)) {
      newErrors.cvv = 'El CVV debe tener 3 o 4 dígitos';
    }

    if (!formData.fechaVencimiento) {
      newErrors.fechaVencimiento = 'La fecha de vencimiento es obligatoria';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error cuando el usuario escribe
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
      setTimeout(() => {
        alert('¡Compra realizada con éxito! 🎉\n\nGracias por tu compra en TechStore');
        onClose();
        window.location.reload();
      }, 2000);
    }
  };

  if (submitted) {
    return (
      <div style={modalStyle}>
        <div style={{...contentStyle, textAlign: 'center'}}>
          <div style={{fontSize: '5rem', marginBottom: '1rem'}}>✅</div>
          <h2 style={{fontSize: '2rem', color: '#4ecca3'}}>¡Pago Exitoso!</h2>
          <p style={{fontSize: '1.2rem'}}>Procesando tu orden...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={modalStyle} onClick={onClose}>
      <div style={contentStyle} onClick={e => e.stopPropagation()}>
        <h2 style={{fontSize: '2rem', marginBottom: '2rem', color: '#4ecca3'}}>
          💳 Finalizar Compra
        </h2>
        
        <form onSubmit={handleSubmit}>
          <h3 style={{marginBottom: '1.5rem', color: '#e94560'}}>📋 Información de Envío</h3>
          
          <div style={formGroupStyle}>
            <label style={labelStyle}>Nombre Completo *</label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              style={inputStyle(errors.nombre)}
              placeholder="Juan Pérez"
            />
            {errors.nombre && <div style={errorStyle}>{errors.nombre}</div>}
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={inputStyle(errors.email)}
                placeholder="juan@email.com"
              />
              {errors.email && <div style={errorStyle}>{errors.email}</div>}
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>Teléfono *</label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                style={inputStyle(errors.telefono)}
                placeholder="3001234567"
              />
              {errors.telefono && <div style={errorStyle}>{errors.telefono}</div>}
            </div>
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Dirección *</label>
            <input
              type="text"
              name="direccion"
              value={formData.direccion}
              onChange={handleChange}
              style={inputStyle(errors.direccion)}
              placeholder="Calle 123 #45-67"
            />
            {errors.direccion && <div style={errorStyle}>{errors.direccion}</div>}
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Ciudad *</label>
              <input
                type="text"
                name="ciudad"
                value={formData.ciudad}
                onChange={handleChange}
                style={inputStyle(errors.ciudad)}
                placeholder="Bogotá"
              />
              {errors.ciudad && <div style={errorStyle}>{errors.ciudad}</div>}
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>Código Postal *</label>
              <input
                type="text"
                name="codigoPostal"
                value={formData.codigoPostal}
                onChange={handleChange}
                style={inputStyle(errors.codigoPostal)}
                placeholder="110111"
              />
              {errors.codigoPostal && <div style={errorStyle}>{errors.codigoPostal}</div>}
            </div>
          </div>

          <h3 style={{marginBottom: '1.5rem', color: '#e94560', marginTop: '2rem'}}>
            💳 Información de Pago
          </h3>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Número de Tarjeta *</label>
            <input
              type="text"
              name="tarjeta"
              value={formData.tarjeta}
              onChange={handleChange}
              style={inputStyle(errors.tarjeta)}
              placeholder="1234 5678 9012 3456"
              maxLength="19"
            />
            {errors.tarjeta && <div style={errorStyle}>{errors.tarjeta}</div>}
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Fecha Vencimiento *</label>
              <input
                type="month"
                name="fechaVencimiento"
                value={formData.fechaVencimiento}
                onChange={handleChange}
                style={inputStyle(errors.fechaVencimiento)}
              />
              {errors.fechaVencimiento && <div style={errorStyle}>{errors.fechaVencimiento}</div>}
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>CVV *</label>
              <input
                type="text"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                style={inputStyle(errors.cvv)}
                placeholder="123"
                maxLength="4"
              />
              {errors.cvv && <div style={errorStyle}>{errors.cvv}</div>}
            </div>
          </div>

          <div style={{...totalStyle, marginTop: '2rem', textAlign: 'center'}}>
            <div style={{fontSize: '1.3rem', marginBottom: '0.5rem'}}>Total a Pagar:</div>
            <div style={{fontSize: '2.5rem', color: '#4ecca3', fontWeight: 'bold'}}>
              ${total.toFixed(2)}
            </div>
          </div>

          <div style={buttonGroupStyle}>
            <button
              type="button"
              onClick={onClose}
              style={{
                ...inputStyle(false),
                backgroundColor: '#0f3460',
                cursor: 'pointer',
                width: 'auto',
                padding: '1rem 2rem'
              }}
            >
              Cancelar
            </button>
            <button
              type="submit"
              style={{
                backgroundColor: '#4ecca3',
                color: '#1a1a2e',
                border: 'none',
                padding: '1rem 3rem',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Confirmar Pago 💳
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Cart;