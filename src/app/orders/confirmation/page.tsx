
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";

export default function OrderConfirmationPage({
    searchParams,
}: {
    searchParams: { id?: string; tracking?: string };
}) {
    const id = searchParams.id || "N/A";
    const tracking = searchParams.tracking || "N/A";

    return (
        <main className="min-h-screen pt-32 pb-24 px-6 max-w-2xl mx-auto text-center">
            <div className="flex justify-center mb-6">
                <CheckCircle className="w-20 h-20 text-green-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4">ORDER RECEIVED</h1>
            <p className="text-muted-foreground mb-8">
                Thank you for your order. We will reach out shortly.
            </p>

            <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left space-y-4">
                <div>
                    <span className="text-sm text-gray-500 block">Order ID</span>
                    <span className="font-mono font-medium">{id}</span>
                </div>
                <div>
                    <span className="text-sm text-gray-500 block">Tracking ID</span>
                    <span className="font-mono font-bold text-xl">{tracking}</span>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                    *Keep this Tracking ID safe to track your order status.
                </p>
            </div>

            <div className="space-y-4">
                <a
                    href={`https://wa.me/919437146288?text=Hi, I just placed order ${id} (Tracking: ${tracking}). Please confirm payment details.`}
                    target="_blank"
                    rel="noreferrer"
                >
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                        Confirm via WhatsApp
                    </Button>
                </a>
                <Link href="/orders/track">
                    <Button variant="outline" className="w-full">Track Order</Button>
                </Link>
                <Link href="/">
                    <Button variant="ghost" className="w-full">Back to Home</Button>
                </Link>
            </div>
        </main>
    );
}
