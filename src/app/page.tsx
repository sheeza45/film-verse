"use client";

export default function Home() {
  const movies = [
    {
      title: "Inception",
      year: "2010",
      rating: "⭐ 8.8",
      img: "/movie1.jpg",
    },
    {
      title: "Interstellar",
      year: "2014",
      rating: "⭐ 8.6",
      img: "/movie2.jpg",
    },
    {
      title: "The Dark Knight",
      year: "2008",
      rating: "⭐ 9.0",
      img: "/movie3.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-100 to-purple-200 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">🎬 Movie Explorer</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {movies.map((movie, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md border border-gray-300 overflow-hidden hover:scale-105 transition-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={movie.img}
              alt={movie.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{movie.title}</h2>
              <p className="text-gray-600">{movie.year}</p>
              <span className="mt-2 inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">
                {movie.rating}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
