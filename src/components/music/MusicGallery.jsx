function MusicGallery({ title, search }) {

    // TODO: creare uno stato tracks

    // TODO: creare isLoading e fetchError

    // TODO: effettuare la fetch con useEffect

    // TODO: utilizzare search come termine di ricerca

    // TODO: ripetere la fetch quando search cambia

    return (
        <section className="row">

            <h2>{title}</h2>

            {/* TODO: Spinner */}

            {/* TODO: Alert */}

            <div className="grid">
                {/* TODO: map di tracks */}

                {/* TODO: passare ogni brano a TrackCard */}

                {/* TODO: passare anche la coda e l'indice */}
            </div>

        </section>
    );
}

export default MusicGallery;