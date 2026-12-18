import TrackList from "../components/music/TrackList";

function Artist() {

    // TODO: recuperare artistId con useParams

    // TODO: creare uno stato per i dettagli dell'artista

    // TODO: creare uno stato per i brani dell'artista

    // TODO: creare isLoading e fetchError

    // TODO: effettuare la fetch con useEffect

    // TODO: utilizzare l'endpoint lookup di iTunes

    // TODO: riprodurre i brani dell'artista con Redux

    return (
        <section className="artist-page">

            <div className="artist-hero">

                <div className="album-cover round">
                    {/* TODO: immagine dell'artista */}
                </div>

                <div className="hero-meta">
                    <p className="hero-kicker">ARTISTA</p>

                    <h1 className="hero-title">
                        {/* TODO: nome dell'artista */}
                    </h1>

                    <p className="hero-sub">
                        {/* TODO: genere musicale */}
                    </p>
                </div>

            </div>

            <div className="hero-actions">
                <button className="btn-play-big">
                    ▶
                </button>
            </div>

            <h2>Popolari</h2>

            {/* TODO: passare i brani come props */}
            <TrackList tracks={[]} />

        </section>
    );
}

export default Artist;