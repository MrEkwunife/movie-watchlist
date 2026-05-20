import type { MovieType } from "./components";

const omdbApiKey = import.meta.env.VITE_OMDB_API_KEY;

async function getMoviesID(queryMovieName = ""): Promise<string[]> {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${omdbApiKey}&s=${queryMovieName}`,
    {
      method: "GET",
    },
  );
  const data = await res.json();
  if (!data.Search || !Array.isArray(data.Search)) {
    throw new Error(data.Error || "Failed to fetch movies");
  }
  return data.Search.map((search: { imdbID: string }) => search.imdbID);
}

async function getMovie(imdbID: string) {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${omdbApiKey}&i=${imdbID}`,
    {
      method: "GET",
    },
  );
  const data = await res.json();
  if (data.Response === "False") {
    throw new Error(data.Error || "Failed to fetch movie");
  }
  return data as MovieType;
}

export { getMovie, getMoviesID };
