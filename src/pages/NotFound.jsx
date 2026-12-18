import { useNavigate, useLocation } from "react-router";
import { FaHome, FaArrowLeft, FaMusic } from "react-icons/fa";

function NotFound() {

    const navigate = useNavigate();
    const location = useLocation();

    return (
        <section className="not-found d-flex flex-column align-items-center justify-content-center text-center py-5">

            <FaMusic size={65} className="mb-4 text-secondary" />

            <h1 className="display-1 fw-bold">404</h1>

            <h2>Ops! Hai perso il ritmo.</h2>

            <p className="text-secondary">
                La pagina che stai cercando non esiste.
            </p>

            <p className="text-secondary small">
                {location.pathname}
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">

                <button
                    className="btn btn-success rounded-pill px-4"
                    onClick={() => navigate("/")}
                >
                    <FaHome className="me-2" />
                    Torna alla Home
                </button>

                <button
                    className="btn btn-outline-light rounded-pill px-4"
                    onClick={() => navigate(-1)}
                >
                    <FaArrowLeft className="me-2" />
                    Indietro
                </button>

            </div>

        </section>
    );
}

export default NotFound;