import { recommend } from "@/lib/recommender";

export default function handler(req, res) {
  const movie = req.query.movie;

  if (!movie) {
    return res.status(400).json({ error: "Movie name required" });
  }

  const data = recommend(movie);

  res.status(200).json({ recommendations: data });
}
