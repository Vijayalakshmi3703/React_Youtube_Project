import { Link } from "react-router-dom";
import "./VideoCard.css"

function VideoCard({ video }) {
    return (
        <Link
            to={`/video/${video.id}`}
            className="video-link"
        >
            <div className="video-card">

                <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="thumbnail"
                />

                <div className="video-info">
                    <h3>{video.title}</h3>
                    <p>{video.channel_name}</p>
                    <p>{video.views} views</p>
                </div>

            </div>
        </Link>
    );
}

export default VideoCard;