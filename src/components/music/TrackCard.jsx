import { FaPlay, FaHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { playQueue } from "../../redux/slices/playerSlice";
import { useNavigate } from "react-router";
import { addToFavorite, removeFromFavorite } from "../../redux/slices/favoritesSlice";

function TrackCard({ track, tracks, index }) {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const favorites = useSelector(state => state.favorites.content);

    const isFavorite = favorites.some(music => music.trackId === track.trackId);

    const handlePlay = () => { dispatch(playQueue(tracks, index)); };

    const handleFavorite = (e) => {
        e.stopPropagation();

        if (isFavorite) {
            dispatch(removeFromFavorite(track.trackId));
        } else {
            dispatch(addToFavorite(track));
        }
    };

    const handleAlbum = (e) => {
        e.stopPropagation();
        navigate(`/album/${track.collectionId}`);
    };

    const handleArtist = (e) => {
        e.stopPropagation();
        navigate(`/artist/${track.artistId}`);
    };

    return (
        <div className="card" onClick={handlePlay}>

            <div className="card-image-wrap" onClick={handleAlbum}>
                <img src={track.artworkUrl100} alt={track.trackName} />
            </div>

            <button
                className="card-play"
                onClick={(e) => {
                    e.stopPropagation();
                    handlePlay();
                }}
            >
                <FaPlay />
            </button>

            <button
                className={`card-fav ${isFavorite ? "is-fav" : ""}`}
                onClick={handleFavorite}>
                <FaHeart />
            </button>

            <p className="card-title text-truncate">
                {track.trackName}
            </p>

            <p className="card-sub text-truncate" onClick={handleArtist}>
                {track.artistName}
            </p>

        </div>
    );
}

export default TrackCard;