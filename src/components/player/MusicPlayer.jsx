import PlayerControls from "./PlayerControls";
import ProgressBar from "./ProgressBar";
import VolumeControl from "./VolumeControl";

function MusicPlayer() {

    // TODO: recuperare currentTrack con useSelector

    // TODO: recuperare isPlaying e volume da Redux

    // TODO: creare un riferimento all'audio con useRef

    // TODO: creare uno stato per currentTime e duration

    // TODO: utilizzare useEffect quando cambia il brano

    // TODO: sincronizzare play e pausa con l'elemento audio

    // TODO: sincronizzare il volume

    // TODO: aggiornare la progress bar durante la riproduzione

    // TODO: gestire la fine del brano

    // TODO: aggiungere il brano alla cronologia

    return (
        <footer className="player">

            <div className="player-track">

                <div className="player-cover">
                    {/* TODO: copertina del brano corrente */}
                </div>

                <div className="player-meta">
                    <p className="player-title">
                        Seleziona un brano
                    </p>

                    <p className="player-artist">
                        —
                    </p>
                </div>

            </div>

            <div className="player-center">
                <PlayerControls />

                <ProgressBar />
            </div>

            <div className="player-right">
                <VolumeControl />
            </div>

            <audio
                // TODO: collegare ref
                // TODO: gestire onTimeUpdate
                // TODO: gestire onLoadedMetadata
                // TODO: gestire onEnded
            />

        </footer>
    );
}

export default MusicPlayer;