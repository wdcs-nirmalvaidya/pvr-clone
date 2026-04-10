export default function Banner() {
  return (
    <div className="relative w-full bg-[#1a1a1a] overflow-hidden border-b border-gray-100">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent pointer-events-none opacity-60"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-14 md:py-20 gap-10">
        {/* Left Side: Text Content */}
        <div className="text-white space-y-6 max-w-xl">
          <div className="flex items-center gap-3">
            <span className="w-10 h-[2px] bg-amber-400 rounded-full inline-block"></span>
            <span className="text-xs font-black uppercase tracking-[0.3em] text-amber-400">Now Showing</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
            Big Screen.<br />
            <span className="text-amber-400">Big Experience.</span>
          </h2>
          <p className="text-gray-400 text-base font-medium leading-relaxed max-w-sm">
            Immerse yourself in cinema like never before. Premium comfort, premium sound.
          </p>
        </div>

        {/* Right Side: Pricing Box */}
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden group border border-gray-100 w-full md:w-auto text-center md:text-right">
          <h2 className="text-gray-500 text-sm md:text-base font-black uppercase tracking-[0.2em] mb-2 leading-none">
            Tickets Starting At
          </h2>

          <p className="text-7xl md:text-8xl text-[#0f172a] font-black tracking-tighter my-6 flex items-start justify-center md:justify-end leading-none">
            <span className="text-3xl text-amber-500 mt-2 mr-1 leading-none font-black">₹</span>92
            <span className="text-2xl text-slate-300 font-black ml-1 mt-auto mb-4 leading-none">.00</span>
          </p>

          <div className="mt-8 flex flex-col items-center md:items-end gap-6">
            <span className="text-slate-500 text-[10px] font-black bg-slate-50 px-5 py-2.5 rounded-xl border border-slate-100 uppercase tracking-[0.2em] leading-none">
              Limited Period Offer
            </span>
            <button className="w-full md:w-auto px-12 py-5 bg-amber-400 hover:bg-amber-500 text-[#0f172a] font-black uppercase tracking-[0.25em] rounded-2xl shadow-xl shadow-amber-500/20 transition-all transform hover:-translate-y-1 active:scale-95 leading-none text-[11px]">
              Secure Seats
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}