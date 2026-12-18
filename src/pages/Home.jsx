import MusicGallery from "../components/music/MusicGallery";

function Home() {

    // TODO: recuperare i preferiti da Redux

    // TODO: recuperare la cronologia da Redux

    return (
        <section className="home">

            {/* TODO: galleria dei preferiti */}

            {/* TODO: galleria dei riprodotti di recente */}

            <MusicGallery title="Suggerimenti pop" search="pop" />

            <MusicGallery title="Suggerimenti rock" search="rock" />

            <MusicGallery title="Suggerimenti hits" search="hits pop" />

        </section>
    );
}

export default Home;