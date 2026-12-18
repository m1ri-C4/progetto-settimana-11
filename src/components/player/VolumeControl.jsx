import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

function VolumeControl() {

    // TODO: recuperare volume e isMuted con useSelector

    // TODO: inizializzare useDispatch

    // TODO: creare una funzione per modificare il volume

    // TODO: creare una funzione per attivare/disattivare il muto

    return (
        <>

            <button className="btn-ctrl" aria-label="Volume">
                {/* TODO: alternare le icone in base a isMuted */}
                <FaVolumeUp />
            </button>

            <div className="volume-bar">

                <div className="volume-fill">
                    {/* TODO: larghezza dinamica del volume */}
                </div>

            </div>

        </>
    );
}

export default VolumeControl;