type StateName =
  | "start"
  | "loading"
  | "displayFetchedMovies"
  | "displayError"
  | "displayWatchList";

type EventName =
  | "SEARCH"
  | "FETCH_SUCCESS"
  | "FETCH_ERROR"
  | "WATCHLIST_CLICK"
  | "BACK";

const movieMachine: {
  initial: StateName;
  states: Record<
    StateName,
    {
      on: Partial<Record<EventName, StateName>>;
    }
  >;
} = {
  initial: "start",
  states: {
    start: {
      on: {
        SEARCH: "loading",
        WATCHLIST_CLICK: "displayWatchList",
      },
    },
    loading: {
      on: {
        FETCH_SUCCESS: "displayFetchedMovies",
        FETCH_ERROR: "displayError",
        WATCHLIST_CLICK: "displayWatchList",
      },
    },
    displayFetchedMovies: {
      on: {
        SEARCH: "loading",
        WATCHLIST_CLICK: "displayWatchList",
      },
    },
    displayError: {
      on: {
        SEARCH: "loading",
        WATCHLIST_CLICK: "displayWatchList",
      },
    },
    displayWatchList: {
      on: {
        BACK: "start",
      },
    },
  },
};

let currentState: StateName = movieMachine.initial;
let previousState: StateName | null = null;

export function send(event: EventName) {
  const next = movieMachine.states[currentState].on?.[event];
  if (!next) return;
  previousState = currentState;
  currentState = next;
}

export function getState() {
  return { currentState, previousState };
}
