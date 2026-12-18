import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Spinner, Alert } from "react-bootstrap";
import { FaPlay } from "react-icons/fa";
import { fetchAlbumDetails } from "../data/api";
import { playQueue } from "../redux/slices/playerSlice";
import TrackList from "../components/music/TrackList";

function Album() {

    const { albumId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { albumDetails, isAlbumLoading, albumError } =
        useSelector((state) => state.music);

    const { album, tracks } = albumDetails;

    useEffect(() => {
        const promise = dispatch(fetchAlbumDetails(albumId));

        return () => promise.abort();
    }, [albumId, dispatch]);

    // Riproduzione dell'intero album
    const handlePlay = () => {
        if (tracks.length > 0) {
            dispatch(playQueue(tracks, 0));
        }
    };

    // Calcolo della durata complessiva
    const totalDuration = tracks.reduce(
        (total, track) => total + (track.trackTimeMillis || 0),
        0
    );

    const totalMinutes = Math.floor(totalDuration / 60000);

    if (isAlbumLoading) {
        return <Spinner animation="border" />;
    }

    if (albumError) {
        return <Alert variant="danger">{albumError}</Alert>;
    }

    if (!album || String(album.collectionId) !== albumId) {
        return null;
    }

    return (
        <section className="album-page">

            <div className="album-hero">

                <div className="album-cover">
                    <img
                        src={album.artworkUrl100?.replace("100x100", "600x600")}
                        alt={album.collectionName}
                        className="w-100 h-100 object-fit-cover"
                    />
                </div>

                <div className="hero-meta">

                    <p className="hero-kicker">ALBUM</p>

                    <h1 className="hero-title">
                        {album.collectionName}
                    </h1>

                    <p className="hero-sub">

                        <span
                            role="button"
                            className="fw-bold"
                            onClick={() => navigate(`/artist/${album.artistId}`)}
                        >
                            {album.artistName}
                        </span>

                        {" • "}
                        {album.releaseDate?.slice(0, 4)}
                        {" • "}
                        {tracks.length} brani
                        {" • "}
                        {totalMinutes} min

                    </p>

                </div>

            </div>

            <div className="hero-actions">
                <button
                    className="btn-play-big"
                    onClick={handlePlay}
                    aria-label="Riproduci album"
                >
                    <FaPlay />
                </button>
            </div>

            <TrackList tracks={tracks} />

        </section>
    );
}

export default Album;