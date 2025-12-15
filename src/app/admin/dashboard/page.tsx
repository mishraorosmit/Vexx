"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardOverview() {
    const [stats, setStats] = useState({
        totalOrders: 0,
        pendingOrders: 0,
        revenue: 0,
        customRequests: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            // Fetch Orders
            const { data: orders } = await supabase.from("orders").select("*");
            const { count: customCount } = await supabase.from("custom_orders").select("*", { count: 'exact', head: true });

            if (orders) {
                const total = orders.length;
                const pending = orders.filter(o => o.order_status === 'pending').length;
                const rev = orders.reduce((acc, o) => acc + (o.payment_status === 'paid' ? o.total_amount : 0), 0);

                setStats({
                    totalOrders: total,
                    pendingOrders: pending,
                    revenue: rev,
                    customRequests: customCount || 0
                });
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">DASHBOARD</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Total Revenue</h3>
                    <p className="text-3xl font-bold">${stats.revenue.toFixed(2)}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Total Orders</h3>
                    <p className="text-3xl font-bold">{stats.totalOrders}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-400">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Pending Approval</h3>
                    <p className="text-3xl font-bold">{stats.pendingOrders}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Custom Requests</h3>
                    <p className="text-3xl font-bold">{stats.customRequests}</p>
                </div>
            </div>

            <div className="mt-12 bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
                <p className="text-gray-400 text-sm">Real-time activity log coming soon.</p>
            </div>
        </div>
    );
}
