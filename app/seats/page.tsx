"use client";

import { useState, Suspense } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { allMovies } from "../../data/movies";
import WalletModal from "../../components/WalletModal";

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

  const [showWalletModal, setShowWalletModal] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [hoveredSeat, setHoveredSeat] = useState<{ id: string; category: string; price: number } | null>(null);

  const isBestSeat = (id: string) => {
    const row = id[0];
    const col = parseInt(id.slice(1));
    const bestRows = ["D", "E", "F"];
    const bestCols = [7, 8, 9, 10];
    return bestRows.includes(row) && bestCols.includes(col);
  };

  const isRecommended = (id: string) => {
    const row = id[0];
    const col = parseInt(id.slice(1));
    return row === "E" && (col === 8 || col === 9);
  };

  const getSeatStats = (id: string) => {
    const row = id[0];
    const col = parseInt(id.slice(1));
    const rowIndex = rows.indexOf(row);
    
    let angle = "Side View";
    if (col >= 7 && col <= 10) angle = "Direct Center";
    else if (col >= 5 && col <= 12) angle = "Slight Angle";

    let distance = "Far";
    if (rowIndex <= 2) distance = "Immersive (Close)";
    else if (rowIndex <= 5) distance = "Perfect (Mid)";
    else distance = "Cinematic (Rear)";

    return { angle, distance };
  };

  const handleBookingSuccess = async (email: string) => {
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
        setShowWalletModal(false);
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
    <div className="min-h-screen bg-white text-[#0f172a] flex flex-col font-sans selection:bg-amber-100 overflow-x-hidden">

      {/* Top Breadcrumbs */}
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-100 py-4 px-8 sticky top-0 z-[60]">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-black transition-colors">
            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-amber-50 transition-colors">
              <svg className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            </div>
            Back to Movies
          </Link>
          <div className="flex items-center gap-10">
            <div className="flex flex-col items-center gap-1 group cursor-default">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-amber-600">Step 01</span>
              <span className="text-[11px] font-black uppercase tracking-widest text-[#0f172a]">Select Seats</span>
              <div className="w-full h-[2px] bg-amber-400 mt-1"></div>
            </div>
            <div className="flex flex-col items-center gap-1 opacity-30 cursor-not-allowed">
              <span className="text-[9px] font-black uppercase tracking-[0.2em]">Step 02</span>
              <span className="text-[11px] font-black uppercase tracking-widest">Food & Drinks</span>
            </div>
            <div className="flex flex-col items-center gap-1 opacity-30 cursor-not-allowed">
              <span className="text-[9px] font-black uppercase tracking-[0.2em]">Step 03</span>
              <span className="text-[11px] font-black uppercase tracking-widest">Payment</span>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="glass px-4 py-2 rounded-xl border-amber-100/50 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Live Booking</span>
            </div>
          </div>
        </div>
      </div>

      {/* Showtime Slider */}
      <div className="bg-white/40 backdrop-blur-sm border-b border-slate-50 py-5 px-8 sticky top-[68px] z-50">
        <div className="max-w-[1400px] mx-auto flex items-center gap-12">
          <div className="flex items-center gap-3 border-r border-slate-100 pr-12">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-0.5">Show Date</span>
              <span className="text-sm font-black text-[#0f172a]">Wed, 18 Mar</span>
            </div>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar">
            {dates[0].times.map(t => (
              <button
                key={t}
                onClick={() => handleTimeChange(t)}
                className={`px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${t === selectedTime ? 'bg-[#0f172a] text-white shadow-xl shadow-slate-900/20 scale-105' : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-black'}`}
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

          {/* Screen with Dynamic Glow */}
          <div className="w-full max-w-3xl mb-28 relative flex flex-col items-center group">
            <div className="text-[10px] font-black uppercase tracking-[0.8em] text-slate-300 mb-8 animate-pulse">Eyes on the Stage</div>
            
            {/* The actual screen element */}
            <div className="w-full h-2 bg-slate-100 rounded-full relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-300/30 to-transparent animate-[shimmer_3s_infinite]"></div>
            </div>
            
            {/* Screen Glow Effect */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-full h-[150px] bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent blur-3xl rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-1 bg-amber-400/50 blur-md rounded-full"></div>

            <svg viewBox="0 0 800 40" className="w-full mt-2 filter drop-shadow-[0_10px_20px_rgba(255,193,7,0.2)]">
              <path d="M40 30 Q 400 0, 760 30" stroke="#f1f5f9" strokeWidth="8" fill="transparent" strokeLinecap="round" />
            </svg>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-10 mb-20 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 animate-in fade-in duration-1000 delay-500">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg border-2 border-slate-100 bg-slate-50/50" />
              <span>Available</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg bg-amber-400 shadow-lg shadow-amber-200" />
              <span className="text-[#0f172a]">Selected</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg bg-slate-100 border-2 border-slate-100" />
              <span>Sold Out</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg glass border-amber-400/50 shadow-premium flex items-center justify-center animate-pulse">
                <span className="text-[9px]">⭐</span>
              </div>
              <span className="text-amber-600">Smart Choice</span>
            </div>
          </div>

          {/* Categorized Seat Map */}
          <div className="space-y-16 w-full max-w-4xl relative">
            {/* Quick Stats Overlay (Floating on hover) */}
            {hoveredSeat && (
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 glass-dark text-white px-8 py-4 rounded-[2rem] flex gap-8 items-center shadow-2xl z-[100] border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest mb-1">Seat {hoveredSeat.id}</span>
                  <span className="text-sm font-black">{hoveredSeat.category}</span>
                </div>
                <div className="h-10 w-[1px] bg-white/10" />
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Perspective</span>
                  <span className="text-sm font-black">{getSeatStats(hoveredSeat.id).angle}</span>
                </div>
                <div className="h-10 w-[1px] bg-white/10" />
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Immersion</span>
                  <span className="text-sm font-black">{getSeatStats(hoveredSeat.id).distance}</span>
                </div>
                {isRecommended(hoveredSeat.id) && (
                  <>
                    <div className="h-10 w-[1px] bg-white/10" />
                    <div className="bg-gradient-to-r from-amber-400 to-amber-600 text-black text-[9px] font-black px-4 py-2 rounded-xl uppercase tracking-wider shadow-lg shadow-amber-500/20">Director's Choice</div>
                  </>
                )}
              </div>
            )}

            {CATEGORIES.map((cat, cIdx) => (
              <div 
                key={cIdx} 
                className="space-y-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both"
                style={{ animationDelay: `${cIdx * 200 + 400}ms` }}
              >
                <div className="flex items-center justify-center gap-6 mb-8">
                  <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent to-slate-100"></div>
                  <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] px-8 py-2 rounded-full border border-slate-50 bg-slate-50/30">
                    {cat.name} <span className="mx-2 text-slate-200">|</span> <span className="text-amber-600">₹{cat.price.toFixed(2)}</span>
                  </div>
                  <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent to-slate-100"></div>
                </div>
                <div className="space-y-4">
                  {cat.rows.map((row, rIdx) => (
                    <div 
                      key={row} 
                      className="flex items-center justify-center gap-6 animate-in fade-in slide-in-from-left-4 duration-700"
                      style={{ animationDelay: `${cIdx * 200 + rIdx * 50 + 600}ms` }}
                    >
                      <span className="w-6 text-[11px] font-black text-slate-300">{row}</span>
                      <div className="flex gap-2.5">
                        {Array.from({ length: 16 }).map((_, i) => {
                          const id = `${row}${16 - i}`;
                          const isSelected = selectedSeats.find(s => s.id === id);
                          const isOccupied = soldSeats.includes(id);
                          const isBest = isBestSeat(id);
                          const isRec = isRecommended(id);

                          return (
                            <div key={id} className="relative group/seat">
                              <button
                                onClick={() => toggleSeat(id, cat.name, cat.price)}
                                onMouseEnter={() => !isOccupied && setHoveredSeat({ id, category: cat.name, price: cat.price })}
                                onMouseLeave={() => setHoveredSeat(null)}
                                disabled={isOccupied}
                                className={`w-8 h-8 rounded-lg text-[10px] font-black flex items-center justify-center transition-all duration-300 border-2 relative ${isSelected ? 'bg-amber-400 border-amber-400 text-black shadow-xl shadow-amber-200 scale-110 rotate-3 z-10' :
                                  isOccupied ? 'bg-slate-100 border-slate-100 text-slate-300 cursor-not-allowed grayscale' :
                                    isBest ? 'bg-white border-amber-200 text-amber-700 shadow-premium hover:scale-110 hover:border-amber-500 hover:rotate-2' :
                                      'bg-slate-50/50 border-slate-100 text-slate-400 hover:border-amber-300 hover:text-amber-600 hover:bg-white hover:scale-110 hover:-rotate-2'
                                  }`}
                              >
                                {16 - i}
                                {isRec && !isSelected && !isOccupied && (
                                  <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center border-2 border-white shadow-lg z-20 animate-bounce">
                                    <span className="text-[8px] text-black">⭐</span>
                                  </div>
                                )}
                              </button>
                              
                              {isRec && !isSelected && !isOccupied && (
                                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover/seat:opacity-100 transition-opacity pointer-events-none whitespace-nowrap bg-[#0f172a] text-white text-[8px] font-black px-2.5 py-1 rounded-lg uppercase tracking-widest z-50 shadow-xl">
                                  Best View
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <span className="w-6 text-[11px] font-black text-slate-300">{row}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Booking Summary */}
        <aside className="w-full lg:w-[420px] shrink-0 animate-in fade-in slide-in-from-right-10 duration-1000">
          <div className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-premium sticky top-44">
            <div className="bg-[#f8fafc] px-8 py-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#0f172a]">Booking Summary</h2>
                <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mt-1">Review your selection</p>
              </div>
              <div className="bg-white w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm border border-slate-100">
                <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              </div>
            </div>

            <div className="p-8 space-y-8 max-h-[55vh] overflow-y-auto no-scrollbar">
              {/* Movie Info Short */}
              <div className="flex gap-6 relative group/movie">
                <div className="w-24 h-36 bg-slate-100 rounded-[1.5rem] overflow-hidden shrink-0 shadow-lg group-hover:scale-105 transition-transform duration-500">
                  <img src={moviePoster} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-3 py-2">
                  <h3 className="text-xl font-black uppercase leading-none tracking-tighter text-[#0f172a]">{movieTitle}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black bg-slate-100 px-2 py-1 rounded text-slate-500">U/A</span>
                    <span className="text-[9px] font-black text-amber-600 uppercase tracking-[0.1em]">Action • Hindi</span>
                  </div>
                  <div className="pt-2">
                    <p className="text-[11px] font-black text-[#0f172a]">Wed, 18 Mar, {selectedTime}</p>
                    <p className="text-[10px] font-bold text-slate-400 mt-1">{cinemaName}</p>
                  </div>
                </div>
              </div>

              {/* Grab Food Section */}
              <div className="space-y-5 pt-8 border-t border-slate-50">
                <div className="flex justify-between items-center px-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">Enhance Experience</span>
                  <span className="text-[9px] font-black text-amber-500 uppercase flex items-center gap-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                     Pre-order Food
                  </span>
                </div>
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                  {FOOD_OPTIONS.map(item => (
                    <button
                      key={item.id}
                      onClick={() => addFood(item)}
                      className="flex-shrink-0 w-28 bg-slate-50/50 hover:bg-white border border-slate-100 hover:border-amber-200 rounded-[1.5rem] p-4 transition-all text-center group active:scale-95 hover:shadow-lg"
                    >
                      <span className="text-3xl mb-2 block group-hover:scale-125 group-hover:-rotate-6 transition-transform duration-500">{item.icon}</span>
                      <p className="text-[10px] font-black text-slate-600 block truncate uppercase tracking-widest">{item.name}</p>
                      <p className="text-[9px] font-black text-amber-600 mt-1">₹{item.price}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Seats & Food Info */}
              <div className="space-y-6 pt-8 border-t border-slate-50">
                {selectedSeats.length > 0 ? (
                  <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                    <div className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-4 px-1">Selected Tickets</div>
                    <div className="space-y-3">
                      {CATEGORIES.map((cat, cIdx) => {
                        const catSeats = selectedSeats.filter(s => s.category === cat.name);
                        if (catSeats.length === 0) return null;
                        return (
                          <div key={cIdx} className="flex justify-between items-center bg-slate-50/50 p-4 rounded-2xl border border-slate-50">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{cat.name}</span>
                            <span className="text-xs font-black text-[#0f172a]">{catSeats.map(s => s.id).sort().join(", ")}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                   <div className="h-20 border-2 border-dashed border-slate-100 rounded-3xl flex items-center justify-center">
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">No Seats Selected</p>
                   </div>
                )}

                {selectedFood.length > 0 && (
                  <div className="pt-6 animate-in fade-in slide-in-from-top-2 duration-500">
                    <div className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-4 px-1">Cravings</div>
                    <div className="space-y-3">
                      {selectedFood.map(f => (
                        <div key={f.id} className="flex justify-between items-center p-4 bg-white rounded-2xl border border-slate-50 shadow-sm relative group">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{FOOD_OPTIONS.find(o => o.id === f.id)?.icon}</span>
                            <span className="text-[11px] font-black text-[#0f172a] uppercase tracking-widest">{f.name} <span className="text-amber-600 ml-1">x{f.count}</span></span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-[11px] font-black text-slate-800">₹{f.price * f.count}</span>
                            <button onClick={() => removeFood(f.id)} className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 hover:bg-red-50 hover:text-red-500 transition-colors">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-[#f8fafc] p-8 space-y-6">
              {/* Pricing breakdown */}
              <div className="space-y-3 pb-6 border-b border-dashed border-slate-200">
                <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  <span>Base Fare</span>
                  <span className="text-[#0f172a] font-black">₹{seatsPrice.toFixed(2)}</span>
                </div>
                {foodPrice > 0 && (
                  <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>F&B Services</span>
                    <span className="text-[#0f172a] font-black">₹{foodPrice.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[11px] font-black text-amber-600 uppercase tracking-[0.1em]">
                  <span>GST & Fees</span>
                  <span className="font-black">₹{gst.toFixed(2)}</span>
                </div>
              </div>

                <div className="flex justify-between items-center pt-2">
                <div className="flex flex-col">
                   <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Grand Total</span>
                   <span className="text-3xl font-black tracking-tighter text-[#0f172a]">₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="text-right">
                   <span className="text-[8px] font-black text-slate-400 tracking-[0.3em] uppercase">All taxes Incl.</span>
                </div>
              </div>
              
              {selectedSeats.length > 10 && (
                <div className="bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest px-4 py-3 rounded-2xl text-center animate-pulse border border-red-100">
                  Maximum 10 tickets allowed
                </div>
              )}

              <button
                disabled={selectedSeats.length === 0 || selectedSeats.length > 10}
                onClick={() => setShowWalletModal(true)}
                className={`w-full py-5 text-[11px] font-black uppercase tracking-[0.25em] rounded-[1.4rem] transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 shadow-2xl ${selectedSeats.length > 0 && selectedSeats.length <= 10 ? 'bg-[#0f172a] text-white shadow-slate-900/40 hover:bg-black hover:-translate-y-1' : 'bg-slate-100 text-slate-300 cursor-not-allowed shadow-none'}`}>
                <span>Proceed to Payment</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>
          </div>
        </aside>

      </div>

      {showWalletModal && (
        <WalletModal 
          total={total} 
          onClose={() => setShowWalletModal(false)} 
          onBookingSuccess={handleBookingSuccess}
          isBooking={isBooking}
        />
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