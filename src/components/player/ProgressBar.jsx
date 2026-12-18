function ProgressBar({ currentTime, duration, onSeek }) {

    const formatTime = (time) => {
        if (!Number.isFinite(time)) return "0:00";

        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);

        return `${minutes}:${String(seconds).padStart(2, "0")}`;
    };

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

    const handleClick = (e) => {
        if (!duration) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const percent = Math.max(0, Math.min(1, clickX / rect.width));
        
        const newTime = percent * duration;
        onSeek(newTime);
    };

    return (
        <div className="player-progress">

            <span>{formatTime(currentTime)}</span>

            <div className="progress-bar" onClick={handleClick}>

                <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}>
                </div>

            </div>

            <span>{formatTime(duration)}</span>

        </div>
    );
}

export default ProgressBar;