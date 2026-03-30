export default function Banner() {
  return (
    <div className="relative w-full bg-[#1a1a1a] overflow-hidden border-b border-gray-100">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent pointer-events-none opacity-60"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24 flex flex-col md:flex-row justify-between items-center gap-12">

        {/* Left Side: Offer Info */}
        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="inline-block px-4 py-1.5 bg-[#ffc107]/10 border border-[#ffc107]/30 text-[#ffc107] text-xs font-extrabold uppercase tracking-widest rounded-full">
            Special Offer
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-none">
            Blockbuster
            <span className="block text-[#ffc107] mt-2">Weekdays</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl font-medium tracking-wide max-w-lg">
            Experience the magic of cinema. Tuesday offers now extended to all weekdays!
          </p>
        </div>

        {/* Right Side: Pricing Box */}
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden group border border-gray-100 w-full md:w-auto text-center md:text-right">
          <h2 className="text-gray-500 text-sm md:text-base font-bold uppercase tracking-widest mb-2">
            Tickets Starting At
          </h2>

          <p className="text-7xl md:text-8xl text-[#1a1a1a] font-black tracking-tighter my-4 flex items-start justify-center md:justify-end">
            <span className="text-3xl text-[#ffc107] mt-3 mr-1">₹</span>92
            <span className="text-2xl text-gray-400 font-bold ml-1 mt-auto mb-4">.00</span>
          </p>

          <div className="mt-6 flex flex-col items-center md:items-end gap-5">
            <span className="text-gray-500 text-xs font-bold bg-gray-50 px-4 py-2 rounded-full border border-gray-100 uppercase tracking-wider">
              Limited Period Offer
            </span>
            <button className="w-full md:w-auto px-10 py-4 bg-[#ffc107] hover:bg-[#e6ae06] text-black font-black uppercase tracking-widest rounded-xl shadow-lg shadow-amber-200 transition-all transform hover:-translate-y-1 active:scale-95">
              Book Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}