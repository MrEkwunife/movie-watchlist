import {
  Movie,
  Start,
  FailedSearch,
  Loading,
  type MovieType,
} from "./components";
import { getMovie, getMoviesID } from "./apis";
import { get } from "./listeners";
import { send, getState } from "./state";
import {
  addToWatchList,
  removeFromWatchlist,
  getWatchlist,
  renderWatchlist,
} from "./watchlist";
import "./style.css";

const inputEl = get<HTMLInputElement>("input");
const mainEl = get("main")!;
const formEl = get("form") as HTMLFormElement;
const watchlistBtn = document.querySelector(
  "header button",
) as HTMLButtonElement;
const headerTitle = document.querySelector("header h1") as HTMLHeadingElement;
const movieCache = new Map<string, MovieType>();

function updateHeaderButton() {
  const { currentState } = getState();
  if (currentState === "displayWatchList") {
    watchlistBtn.textContent = "← Back";
    watchlistBtn.setAttribute("data-state", "back");
    headerTitle.textContent = "My Watchlist";
  } else {
    watchlistBtn.textContent = "My watchlists";
    watchlistBtn.setAttribute("data-state", "watchlist");
    headerTitle.textContent = "Find your film";
  }
}

function render() {
  const { currentState } = getState();

  // Show/hide form based on state
  if (currentState === "displayWatchList") {
    formEl.style.display = "none";
  } else {
    formEl.style.display = "";
  }

  if (currentState === "start") {
    mainEl.innerHTML = Start();
  } else if (currentState === "loading") {
    mainEl.innerHTML = Loading();
  } else if (currentState === "displayError") {
    mainEl.innerHTML = FailedSearch();
  } else if (currentState === "displayFetchedMovies") {
    // Keep showing fetched movies
  } else if (currentState === "displayWatchList") {
    renderWatchlist(mainEl as HTMLElement);
  }

  updateHeaderButton();
}

render();

// Header button listener - handles both watchlist and back actions
watchlistBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  const { currentState } = getState();
  if (currentState === "displayWatchList") {
    send("BACK");
  } else {
    send("WATCHLIST_CLICK");
  }
  render();
});

// Listen for custom event from empty watchlist "Let's add some movies!" button
window.addEventListener("goBackToSearch", () => {
  render();
});

get("form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const trimmedValue = inputEl.value.trim();
  if (trimmedValue.length <= 1) {
    return;
  }

  send("SEARCH");
  render();
  movieCache.clear();

  try {
    const movieIDs = await getMoviesID(trimmedValue);
    const watchlist = getWatchlist();
    const movies = await Promise.all(
      movieIDs.map(async (id) => {
        const movie = await getMovie(id);
        movieCache.set(movie.imdbID, movie);
        const isInWatchlist = watchlist.some((m) => m.imdbID === movie.imdbID);
        return Movie(movie, isInWatchlist);
      }),
    );
    const ulEL = `<ul class="flex">${movies.join("")}</ul>`;
    mainEl.innerHTML = ulEL;
    send("FETCH_SUCCESS");
    render();
    inputEl.value = "";

    document.querySelectorAll(".movie-li button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const imdbID = btn.getAttribute("data-imdb-id");
        if (imdbID) {
          const movie = movieCache.get(imdbID);
          if (movie) {
            const currentWatchlist = getWatchlist();
            const isInWatchlist = currentWatchlist.some(
              (m) => m.imdbID === movie.imdbID,
            );

            if (isInWatchlist) {
              removeFromWatchlist(imdbID);
              btn.innerHTML =
                '<i class="fa-solid fa-circle-plus"></i><span>Watchlist</span>';
            } else {
              addToWatchList(movie);
              btn.innerHTML =
                '<i class="fa-solid fa-circle-minus"></i><span>Remove</span>';
            }
          }
        }
      });
    });
  } catch (error) {
    console.error(`Fetch Failed ${error}`);
    send("FETCH_ERROR");
    render();
  }
});
