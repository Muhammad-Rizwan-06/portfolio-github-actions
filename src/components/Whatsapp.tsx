"use client";
export function WhatsAppButton() {

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Open WhatsApp
    setTimeout(() => {
      window.open("https://wa.me/923061787775", "_blank");
    }, 100);
  };

  return (
    <div className="fixed bottom-20 right-4 z-40">
      {/* Background glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-[#25d366]/20 to-transparent animate-spin-slow" />

      {/* Main button */}
      <button
        onClick={handleClick}
        className="relative w-16 h-16 rounded-full   hover:shadow-[0_25px_40px_rgba(37,211,102,0.5)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center overflow-visible group"
        title="Chat on WhatsApp"
      >
        {/* Icon */}
        <img
          src="/whatsapp_side.png"
          alt="WhatsApp"
          className="relative rotate-270 z-10 w-15 h-15 rounded-full object-cover"
        />

        {/* Tooltip */}
        <span className="absolute -top-10 left-1/3.5 -translate-x-1/2 px-4 py-2 bg-[#0f7f44] text-white text-xs font-semibold rounded-full opacity-0 group-hover:opacity-100 transition-all duration-250 pointer-events-none whitespace-nowrap shadow-lg">
          Chat on WhatsApp
        </span>

        {/* Chat indicator badge */}
        <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 border-2 border-white rounded-full flex items-center justify-center text-xs font-bold text-white animate-bounce shadow-lg">
          1
        </span>

      </button>
    </div>
  );
}

export default WhatsAppButton;
