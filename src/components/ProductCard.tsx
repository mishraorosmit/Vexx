"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface Product {
    id: string;
    title: string;
    price: number;
    images: string[];
    category: string;
}

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/product/${product.id}`} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                {/* Image Placeholder or Actual Image */}
                {product.images && product.images[0] ? (
                    <motion.img
                        src={product.images[0]}
                        alt={product.title}
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
                        NO IMAGE
                    </div>
                )}

                {/* Overlay or Badge can go here */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
            </div>

            <div className="space-y-1">
                <h3 className="font-medium text-lg leading-tight group-hover:text-muted-foreground transition-colors">
                    {product.title}
                </h3>
                <p className="text-sm font-light text-muted-foreground">
                    ${product.price ? product.price.toFixed(2) : "0.00"}
                </p>
            </div>
        </Link>
    );
}
