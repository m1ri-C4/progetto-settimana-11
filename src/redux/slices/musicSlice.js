import { createSlice } from "@reduxjs/toolkit";
import { fetchHomeMusic } from "../../data/api";

const initialState = {
    results: {
        pop: [],
        rock: [],
        hits: [],
    },
    isLoading: false,
    fetchError: null,
};

const musicSlice = createSlice({
    name: 'music',
    initialState,

    reducers: {}, 
    extraReducers: (builder) => { 
        builder 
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
            }); 
    } 
});

export default musicSlice.reducer;