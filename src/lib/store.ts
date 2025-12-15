
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
    id: string;
    title: string;
    price: number;
    image: string;
}

export interface CartItem extends Product {
    quantity: number;
    size: string;
}

interface CartState {
    items: CartItem[];
    addToCart: (product: Product, size: string, quantity: number) => void;
    removeFromCart: (productId: string, size: string) => void;
    updateQuantity: (productId: string, size: string, quantity: number) => void;
    clearCart: () => void;
    getCartTotal: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            addToCart: (product, size, quantity) =>
                set((state) => {
                    const existingItemIndex = state.items.findIndex(
                        (item) => item.id === product.id && item.size === size
                    );

                    if (existingItemIndex > -1) {
                        const newItems = [...state.items];
                        newItems[existingItemIndex].quantity += quantity;
                        return { items: newItems };
                    }

                    return {
                        items: [...state.items, { ...product, size, quantity }],
                    };
                }),
            removeFromCart: (productId, size) =>
                set((state) => ({
                    items: state.items.filter(
                        (item) => !(item.id === productId && item.size === size)
                    ),
                })),
            updateQuantity: (productId, size, quantity) =>
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === productId && item.size === size
                            ? { ...item, quantity }
                            : item
                    ),
                })),
            clearCart: () => set({ items: [] }),
            getCartTotal: () => {
                const { items } = get();
                return items.reduce((total, item) => total + item.price * item.quantity, 0);
            },
        }),
        {
            name: 'vexx-cart-storage',
        }
    )
);
