"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function CheckoutPage() {
    const { items, getCartTotal, clearCart } = useCartStore();
    const router = useRouter();
    const total = getCartTotal();

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        zip: "",
        paymentMethod: "manual", // or 'crypto'
    });

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Your cart is empty.</p>
            </div>
        );
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Create Order
            const { data: order, error: orderError } = await supabase
                .from("orders")
                .insert({
                    customer_name: formData.name,
                    customer_email: formData.email,
                    customer_phone: formData.phone,
                    shipping_address: {
                        address: formData.address,
                        city: formData.city,
                        zip: formData.zip
                    },
                    total_amount: total,
                    payment_method: formData.paymentMethod,
                    payment_status: "pending",
                    order_status: "pending"
                })
                .select()
                .single();

            if (orderError) throw orderError;

            // 2. Create Order Items
            const orderItems = items.map(item => ({
                order_id: order.id,
                product_id: item.id,
                quantity: item.quantity,
                size: item.size,
                price_at_purchase: item.price
            }));

            const { error: itemsError } = await supabase
                .from("order_items")
                .insert(orderItems);

            if (itemsError) throw itemsError;

            // 3. Success
            clearCart();
            router.push(`/orders/confirmation?id=${order.id}&tracking=${order.tracking_id}`);

        } catch (error) {
            console.error("Checkout error:", error);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-12">CHECKOUT</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold border-b pb-2">CONTACT INFO</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                name="name" placeholder="Full Name" required
                                className="p-3 bg-transparent border border-input w-full focus:border-foreground outline-none transition-colors"
                                onChange={handleChange}
                            />
                            <input
                                name="email" type="email" placeholder="Email" required
                                className="p-3 bg-transparent border border-input w-full focus:border-foreground outline-none transition-colors"
                                onChange={handleChange}
                            />
                        </div>
                        <input
                            name="phone" placeholder="Phone Number" required
                            className="p-3 bg-transparent border border-input w-full focus:border-foreground outline-none transition-colors"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold border-b pb-2">SHIPPING ADDRESS</h3>
                        <input
                            name="address" placeholder="Address Info" required
                            className="p-3 bg-transparent border border-input w-full focus:border-foreground outline-none transition-colors"
                            onChange={handleChange}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                name="city" placeholder="City" required
                                className="p-3 bg-transparent border border-input w-full focus:border-foreground outline-none transition-colors"
                                onChange={handleChange}
                            />
                            <input
                                name="zip" placeholder="ZIP Code" required
                                className="p-3 bg-transparent border border-input w-full focus:border-foreground outline-none transition-colors"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold border-b pb-2">PAYMENT METHOD</h3>
                        <div className="space-y-2">
                            <label className="flex items-center space-x-3 p-4 border border-input hover:bg-gray-50 cursor-pointer">
                                <input
                                    type="radio" name="paymentMethod" value="manual"
                                    checked={formData.paymentMethod === "manual"}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-black focus:ring-black"
                                />
                                <div>
                                    <span className="font-bold block">Manual Payment (UPI / WhatsApp)</span>
                                    <span className="text-sm text-gray-500">Pay manually and confirm via WhatsApp.</span>
                                </div>
                            </label>

                            <label className="flex items-center space-x-3 p-4 border border-input hover:bg-gray-50 cursor-pointer">
                                <input
                                    type="radio" name="paymentMethod" value="crypto"
                                    checked={formData.paymentMethod === "crypto"}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-black focus:ring-black"
                                />
                                <div>
                                    <span className="font-bold block">Cryptomus (Crypto)</span>
                                    <span className="text-sm text-gray-500">Secure payment with cryptocurrencies.</span>
                                </div>
                            </label>
                        </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full" isLoading={loading}>
                        PLACE ORDER - ${total.toFixed(2)}
                    </Button>
                </form>

                {/* SUMMARY (Right side) */}
                <div className="bg-gray-50 p-6 rounded-lg h-fit">
                    <h3 className="text-xl font-bold mb-6">IN YOUR CART</h3>
                    <div className="space-y-4 mb-6">
                        {items.map(item => (
                            <div key={item.id + item.size} className="flex justify-between text-sm">
                                <span>{item.title} (x{item.quantity}) [{item.size}]</span>
                                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t pt-4 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </main>
    );
}
