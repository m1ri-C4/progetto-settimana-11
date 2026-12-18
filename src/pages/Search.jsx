function Search() {

    // TODO: recuperare query dall'URL con useSearchParams

    // TODO: creare uno stato per i brani

    // TODO: creare uno stato per gli album

    // TODO: creare uno stato per gli artisti

    // TODO: creare isLoading e fetchError

    // TODO: utilizzare useEffect al cambiamento della query

    // TODO: effettuare le tre fetch con Promise.all

    // TODO: gestire eventuali errori

    return (
        <section className="search">

            <h1>Risultati della ricerca</h1>

            {/* TODO: visualizzare uno Spinner durante il caricamento */}

            {/* TODO: visualizzare un Alert in caso di errore */}

            <section className="row">
                <h2>Brani</h2>

                <div className="grid">
                    {/* TODO: map dei brani con TrackCard */}
                </div>
            </section>

            <section className="row">
                <h2>Album</h2>

                <div className="grid">
                    {/* TODO: map degli album con AlbumCard */}
                </div>
            </section>

            <section className="row">
                <h2>Artisti</h2>

                <div className="grid">
                    {/* TODO: map degli artisti con ArtistCard */}
                </div>
            </section>

        </section>
    );
}

export default Search;