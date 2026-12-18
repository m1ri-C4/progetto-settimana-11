import { FaPlay, FaPause, FaStepBackward, FaStepForward, FaRandom, FaRedo } from "react-icons/fa";
import { togglePlay, nextTrack, previousTrack, changeShuffle, toggleRepeat } from "../../redux/slices/playerSlice";
import { useDispatch, useSelector } from "react-redux";

function PlayerControls() {

    const { isPlaying, shuffleEnabled, repeatMode } = useSelector(state => state.player);

    const dispatch = useDispatch();

    // TODO: collegare ogni pulsante alla rispettiva action

    return (
        <div className="player-controls">

            <button
                className={`btn-ctrl ${shuffleEnabled ? "active" : ""}`}
                aria-label="Riproduzione casuale"
                onClick={() => dispatch(changeShuffle())}
            >
                <FaRandom />
            </button>

            <button
                className="btn-ctrl"
                aria-label="Precedente"
                onClick={() => dispatch(previousTrack())}
            >
                <FaStepBackward />
            </button>

            <button
                className="btn-play"
                aria-label={isPlaying ? "Pausa" : "Play"}
                onClick={() => dispatch(togglePlay())}
            >
                {isPlaying ? <FaPause /> : <FaPlay />}
            </button>

            <button
                className="btn-ctrl"
                aria-label="Successivo"
                onClick={() => dispatch(nextTrack())}
            >
                <FaStepForward />
            </button>

            <button
                className={`btn-ctrl 
                    ${repeatMode === "all" ? "active" :
                     repeatMode === "one" ? "repeat-one" : ""}`}
                aria-label="Ripeti"
                onClick={() => dispatch(toggleRepeat())}
            >
                <FaRedo />
            </button>

        </div>
    );
}

export default PlayerControls;