function ProgressBar({ currentTime, duration, onSeek }) {

    // TODO: calcolare la percentuale di avanzamento

    // TODO: formattare il tempo corrente

    // TODO: formattare la durata totale

    // TODO: gestire il click sulla progress bar

    // TODO: richiamare onSeek per modificare
    // la posizione di riproduzione dell'audio

    return (
        <div className="player-progress">

            <span>0:00</span>

            <div className="progress-bar">

                <div className="progress-fill">
                    {/* TODO: larghezza dinamica in percentuale */}
                </div>

            </div>

            <span>0:00</span>

        </div>
    );
}

export default ProgressBar;