import { create } from 'zustand';
import { loginUser, registerUser, getMe, addToWishlist, removeFromWishlist } from '../services/api';
import API from '../services/api';

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const { data } = await loginUser({ email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      set({ user: data.user, token: data.token, loading: false });
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },

  register: async (name, email, password) => {
    set({ loading: true, error: null });
    try {
      const { data } = await registerUser({ name, email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      set({ user: data.user, token: data.token, loading: false });
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ user: null, token: null });
  },

  fetchMe: async () => {
    try {
      const { data } = await getMe();
      set({ user: data.data });
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      set({ user: null, token: null });
    }
  },

  toggleWishlist: async (productId) => {
    const { user } = useAuthStore.getState();
    if (!user) return;

    const isInWishlist = user.wishlist?.includes(productId);
    try {
      if (isInWishlist) {
        const { data } = await API.post('/auth/wishlist/remove', { productId });
        set({ user: { ...user, wishlist: data.wishlist } });
        return false;
      } else {
        const { data } = await API.post('/auth/wishlist/add', { productId });
        set({ user: { ...user, wishlist: data.wishlist } });
        return true;
      }
    } catch (err) {
      console.error('Wishlist error', err);
    }
  }
}));

export default useAuthStore;
