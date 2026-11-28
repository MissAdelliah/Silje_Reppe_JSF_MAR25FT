import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { CartItem, CartProduct } from '../types/cart';

interface CartState {
  items: CartItem[];
  addItem: (product: CartProduct, quantity: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product, quantity) => {
        if (!Number.isSafeInteger(quantity) || quantity < 1) {
          return;
        }

        set((state) => {
          const existingItem = state.items.find(
            (item) => item.id === product.id,
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                id: product.id,
                title: product.title,
                image: product.image,
                price: product.price,
                discountedPrice: product.discountedPrice,
                quantity,
              },
            ],
          };
        });
      },

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      updateQuantity: (id, quantity) => {
        if (!Number.isSafeInteger(quantity) || quantity < 1) {
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item,
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
    }),

    {
      name: 'shopit-cart',
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
