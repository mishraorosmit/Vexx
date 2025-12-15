"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/Button";
import { Loader2, Phone } from "lucide-react";
import Link from "next/link";

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
        if (data) setOrders(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchOrders();

        const channel = supabase
            .channel('admin-orders')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, (payload) => {
                console.log("Change received!", payload);
                fetchOrders(); // Re-fetch to keep simple, or splice state
            })
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, []);

    const updateStatus = async (id: string, status: string) => {
        const { error } = await supabase.from("orders").update({ order_status: status }).eq("id", id);
        if (error) alert("Failed to update");
    };

    const updatePayment = async (id: string, status: string) => {
        const { error } = await supabase.from("orders").update({ payment_status: status }).eq("id", id);
        if (error) alert("Failed to update");
    };

    if (loading) return <div>Loading orders...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">ORDER MANAGEMENT</h1>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="p-4 font-medium text-gray-500">ID</th>
                            <th className="p-4 font-medium text-gray-500">Customer</th>
                            <th className="p-4 font-medium text-gray-500">Total</th>
                            <th className="p-4 font-medium text-gray-500">Status</th>
                            <th className="p-4 font-medium text-gray-500">Payment</th>
                            <th className="p-4 font-medium text-gray-500">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {orders.map(order => (
                            <tr key={order.id} className="hover:bg-gray-50">
                                <td className="p-4 font-mono text-xs">{order.tracking_id}</td>
                                <td className="p-4">
                                    <div className="font-bold">{order.customer_name}</div>
                                    <div className="text-xs text-gray-500">{order.customer_email}</div>
                                </td>
                                <td className="p-4 font-medium">${order.total_amount}</td>
                                <td className="p-4">
                                    <select
                                        value={order.order_status}
                                        onChange={(e) => updateStatus(order.id, e.target.value)}
                                        className={`text-sm font-bold rounded px-2 py-1 outline-none ${order.order_status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                order.order_status === 'approved' ? 'bg-blue-100 text-blue-800' :
                                                    order.order_status === 'completed' ? 'bg-green-100 text-green-800' :
                                                        'bg-gray-100 text-gray-800'
                                            }`}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="approved">Approved</option>
                                        <option value="processing">Processing</option>
                                        <option value="completed">Completed</option>
                                        <option value="rejected">Rejected</option>
                                    </select>
                                </td>
                                <td className="p-4">
                                    <select
                                        value={order.payment_status}
                                        onChange={(e) => updatePayment(order.id, e.target.value)}
                                        className={`text-sm border rounded px-2 py-1 outline-none`}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="paid">Paid</option>
                                        <option value="failed">Failed</option>
                                    </select>
                                </td>
                                <td className="p-4 flex gap-2">
                                    <a href={`https://wa.me/${order.customer_phone?.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">
                                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                                            <Phone className="w-4 h-4" />
                                        </Button>
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {orders.length === 0 && <div className="p-8 text-center text-gray-400">No orders found.</div>}
            </div>
        </div>
    );
}
