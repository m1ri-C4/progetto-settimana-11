import PlayerControls from "./PlayerControls";
import ProgressBar from "./ProgressBar";
import VolumeControl from "./VolumeControl";
import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { nextTrack, setIsPlaying } from "../../redux/slices/playerSlice";
import { addToHistory } from "../../redux/slices/historySlice";

function MusicPlayer() {

    const dispatch = useDispatch();

    const { currentTrack, isPlaying, volume, isMuted, repeatMode } = useSelector(state => state.player);

    const audioRef = useRef(null);

    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        if (!audioRef.current) return;

        audioRef.current.src = currentTrack?.previewUrl || "";

        setCurrentTime(0);
        setDuration(0);

    }, [currentTrack]);

    useEffect(() => {
        if (!audioRef.current || !currentTrack?.previewUrl) return;

        if (isPlaying) {
            audioRef.current.play().catch((error) => {
                console.error("Errore durante la riproduzione:", error);
                dispatch(setIsPlaying(false));
            });
        } else {
            audioRef.current.pause();
        }
    }, [isPlaying, currentTrack]);

    useEffect(() => {
        if (!audioRef.current) return;

        audioRef.current.volume = volume;
        audioRef.current.muted = isMuted;

    }, [volume, isMuted]);


    const handleTimeUpdate = () => {
        if (!audioRef.current) return;
        setCurrentTime(audioRef.current.currentTime);
    };

    const handleLoadedMetadata = () => {
        if (!audioRef.current) return;
        setDuration(audioRef.current.duration);
    };

    const handleEnded = () => {
        if (!audioRef.current) return;

        if (repeatMode === "one") {
            audioRef.current.currentTime = 0;

            audioRef.current.play().catch((error) => {
                console.error("Errore durante la riproduzione:", error);
                dispatch(setIsPlaying(false));
            });
        } else {
            dispatch(nextTrack());
        }
    };

    const handleSeek = (time) => {
        if (!audioRef.current || !duration) return;

        audioRef.current.currentTime = time;
        setCurrentTime(time);
    };

    useEffect(() => {
        if (!audioRef.current || !currentTrack?.previewUrl) return;

        if (isPlaying) {
            audioRef.current.play()
                .then(() => {
                    dispatch(addToHistory(currentTrack));
                })
                .catch((error) => {
                    console.error(error);
                    dispatch(setIsPlaying(false));
                });
        } else {
            audioRef.current.pause();
        }

    }, [isPlaying, currentTrack, dispatch]);

    return (
        <footer className="player">

            <div className="player-track">

                <div className="player-cover">
                    <img src={currentTrack?.artworkUrl100} alt={currentTrack?.trackName} />
                </div>

                <div className="player-meta">
                    <p className="player-title">
                        {currentTrack?.trackName}
                    </p>

                    <p className="player-artist">
                        {currentTrack?.artistName}
                    </p>
                </div>

            </div>

            <div className="player-center">
                <PlayerControls />

                <ProgressBar
                    currentTime={currentTime}
                    duration={duration}
                    onSeek={handleSeek}
                />
            </div>

            <div className="player-right">
                <VolumeControl />
            </div>

            <audio
                ref={audioRef}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={handleEnded}
            />

        </footer>
    );
}

export default MusicPlayer;