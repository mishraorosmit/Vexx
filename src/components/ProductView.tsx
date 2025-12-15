"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/lib/store";
import { useRouter } from "next/navigation";

interface Product {
    id: string;
    title: string;
    price: number;
    images: string[];
    description: string;
}

const SIZES = ["A4", "A3", "A2"];

export function ProductView({ product }: { product: Product }) {
    const [selectedSize, setSelectedSize] = useState("A3");
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(product.images ? product.images[0] : "");

    const addToCart = useCartStore((state) => state.addToCart);
    const router = useRouter();

    const handleAddToCart = () => {
        addToCart(
            {
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.images ? product.images[0] : ""
            },
            selectedSize,
            quantity
        );
        // Optional: Toast notification here
    };

    const handleBuyNow = () => {
        handleAddToCart();
        router.push("/checkout");
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {/* IMAGE GALLERY */}
            <div className="space-y-4">
                <motion.div
                    layoutId={`product-image-${product.id}`}
                    className="aspect-[3/4] bg-gray-100 overflow-hidden relative rounded-sm"
                >
                    {activeImage ? (
                        <motion.img
                            src={activeImage}
                            alt={product.title}
                            className="w-full h-full object-cover"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">NO IMAGE</div>
                    )}
                </motion.div>

                {/* Thumbnails */}
                {product.images && product.images.length > 1 && (
                    <div className="flex gap-4 overflow-x-auto pb-2">
                        {product.images.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveImage(img)}
                                className={`w-20 aspect-[3/4] flex-shrink-0 border-2 transition-all ${activeImage === img ? 'border-foreground' : 'border-transparent opacity-60 hover:opacity-100'}`}
                            >
                                <img src={img} className="w-full h-full object-cover" alt="" />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* DETAILS */}
            <div className="flex flex-col justify-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">{product.title}</h1>
                <p className="text-2xl text-muted-foreground mb-8 font-light">${product.price.toFixed(2)}</p>

                <div className="prose prose-sm text-gray-500 mb-10">
                    <p>{product.description || "No description available for this premium print. Created with high-quality materials for a lasting impression."}</p>
                </div>

                {/* SELECTORS */}
                <div className="space-y-6 mb-10">
                    <div>
                        <label className="text-xs font-bold tracking-widest uppercase mb-2 block">Size</label>
                        <div className="flex gap-3">
                            {SIZES.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`h-10 w-16 border text-sm font-medium transition-all ${selectedSize === size ? 'bg-foreground text-background border-foreground' : 'bg-transparent text-foreground border-input hover:border-foreground'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold tracking-widest uppercase mb-2 block">Quantity</label>
                        <div className="flex items-center border border-input w-32">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="px-3 py-2 hover:bg-accent/20"
                            >-</button>
                            <span className="flex-1 text-center font-medium">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="px-3 py-2 hover:bg-accent/20"
                            >+</button>
                        </div>
                    </div>
                </div>

                {/* ACTIONS */}
                <div className="space-y-3">
                    <Button size="lg" className="w-full" onClick={handleAddToCart}>
                        <ShoppingCart className="mr-2 w-4 h-4" /> Add to Cart
                    </Button>
                    <Button size="lg" variant="secondary" className="w-full" onClick={handleBuyNow}>
                        Buy Now
                    </Button>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                    <a
                        href={`https://wa.me/919437146288?text=Hi, I have a query about ${product.title}`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Button variant="ghost" className="w-full text-muted-foreground hover:text-green-600">
                            <Phone className="mr-2 w-4 h-4" /> Enquiry via WhatsApp
                        </Button>
                    </a>
                </div>
            </div>
        </div>
    );
}
