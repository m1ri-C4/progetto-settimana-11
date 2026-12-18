import { NavLink } from "react-router";
import { FaHome, FaHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { playQueue } from "../../redux/slices/playerSlice";
import { removeFromFavorite } from "../../redux/slices/favoritesSlice";
import logo from "../../assets/spotify-logo.svg";
import SearchBar from "./SearchBar";

function Sidebar() {

    const dispatch = useDispatch();

    const favorites = useSelector((state) => state.favorites.content);

    const handlePlay = (index) => {dispatch(playQueue(favorites, index));};

    const handleRemove = (e, trackId) => {
        e.stopPropagation();
        dispatch(removeFromFavorite(trackId));
    };

    return (
        <aside className="sidebar">

            <div className="brand d-flex align-items-center gap-2 px-2 pb-4 fs-5 fw-bold">
                <div className="brand-mark">
                    <img src={logo} alt="Spotify" width={32} />
                </div>

                <span className="brand-text">Spotify</span>
            </div>

            <nav className="sidebar-nav d-flex flex-column gap-1 mb-4">

                <NavLink
                    to="/"
                    end
                    className="d-flex align-items-center fw-semibold"
                >
                    <span className="ico">
                        <FaHome />
                    </span>

                    <span>Home</span>
                </NavLink>

                <SearchBar />

            </nav>

            <p className="sidebar-section-title">
                I tuoi preferiti
            </p>

            <ul className="sidebar-list">

                {favorites.length === 0 && (
                    <li className="text-secondary small">
                        Non hai ancora brani preferiti
                    </li>
                )}

                {favorites.map((track, index) => (
                    <li
                        key={track.trackId}
                        className="d-flex align-items-center gap-2 py-2"
                        role="button"
                        onClick={() => handlePlay(index)}
                    >

                        <img
                            src={track.artworkUrl100}
                            alt={track.trackName}
                            width={40}
                            height={40}
                            className="rounded object-fit-cover flex-shrink-0"
                        />

                        <div className="flex-grow-1 overflow-hidden">

                            <p className="mb-0 small fw-semibold text-truncate">
                                {track.trackName}
                            </p>

                            <p className="mb-0 small text-secondary text-truncate">
                                {track.artistName}
                            </p>

                        </div>

                        <button
                            className="btn-ctrl is-fav"
                            aria-label="Rimuovi dai preferiti"
                            onClick={(e) => handleRemove(e, track.trackId)}
                        >
                            <FaHeart />
                        </button>

                    </li>
                ))}

            </ul>

        </aside>
    );
}

export default Sidebar;