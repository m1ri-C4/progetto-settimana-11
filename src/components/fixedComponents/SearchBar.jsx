import { Form } from "react-bootstrap";

function SearchBar() {

    // TODO: creare uno stato query con useState

    // TODO: inizializzare useNavigate

    // TODO: creare una funzione handleSubmit

    // TODO: impedire il refresh della pagina

    // TODO: navigare verso /search?q=valore

    // EXTRA: implementare il debounce di 400ms

    return (
        <Form>
            <Form.Control
                type="search"
                placeholder="Cerca..."
                className="search-input"
                // TODO: collegare value allo stato query
                // TODO: aggiornare query con onChange
            />
        </Form>
    );
}

export default SearchBar;