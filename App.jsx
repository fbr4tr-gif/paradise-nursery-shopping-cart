import React, { useState } from 'react';
import './App.css';
import AboutUs from './AboutUs';
import ProductList from './ProductList';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-overlay">
            <div className="landing-content">
              <div className="landing-left">
                <h1 className="company-name">Welcome To Paradise Nursery</h1>
                <p className="company-tagline">Where Green Meets Serenity</p>
                <button
                  type="button"
                  className="get-started-btn"
                  onClick={handleGetStartedClick}
                >
                  Get Started
                </button>
              </div>
              <div className="landing-right">
                <AboutUs />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <ProductList onHomeClick={() => setShowProductList(false)} />
      )}
    </div>
  );
}

export default App;
