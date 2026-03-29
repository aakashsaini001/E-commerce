import { create } from 'zustand';
import { getCart, addToCart as addToCartAPI, removeFromCart as removeFromCartAPI } from '../services/api';

const useCartStore = create((set, get) => ({
  cart: null,
  items: [],
  discount: 0,
  appliedCoupon: null,
  loading: false,

  fetchCart: async () => {
    set({ loading: true });
    try {
      const { data } = await getCart();
      set({ cart: data.cart, items: data.cart?.items || [], loading: false });
    } catch {
      set({ loading: false });
    }
  },

  addItem: async (productId, qty = 1) => {
    try {
      await addToCartAPI({ productId, qty });
      await get().fetchCart();
    } catch (err) {
      console.error('Add to cart failed:', err);
    }
  },

  removeItem: async (productId) => {
    try {
      await removeFromCartAPI(productId);
      await get().fetchCart();
    } catch (err) {
      console.error('Remove from cart failed:', err);
    }
  },

  updateQty: async (productId, qty) => {
    try {
      await addToCartAPI({ productId, qty });
      await get().fetchCart();
    } catch (err) {
      console.error('Update qty failed:', err);
    }
  },

  clearCart: () => set({ cart: null, items: [] }),

  getItemCount: () => {
    return get().items.reduce((acc, item) => acc + item.qty, 0);
  }
}));

export default useCartStore;
