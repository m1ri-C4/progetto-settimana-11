import { configureStore } from "@reduxjs/toolkit";

import playerReducer from "./slices/playerSlice";
import favoritesReducer from "./slices/favoritesSlice";
import musicReducer from "./slices/musicSlice";
import historyReducer from "./slices/historySlice";

const store = configureStore({
    reducer: {
        player: playerReducer,
        favorites: favoritesReducer,
        music: musicReducer,
        history: historyReducer,
    },
});

store.subscribe(() => {
    localStorage.setItem(
        "spotify_favourites",
        JSON.stringify(store.getState().favorites.content)
    );

    localStorage.setItem(
        "spotify_history",
        JSON.stringify(store.getState().history.content)
    );
});
export default store;