export default function SentimentCard({ sentiment }: any) {
  const color =
    sentiment.classification === "positive"
      ? "bg-green-500"
      : sentiment.classification === "negative"
        ? "bg-red-500"
        : "bg-yellow-500";

  return (
    <div className="bg-slate-800 p-6 rounded-xl mt-8 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Audience Sentiment</h3>

        <span className={`${color} px-3 py-1 rounded-full text-sm`}>
          {sentiment.classification}
        </span>
      </div>

      <p className="text-gray-300 mt-4">{sentiment.summary}</p>

      {sentiment.highlights?.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Audience Insights</h4>

          <ul className="space-y-2">
            {sentiment.highlights.map((h: string, i: number) => (
              <li key={i} className="bg-slate-700 p-3 rounded-lg">
                ⭐ {h}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
