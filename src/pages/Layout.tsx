import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/Whatsapp";

const Layout = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      {/* <a
        href="https://wa.me/923061787775"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-4 z-40 w-16 h-16 rounded-full bg-gradient-to-br from-[#25d366] to-[#1ebf4a] shadow-[0_12px_20px_rgba(37,211,102,0.35)] flex items-center justify-center border border-white group"
        title="Chat on WhatsApp"
      >
        <span className="absolute -top-10 right-1/2 translate-x-1/3 px-3 py-1.5 rounded-lg bg-green-500 text-xs text-black font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          Chat on WhatsApp
        </span>
        <span className="absolute inset-0 rounded-full bg-white/10 blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        <span className="absolute inset-0 rounded-full border border-white/30 animate-ping-slow" />
        <img
          src="/whatsapp.jpg"
          alt="WhatsApp"
          className="relative w-9 h-9 rounded-full object-cover"
        />
      </a> */}
      <WhatsAppButton></WhatsAppButton>
    </div>
  );
};

export default Layout;
