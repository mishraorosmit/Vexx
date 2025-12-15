"use client";

import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Trash2, ArrowRight, Minus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, getCartTotal } = useCartStore();
    const total = getCartTotal();

    if (items.length === 0) {
        return (
            <main className="min-h-screen pt-32 px-6 flex flex-col items-center justify-center text-center">
                <h1 className="text-3xl font-bold mb-4">YOUR CART IS EMPTY.</h1>
                <p className="text-muted-foreground mb-8">Looks like you haven't found your aesthetic yet.</p>
                <Link href="/shop">
                    <Button size="lg">Start Shopping</Button>
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-12">CART ({items.length})</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* CART ITEMS */}
                <div className="lg:col-span-2 space-y-6">
                    <AnimatePresence>
                        {items.map((item) => (
                            <motion.div
                                key={`${item.id}-${item.size}`}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex gap-4 md:gap-6 pb-6 border-b border-gray-100 items-start"
                            >
                                <div className="w-24 h-32 bg-gray-100 flex-shrink-0 overflow-hidden rounded-sm relative">
                                    {item.image ? (
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">NO IMG</div>
                                    )}
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="font-bold text-lg">{item.title}</h3>
                                        <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-4">Size: {item.size}</p>

                                    <div className="flex justify-between items-end">
                                        <div className="flex items-center border border-input h-8 rounded-sm">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.size, Math.max(1, item.quantity - 1))}
                                                className="px-2 h-full hover:bg-gray-100 transition-colors"
                                            ><Minus className="w-3 h-3" /></button>
                                            <span className="px-2 text-sm font-medium w-8 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                                                className="px-2 h-full hover:bg-gray-100 transition-colors"
                                            ><Plus className="w-3 h-3" /></button>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id, item.size)}
                                            className="text-red-500 hover:text-red-600 p-2 transition-colors"
                                            aria-label="Remove item"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* SUMMARY */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-50 p-6 rounded-lg sticky top-32">
                        <h2 className="text-xl font-bold mb-6">ORDER SUMMARY</h2>

                        <div className="space-y-4 mb-6 border-b border-gray-200 pb-6">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-medium">${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Shipping</span>
                                <span className="text-green-600 font-medium">Calculated at checkout</span>
                            </div>
                        </div>

                        <div className="flex justify-between mb-8">
                            <span className="text-lg font-bold">Total</span>
                            <span className="text-lg font-bold">${total.toFixed(2)}</span>
                        </div>

                        <Link href="/checkout">
                            <Button className="w-full" size="lg">
                                Checkout <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>

                        <p className="text-xs text-center text-gray-400 mt-4">
                            Secure checkout powered by Cryptomus & VEXX.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
