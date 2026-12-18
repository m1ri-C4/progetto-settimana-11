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

// crea l'ordine casuale dei brani
const createShuffleOrder = (trackQueue, currentIndex) => {
    const shuffleOrder = [];
    let shufflePosition = -1;

    // aggiunge tutti gli indici tranne quello attuale
    for (let i = 0; i < trackQueue.length; i++) {
        if (i !== currentIndex) {
            shuffleOrder.push(i);
        }
    }

    // mescola casualmente gli indici
    for (let i = shuffleOrder.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        const temp = shuffleOrder[i];
        shuffleOrder[i] = shuffleOrder[randomIndex];
        shuffleOrder[randomIndex] = temp;
    }

    // mantiene il brano attuale come primo elemento
    if (currentIndex >= 0 && currentIndex < trackQueue.length) {
        shuffleOrder.unshift(currentIndex);
        shufflePosition = 0;
    }

    return { shuffleOrder, shufflePosition };
};

const playerSlice = createSlice({
    name: "player",
    initialState,

    reducers: {

        // brano corrente
        setCurrentTrack: (state, action) => {
            state.currentTrack = action.payload;

            state.currentIndex = state.trackQueue.findIndex(
                track => track.trackId === action.payload?.trackId
            );

            state.shufflePosition = state.shuffleOrder.indexOf(
                state.currentIndex
            );

            state.isPlaying = Boolean(action.payload);
        },

        // coda dei brani
        setQueue: (state, action) => {
            const {
                tracks,
                startIndex = 0,
                shuffleOrder = [],
                shufflePosition = -1
            } = action.payload;

            state.trackQueue = tracks;

            state.currentIndex = tracks[startIndex]
                ? startIndex
                : -1;

            state.currentTrack =
                tracks[state.currentIndex] || null;

            state.isPlaying = Boolean(state.currentTrack);

            if (state.shuffleEnabled) {
                state.shuffleOrder = shuffleOrder;
                state.shufflePosition = shufflePosition;
            } else {
                state.shuffleOrder = [];
                state.shufflePosition = -1;
            }
        },

        // alterna play e pausa
        togglePlay: (state) => {
            if (!state.currentTrack) return;

            state.isPlaying = !state.isPlaying;
        },

        // Imposta direttamente lo stato della riproduzione
        setIsPlaying: (state, action) => {
            state.isPlaying =
                Boolean(action.payload) && Boolean(state.currentTrack);
        },

        // brano successivo
        nextTrack: (state) => {
            if (state.trackQueue.length === 0) return;

            let nextIndex;

            if (state.shuffleEnabled) {

                let nextPosition = state.shufflePosition + 1;

                if (nextPosition >= state.shuffleOrder.length) {
                    if (state.repeatMode === "all") {
                        nextPosition = 0;
                    } else {
                        state.isPlaying = false;
                        return;
                    }
                }

                nextIndex = state.shuffleOrder[nextPosition];

                if (!state.trackQueue[nextIndex]) return;

                state.shufflePosition = nextPosition;

            } else {

                nextIndex = state.currentIndex + 1;

                if (nextIndex >= state.trackQueue.length) {
                    if (state.repeatMode === "all") {
                        nextIndex = 0;
                    } else {
                        state.isPlaying = false;
                        return;
                    }
                }
            }

            state.currentIndex = nextIndex;
            state.currentTrack = state.trackQueue[nextIndex];
            state.isPlaying = true;
        },

        // brano precedente
        previousTrack: (state) => {
            if (state.trackQueue.length === 0) return;

            let previousIndex;

            if (state.shuffleEnabled) {

                let previousPosition = state.shufflePosition - 1;

                if (previousPosition < 0) {
                    if (state.repeatMode === "all") {
                        previousPosition = state.shuffleOrder.length - 1;
                    } else {
                        return;
                    }
                }

                previousIndex = state.shuffleOrder[previousPosition];

                if (!state.trackQueue[previousIndex]) return;

                state.shufflePosition = previousPosition;

            } else {

                previousIndex = state.currentIndex - 1;

                if (previousIndex < 0) {
                    if (state.repeatMode === "all") {
                        previousIndex = state.trackQueue.length - 1;
                    } else {
                        return;
                    }
                }
            }

            state.currentIndex = previousIndex;
            state.currentTrack = state.trackQueue[previousIndex];
            state.isPlaying = true;
        },

        // modifica il volume
        setVolume: (state, action) => {
            const volume = Number(action.payload);

            if (!Number.isFinite(volume)) return;

            const clamped = Math.max(0, Math.min(1, volume));

            state.volume = clamped;
            state.isMuted = clamped === 0;
        },

        // attiva o disattiva il mute
        toggleMute: (state) => {
            state.isMuted = !state.isMuted;
        },

        // attiva o disattiva la riproduzione casuale
        toggleShuffle: (state, action) => {
            state.shuffleEnabled = !state.shuffleEnabled;

            if (state.shuffleEnabled) {
                state.shuffleOrder = action.payload.shuffleOrder;
                state.shufflePosition = action.payload.shufflePosition;
            } else {
                state.shuffleOrder = [];
                state.shufflePosition = -1;
            }
        },

        // cambia la modalità di ripetizione
        toggleRepeat: (state) => {
            if (state.repeatMode === "off") {
                state.repeatMode = "all";
            } else if (state.repeatMode === "all") {
                state.repeatMode = "one";
            } else {
                state.repeatMode = "off";
            }
        },
    }
});

export const {
    setCurrentTrack,
    setQueue,
    togglePlay,
    setIsPlaying,
    nextTrack,
    previousTrack,
    setVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat,
} = playerSlice.actions;


// prepara la nuova coda prima di aggiornare Redux
export const playQueue = (tracks, startIndex = 0) => {
    return (dispatch, getState) => {

        const { shuffleEnabled } = getState().player;

        const validIndex = tracks[startIndex]
            ? startIndex
            : -1;

        const shuffle = shuffleEnabled
            ? createShuffleOrder(tracks, validIndex)
            : { shuffleOrder: [], shufflePosition: -1 };

        dispatch(setQueue({
            tracks,
            startIndex: validIndex,
            ...shuffle
        }));
    };
};


// prepara lo shuffle prima di aggiornare Redux
export const changeShuffle = () => {
    return (dispatch, getState) => {

        const {
            shuffleEnabled,
            trackQueue,
            currentIndex
        } = getState().player;

        const shuffle = !shuffleEnabled
            ? createShuffleOrder(trackQueue, currentIndex)
            : { shuffleOrder: [], shufflePosition: -1 };

        dispatch(toggleShuffle(shuffle));
    };
};

export default playerSlice.reducer;