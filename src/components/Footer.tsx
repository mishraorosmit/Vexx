import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-foreground text-background py-12">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                    <Link href="/" className="text-3xl font-bold tracking-tighter">
                        VEXX.
                    </Link>
                    <p className="mt-4 text-gray-400 text-sm max-w-xs">
                        Premium minimalist prints for the modern aesthetic. Curated specifically for Gen-Z visuals.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-4 tracking-wide">SHOP</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link href="/shop" className="hover:text-white transition-colors">All Prints</Link></li>
                        <li><Link href="/shop?category=featured" className="hover:text-white transition-colors">Featured</Link></li>
                        <li><Link href="/custom" className="hover:text-white transition-colors">Custom Orders</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4 tracking-wide">LEGAL</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                        <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-xs text-center text-gray-500">
                © {new Date().getFullYear()} VEXX. All rights reserved.
            </div>
        </footer>
    );
}
