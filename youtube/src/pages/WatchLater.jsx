
import { useEffect, useState } from "react";
import VideoCard from "../components/VideoCard";
import "./WatchLater.css";

function WatchLater() {

    const [watchLaterVideos, setWatchLaterVideos] = useState([]);

    useEffect(() => {
        const savedVideos =
            JSON.parse(localStorage.getItem("watchLater")) || [];

        setWatchLaterVideos(savedVideos);
    }, []);

    const handleRemove = (id) => {

        const updatedVideos = watchLaterVideos.filter(
            (video) => video.id !== id
        );

        setWatchLaterVideos(updatedVideos);

        localStorage.setItem(
            "watchLater",
            JSON.stringify(updatedVideos)
        );
    };

    return (
        <div className="watch-later-page">

            <h1>Watch Later</h1>

            <p className="watch-count">
                {watchLaterVideos.length} saved videos
            </p>

            {watchLaterVideos.length === 0 ? (
                <p>No saved videos yet.</p>
            ) : (
                <div className="watch-later-grid">

                    {watchLaterVideos.map((video) => (
                        <div className="watch-later-card" key={video.id}>

                            <VideoCard video={video} />

                            <button
                                className="remove-watch-btn"
                                onClick={() => handleRemove(video.id)}
                            >
                                Remove
                            </button>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default WatchLater;
