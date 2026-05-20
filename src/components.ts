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

function Movie(movieData = movie, isInWatchlist = false) {
  const buttonContent = isInWatchlist
    ? '<i class="fa-solid fa-circle-minus"></i><span>Remove</span>'
    : '<i class="fa-solid fa-circle-plus"></i><span>Watchlist</span>';

  return `
        <li class="movie-li flex">
            <div>
                <img src="${movieData.Poster}" />
            </div>
            <div class="movie-content">
                <h2 class="flex movie-title">
                    <strong>${movieData.Title}</strong>
                    <span>⭐ ${movieData.imdbRating}</span>
                </h2>
                <div class="movie-meta flex">
                    <span>${movieData.Runtime}</span>
                    <span>${movieData.Genre}</span>
                    <button class="flex" data-imdb-id="${movieData.imdbID}">
                        ${buttonContent}
                    </button>
                </div>
                <p>${movieData.Plot}</p>
            </div>
        </li>
    `;
}

function Start() {
  return `
        <div class="start-exploring">
            <svg width="70" height="62" viewBox="0 0 70 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M8.75 0C3.91751 0 0 3.9175 0 8.75V52.5C0 57.3325 3.91751 61.25 8.75 61.25H61.25C66.0825 61.25 70 57.3325 70 52.5V8.75C70 3.9175 66.0825 0 61.25 0H8.75ZM21.875 8.75H48.125V26.25H21.875V8.75ZM56.875 43.75V52.5H61.25V43.75H56.875ZM48.125 35H21.875V52.5H48.125V35ZM56.875 35H61.25V26.25H56.875V35ZM61.25 17.5V8.75H56.875V17.5H61.25ZM13.125 8.75V17.5H8.75V8.75H13.125ZM13.125 26.25H8.75V35H13.125V26.25ZM8.75 43.75H13.125V52.5H8.75V43.75Z" fill="#DFDDDD"/>
            </svg>
            <p>Start exploring</p>
        </div>
    `;
}

function FailedSearch() {
  return `
        <div class="failed-search">
            <p>Unable to find what you're looking for. Please try another search</p>
        </div>
    `;
}

function Loading() {
  return `
        <div class="loading">
            <div></div>
        </div>
    `;
}

export { Movie, Start, FailedSearch, Loading };
export type { MovieType };
