import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { setVolume, toggleMute } from "../../redux/slices/playerSlice";

function VolumeControl() {

    const { volume, isMuted } = useSelector(state => state.player);

    const dispatch = useDispatch();

    const volumePercent = isMuted ? 0 : volume * 100;

    const handleVolumeClick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        if (!rect.width) return;

        const clickX = e.clientX - rect.left;
        const percent = Math.max(0, Math.min(1, clickX / rect.width));

        dispatch(setVolume(percent));
    };

    const handleMute = () => {
        if (isMuted || volume === 0) {
            dispatch(setVolume(0.5));
        } else {
            dispatch(toggleMute());
        }
    };

    return (
        <>

            <button
                className="btn-ctrl"
                aria-label="Volume"
                onClick={handleMute}
            >
                {isMuted || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
            </button>

            <div className="volume-bar" onClick={handleVolumeClick}>

                <div
                    className="volume-fill"
                    style={{ width: `${volumePercent}%` }}
                />

            </div>

        </>
    );
}

export default VolumeControl;