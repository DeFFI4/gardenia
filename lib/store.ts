import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
}

interface FavoriteItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
}

interface ShopStore {
  cart: CartItem[];
  favorites: FavoriteItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
  getCartTotal: () => number;
  getCartCount: () => number;
}

export const useShopStore = create<ShopStore>()(
  persist(
    (set, get) => ({
      cart: [],
      favorites: [],

      addToCart: (item) =>
        set((state) => {
          const existing = state.cart.find((i) => i.id === item.id);
          if (existing) {
            return {
              cart: state.cart.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          return { cart: [...state.cart, { ...item, quantity: 1 }] };
        }),

      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((i) => i.id !== id),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { cart: state.cart.filter((i) => i.id !== id) };
          }
          return {
            cart: state.cart.map((i) =>
              i.id === id ? { ...i, quantity } : i
            ),
          };
        }),

      clearCart: () => set({ cart: [] }),

      toggleFavorite: (item) =>
        set((state) => {
          const exists = state.favorites.find((f) => f.id === item.id);
          if (exists) {
            return { favorites: state.favorites.filter((f) => f.id !== item.id) };
          }
          return { favorites: [...state.favorites, item] };
        }),

      isFavorite: (id) => get().favorites.some((f) => f.id === id),

      getCartTotal: () =>
        get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),

      getCartCount: () =>
        get().cart.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: 'gardenia-shop',
    }
  )
);
