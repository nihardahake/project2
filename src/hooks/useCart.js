import { useCartContext } from '../context/CartContext';

export function useCart() {
  const {
    cartItems,
    cartTotal,
    cartCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
  } = useCartContext();

  return { cartItems, cartTotal, cartCount, addToCart, removeFromCart, updateQuantity, clearCart, isInCart };
}
