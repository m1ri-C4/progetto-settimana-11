import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    currentTrack: null,
    isPlaying: false,

    trackQueue: [],
    currentIndex: -1,

    volume: 1,
    isMuted: false,

    shuffleEnabled: false,
    shuffleOrder: [],
    shufflePosition: -1,

    repeatMode: "off",
};

const playerSlice = createSlice({
    name: "player",
    initialState,

    reducers: {

        // TODO: setCurrentTrack

        setQueue: (state, action) => {
            const { tracks, startIndex = 0 } = action.payload;

            state.trackQueue = tracks;
            state.currentIndex = startIndex;

            // TODO: gestire lo shuffle
        },
        // TODO: togglePlay

        // TODO: setIsPlaying

        // TODO: nextTrack

        // TODO: previousTrack

        // TODO: setVolume

        // TODO: toggleMute

    /*      toggleShuffle() {
    this.shuffleEnabled = !this.shuffleEnabled;

    if (this.shuffleEnabled) {
      this.createShuffleOrder();
    } else {
      this.shuffleOrder = [];
      this.shufflePosition = -1;
    }*/


        // TODO: toggleRepeat

    },
});

// TODO: esportare le actions create

export default playerSlice.reducer;