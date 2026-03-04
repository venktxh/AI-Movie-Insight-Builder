export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const imdb = searchParams.get("imdb");

  const key = process.env.OMDB_API_KEY;

  const res = await fetch(`https://www.omdbapi.com/?i=${imdb}&apikey=${key}`);
  console.log("Fetching movie data for IMDb ID:", imdb);

  const data = await res.json();
  console.log("Received movie data:", data);

  return Response.json(data);
}
