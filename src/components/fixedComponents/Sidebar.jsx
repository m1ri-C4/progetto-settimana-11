import { NavLink } from "react-router";
import { FaHome } from "react-icons/fa";
import logo from "../../assets/spotify-logo.svg";
import SearchBar from "./SearchBar";

function Sidebar() {
    // TODO: recuperare i preferiti con useSelector
    // TODO: utilizzare useDispatch per riprodurre un brano preferito al click

    return (
        <aside className="sidebar">

            <div className="brand d-flex align-items-center gap-2 px-2 pb-4 fs-5 fw-bold">
                <div className="brand-mark">
                    <img src={logo} alt="Spotify" width={32} />
                </div>
                <span className="brand-text">Spotify</span>
            </div>

            <nav className="sidebar-nav d-flex flex-column gap-1 mb-4">
                <NavLink to="/" end className="d-flex align-items-center fw-semibold">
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
                {/* TODO: controllare se ci sono preferiti */}

                {/* TODO: utilizzare map per visualizzarli */}

                {/* TODO: riprodurre il brano al click */}
            </ul>

        </aside>
    );
}

export default Sidebar;