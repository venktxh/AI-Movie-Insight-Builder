export default function MovieCard({ movie }: any) {
  return (
    <div className="bg-slate-800 rounded-xl p-6 flex gap-6 mt-10 max-w-3xl mx-auto">
      <img src={movie.Poster} className="w-40 rounded-lg" />

      <div>
        <h2 className="text-2xl font-bold">{movie.Title}</h2>

        <p className="text-gray-400 mt-1">
          Year: {movie.Year} | Rating: {movie.imdbRating}
        </p>

        <p className="mt-4 text-gray-300">{movie.Plot}</p>
      </div>
    </div>
  );
}
