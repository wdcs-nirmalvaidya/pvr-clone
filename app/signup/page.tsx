"use client";

import Link from "next/link";

export default function Signup() {
  return (
    <div className="relative flex justify-center items-center min-h-screen bg-[#f8f9fa] overflow-hidden font-sans">
      {/* Background Accents */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/5 blur-[120px] rounded-full"></div>
      
      <div className="relative z-10 w-full max-w-md p-10 bg-white/70 backdrop-blur-2xl border border-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] mx-4">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700 mb-2 tracking-tighter">
            PVR
          </h1>
          <p className="text-gray-400 text-[10px] uppercase tracking-[0.3em] font-bold">Join the Elite Club</p>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-1">Get Started</h2>
          <p className="text-gray-500 text-sm">Create your account to start booking</p>
        </div>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">First Name</label>
              <input
                type="text"
                placeholder="John"
                className="w-full bg-gray-50 border border-gray-100 text-gray-900 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:bg-white transition-all placeholder:text-gray-300"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">Last Name</label>
              <input
                type="text"
                placeholder="Doe"
                className="w-full bg-gray-50 border border-gray-100 text-gray-900 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:bg-white transition-all placeholder:text-gray-300"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full bg-gray-50 border border-gray-100 text-gray-900 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:bg-white transition-all placeholder:text-gray-300"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full bg-gray-50 border border-gray-100 text-gray-900 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:bg-white transition-all placeholder:text-gray-300"
            />
          </div>

          <div className="flex items-start gap-3 mt-4 mb-2">
            <div className="pt-1">
              <input type="checkbox" id="terms" className="w-4 h-4 rounded border-gray-200 accent-amber-600 cursor-pointer" />
            </div>
            <label htmlFor="terms" className="text-[11px] text-gray-500 leading-tight">
              I agree to the <span className="text-amber-600 font-bold hover:underline cursor-pointer">Terms & Conditions</span> and <span className="text-amber-600 font-bold hover:underline cursor-pointer">Privacy Policy</span>.
            </label>
          </div>

          <button className="w-full bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-gray-900/10 active:scale-[0.98] text-sm group flex items-center justify-center gap-2">
            Create Account
            <span className="opacity-0 group-hover:opacity-100 transition-all translate-x-[-4px] group-hover:translate-x-0">→</span>
          </button>
        </form>

        <p className="mt-10 text-center text-gray-500 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-amber-600 hover:text-amber-700 font-bold transition-colors">
            Sign In
          </Link>
        </p>
      </div>

      {/* Decorative Footer */}
      <div className="absolute bottom-8 left-0 right-0 text-center text-[10px] text-gray-400 uppercase tracking-[0.3em] font-medium">
        © 2026 PVR Cinemas Premium • Join the experience
      </div>
    </div>
  );
}
