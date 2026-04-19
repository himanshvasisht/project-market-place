import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/data';

// ---- Cart ----
export interface CartItem {
  key: string;
  productId: number;
  name: string;
  price: number;
  img: string;
  size: string;
  color: string;
  qty: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, size: string, color: string, qty?: number) => void;
  removeItem: (key: string) => void;
  updateQty: (key: string, delta: number) => void;
  clearCart: () => void;
  totals: () => { count: number; subtotal: number; shipping: number; total: number };
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, size, color, qty = 1) => {
        const key = `${product.id}-${size}-${color}`;
        set((state) => {
          const existing = state.items.find((i) => i.key === key);
          if (existing) {
            return { items: state.items.map((i) => i.key === key ? { ...i, qty: Math.min(i.qty + qty, 10) } : i) };
          }
          return { items: [...state.items, { key, productId: product.id, name: product.name, price: product.price, img: product.img1, size, color, qty }] };
        });
      },
      removeItem: (key) => set((state) => ({ items: state.items.filter((i) => i.key !== key) })),
      updateQty: (key, delta) => set((state) => ({
        items: state.items.map((i) => i.key === key ? { ...i, qty: Math.max(1, Math.min(10, i.qty + delta)) } : i),
      })),
      clearCart: () => set({ items: [] }),
      totals: () => {
        const { items } = get();
        const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
        const count = items.reduce((s, i) => s + i.qty, 0);
        const shipping = subtotal >= 999 ? 0 : 99;
        return { count, subtotal, shipping, total: subtotal + shipping };
      },
    }),
    { name: 'arke-cart' }
  )
);

// ---- Wishlist ----
interface WishlistStore {
  ids: number[];
  toggle: (id: number) => void;
  has: (id: number) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => set((state) => ({
        ids: state.ids.includes(id) ? state.ids.filter((i) => i !== id) : [...state.ids, id],
      })),
      has: (id) => get().ids.includes(id),
    }),
    { name: 'arke-wishlist' }
  )
);

// ---- Auth (User) ----
interface AuthStore {
  user: { name: string; email: string } | null;
  login: (name: string, email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      login: (name, email) => set({ user: { name, email } }),
      logout: () => set({ user: null }),
    }),
    { name: 'arke-user' }
  )
);

// ---- Admin Auth ----
interface AdminStore {
  isAdmin: boolean;
  login: () => void;
  logout: () => void;
}

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      isAdmin: false,
      login: () => set({ isAdmin: true }),
      logout: () => set({ isAdmin: false }),
    }),
    { name: 'arke-admin' }
  )
);
