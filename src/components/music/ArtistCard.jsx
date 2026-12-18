import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { getArtistCover } from "../../data/api";

function ArtistCard({ artist }) {

    const navigate = useNavigate();

    const [artistImage, setArtistImage] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        setArtistImage(null);

        const fetchCover = async () => {
            try {
                const response = await fetch(
                    getArtistCover(artist.artistId),
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                const data = await response.json();

                // recupera la copertina del primo brano
                const track = data.results[1];

                if (!controller.signal.aborted) {
                    setArtistImage(track?.artworkUrl100 || null);
                }

            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error(
                        "Errore nel recupero della copertina:",
                        error
                    );
                }
            }
        };

        fetchCover();

        return () => controller.abort();

    }, [artist.artistId]);

    const handleClick = () => {
        navigate(`/artist/${artist.artistId}`);
    };

    return (
        <div className="card" onClick={handleClick}>

            <div className="card-image-wrap round">
                    <img
                        src={artistImage}
                        alt={artist.artistName}
                    />
            </div>

            <p className="card-title text-truncate">
                {artist.artistName}
            </p>

            <p className="card-sub text-truncate">
                {artist.primaryGenreName || "Artista"}
            </p>

        </div>
    );
}

export default ArtistCard;