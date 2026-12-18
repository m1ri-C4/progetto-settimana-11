import { useEffect } from "react";
import { useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Spinner, Alert } from "react-bootstrap";
import { FaPlay, FaUser } from "react-icons/fa";
import { fetchArtistDetails } from "../data/api";
import { playQueue } from "../redux/slices/playerSlice";
import TrackList from "../components/music/TrackList";

function Artist() {

    const { artistId } = useParams();
    const dispatch = useDispatch();

    const { artistDetails, isArtistLoading, artistError } =
        useSelector((state) => state.music);

    const { artist, tracks } = artistDetails;

    useEffect(() => {
        const promise = dispatch(fetchArtistDetails(artistId));

        return () => promise.abort();
    }, [artistId, dispatch]);

    // Copertina del primo brano disponibile
    const artistImage = tracks[0]?.artworkUrl100;

    // Riproduzione dei brani dell'artista
    const handlePlay = () => {
        if (tracks.length > 0) {
            dispatch(playQueue(tracks, 0));
        }
    };

    if (isArtistLoading) {
        return <Spinner animation="border" />;
    }

    if (artistError) {
        return <Alert variant="danger">{artistError}</Alert>;
    }

    if (!artist || String(artist.artistId) !== artistId) {
        return null;
    }

    return (
        <section className="artist-page">

            <div className="artist-hero">

                <div className="album-cover round d-flex justify-content-center align-items-center overflow-hidden">

                    {artistImage ? (
                        <img
                            src={artistImage}
                            alt={artist.artistName}
                            className="w-100 h-100 object-fit-cover"
                        />
                    ) : (
                        <FaUser size={80} className="text-secondary" />
                    )}

                </div>

                <div className="hero-meta">

                    <p className="hero-kicker">ARTISTA</p>

                    <h1 className="hero-title">
                        {artist.artistName}
                    </h1>

                    <p className="hero-sub">
                        {artist.primaryGenreName || "Artista"}
                    </p>

                </div>

            </div>

            <div className="hero-actions">
                <button
                    className="btn-play-big"
                    onClick={handlePlay}
                    aria-label="Riproduci artista"
                >
                    <FaPlay />
                </button>
            </div>

            <h2 className="mb-3">Popolari</h2>

            <TrackList tracks={tracks} />

        </section>
    );
}

export default Artist;