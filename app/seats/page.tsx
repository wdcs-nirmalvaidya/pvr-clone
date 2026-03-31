"use client";

import { useState, Suspense } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { allMovies } from "../../data/movies";

const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
const soldSeats = ["A4", "A5", "C2", "C3", "F7", "F8", "F9", "D5"];

const CATEGORIES = [
  { name: "CLASSIC ROWS", price: 338.98, rows: ["A", "B", "C"] },
  { name: "PRIME ROWS", price: 338.98, rows: ["D", "E"] },
  { name: "EXTRA LEGROOM ROWS", price: 423.72, rows: ["F"] },
  { name: "PRIME ROWS", price: 338.98, rows: ["G", "H", "J", "K"] },
  { name: "RECLINER ROWS", price: 762.70, rows: ["L"] },
];

const dates = [
  { day: "18 Mar, Wednesday", times: ["05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "09:45 PM", "10:15 PM"] }
];

const FOOD_OPTIONS = [
  { id: "popcorn", name: "Popcorn", price: 250, icon: "🍿" },
  { id: "sandwich", name: "Sandwich", price: 180, icon: "🥪" },
  { id: "cocktails", name: "Cocktails", price: 450, icon: "🍹" },
];

function SeatsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const movieTitle = searchParams.get("movie") || "Movie Name";
  const cinemaName = searchParams.get("cinema") || "PVR Cinema";
  const selectedTime = searchParams.get("time") || "05:00 PM";

  const movie = allMovies.find((m: any) => m.title === movieTitle);
  const moviePoster = movie?.posterUrl || "https://image.tmdb.org/t/p/w200/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg";

  const [selectedSeats, setSelectedSeats] = useState<{ id: string; category: string; price: number }[]>([]);
  const [selectedFood, setSelectedFood] = useState<{ id: string; name: string; price: number; count: number }[]>([]);

  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState("");
  const [isBooking, setIsBooking] = useState(false);

  const handlePayment = async () => {
    if (!email || !email.includes('@')) {
      alert("Please enter a valid email address.");
      return;
    }

    setIsBooking(true);
    try {
      const response = await fetch("http://localhost:5001/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            movieTitle,
            cinemaName,
            showtime: selectedTime,
            seats: selectedSeats.map(s => s.id),
            totalAmount: total,
            email,
            moviePoster
          }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Booking successful! An email confirmation has been sent to " + email);
        setShowEmailModal(false);
        router.push("/");
      } else {
        alert("Booking failed: " + data.error);
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred during booking.");
    } finally {
      setIsBooking(false);
    }
  };

  const handleTimeChange = (newTime: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("time", newTime);
    router.push(`${pathname}?${params.toString()}`);
    // Clear selections when showtime changes
    setSelectedSeats([]);
    setSelectedFood([]);
  };

  const toggleSeat = (id: string, category: string, price: number) => {
    if (soldSeats.includes(id)) return;
    setSelectedSeats(prev =>
      prev.find(s => s.id === id) ? prev.filter(s => s.id !== id) : [...prev, { id, category, price }]
    );
  };

  const addFood = (item: typeof FOOD_OPTIONS[0]) => {
    setSelectedFood(prev => {
      const existing = prev.find(f => f.id === item.id);
      if (existing) {
        return prev.map(f => f.id === item.id ? { ...f, count: f.count + 1 } : f);
      }
      return [...prev, { ...item, count: 1 }];
    });
  };

  const removeFood = (id: string) => {
    setSelectedFood(prev => {
      const existing = prev.find(f => f.id === id);
      if (existing && existing.count > 1) {
        return prev.map(f => f.id === id ? { ...f, count: f.count - 1 } : f);
      }
      return prev.filter(f => f.id !== id);
    });
  };

  const seatsPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const foodPrice = selectedFood.reduce((sum, f) => sum + (f.price * f.count), 0);
  const netPrice = seatsPrice + foodPrice;
  const gst = netPrice * 0.05;
  const total = netPrice + gst;

  return (
    <div className="min-h-screen bg-[#f8f8f8] text-[#1a1a1a] flex flex-col font-sans">

      {/* Top Breadcrumbs */}
      <div className="bg-[#fff8e1] border-b border-amber-100 py-3 px-6">
        <div className="max-w-[1400px] mx-auto flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-500">
          <Link href="/" className="flex items-center gap-1 hover:text-black">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            Back
          </Link>
          <div className="flex items-center gap-6">
            <span className="text-amber-600 border-b-2 border-amber-600 pb-1 cursor-default">Select Seats</span>
            <span className="opacity-50 cursor-not-allowed">Choose Cinema</span>
            <span className="text-amber-600/50 pb-1 cursor-default">Grab Food</span>
            <span className="opacity-50 cursor-not-allowed">Payment</span>
          </div>
        </div>
      </div>

      {/* Showtime Slider */}
      <div className="bg-white border-b border-gray-100 py-4 px-6 sticky top-20 z-40 shadow-sm">
        <div className="max-w-[1400px] mx-auto flex items-center gap-10">
          <div className="flex items-center gap-2 border-r border-gray-100 pr-10">
            <span className="text-sm font-black text-[#1a1a1a]">18 Mar, Wednesday</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
          <div className="flex gap-6 overflow-x-auto no-scrollbar">
            {dates[0].times.map(t => (
              <button
                key={t}
                onClick={() => handleTimeChange(t)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${t === selectedTime ? 'bg-amber-50 text-amber-600 border-b-2 border-amber-600' : 'text-gray-400 hover:text-black'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-grow max-w-[1400px] mx-auto w-full px-6 py-10 gap-10">

        {/* Main Seat Map Area */}
        <div className="flex-grow flex flex-col items-center">

          {/* Screen */}
          <div className="w-full max-w-2xl mb-24 relative flex flex-col items-center">
            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-4">Screen</div>
            <svg width="100%" height="20" viewBox="0 0 600 20" className="opacity-40">
              <path d="M10 15 Q 300 0, 590 15" stroke="black" strokeWidth="5" fill="transparent" />
            </svg>
          </div>

          {/* Legend */}
          <div className="flex gap-8 mb-16 text-[9px] font-black uppercase tracking-widest text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-sm border-2 border-gray-300 bg-gray-50" />
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-sm bg-[#ffc107] border-2 border-[#ffc107]" />
              <span>Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-sm bg-gray-200 border-2 border-gray-200" />
              <span>Occupied</span>
            </div>
          </div>

          {/* Categorized Seat Map */}
          <div className="space-y-12 w-full max-w-3xl">
            {CATEGORIES.map((cat, cIdx) => (
              <div key={cIdx} className="space-y-4 text-center">
                <div className="text-[10px] font-black text-gray-500 border-b border-gray-100 pb-2 uppercase tracking-widest inline-block mx-auto min-w-[200px]">
                  {cat.name} (₹{cat.price.toFixed(2)} + GST)
                </div>
                <div className="space-y-3 mt-4">
                  {cat.rows.map(row => (
                    <div key={row} className="flex items-center justify-center gap-4">
                      <span className="w-5 text-[11px] font-black text-gray-400">{row}</span>
                      <div className="flex gap-2">
                        {Array.from({ length: 16 }).map((_, i) => {
                          const id = `${row}${16 - i}`;
                          const isSelected = selectedSeats.find(s => s.id === id);
                          const isOccupied = soldSeats.includes(id);

                          return (
                            <button
                              key={id}
                              onClick={() => toggleSeat(id, cat.name, cat.price)}
                              disabled={isOccupied}
                              className={`w-7 h-7 rounded-md text-[9px] font-black flex items-center justify-center transition-all border-2 ${isSelected ? 'bg-[#ffc107] border-[#ffc107] text-black shadow-md scale-110' :
                                isOccupied ? 'bg-gray-200 border-gray-200 text-gray-400 cursor-not-allowed' :
                                  'bg-gray-50 border-gray-300 text-gray-500 hover:border-amber-500 hover:text-amber-600 hover:shadow-sm'
                                }`}
                            >
                              {16 - i}
                            </button>
                          );
                        })}
                      </div>
                      <span className="w-5 text-[11px] font-black text-gray-400">{row}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Booking Summary */}
        <aside className="w-full lg:w-[380px] shrink-0">
          <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-xl sticky top-36">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-sm font-black uppercase tracking-widest text-[#1a1a1a]">Booking Summary</h2>
              <span className="text-[10px] font-bold text-gray-400 bg-white px-2 py-0.5 rounded border border-gray-100">Draft</span>
            </div>

            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto no-scrollbar">
              {/* Movie Info Short */}
              <div className="flex gap-4">
                <div className="w-20 h-28 bg-gray-100 rounded-xl overflow-hidden shrink-0 shadow-md">
                  <img src="https://image.tmdb.org/t/p/w200/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1.5 py-1">
                  <h3 className="text-base font-black uppercase leading-tight tracking-tight">{movieTitle}</h3>
                  <p className="text-[10px] font-black text-amber-600 uppercase tracking-tighter">A • Action • Hindi</p>
                  <p className="text-[11px] font-bold text-gray-500 mt-2">Wed, 18 Mar, {selectedTime}</p>
                  <p className="text-[10px] font-medium text-gray-400">{cinemaName}</p>
                </div>
              </div>

              {/* Grab Food Section */}
              <div className="space-y-4 pt-4 border-t border-gray-50">
                <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex justify-between">
                  <span>Grab Food</span>
                  <span className="text-amber-500">Fast Delivery</span>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                  {FOOD_OPTIONS.map(item => (
                    <button
                      key={item.id}
                      onClick={() => addFood(item)}
                      className="flex-shrink-0 w-24 bg-gray-50 hover:bg-amber-50 border border-gray-100 hover:border-amber-200 rounded-xl p-3 transition-all text-center group"
                    >
                      <span className="text-2xl mb-1 block group-hover:scale-110 transition-transform">{item.icon}</span>
                      <p className="text-[10px] font-black text-gray-600 block truncate">{item.name}</p>
                      <p className="text-[9px] font-bold text-gray-400 mt-0.5">₹{item.price}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Seats & Food Info */}
              <div className="space-y-4 pt-4 border-t border-gray-50">
                {selectedSeats.length > 0 && (
                  <div className="group">
                    <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Ticket Info</div>
                    {CATEGORIES.map((cat, cIdx) => {
                      const catSeats = selectedSeats.filter(s => s.category === cat.name);
                      if (catSeats.length === 0) return null;
                      return (
                        <div key={cIdx} className="flex justify-between items-center mb-2 last:mb-0">
                          <span className="text-[10px] font-black text-gray-500 uppercase">{cat.name}</span>
                          <span className="text-xs font-black text-amber-600">{catSeats.map(s => s.id).sort().join(", ")}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {selectedFood.length > 0 && (
                  <div className="pt-4 mt-4 border-t border-gray-50">
                    <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Food & Snacks</div>
                    {selectedFood.map(f => (
                      <div key={f.id} className="flex justify-between items-center mb-3 last:mb-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs">{FOOD_OPTIONS.find(o => o.id === f.id)?.icon}</span>
                          <span className="text-[11px] font-bold text-[#1a1a1a]">{f.name} x {f.count}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] font-black text-gray-800">₹{f.price * f.count}</span>
                          <button onClick={() => removeFood(f.id)} className="text-gray-300 hover:text-red-500">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pricing breakdown */}
              <div className="space-y-3 pt-6 border-t border-dashed border-gray-200">
                <div className="flex justify-between text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  <span>Tickets Total</span>
                  <span className="text-[#1a1a1a] font-black">₹{seatsPrice.toFixed(2)}</span>
                </div>
                {foodPrice > 0 && (
                  <div className="flex justify-between text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    <span>Food & Beverage</span>
                    <span className="text-[#1a1a1a] font-black">₹{foodPrice.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[11px] font-bold text-amber-600 uppercase tracking-wider bg-amber-50/50 p-2 rounded-lg">
                  <span>GST (5%)</span>
                  <span className="font-black">₹{gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs font-black text-[#1a1a1a] uppercase pt-3 border-t border-gray-50 px-1">
                  <span>Sub Total</span>
                  <span className="text-xl tracking-tighter">₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Grand Total</span>
                <span className="text-2xl font-black tracking-tighter text-[#1a1a1a]">₹{total.toFixed(2)}</span>
              </div>
              <button
                disabled={selectedSeats.length === 0}
                onClick={() => setShowEmailModal(true)}
                className={`w-full py-4 text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all shadow-xl active:scale-95 ${selectedSeats.length > 0 ? 'bg-[#ffc107] text-black hover:bg-[#e6ae06] hover:-translate-y-1 shadow-amber-100' : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'}`}>
                Proceed to Payment
              </button>
            </div>
          </div>
        </aside>

      </div>

      {showEmailModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <button onClick={() => setShowEmailModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <h3 className="text-xl font-black mb-2">Almost there!</h3>
            <p className="text-xs text-gray-500 mb-6 font-bold">Please enter your email address to receive your booking confirmation.</p>
            
            <input 
              type="email" 
              placeholder="e.g. user@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold mb-6 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            
            <button 
              onClick={handlePayment} 
              disabled={isBooking}
              className={`w-full py-3.5 text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all shadow-lg ${isBooking ? 'bg-amber-200 text-amber-500 cursor-not-allowed' : 'bg-[#1a1a1a] text-white hover:bg-black hover:-translate-y-1 shadow-xl'}`}>
              {isBooking ? 'Processing...' : 'Confirm Booking'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Seats() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-gray-500 font-bold uppercase tracking-widest">Loading Cinema...</div>}>
      <SeatsContent />
    </Suspense>
  );
}