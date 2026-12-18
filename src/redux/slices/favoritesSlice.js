import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    content: JSON.parse(localStorage.getItem("spotify_favourites")) || [],
};

const favoritesSlice = createSlice({
    name: "favorites",
    initialState,

    reducers: {

         addToFavorite: (state, action) => {
            if (state.content.some(music => music.trackId === action.payload.trackId)) {
                return;
            } else {
                state.content.push(action.payload);
            }
        },
        removeFromFavorite: (state, action) => {
            state.content = state.content.filter(
                musics => musics.trackId !== action.payload
            );
        }
    }
});

export const { addToFavorite, removeFromFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;