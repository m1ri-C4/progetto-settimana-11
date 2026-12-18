import { Form } from "react-bootstrap";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";

function SearchBar() {

    const [query, setQuery] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!query.trim()) return;

        navigate(`/search?q=${query.trim()}`);
    };

    const location = useLocation();

    useEffect(() => {
        if (location.pathname !== "/search") {
            setQuery("");
        }
    }, [location.pathname]);

    useEffect(() => {
        if (!query.trim()) return;

        const timer = setTimeout(() => {
            navigate(`/search?q=${query.trim()}`);
        }, 400);

        return () => clearTimeout(timer);
    }, [query, navigate]);

    return (
        <Form onSubmit={handleSubmit}>
            <Form.Control
                type="search"
                placeholder="Cerca..."
                className="search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </Form>
    );
}

export default SearchBar;