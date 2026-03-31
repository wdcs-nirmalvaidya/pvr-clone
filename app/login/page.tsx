"use client";

import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email);
      router.push("/");
    } else {
      // Default mock login if email is empty
      login("user@example.com");
      router.push("/");
    }
  };

  return (
    <div className="relative flex justify-center items-center min-h-screen bg-[#f8f9fa] overflow-hidden font-sans">
      {/* Background Accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full"></div>
      
      <div className="relative z-10 w-full max-w-md p-10 bg-white/70 backdrop-blur-2xl border border-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] mx-4">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700 mb-2 tracking-tighter">
            PVR
          </h1>
          <p className="text-gray-400 text-[10px] uppercase tracking-[0.3em] font-bold">The Gold Standard of Cinema</p>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-1">Welcome back</h2>
          <p className="text-gray-500 text-sm">Please enter your details to sign in</p>
        </div>

        <form className="space-y-6" onSubmit={handleSignIn}>
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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

          <div className="flex justify-end">
            <button type="button" className="text-[12px] text-amber-600 hover:text-amber-700 transition-colors font-bold">
              Forgot Password?
            </button>
          </div>

          <button type="submit" className="w-full bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-gray-900/10 active:scale-[0.98] text-sm group flex items-center justify-center gap-2">
            Sign In
            <span className="opacity-0 group-hover:opacity-100 transition-all translate-x-[-4px] group-hover:translate-x-0">→</span>
          </button>
        </form>

        <div className="mt-10">
          <div className="relative flex items-center mb-8">
            <div className="flex-grow border-t border-gray-100"></div>
            <span className="flex-shrink mx-4 text-gray-300 text-[10px] uppercase tracking-[0.2em] font-medium">Or continue with</span>
            <div className="flex-grow border-t border-gray-100"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 bg-white border border-gray-100 text-gray-700 py-3 rounded-2xl hover:bg-gray-50 transition-all shadow-sm">
              <span className="text-lg">G</span>
              <span className="text-[12px] font-bold">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 bg-white border border-gray-100 text-gray-700 py-3 rounded-2xl hover:bg-gray-50 transition-all shadow-sm">
              <span className="text-lg"></span>
              <span className="text-[12px] font-bold">Apple</span>
            </button>
          </div>
        </div>

        <p className="mt-10 text-center text-gray-500 text-sm">
          New to PVR?{" "}
          <Link href="/signup" className="text-amber-600 hover:text-amber-700 font-bold transition-colors">
            Create an account
          </Link>
        </p>
      </div>

      {/* Decorative Footer */}
      <div className="absolute bottom-8 left-0 right-0 text-center text-[10px] text-gray-400 uppercase tracking-[0.3em] font-medium">
        © 2026 PVR Cinemas Premium • Secure Access
      </div>
    </div>
  );
}