import {
    FaPlay,
    FaPause,
    FaStepBackward,
    FaStepForward,
    FaRandom,
    FaRedo
} from "react-icons/fa";

function PlayerControls() {

    // TODO: recuperare isPlaying da Redux

    // TODO: recuperare shuffleEnabled e repeatMode

    // TODO: inizializzare useDispatch

    // TODO: collegare ogni pulsante alla rispettiva action

    return (
        <div className="player-controls">

            <button className="btn-ctrl" aria-label="Shuffle">
                <FaRandom />
            </button>

            <button className="btn-ctrl" aria-label="Precedente">
                <FaStepBackward />
            </button>

            <button className="btn-play" aria-label="Play o pausa">
                {/* TODO: alternare FaPlay e FaPause */}
                <FaPlay />
            </button>

            <button className="btn-ctrl" aria-label="Successivo">
                <FaStepForward />
            </button>

            <button className="btn-ctrl" aria-label="Ripeti">
                <FaRedo />
            </button>

        </div>
    );
}

export default PlayerControls;