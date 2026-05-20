import type { MovieType } from "./components";
import { Movie } from "./components";
import { send } from "./state";

const WATCHLIST_KEY = "movie_watchlist";

function addToWatchList(movie: MovieType): void {
  const watchlist = getWatchlist();
  const exists = watchlist.some((m) => m.imdbID === movie.imdbID);
  if (!exists) {
    watchlist.push(movie);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
  }
}

function removeFromWatchlist(imdbID: string): void {
  const watchlist = getWatchlist();
  const filtered = watchlist.filter((m) => m.imdbID !== imdbID);
  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(filtered));
}

function getWatchlist(): MovieType[] {
  const data = localStorage.getItem(WATCHLIST_KEY);
  return data ? JSON.parse(data) : [];
}

function clearWatchlist(): void {
  localStorage.removeItem(WATCHLIST_KEY);
}

export function renderWatchlist(container: HTMLElement): void {
  const watchlistData = getWatchlist();

  if (watchlistData.length === 0) {
    container.innerHTML = `
      <div class="empty-watchlist">
        <p>Your watchlist is looking a little empty...</p>
        <button id="add-movies-btn">
          <i class="fa-solid fa-circle-plus"></i>
          <span>Let's add some movies!</span>
        </button>
      </div>
    `;

    // Add click listener to go back to search
    const addMoviesBtn = container.querySelector("#add-movies-btn");
    addMoviesBtn?.addEventListener("click", () => {
      send("BACK");
      // Trigger re-render from main
      window.dispatchEvent(new CustomEvent("goBackToSearch"));
    });
    return;
  }

  const moviesHTML = watchlistData.map((movie) => Movie(movie, true)).join("");
  const ulEL = `<ul class="flex">${moviesHTML}</ul>`;
  container.innerHTML = ulEL;

  // Add remove button listeners
  document.querySelectorAll(".movie-li button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const imdbID = btn.getAttribute("data-imdb-id");
      if (imdbID) {
        removeFromWatchlist(imdbID);
        btn.closest(".movie-li")?.remove();

        // Check if watchlist is now empty
        if (document.querySelectorAll(".movie-li").length === 0) {
          renderWatchlist(container);
        }
      }
    });
  });
}

export { addToWatchList, removeFromWatchlist, getWatchlist, clearWatchlist };
