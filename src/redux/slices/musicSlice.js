import { createSlice } from "@reduxjs/toolkit";
import { fetchHomeMusic, fetchSearchMusic } from "../../data/api";

const initialState = {
    results: {
        pop: [],
        rock: [],
        hits: [],
    },
    isLoading: false,
    fetchError: null,

    // stato della ricerca
    searchResults: {
        tracks: [],
        albums: [],
        artists: [],
    },
    isSearchLoading: false,
    searchError: null,
};

const musicSlice = createSlice({
    name: 'music',
    initialState,

    reducers: {},
    extraReducers: (builder) => {
        builder
            // HOME
            .addCase(fetchHomeMusic.pending, (state) => {
                state.isLoading = true;
                state.fetchError = null;
            })
            .addCase(fetchHomeMusic.fulfilled, (state, action) => {
                state.isLoading = false;
                state.results = action.payload;
            })
            .addCase(fetchHomeMusic.rejected, (state, action) => {
                state.isLoading = false;
                state.fetchError = action.error.message;
            })

            // SEARCH
            .addCase(fetchSearchMusic.pending, (state) => {
                state.isSearchLoading = true;
                state.searchError = null;
            })
            .addCase(fetchSearchMusic.fulfilled, (state, action) => {
                state.isSearchLoading = false;
                state.searchResults = action.payload;
            })
            .addCase(fetchSearchMusic.rejected, (state, action) => {
                if (action.meta.aborted) return;

                state.isSearchLoading = false;
                state.searchError = action.error.message;
            });
    }
});

export default musicSlice.reducer;