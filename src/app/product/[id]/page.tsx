
import { supabase } from "@/lib/supabase";
import { ProductView } from "@/components/ProductView";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: { id: string } }) {
    const { data: product, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", params.id)
        .single();

    if (error || !product) {
        notFound();
    }

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto">
            <ProductView product={product} />
        </main>
    );
}
