import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Temporary Home Component
const HomePage = () => (
  <div style={{ 
    minHeight: '80vh', 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    justifyContent: 'center',
    padding: '40px 20px',
    textAlign: 'center'
  }}>
    <h1 style={{ 
      color: '#1a237e', 
      fontFamily: "'Playfair Display', serif", 
      fontSize: '3rem',
      marginBottom: '20px'
    }}>
      🛍️ Hara Jewels
    </h1>
    <p style={{ 
      fontSize: '1.2rem', 
      color: '#666',
      marginBottom: '30px',
      maxWidth: '600px'
    }}>
      Luxury Jewelry E-commerce Website
    </p>
    <div style={{
      background: '#f8f9fa',
      padding: '30px',
      borderRadius: '10px',
      maxWidth: '500px',
      width: '100%'
    }}>
      <h3 style={{ color: '#1a237e', marginBottom: '15px' }}>Setup Status</h3>
      <p style={{ color: '#2e7d32', margin: '5px 0' }}>✅ Backend running on port 5001</p>
      <p style={{ color: '#2e7d32', margin: '5px 0' }}>✅ React frontend running</p>
      <p style={{ color: '#d4af37', margin: '5px 0' }}>⭐ All code files copied</p>
      <p style={{ color: '#1a237e', margin: '5px 0' }}>🚀 Ready to build your luxury store!</p>
    </div>
  </div>
);

function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <div className="App">
              <Header />
              <main className="main-content">
                <HomePage />
              </main>
              <Footer />
              
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: '#1a237e',
                    color: '#fff',
                    border: '1px solid #d4af37',
                    fontFamily: 'Montserrat, sans-serif',
                  },
                }}
              />
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;