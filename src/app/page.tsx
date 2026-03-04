"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import SentimentCard from "@/components/SentimentCard";

export default function Home() {
  const [movie, setMovie] = useState<any>(null);
  const [sentiment, setSentiment] = useState<any>(null);

  return (
    <div className="relative min-h-screen p-10">
      {/* Background Poster Blur */}
      {movie && (
        <div
          className="absolute inset-0 bg-cover bg-center blur-3xl opacity-20"
          style={{ backgroundImage: `url(${movie.Poster})` }}
        />
      )}

      <div className="relative z-10">
        <h1 className="text-4xl font-bold text-center">
          AI Movie Insight Builder
        </h1>

        <p className="text-center text-gray-400 mt-2">
          Enter IMDb ID to analyze movie insights
        </p>

        <SearchBar setMovie={setMovie} setSentiment={setSentiment} />

        {movie && <MovieCard movie={movie} />}

        {sentiment && <SentimentCard sentiment={sentiment} />}
      </div>
    </div>
  );
}
