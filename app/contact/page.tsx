import Header from "../components/Header";
import Footer from "../components/Footer";
import { Mail } from "lucide-react";

export const metadata = {
  title: "Contact Us | Fish It Calculator",
  description: "Contact the Fish It Calculator team.",
};

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-32 px-4 md:px-8 lg:px-12 max-w-4xl mx-auto w-full">
        <div className="glass-panel p-8 md:p-12 rounded-2xl border border-[#2d2d3d] text-center">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-8">Contact Us</h1>
          
          <div className="flex flex-col items-center justify-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <Mail className="w-10 h-10 text-primary" />
            </div>
            
            <p className="text-gray-400 max-w-lg mx-auto">
              Have questions, suggestions, or found a bug? We'd love to hear from you. Please reach out to us via email.
            </p>

            <div className="bg-[#0a0a0f] border border-[#2d2d3d] px-8 py-4 rounded-xl">
              <a href="mailto:support@fishitcalculator.com" className="text-xl font-bold text-white hover:text-primary transition-colors">
                support@fishitcalculator.com
              </a>
            </div>
            
            <p className="text-xs text-gray-500 mt-8">
              We aim to respond to all inquiries within 24-48 hours.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
