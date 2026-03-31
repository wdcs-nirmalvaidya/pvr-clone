export interface Cinema {
  id: number;
  name: string;
  address: string;
  city: string;
  amenities: string[];
  imageUrl: string;
  showtimes: string[];
}

export const ahmedabadCinemas: Cinema[] = [
  {
    id: 1,
    name: "PVR Acropolis Mall",
    address: "Cross Roads, Thaltej, Ahmedabad",
    city: "Ahmedabad",
    amenities: ["IMAX", "4DX", "Recliner", "PVR P[XL]"],
    imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1000&auto=format&fit=crop",
    showtimes: ["10:00 AM", "01:15 PM", "04:30 PM", "07:45 PM", "11:00 PM"]
  },
  {
    id: 2,
    name: "PVR Ahmedabad One Mall",
    address: "Vastrapur Road, Vastrapur, Ahmedabad",
    city: "Ahmedabad",
    amenities: ["Lux", "Gold Class", "Dolby Atmos"],
    imageUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1000&auto=format&fit=crop",
    showtimes: ["11:30 AM", "02:45 PM", "06:00 PM", "09:15 PM"]
  },
  {
    id: 3,
    name: "PVR Devarc Mall",
    address: "S.G. Highway, Thaltej, Ahmedabad",
    city: "Ahmedabad",
    amenities: ["P[XL]", "Recliner", "Food Court"],
    imageUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1000&auto=format&fit=crop",
    showtimes: ["10:45 AM", "02:00 PM", "05:15 PM", "08:30 PM", "11:45 PM"]
  },
  {
    id: 4,
    name: "PVR Arved Transcube Plaza",
    address: "Ranip, Ahmedabad",
    city: "Ahmedabad",
    amenities: ["Standard", "DTS", "Parking"],
    imageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1000&auto=format&fit=crop",
    showtimes: ["12:00 PM", "03:15 PM", "06:30 PM", "09:45 PM"]
  },
  {
    id: 5,
    name: "PVR Parimal Garden",
    address: "Ambawadi, Ahmedabad",
    city: "Ahmedabad",
    amenities: ["Standard", "Dolby Atmos"],
    imageUrl: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=1000&auto=format&fit=crop",
    showtimes: ["11:15 AM", "02:30 PM", "05:45 PM", "09:00 PM"]
  },
  {
    id: 6,
    name: "PVR Motera",
    address: "Motera Crossroads, Sabarmati, Ahmedabad",
    city: "Ahmedabad",
    amenities: ["Playhouse", "D-Box", "Popcorn Bar"],
    imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1000&auto=format&fit=crop",
    showtimes: ["10:30 AM", "01:45 PM", "05:00 PM", "08:15 PM", "11:30 PM"]
  }
];
