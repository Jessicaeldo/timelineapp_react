import React from 'react';

const Header: React.FC = () => (
  <header style={{
    background: '#0074d9',
    color: '#fff',
    textAlign: 'center',
    padding: '1.1rem',
    marginBottom: '2.2rem',
    boxShadow: '0 2px 8px rgba(0,72,210,0.07)'
  }}>
    <span style={{ fontWeight: 'bold', fontSize: '1.4rem' }}>
      📜 Timeline App
    </span>
    <button style={{
      marginLeft: '2rem',
      padding: '0.5rem 1rem',
      borderRadius: '6px',
      border: 'none',
      background: '#fff',
      color: '#0074d9',
      fontWeight: 'bold',
      cursor: 'pointer'
    }}>Theme</button>
  </header>
);

export default Header;
