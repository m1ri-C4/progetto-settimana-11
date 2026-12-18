import MusicGallery from "../components/music/MusicGallery";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchHomeMusic } from "../data/api";
import { Spinner, Alert } from "react-bootstrap";

function Home() {

    const dispatch = useDispatch();
    const { results, isLoading, fetchError } = useSelector(state => state.music);

    useEffect(() => {
        dispatch(fetchHomeMusic());
    }, [dispatch]);

    // TODO: opzionale recuperare la cronologia da Redux

    if (isLoading) {
        return <Spinner animation="border" />;
    }

    if (fetchError) {
        return <Alert variant="danger">{fetchError}</Alert>;
    }

    return (
        <section className="home">

            <h1>Home</h1>

            {/* TODO: galleria dei preferiti */}

            {/* TODO: galleria dei riprodotti di recente */}

            <MusicGallery title="Pop" tracks={results.pop} />

            <MusicGallery title="Rock" tracks={results.rock} />

            <MusicGallery title="Hits" tracks={results.hits} />

        </section>
    );
}

export default Home;