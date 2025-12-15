"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/Button";
import { Loader2, Package, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function TrackingPage() {
    const [trackingId, setTrackingId] = useState("");
    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchOrder = async (id: string) => {
        setLoading(true);
        setError("");
        const { data, error } = await supabase
            .from("orders")
            .select("*, order_items(*, product:products(title, images))")
            .eq("tracking_id", id)
            .single();

        setLoading(false);
        if (error || !data) {
            setError("Order not found. Please check your tracking ID.");
            setOrder(null);
        } else {
            setOrder(data);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (trackingId.trim()) fetchOrder(trackingId.trim());
    };

    // Realtime Subscription
    useEffect(() => {
        if (!order) return;

        const channel = supabase
            .channel('realtime-order-updates')
            .on(
                'postgres_changes',
                {
                    event: 'UPDATE',
                    schema: 'public',
                    table: 'orders',
                    filter: `id=eq.${order.id}`,
                },
                (payload) => {
                    console.log('Order updated:', payload);
                    setOrder((prev: any) => ({ ...prev, ...payload.new }));
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [order?.id]);

    const getStatusStep = (status: string) => {
        const steps = ['pending', 'approved', 'processing', 'completed'];
        return steps.indexOf(status);
    };

    const steps = ['Pending', 'Approved', 'Processing', 'Completed'];
    const currentStep = order ? getStatusStep(order.order_status) : 0;
    const isRejected = order?.order_status === 'rejected';

    return (
        <main className="min-h-screen pt-32 pb-24 px-6 max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 text-center">TRACK ORDER</h1>

            <form onSubmit={handleSearch} className="flex gap-4 mb-12 max-w-md mx-auto">
                <input
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    placeholder="Enter Tracking ID (e.g., 8a7b9c...)"
                    className="flex-1 p-3 bg-transparent border border-input focus:border-foreground outline-none"
                />
                <Button disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : <Search />}
                </Button>
            </form>

            {error && <p className="text-center text-red-500 mb-8">{error}</p>}

            {order && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-50 rounded-lg p-8"
                >
                    <div className="flex justify-between items-start mb-8 border-b border-gray-200 pb-4">
                        <div>
                            <h2 className="text-2xl font-bold">Order #{order.tracking_id}</h2>
                            <p className="text-gray-500 text-sm">Placed on {new Date(order.created_at).toLocaleDateString()}</p>
                        </div>
                        <div className={`px-4 py-2 rounded-full text-sm font-bold capitalize ${isRejected ? 'bg-red-100 text-red-600' : 'bg-black text-white'}`}>
                            {order.order_status}
                        </div>
                    </div>

                    {/* PROGRESS BAR */}
                    {!isRejected && (
                        <div className="relative flex justify-between mb-12">
                            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -z-10 -translate-y-1/2" />
                            <div
                                className="absolute top-1/2 left-0 h-1 bg-green-500 -z-10 -translate-y-1/2 transition-all duration-500"
                                style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                            />

                            {steps.map((step, idx) => (
                                <div key={step} className="flex flex-col items-center bg-gray-50 px-2">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${idx <= currentStep ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'}`}>
                                        {idx + 1}
                                    </div>
                                    <span className="text-xs mt-2 font-medium text-gray-500">{step}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {isRejected && (
                        <div className="bg-red-50 border border-red-200 p-4 rounded mb-8 text-red-700">
                            <strong>Order Rejected:</strong> {order.admin_note || "No reason provided."}
                        </div>
                    )}

                    <h3 className="font-bold mb-4">Items</h3>
                    <div className="space-y-4">
                        {order.order_items?.map((item: any) => (
                            <div key={item.id} className="flex gap-4 items-center">
                                <div className="w-16 h-16 bg-gray-200 rounded overflow-hidden">
                                    {item.product?.images?.[0] && <img src={item.product.images[0]} className="w-full h-full object-cover" />}
                                </div>
                                <div>
                                    <p className="font-bold">{item.product?.title || "Unknown Product"}</p>
                                    <p className="text-sm text-gray-500">Size: {item.size} | Qty: {item.quantity}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </motion.div>
            )}
        </main>
    );
}
