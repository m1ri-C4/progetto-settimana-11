import TrackCard from "./TrackCard";

function MusicGallery({ title, tracks = [] }) {

    return (
        <section className="row">

            <h2>{title}</h2>

            <div className="grid">

                {tracks.map((track, index) => (
                    <TrackCard
                        key={track.trackId}
                        track={track}
                        tracks={tracks}
                        index={index}
                    />
                ))}

            </div>

        </section>
    );
}

export default MusicGallery;