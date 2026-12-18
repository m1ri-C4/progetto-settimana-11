import MusicGallery from "../components/music/MusicGallery";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchHomeMusic } from "../data/api";
import { Spinner, Alert } from "react-bootstrap";

function Home() {

    const dispatch = useDispatch();

    const { results, isLoading, fetchError } = useSelector((state) => state.music);

    const favorites = useSelector((state) => state.favorites.content);

    const history = useSelector((state) => state.history.content);

    useEffect(() => {
        dispatch(fetchHomeMusic());
    }, [dispatch]);

    return (
        <section className="home">

            <h1>Home</h1>

            {history.length > 0 && (
                <MusicGallery
                    title="Riprodotti di recente"
                    tracks={history}
                />
            )}

            {favorites.length > 0 && (
                <MusicGallery
                    title="I tuoi preferiti"
                    tracks={favorites}
                />
            )}

            {isLoading ? (
                <Spinner animation="border" />
            ) : fetchError ? (
                <Alert variant="danger">{fetchError}</Alert>
            ) : (
                <>
                    <MusicGallery title="Pop" tracks={results.pop} />

                    <MusicGallery title="Rock" tracks={results.rock} />

                    <MusicGallery title="Hits" tracks={results.hits} />
                </>
            )}

        </section>
    );
}

export default Home;