import { createContext, useContext, useEffect, useReducer } from 'react';

// ── Initial state ──────────────────────────────────────────────────────────
const initialState = {
  cartItems: [],
  wishlistItems: [],
};

// ── Load from localStorage ─────────────────────────────────────────────────
const loadState = () => {
  try {
    const saved = localStorage.getItem('shopnova-state');
    return saved ? JSON.parse(saved) : initialState;
  } catch {
    return initialState;
  }
};

// ── Reducer ────────────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cartItems.find(i => i.productId === action.payload.id);
      if (existing) {
        return {
          ...state,
          cartItems: state.cartItems.map(i =>
            i.productId === action.payload.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        ...state,
        cartItems: [
          ...state.cartItems,
          { productId: action.payload.id, quantity: 1, price: action.payload.price, product: action.payload },
        ],
      };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cartItems: state.cartItems.filter(i => i.productId !== action.payload) };

    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return { ...state, cartItems: state.cartItems.filter(i => i.productId !== action.payload.productId) };
      }
      return {
        ...state,
        cartItems: state.cartItems.map(i =>
          i.productId === action.payload.productId ? { ...i, quantity: action.payload.quantity } : i
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, cartItems: [] };

    case 'ADD_TO_WISHLIST': {
      if (state.wishlistItems.some(i => i.productId === action.payload.id)) return state;
      return { ...state, wishlistItems: [...state.wishlistItems, { productId: action.payload.id, product: action.payload }] };
    }
    case 'REMOVE_FROM_WISHLIST':
      return { ...state, wishlistItems: state.wishlistItems.filter(i => i.productId !== action.payload) };

    default:
      return state;
  }
}

// ── Context ────────────────────────────────────────────────────────────────
export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadState);

  // Persist to localStorage on every state change
  useEffect(() => {
    try {
      localStorage.setItem('shopnova-state', JSON.stringify(state));
    } catch {/* ignore */}
  }, [state]);

  // ── Derived values ──────────────────────────────────────────────────────
  const cartTotal = state.cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const cartCount = state.cartItems.reduce((acc, i) => acc + i.quantity, 0);
  const wishlistCount = state.wishlistItems.length;

  // ── Action creators ─────────────────────────────────────────────────────
  const addToCart = (product) => dispatch({ type: 'ADD_TO_CART', payload: product });
  const removeFromCart = (productId) => dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  const updateQuantity = (productId, quantity) => dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const addToWishlist = (product) => dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
  const removeFromWishlist = (productId) => dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId });
  const isWishlisted = (productId) => state.wishlistItems.some(i => i.productId === productId);
  const isInCart = (productId) => state.cartItems.some(i => i.productId === productId);

  const toggleWishlist = (product) => {
    if (isWishlisted(product.id)) return removeFromWishlist(product.id);
    addToWishlist(product);
  };

  return (
    <CartContext.Provider value={{
      cartItems: state.cartItems,
      wishlistItems: state.wishlistItems,
      cartTotal,
      cartCount,
      wishlistCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      isWishlisted,
      isInCart,
      toggleWishlist,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCartContext = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCartContext must be used inside CartProvider');
  return ctx;
};
