import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { toast } from 'react-hot-toast';

// Create Cart Context
const CartContext = createContext();

// Initial state
const initialState = {
  cartItems: [],
  cartTotal: 0,
  itemCount: 0,
  shippingCost: 0,
  taxAmount: 0,
  grandTotal: 0,
};

// Cart reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      return addToCart(state, action.payload);
    case 'REMOVE_FROM_CART':
      return removeFromCart(state, action.payload);
    case 'UPDATE_QUANTITY':
      return updateQuantity(state, action.payload);
    case 'CLEAR_CART':
      return { ...initialState };
    case 'LOAD_CART':
      return loadCart(action.payload);
    default:
      return state;
  }
};

// Helper functions
const addToCart = (state, product) => {
  const existingItem = state.cartItems.find(item => item._id === product._id);
  
  let updatedCartItems;
  
  if (existingItem) {
    updatedCartItems = state.cartItems.map(item =>
      item._id === product._id
        ? { ...item, quantity: item.quantity + (product.quantity || 1) }
        : item
    );
  } else {
    updatedCartItems = [
      ...state.cartItems,
      { ...product, quantity: product.quantity || 1 }
    ];
  }
  
  return calculateTotals({ ...state, cartItems: updatedCartItems });
};

const removeFromCart = (state, productId) => {
  const updatedCartItems = state.cartItems.filter(item => item._id !== productId);
  return calculateTotals({ ...state, cartItems: updatedCartItems });
};

const updateQuantity = (state, { productId, quantity }) => {
  if (quantity < 1) {
    return removeFromCart(state, productId);
  }
  
  const updatedCartItems = state.cartItems.map(item =>
    item._id === productId ? { ...item, quantity } : item
  );
  
  return calculateTotals({ ...state, cartItems: updatedCartItems });
};

const loadCart = (cartItems) => {
  return calculateTotals({ ...initialState, cartItems });
};

const calculateTotals = (state) => {
  const itemCount = state.cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = state.cartItems.reduce(
    (total, item) => total + (item.salePrice || item.price) * item.quantity,
    0
  );
  const shippingCost = cartTotal > 10000 ? 0 : 500; // Free shipping above ₹10,000
  const taxAmount = cartTotal * 0.18; // 18% GST
  const grandTotal = cartTotal + shippingCost + taxAmount;
  
  return {
    ...state,
    itemCount,
    cartTotal,
    shippingCost,
    taxAmount,
    grandTotal,
  };
};

// Cart Provider Component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('haraJewelsCart');
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART', payload: cartItems });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('haraJewelsCart', JSON.stringify(state.cartItems));
  }, [state.cartItems]);

  // Cart actions
  const addItemToCart = (product, quantity = 1) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: { ...product, quantity }
    });
    
    toast.success(`${product.name} added to cart`, {
      icon: '💎',
      style: {
        background: '#1a237e',
        color: '#fff',
        border: '1px solid #d4af37',
      },
    });
  };

  const removeItemFromCart = (productId) => {
    dispatch({
      type: 'REMOVE_FROM_CART',
      payload: productId
    });
    
    toast.success('Item removed from cart', {
      icon: '🗑️',
      style: {
        background: '#1a237e',
        color: '#fff',
      },
    });
  };

  const updateItemQuantity = (productId, quantity) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { productId, quantity }
    });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    
    toast.success('Cart cleared successfully', {
      icon: '🛒',
      style: {
        background: '#1a237e',
        color: '#fff',
      },
    });
  };

  const cartContextValue = {
    ...state,
    addItemToCart,
    removeItemFromCart,
    updateItemQuantity,
    clearCart,
  };

  return (
    <CartContext.Provider value={cartContextValue}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};