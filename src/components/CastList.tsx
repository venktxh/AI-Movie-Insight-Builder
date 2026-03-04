export default function CastList({ actors }: any) {
  if (!actors) return null;

  const cast = actors.split(",");

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <h3 className="text-xl font-semibold mb-3">Cast</h3>

      <div className="flex flex-wrap gap-3">
        {cast.map((actor: string, index: number) => (
          <div
            key={index}
            className="bg-slate-800 px-4 py-2 rounded-lg text-sm">
            {actor.trim()}
          </div>
        ))}
      </div>
    </div>
  );
}
