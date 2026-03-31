export const nowShowingMovies = [
    {
        id: 1,
        title: "Dhruandhar Revenge",
        posterUrl: "https://assets-in.bmscdn.com/discovery-catalog/events/et00478890-qgcmxmdqeu-landscape.jpg",
        rating: 8.8,
        genres: ["Action", "Sci-Fi", "Thriller"],
        format: "IMAX 2D"
    },
    {
        id: 2,
        title: "Interstellar",
        posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        rating: 8.6,
        genres: ["Adventure", "Drama", "Sci-Fi"],
        format: "IMAX 2D"
    },
    {
        id: 3,
        title: "The Dark Knight",
        posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        rating: 9.0,
        genres: ["Action", "Crime", "Drama"],
        format: "2D"
    },
    {
        id: 4,
        title: "Avengers: Endgame",
        posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        rating: 8.4,
        genres: ["Action", "Adventure", "Sci-Fi"],
        format: "3D"
    },
    {
        id: 5,
        title: "Oppenheimer",
        posterUrl: "/posters/oppenheimer.png",
        rating: 8.9,
        genres: ["Drama", "History"],
        format: "IMAX 2D"
    },
    {
        id: 10,
        title: "Avatar: The Way of Water",
        posterUrl: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
        rating: 7.6,
        genres: ["Action", "Adventure", "Sci-Fi"],
        format: "IMAX 3D"
    },
    {
        id: 11,
        title: "John Wick: Chapter 4",
        posterUrl: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
        rating: 7.8,
        genres: ["Action", "Crime", "Thriller"],
        format: "2D"
    },
    {
        id: 12,
        title: "The Batman",
        posterUrl: "/posters/batman.png",
        rating: 7.7,
        genres: ["Action", "Crime", "Drama"],
        format: "2D"
    },
    {
        id: 13,
        title: "Spider-Man: Across the Spider-Verse",
        posterUrl: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=500&auto=format&fit=crop",
        rating: 8.9,
        genres: ["Action", "Adventure", "Animation"],
        format: "IMAX 2D"
    },
    {
        id: 14,
        title: "Dune: Part Two",
        posterUrl: "/posters/dune.png",
        rating: 8.9,
        genres: ["Sci-Fi", "Adventure"],
        format: "IMAX 2D"
    }
];

export const comingSoonMovies = [
    {
        id: 6,
        title: "Deadpool & Wolverine",
        posterUrl: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
        rating: 0.0,
        genres: ["Action", "Comedy", "Sci-Fi"],
        format: "3D"
    },
    {
        id: 7,
        title: "Joker: Folie à Deux",
        posterUrl: "/posters/joker.png",
        rating: 0.0,
        genres: ["Drama", "Crime", "Musical"],
        format: "2D"
    },
    {
        id: 8,
        title: "Gladiator II",
        posterUrl: "https://image.tmdb.org/t/p/w500/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg",
        rating: 0.0,
        genres: ["Action", "Adventure", "Drama"],
        format: "IMAX 2D"
    },
    {
        id: 9,
        title: "Venom: The Last Dance",
        posterUrl: "https://image.tmdb.org/t/p/w500/aosm8NMQ3UyoBVpSxyimorCQykC.jpg",
        rating: 0.0,
        genres: ["Action", "Sci-Fi", "Thriller"],
        format: "3D IMAX"
    },
    {
        id: 15,
        title: "Moana 2",
        posterUrl: "https://images.unsplash.com/photo-1544551763-47a0159c9636?q=80&w=500&auto=format&fit=crop",
        rating: 0.0,
        genres: ["Animation", "Adventure", "Family"],
        format: "3D"
    },
    {
        id: 16,
        title: "Mufasa: The Lion King",
        posterUrl: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=500&auto=format&fit=crop",
        rating: 0.0,
        genres: ["Adventure", "Animation", "Drama"],
        format: "IMAX"
    },
    {
        id: 17,
        title: "Sonic the Hedgehog 3",
        posterUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop",
        rating: 0.0,
        genres: ["Action", "Adventure", "Comedy"],
        format: "2D"
    },
    {
        id: 18,
        title: "Nosferatu",
        posterUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=500&auto=format&fit=crop",
        rating: 0.0,
        genres: ["Horror", "Mystery"],
        format: "2D"
    },
    {
        id: 19,
        title: "Paddington in Peru",
        posterUrl: "https://images.unsplash.com/photo-1534133072041-032890ab436b?q=80&w=500&auto=format&fit=crop",
        rating: 0.0,
        genres: ["Comedy", "Adventure", "Family"],
        format: "2D"
    },
    {
        id: 20,
        title: "Superman (2025)",
        posterUrl: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=500&auto=format&fit=crop",
        rating: 0.0,
        genres: ["Action", "Sci-Fi", "Adventure"],
        format: "IMAX"
    }
];

export const allMovies = [...nowShowingMovies, ...comingSoonMovies];
