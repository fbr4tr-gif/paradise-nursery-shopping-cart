import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=800&q=80',
          description: 'Produces oxygen at night and thrives in low light.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=800&q=80',
          description: 'Filters indoor pollutants and grows easily in hanging baskets.',
          cost: '$12',
        },
        {
          name: 'Peace Lily',
          image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=800&q=80',
          description: 'Elegant foliage with white blooms that enjoy indirect light.',
          cost: '$18',
        },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image: 'https://images.unsplash.com/photo-1565011513534-9744e7a9e66d?auto=format&fit=crop&w=800&q=80',
          description: 'Calming scent with purple flower spikes and bright sunlight needs.',
          cost: '$20',
        },
        {
          name: 'Jasmine',
          image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?auto=format&fit=crop&w=800&q=80',
          description: 'Sweet floral fragrance especially noticeable in warm evenings.',
          cost: '$18',
        },
        {
          name: 'Rosemary',
          image: 'https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=800&q=80',
          description: 'Fragrant evergreen herb great for sunny windows and cooking.',
          cost: '$15',
        },
      ],
    },
    {
      category: 'Low Maintenance Plants',
      plants: [
        {
          name: 'ZZ Plant',
          image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=800&q=80',
          description: 'Glossy leaves that tolerate infrequent watering and low light.',
          cost: '$22',
        },
        {
          name: 'Pothos',
          image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=800&q=80',
          description: 'Trailing vine that adapts well to shelves, desks, or planters.',
          cost: '$14',
        },
        {
          name: 'Aloe Vera',
          image: 'https://images.unsplash.com/photo-1509423350716-9f2f977c27d8?auto=format&fit=crop&w=800&q=80',
          description: 'Succulent with soothing gel leaves and minimal water needs.',
          cost: '$16',
        },
      ],
    },
  ];

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({
      ...prev,
      [plant.name]: true,
    }));
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    setShowCart(false);
    if (onHomeClick) {
      onHomeClick();
    }
  };

  return (
    <div className="product-list-page">
      <nav className="navbar">
        <div className="nav-brand">
          <a href="#home" onClick={handleHomeClick}>
            <h2>Paradise Nursery</h2>
            <span>Where Green Meets Serenity</span>
          </a>
        </div>
        <div className="nav-links">
          <a href="#plants" onClick={handleContinueShopping}>
            Plants
          </a>
          <a href="#cart" onClick={handleCartClick} className="cart-link">
            Cart ({totalQuantity})
          </a>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid-container">
          {plantsArray.map((categoryObj) => (
            <div key={categoryObj.category} className="category-section">
              <h2 className="category-title">{categoryObj.category}</h2>
              <div className="product-grid">
                {categoryObj.plants.map((plant) => {
                  const isAdded = Boolean(addedToCart[plant.name]);
                  return (
                    <div key={plant.name} className="product-card">
                      <img
                        src={plant.image}
                        alt={plant.name}
                        className="product-image"
                      />
                      <h3 className="product-name">{plant.name}</h3>
                      <p className="product-cost">{plant.cost}</p>
                      <p className="product-description">{plant.description}</p>
                      <button
                        type="button"
                        className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
                        disabled={isAdded}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {isAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
