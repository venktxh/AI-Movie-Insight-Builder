// "use client";

// import { useState } from "react";

// export default function SearchBar({ setMovie, setSentiment }: any) {
//   const [imdb, setImdb] = useState("");
//   const [loading, setLoading] = useState(false);

//   const fetchMovie = async () => {
//     if (!imdb.trim()) {
//       alert("Please enter an IMDb ID");
//       return;
//     }

//     try {
//       setLoading(true);

//       // Clear previous results
//       setMovie(null);
//       setSentiment(null);

//       // Fetch movie data
//       const res = await fetch(`/api/movie?imdb=${imdb}`);
//       const movie = await res.json();

//       if (movie.Response === "False") {
//         alert(movie.Error || "Movie not found");
//         return;
//       }

//       setMovie(movie);

//       // Call AI sentiment API
//       const aiRes = await fetch("/api/sentiment", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           plot: movie.Plot,
//         }),
//       });

//       const sentiment = await aiRes.json();

//       setSentiment(sentiment);
//     } catch (error) {
//       console.error("Error fetching movie:", error);
//       alert("Something went wrong. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex justify-center mt-8 gap-2">
//       <input
//         className="px-4 py-3 rounded-lg w-72 bg-slate-800 text-white outline-none"
//         placeholder="Enter IMDb ID (tt0133093)"
//         value={imdb}
//         onChange={(e) => setImdb(e.target.value)}
//       />

//       <button
//         onClick={fetchMovie}
//         disabled={loading}
//         className="bg-indigo-500 px-5 py-3 rounded-lg hover:bg-indigo-600 disabled:opacity-50">
//         {loading ? "Analyzing..." : "Analyze"}
//       </button>
//     </div>
//   );
// }

"use client";

import { useState } from "react";

export default function SearchBar({ setMovie, setSentiment }: any) {
  const [imdb, setImdb] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchMovie = async (id?: string) => {
    const imdbId = id || imdb;

    try {
      setLoading(true);

      const res = await fetch(`/api/movie?imdb=${imdbId}`);
      const movie = await res.json();

      setMovie(movie);

      const aiRes = await fetch("/api/sentiment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plot: movie.Plot,
        }),
      });

      const sentiment = await aiRes.json();
      setSentiment(sentiment);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const popularMovies = [
    { title: "The Matrix", id: "tt0133093" },
    { title: "Interstellar", id: "tt0816692" },
    { title: "Inception", id: "tt1375666" },
    { title: "Avengers: Endgame", id: "tt4154796" },
    { title: "The Dark Knight", id: "tt0468569" },
  ];

  return (
    <div className="mt-8 text-center">
      <div className="flex justify-center gap-2">
        <input
          className="px-4 py-3 rounded-lg w-72 bg-slate-800 text-white"
          placeholder="Enter IMDb ID (tt0133093)"
          value={imdb}
          onChange={(e) => setImdb(e.target.value)}
        />

        <button
          onClick={() => fetchMovie()}
          disabled={loading}
          className="bg-indigo-500 px-5 py-3 rounded-lg hover:bg-indigo-600">
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {/* Popular Movies */}
      <div className="mt-6">
        <p className="text-gray-400 mb-2">Try popular movies</p>

        <div className="flex justify-center gap-2 flex-wrap">
          {popularMovies.map((movie) => (
            <button
              key={movie.id}
              onClick={() => fetchMovie(movie.id)}
              className="bg-slate-800 px-4 py-2 rounded-lg hover:bg-slate-700">
              {movie.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
