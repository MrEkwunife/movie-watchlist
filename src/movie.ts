type MovieType = {
  imdbID: string;
  Title: string;
  Runtime: string;
  Genre: string;
  Plot: string;
  Poster: string;
  imdbRating: number;
};

const movie: MovieType = {
  imdbID: "tt0944947",
  Title: "Game of Thrones",
  Runtime: "57 min",
  Genre: "Action, Adventure, Drama",
  Plot: "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.",
  Poster:
    "https://m.media-amazon.com/images/M/MV5BMTNhMDJmNmYtNDQ5OS00ODdlLWE0ZDAtZTgyYTIwNDY3OTU3XkEyXkFqcGc@._V1_QL75_UX380_CR0,3,380,562_.jpg",
  imdbRating: 9.2,
};

function Movie(movieData = movie) {
  return `
        <li class="movie-li flex">
            <div>
                <img src=${movieData.Poster} />
            </div>
            <div class="movie-content">
                <h2 class="flex movie-title">
                    <strong>${movieData.Title}</strong>
                    <span>⭐ ${movieData.imdbRating}</span>
                </h2>
                <div class="movie-meta flex">
                    <span>${movieData.Runtime}</span>
                    <span>${movieData.Genre}</span>
                    <button class="flex">
                        <i class="fa-solid fa-circle-plus"></i>
                        <span>Watchlist</span>
                    </button>
                </div>
                <p>${movieData.Plot}</p>
            </div>
        </li>
    `;
}

export { Movie };
export type { MovieType };
