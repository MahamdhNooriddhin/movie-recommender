import { useState } from "react";

export default function Home() {
  const [movie, setMovie] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    if (!movie) return;

    setLoading(true);
    setResults([]);

    const res = await fetch(`/api/recommend?movie=${movie}`);
    const data = await res.json();
    setResults(data.recommendations || []);

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6 bg-gradient-to-b from-black">
        <h1 className="text-4xl font-extrabold text-red-600 tracking-wide">
          Movie<span className="text-white">Flix</span>
        </h1>
      </nav>

      {/* HERO SECTION */}
      <div className="px-8 py-24 bg-cover bg-center bg-[url('/hero-bg.jpg')]">
        <div className="max-w-2xl">
          <h2 className="text-5xl font-bold mb-6 drop-shadow-lg">
            Find Movies You’ll Love 🍿
          </h2>

          <p className="text-lg text-gray-200 mb-6">
            Search any movie and get intelligent, AI-based recommendations instantly.
          </p>

          {/* SEARCH BAR */}
          <div className="flex items-center bg-white/10 backdrop-blur-md rounded-xl p-2 border border-white/20">
            <input
              className="flex-1 bg-transparent p-3 outline-none text-white placeholder-gray-400"
              placeholder="Search movie…"
              value={movie}
              onChange={(e) => setMovie(e.target.value)}
            />
            <button
              onClick={getRecommendations}
              className="bg-red-600 px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* RESULTS */}
      <div className="px-6 py-10">
        <h3 className="text-3xl font-bold mb-4">Recommended for You</h3>

        {loading && <p className="text-gray-400 text-xl">Loading…</p>}

        {/* MOVIE GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-6">
          {results.map((m, index) => (
            <div
              key={index}
              className="group cursor-pointer transform hover:scale-110 transition duration-300"
            >
              <div className="w-full h-40 bg-red-900 rounded-lg shadow-lg border border-white/10 flex items-center justify-center">
                <span className="text-center px-4">{m}</span>
              </div>
              <p className="mt-2 text-center text-gray-300 text-sm">{m}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
