import { createSlice } from "@reduxjs/toolkit";

import {
    fetchHomeMusic,
    fetchSearchMusic,
    fetchAlbumDetails,
    fetchArtistDetails,
} from "../../data/api";

const initialState = {

    // HOME
    results: {
        pop: [],
        rock: [],
        hits: [],
    },
    isLoading: false,
    fetchError: null,

    // SEARCH
    searchResults: {
        tracks: [],
        albums: [],
        artists: [],
    },
    isSearchLoading: false,
    searchError: null,

    // ALBUM
    albumDetails: {
        album: null,
        tracks: [],
    },
    isAlbumLoading: false,
    albumError: null,

    // ARTIST
    artistDetails: {
        artist: null,
        tracks: [],
    },
    isArtistLoading: false,
    artistError: null,
};

const musicSlice = createSlice({
    name: "music",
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

                if (!action.meta.aborted) {
                    state.fetchError = action.error.message;
                }
            })

            // SEARCH
            .addCase(fetchSearchMusic.pending, (state) => {
                state.isSearchLoading = true;
                state.searchError = null;
            })

            .addCase(fetchSearchMusic.fulfilled, (state, action) => {
                state.isSearchLoading = false;
                state.searchResults = action.payload;
                state.searchError = null;
            })

            .addCase(fetchSearchMusic.rejected, (state, action) => {
                if (action.meta.aborted) return;

                state.isSearchLoading = false;
                state.searchError = action.error.message;
            })

            // ALBUM
            .addCase(fetchAlbumDetails.pending, (state) => {
                state.isAlbumLoading = true;
                state.albumError = null;

                state.albumDetails = {
                    album: null,
                    tracks: [],
                };
            })

            .addCase(fetchAlbumDetails.fulfilled, (state, action) => {
                state.isAlbumLoading = false;
                state.albumDetails = action.payload;
            })

            .addCase(fetchAlbumDetails.rejected, (state, action) => {
                if (action.meta.aborted) return;

                state.isAlbumLoading = false;
                state.albumError = action.error.message;
            })

            // ARTIST
            .addCase(fetchArtistDetails.pending, (state) => {
                state.isArtistLoading = true;
                state.artistError = null;

                state.artistDetails = {
                    artist: null,
                    tracks: [],
                };
            })

            .addCase(fetchArtistDetails.fulfilled, (state, action) => {
                state.isArtistLoading = false;
                state.artistDetails = action.payload;
            })

            .addCase(fetchArtistDetails.rejected, (state, action) => {
                if (action.meta.aborted) return;

                state.isArtistLoading = false;
                state.artistError = action.error.message;
            });
    }
});

export default musicSlice.reducer;