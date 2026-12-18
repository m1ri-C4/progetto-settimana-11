import { useNavigate } from "react-router";

function AlbumCard({ album }) {

    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/album/${album.collectionId}`);
    };

    return (
        <div className="card" onClick={handleClick}>
            <div className="card-image-wrap">
                <img
                    src={album.artworkUrl100}
                    alt={album.collectionName}
                    className="card-image"
                />
            </div>

            <p className="card-title text-truncate">{album.collectionName}</p>

            <p className="card-sub text-truncate">{album.artistName}</p>
        </div>
    );
}
export default AlbumCard;