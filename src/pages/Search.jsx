import { useSearchParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { Spinner, Alert } from "react-bootstrap";
import { fetchSearchMusic } from "../data/api";
import TrackCard from "../components/music/TrackCard";
import AlbumCard from "../components/music/AlbumCard";
import ArtistCard from "../components/music/ArtistCard";

function Search() {

    const [searchParams] = useSearchParams();
    const query = searchParams.get("q");

    const dispatch = useDispatch();

    const { searchResults, isSearchLoading, searchError } = useSelector((state) => state.music);

    const { tracks, albums, artists } = searchResults;

    useEffect(() => {
        if (!query) return;

        const promise = dispatch(fetchSearchMusic(query));

        return () => promise.abort();
    }, [query, dispatch]);

    const noResults =
        tracks.length === 0 &&
        albums.length === 0 &&
        artists.length === 0;

    return (
        <section className="search">
            <h1>Risultati per "{query}"</h1>

            {isSearchLoading && <Spinner animation="border" role="status" />}

            {searchError && <Alert variant="danger">{searchError}</Alert>}

            {query && !isSearchLoading && !searchError && noResults && (
                <div className="text-center py-5">
                    <h3>Nessun risultato trovato per "{query}"</h3>

                    <p className="text-secondary">
                        Prova a cercare un altro brano, album o artista.
                    </p>
                </div>
            )}

            <section className="row">
                <h2>Brani</h2>
                <div className="grid">
                    {tracks?.map((track, index) => (
                        <TrackCard
                            key={track.trackId}
                            track={track}
                            tracks={tracks}
                            index={index}
                        />
                    ))}
                </div>
            </section>

            <section className="row">
                <h2>Album</h2>
                <div className="grid">
                    {albums?.map((album) => (
                        <AlbumCard key={album.collectionId} album={album} />
                    ))}
                </div>
            </section>

            <section className="row">
                <h2>Artisti</h2>
                <div className="grid">
                    {artists?.map((artist) => (
                        <ArtistCard key={artist.artistId} artist={artist} />
                    ))}
                </div>
            </section>
        </section>
    );
}

export default Search;
