
import { createClient } from "@supabase/supabase-js";
import { ProductCard } from "@/components/ProductCard";
import { supabase } from "@/lib/supabase";

// Force dynamic rendering for this page to fetch fresh data
export const dynamic = "force-dynamic";

export default async function ShopPage({
    searchParams,
}: {
    searchParams?: { category?: string };
}) {
    const category = searchParams?.category;

    let query = supabase.from("products").select("*").eq("active", true);

    if (category) {
        query = query.eq("category", category);
    }

    const { data: products, error } = await query;

    if (error) {
        console.error("Error fetching products:", error);
        return (
            <div className="min-h-screen pt-32 px-6 flex items-center justify-center">
                <p className="text-red-500">Failed to load products. Please try again.</p>
            </div>
        );
    }

    return (
        <main className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto">
            <div className="mb-12">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
                    SHOP{category ? ` / ${category.toUpperCase()}` : ""}
                </h1>
                <p className="text-muted-foreground max-w-lg">
                    Explore our curated collection of premium minimalist prints.
                </p>
            </div>

            {!products || products.length === 0 ? (
                <div className="py-24 text-center border border-dashed border-gray-300 rounded-lg">
                    <p className="text-muted-foreground">No products found in this category.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </main>
    );
}
