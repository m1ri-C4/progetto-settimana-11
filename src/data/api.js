import { createAsyncThunk } from "@reduxjs/toolkit";

export const API_BASE = "https://itunes.apple.com";
export const SEARCH_API = `${API_BASE}/search`;
export const LOOKUP_API = `${API_BASE}/lookup`;

// fetch riutilizzabile
export const fetchMusic = createAsyncThunk(
    "music/fetchMusic",
    async ({ url }, { signal }) => {

        const response = await fetch(url, { signal });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        return data.results;
    }
);

// cerca brani
export const searchTracks = (term, limit = 12) => {
    return `${SEARCH_API}?term=${encodeURIComponent(term)}&entity=song&limit=${limit}`;
};

// cerca album
export const searchAlbum = (term, limit = 8) => {
    return `${SEARCH_API}?term=${encodeURIComponent(term)}&entity=album&limit=${limit}`;
};

// cerca artisti
export const searchArtist = (term, limit = 8) => {
    return `${SEARCH_API}?term=${encodeURIComponent(term)}&entity=musicArtist&limit=${limit}`;
};

// recupera un album e i suoi brani tramite ID
export const getAlbum = (albumId) => {
    return `${LOOKUP_API}?id=${albumId}&entity=song`;
};

// recupera la copertina del primo brano dell'artista
export const getArtistCover = (artistId) => {
    return `${LOOKUP_API}?id=${artistId}&entity=song&limit=1`;
};

// recupera i brani per le gallerie della Home
export const fetchHomeMusic = createAsyncThunk(
    "music/fetchHomeMusic",
    async () => {

        const [popRes, rockRes, hitsRes] = await Promise.all([
            fetch(searchTracks("pop")),
            fetch(searchTracks("rock")),
            fetch(searchTracks("hits pop")),
        ]);

        if (!popRes.ok || !rockRes.ok || !hitsRes.ok) {
            throw new Error("Errore nel recupero dei brani");
        }

        const [popData, rockData, hitsData] = await Promise.all([
            popRes.json(),
            rockRes.json(),
            hitsRes.json(),
        ]);

        return {
            pop: popData.results,
            rock: rockData.results,
            hits: hitsData.results,
        };
    }
);

// recupera brani, album e artisti durante la ricerca
export const fetchSearchMusic = createAsyncThunk(
    "music/fetchSearchMusic",
    async (term, { signal }) => {

        const [tracksRes, albumsRes, artistsRes] = await Promise.all([
            fetch(searchTracks(term), { signal }),
            fetch(searchAlbum(term), { signal }),
            fetch(searchArtist(term), { signal }),
        ]);

        if (!tracksRes.ok || !albumsRes.ok || !artistsRes.ok) {
            throw new Error(
                "Errore durante il recupero dei risultati di ricerca"
            );
        }

        const [tracksData, albumsData, artistsData] = await Promise.all([
            tracksRes.json(),
            albumsRes.json(),
            artistsRes.json(),
        ]);

        return {
            tracks: tracksData.results,
            albums: albumsData.results,
            artists: artistsData.results,
        };
    }
);