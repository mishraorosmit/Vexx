"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Palette, Settings, LogOut } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push("/admin");
            }
            setLoading(false);
        };
        checkAuth();
    }, [router]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push("/admin");
    };

    if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;

    return (
        <div className="flex bg-gray-100 min-h-screen">
            {/* SIDEBAR */}
            <aside className="w-64 bg-black text-white p-6 flex flex-col fixed h-full z-10">
                <h2 className="text-2xl font-bold mb-10 tracking-tighter">VEXX INFO.</h2>

                <nav className="flex-1 space-y-4">
                    <Link href="/admin/dashboard" className={`flex items-center space-x-3 p-3 rounded transition-colors ${pathname === '/admin/dashboard' ? 'bg-white text-black' : 'hover:bg-white/10'}`}>
                        <LayoutDashboard size={20} />
                        <span>Overview</span>
                    </Link>
                    <Link href="/admin/orders" className={`flex items-center space-x-3 p-3 rounded transition-colors ${pathname === '/admin/orders' ? 'bg-white text-black' : 'hover:bg-white/10'}`}>
                        <ShoppingBag size={20} />
                        <span>Orders</span>
                    </Link>
                    <Link href="/admin/custom-orders" className={`flex items-center space-x-3 p-3 rounded transition-colors ${pathname === '/admin/custom-orders' ? 'bg-white text-black' : 'hover:bg-white/10'}`}>
                        <Palette size={20} />
                        <span>Custom Requests</span>
                    </Link>
                    {/* Placeholder for settings or products */}
                </nav>

                <button onClick={handleLogout} className="flex items-center space-x-3 p-3 hover:text-red-400 transition-colors mt-auto">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </aside>

            {/* CONTENT */}
            <main className="flex-1 ml-64 p-8">
                {children}
            </main>
        </div>
    );
}
