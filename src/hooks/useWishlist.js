import { useCartContext } from '../context/CartContext';

export function useWishlist() {
  const {
    wishlistItems,
    wishlistCount,
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
    toggleWishlist,
  } = useCartContext();

  return { wishlistItems, wishlistCount, addToWishlist, removeFromWishlist, isWishlisted, toggleWishlist };
}
