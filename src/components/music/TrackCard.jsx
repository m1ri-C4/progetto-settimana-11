import { FaPlay, FaHeart } from "react-icons/fa";

function TrackCard({ track, tracks, index }) {

    // TODO: inizializzare useDispatch

    // TODO: recuperare i preferiti con useSelector

    // TODO: verificare se il brano è già nei preferiti

    // TODO: creare handlePlay per riprodurre il brano

    // TODO: creare handleFavorite per aggiungere
    // oppure rimuovere il brano dai preferiti

    // TODO: gestire la navigazione verso album e artista

    return (
        <div className="card">

            <div className="card-image-wrap">
                {/* TODO: copertina del brano */}
            </div>

            <button className="card-play">
                <FaPlay />
            </button>

            <button className="card-fav">
                <FaHeart />
            </button>

            <p className="card-title text-truncate">
                {/* TODO: titolo del brano */}
            </p>

            <p className="card-sub text-truncate">
                {/* TODO: nome dell'artista */}
            </p>

        </div>
    );
}

export default TrackCard;