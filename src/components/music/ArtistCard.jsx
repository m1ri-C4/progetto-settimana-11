function ArtistCard({ artist }) {

    // TODO: inizializzare useNavigate

    // TODO: navigare verso /artist/artistId al click

    // TODO: recuperare eventualmente la copertina
    // attraverso il primo brano dell'artista

    return (
        <div className="card">

            <div className="card-image-wrap round">
                {/* TODO: immagine dell'artista */}
            </div>

            <p className="card-title text-truncate">
                {/* TODO: nome dell'artista */}
            </p>

            <p className="card-sub">
                Artista
            </p>

        </div>
    );
}

export default ArtistCard;