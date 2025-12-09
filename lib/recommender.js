import fs from "fs";
import path from "path";

// --- Load dataset ---
const filePath = path.join(process.cwd(), "public", "movies.json");
const movies = JSON.parse(fs.readFileSync(filePath, "utf8"));

// --- TF-IDF Calculation ---
function tfidf(corpus) {
  const docs = corpus.map((text) => text.toLowerCase().split(" "));
  const vocabulary = [...new Set(docs.flat())];

  const tf = docs.map((doc) =>
    vocabulary.map(
      (word) => doc.filter((x) => x === word).length / doc.length
    )
  );

  const df = vocabulary.map((word) =>
    docs.filter((doc) => doc.includes(word)).length
  );

  const idf = df.map((d) => Math.log(docs.length / (1 + d)));

  const tfidf = tf.map((t) => t.map((v, i) => v * idf[i]));

  return { tfidf, vocabulary };
}

// --- Cosine Similarity ---
function cosine(a, b) {
  const dot = a.reduce((sum, v, i) => sum + v * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, v) => sum + v * v, 0));
  const magB = Math.sqrt(b.reduce((sum, v) => sum + v * v, 0));
  return dot / (magA * magB);
}

// --- Prepare vectors ---
const corpus = movies.map((m) => m.combined);
const { tfidf: vectors } = tfidf(corpus);

// --- Recommend Function ---
export function recommend(movieName) {
  movieName = movieName.toLowerCase();

  const idx = movies.findIndex((m) => m.title.toLowerCase() === movieName);
  if (idx === -1) return [];

  const baseVector = vectors[idx];

  const scores = movies.map((_, i) => ({
    index: i,
    score: cosine(baseVector, vectors[i]),
  }));

  scores.sort((a, b) => b.score - a.score);

  return scores.slice(1, 11).map((s) => movies[s.index].title);
}
