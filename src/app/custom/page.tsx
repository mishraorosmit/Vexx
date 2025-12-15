"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/Button";
import { Upload, CheckCircle } from "lucide-react";

export default function CustomOrderPage() {
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [file, setFile] = useState<File | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        contact: "",
        sheetSize: "A3",
        designType: "Minimalist", // Minimalist, Abstract, Cyberpunk
        notes: ""
    });

    const uploadImage = async (file: File) => {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${fileName}`;

        // Note: 'custom-uploads' bucket must exist and current user must have permission
        // For public implementation, we might need a public bucket or signed upload
        // Here assuming 'custom-uploads' bucket exists and is public-write or setup correctly
        const { data, error } = await supabase.storage
            .from('custom-uploads')
            .upload(filePath, file);

        if (error) throw error;

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
            .from('custom-uploads')
            .getPublicUrl(filePath);

        return publicUrl;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let imageUrl = "";
            if (file) {
                imageUrl = await uploadImage(file);
            }

            const { error } = await supabase
                .from("custom_orders")
                .insert({
                    customer_name: formData.name,
                    contact_info: formData.contact,
                    sheet_size: formData.sheetSize,
                    design_type: formData.designType,
                    image_url: imageUrl,
                    notes: formData.notes
                });

            if (error) throw error;
            setSubmitted(true);

        } catch (error) {
            console.error("Custom order error:", error);
            alert("Failed to submit request. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <main className="min-h-screen pt-32 px-6 flex flex-col items-center justify-center text-center">
                <CheckCircle className="w-20 h-20 text-green-500 mb-6" />
                <h1 className="text-4xl font-bold mb-4">REQUEST SUBMITTED</h1>
                <p className="text-muted-foreground max-w-md mb-8">
                    We have received your custom order request. Our team will review it and contact you via WhatsApp/Email shortly.
                </p>
                <Button onClick={() => window.location.reload()}>Submit Another</Button>
            </main>
        );
    }

    return (
        <main className="min-h-screen pt-32 pb-24 px-6 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">CUSTOM ORDER</h1>
            <p className="text-muted-foreground mb-12">
                Have a specific vision? Upload your reference or describe what you need. We bring your ideas to life.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold">Your Name</label>
                        <input
                            required
                            className="w-full p-3 bg-transparent border border-input focus:border-foreground outline-none"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold">Contact (Phone/Email)</label>
                        <input
                            required
                            className="w-full p-3 bg-transparent border border-input focus:border-foreground outline-none"
                            value={formData.contact}
                            onChange={e => setFormData({ ...formData, contact: e.target.value })}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold">Sheet Size</label>
                        <select
                            className="w-full p-3 bg-transparent border border-input focus:border-foreground outline-none"
                            value={formData.sheetSize}
                            onChange={e => setFormData({ ...formData, sheetSize: e.target.value })}
                        >
                            <option value="A4">A4</option>
                            <option value="A3">A3</option>
                            <option value="A2">A2</option>
                            <option value="Poster">Poster Size</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold">Design Type</label>
                        <select
                            className="w-full p-3 bg-transparent border border-input focus:border-foreground outline-none"
                            value={formData.designType}
                            onChange={e => setFormData({ ...formData, designType: e.target.value })}
                        >
                            <option value="Minimalist">Minimalist</option>
                            <option value="Abstract">Abstract</option>
                            <option value="Typography">Typography</option>
                            <option value="Cyberpunk">Futuristic / Cyberpunk</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold">Reference Image (Optional)</label>
                    <div className="border-2 border-dashed border-input p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                        <input
                            type="file"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            onChange={e => setFile(e.target.files ? e.target.files[0] : null)}
                            accept="image/*"
                        />
                        {file ? (
                            <p className="font-medium text-green-600">{file.name}</p>
                        ) : (
                            <div className="flex flex-col items-center text-gray-400">
                                <Upload className="w-8 h-8 mb-2" />
                                <span>Click or Drag to Upload</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold">Notes / Description</label>
                    <textarea
                        rows={4}
                        className="w-full p-3 bg-transparent border border-input focus:border-foreground outline-none resize-none"
                        placeholder="Describe your vision..."
                        value={formData.notes}
                        onChange={e => setFormData({ ...formData, notes: e.target.value })}
                    />
                </div>

                <Button type="submit" size="lg" className="w-full" isLoading={loading}>
                    SUBMIT REQUEST
                </Button>
            </form>
        </main>
    );
}
