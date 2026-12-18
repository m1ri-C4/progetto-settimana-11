import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    content: JSON.parse(localStorage.getItem("spotify_history")) || [],
};

const historySlice = createSlice({
    name: "history",
    initialState,

    reducers: {
        addToHistory: (state, action) => {

            // Rimuove eventuali duplicati
            state.content = state.content.filter(
                (track) => track.trackId !== action.payload.trackId
            );

            // Inserisce il brano all'inizio
            state.content.unshift(action.payload);

            // Mantiene soltanto gli ultimi 12 brani
            state.content = state.content.slice(0, 12);
        },

        clearHistory: (state) => {
            state.content = [];
        },
    },
});

export const { addToHistory, clearHistory } = historySlice.actions;

export default historySlice.reducer;