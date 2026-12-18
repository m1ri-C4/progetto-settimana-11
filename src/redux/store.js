import { configureStore } from "@reduxjs/toolkit";

import playerReducer from "./slices/playerSlice";
import favoritesReducer from "./slices/favoritesSlice";
import musicReducer from "./slices/musicSlice";

const store = configureStore({
    reducer: {
        player: playerReducer,
        favorites: favoritesReducer,
        music: musicReducer,
    },
});

// salvataggio dei preferiti nel localStorage
store.subscribe(() => {
    localStorage.setItem(
        "spotify_favourites",
        JSON.stringify(store.getState().favorites.content)
    );
});

export default store;