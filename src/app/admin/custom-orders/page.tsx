"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/Button";
import { Link2 } from "lucide-react";

export default function AdminCustomOrdersPage() {
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchRequests = async () => {
        const { data } = await supabase.from("custom_orders").select("*").order("created_at", { ascending: false });
        if (data) setRequests(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchRequests();
        // Realtime subscription omitted for brevity, but easy to add
    }, []);

    const updateStatus = async (id: string, status: string) => {
        await supabase.from("custom_orders").update({ status }).eq("id", id);
        fetchRequests();
    };

    if (loading) return <div>Loading requests...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">CUSTOM REQUESTS</h1>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="p-4">Customer</th>
                            <th className="p-4">Details</th>
                            <th className="p-4">Image</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {requests.map(req => (
                            <tr key={req.id} className="hover:bg-gray-50">
                                <td className="p-4">
                                    <div className="font-bold">{req.customer_name}</div>
                                    <div className="text-xs text-gray-500">{req.contact_info}</div>
                                </td>
                                <td className="p-4 text-sm">
                                    <div><span className="font-semibold">Size:</span> {req.sheet_size}</div>
                                    <div><span className="font-semibold">Type:</span> {req.design_type}</div>
                                    <div className="text-gray-500 italic max-w-xs truncate">{req.notes}</div>
                                </td>
                                <td className="p-4">
                                    {req.image_url ? (
                                        <a href={req.image_url} target="_blank" className="text-blue-500 hover:underline flex items-center">
                                            <Link2 className="w-4 h-4 mr-1" /> View Asset
                                        </a>
                                    ) : <span className="text-gray-400">No Image</span>}
                                </td>
                                <td className="p-4">
                                    <select
                                        value={req.status}
                                        onChange={(e) => updateStatus(req.id, e.target.value)}
                                        className="text-sm border rounded px-2 py-1"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="approved">Approved</option>
                                        <option value="rejected">Rejected</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </td>
                                <td className="p-4">
                                    <a href={`https://wa.me/919437146288?text=Re: Custom Request from ${req.customer_name}`} target="_blank">
                                        <Button size="sm" variant="outline">Contact</Button>
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
