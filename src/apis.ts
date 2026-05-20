import type { MovieType } from "./components";

const omdbApiKey = import.meta.env.VITE_OMDB_API_KEY;

async function getMoviesID(querryMovieName = ""): Promise<string[]> {
  const res = await fetch(
    `http://www.omdbapi.com/?apikey=${omdbApiKey}&s=${querryMovieName}`,
    {
      method: "GET",
    },
  );
  const data = await res.json();
  return data.Search.map((search: { imdbID: string }) => search.imdbID);
}

async function getMovie(imdbID: string) {
  const res = await fetch(
    `http://www.omdbapi.com/?apikey=${omdbApiKey}&i=${imdbID}`,
    {
      method: "GET",
    },
  );
  const data = await res.json();
  return data as MovieType;
}

export { getMovie, getMoviesID };
