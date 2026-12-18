import TrackList from "../components/music/TrackList";

function Album() {

    // TODO: recuperare albumId con useParams

    // TODO: creare uno stato per i dettagli dell'album

    // TODO: creare uno stato per la lista dei brani

    // TODO: creare isLoading e fetchError

    // TODO: effettuare la fetch con useEffect

    // TODO: utilizzare l'endpoint lookup di iTunes

    // TODO: inizializzare useDispatch

    // TODO: riprodurre l'intero album al click

    return (
        <section className="album-page">

            <div className="album-hero">

                <div className="album-cover">
                    {/* TODO: copertina dell'album */}
                </div>

                <div className="hero-meta">
                    <p className="hero-kicker">ALBUM</p>

                    <h1 className="hero-title">
                        {/* TODO: titolo dell'album */}
                    </h1>

                    <p className="hero-sub">
                        {/* TODO: artista, anno, numero di brani e durata */}
                    </p>
                </div>

            </div>

            <div className="hero-actions">
                <button className="btn-play-big">
                    ▶
                </button>
            </div>

            {/* TODO: passare i brani come props */}
            <TrackList tracks={[]} />

        </section>
    );
}

export default Album;