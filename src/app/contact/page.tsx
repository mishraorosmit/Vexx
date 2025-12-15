
import { Button } from "@/components/ui/Button";
import { Mail, Instagram, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen pt-32 pb-24 px-6 max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold tracking-tighter mb-8">GET IN TOUCH</h1>
            <p className="text-xl text-muted-foreground mb-16 max-w-2xl mx-auto">
                Have questions about an order or want to collaborate? Reach out to us directly.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Support */}
                <div className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-all group">
                    <Phone className="w-10 h-10 mx-auto mb-6 text-gray-400 group-hover:text-black transition-colors" />
                    <h3 className="text-xl font-bold mb-4">WhatsApp Support</h3>
                    <p className="text-sm text-gray-500 mb-6">Immediate assistance for your orders.</p>
                    <a href="https://wa.me/919437146288" target="_blank">
                        <Button className="w-full">Chat with Orosmit</Button>
                    </a>
                    <a href="https://wa.me/919437146288" target="_blank" className="mt-2 block">
                        <Button variant="outline" className="w-full">Chat with Abhinab</Button>
                    </a>
                </div>

                {/* Email */}
                <div className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-all group">
                    <Mail className="w-10 h-10 mx-auto mb-6 text-gray-400 group-hover:text-black transition-colors" />
                    <h3 className="text-xl font-bold mb-4">Email Us</h3>
                    <p className="text-sm text-gray-500 mb-6">For business inquiries and collaborations.</p>
                    <a href="mailto:contact@vexx.com">
                        <Button variant="outline" className="w-full">Send Email</Button>
                    </a>
                </div>

                {/* Socials */}
                <div className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-all group">
                    <Instagram className="w-10 h-10 mx-auto mb-6 text-gray-400 group-hover:text-black transition-colors" />
                    <h3 className="text-xl font-bold mb-4">Instagram</h3>
                    <p className="text-sm text-gray-500 mb-6">Follow us for the latest drops and inspiration.</p>
                    <a href="https://instagram.com" target="_blank">
                        <Button variant="secondary" className="w-full">Follow @vexx</Button>
                    </a>
                </div>

            </div>
        </main>
    );
}
