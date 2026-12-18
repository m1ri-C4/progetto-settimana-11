import { useDispatch, useSelector } from "react-redux";
import { FaPlay, FaPause, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router";

import {
    playQueue,
    togglePlay,
} from "../../redux/slices/playerSlice";

import {
    addToFavorite,
    removeFromFavorite,
} from "../../redux/slices/favoritesSlice";

function TrackList({ tracks = [] }) {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { currentTrack, isPlaying } =
        useSelector((state) => state.player);

    const favorites =
        useSelector((state) => state.favorites.content);

    // Conversione della durata da millisecondi a minuti e secondi
    const formatDuration = (milliseconds) => {

        const totalSeconds = Math.floor((milliseconds || 0) / 1000);

        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        return `${minutes}:${String(seconds).padStart(2, "0")}`;
    };

    // Riproduzione o pausa del brano
    const handlePlay = (track, index) => {

        if (currentTrack?.trackId === track.trackId) {
            dispatch(togglePlay());
        } else {
            dispatch(playQueue(tracks, index));
        }
    };

    // Aggiunta o rimozione dai preferiti
    const handleFavorite = (track) => {

        const isFavorite = favorites.some(
            (music) => music.trackId === track.trackId
        );

        if (isFavorite) {
            dispatch(removeFromFavorite(track.trackId));
        } else {
            dispatch(addToFavorite(track));
        }
    };

    if (tracks.length === 0) {
        return <p className="text-secondary">Nessun brano disponibile</p>;
    }

    return (
        <div className="tracklist">

            <div className="d-flex align-items-center gap-3 px-3 py-2 border-bottom border-secondary text-secondary">

                <span style={{ width: "32px" }}>#</span>

                <span className="flex-grow-1">Titolo</span>

                <span>Durata</span>

                <span style={{ width: "32px" }}></span>

            </div>

            {tracks.map((track, index) => {

                const isCurrent =
                    currentTrack?.trackId === track.trackId;

                const isFavorite = favorites.some(
                    (music) => music.trackId === track.trackId
                );

                return (
                    <div
                        key={track.trackId}
                        className="track-row d-flex align-items-center gap-3 px-3 py-2"
                    >

                        <button
                            className="btn-ctrl"
                            style={{ width: "32px" }}
                            onClick={() => handlePlay(track, index)}
                            aria-label={isCurrent && isPlaying ? "Pausa" : "Riproduci"}
                        >
                            {isCurrent && isPlaying ? <FaPause /> : <FaPlay />}
                        </button>

                        <img
                            src={track.artworkUrl100}
                            alt={track.trackName}
                            width={45}
                            height={45}
                            className="rounded object-fit-cover"
                        />

                        <div
                            className="flex-grow-1 overflow-hidden"
                            role="button"
                            onClick={() => handlePlay(track, index)}
                        >

                            <p
                                className="mb-0 fw-semibold text-truncate"
                                style={{
                                    color: isCurrent
                                        ? "#1DB954"
                                        : undefined
                                }}
                            >
                                {track.trackName}
                            </p>

                            <p
                                className="mb-0 small text-secondary text-truncate"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(`/artist/${track.artistId}`);
                                }}
                            >
                                {track.artistName}
                            </p>

                        </div>

                        <span className="text-secondary small">
                            {formatDuration(track.trackTimeMillis)}
                        </span>

                        <button
                            className={`btn-ctrl ${isFavorite ? "is-fav" : ""}`}
                            onClick={() => handleFavorite(track)}
                            aria-label={
                                isFavorite
                                    ? "Rimuovi dai preferiti"
                                    : "Aggiungi ai preferiti"
                            }
                        >
                            <FaHeart />
                        </button>

                    </div>
                );
            })}

        </div>
    );
}

export default TrackList;