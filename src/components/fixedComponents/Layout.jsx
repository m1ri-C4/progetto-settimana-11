import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import MusicPlayer from "../player/MusicPlayer";

function Layout() {
    return (
        <div className="app">
            <Sidebar />

            <main className="main">
                {/* Eventuale topbar con avanti, indietro e profilo */}

                {/* Outlet visualizza la pagina corrente */}
                <Outlet />
            </main>

            <MusicPlayer />
        </div>
    );
}

export default Layout;