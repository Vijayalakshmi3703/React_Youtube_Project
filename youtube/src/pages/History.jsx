
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./History.css"

function History() {

    const [videos, setVideos] = useState([]);

    useEffect(() => {
        const history =
            JSON.parse(localStorage.getItem("watchHistory")) || [];

        setVideos(history);
    }, []);

    return (
        <div className="video-container">

            <h2>Watch History</h2>

            {videos.length === 0 ? (
                <p>No watch history found</p>
            ) : (
                <div className="video-grid">

                    {videos.map((video) => (
                        <Link
                            to={`/video/${video.id}`}
                            key={video.id}
                            className="video-card"
                        >
                            <img
                                src={video.thumbnail}
                                alt={video.title}
                                width="250"
                            />

                            <h3>{video.title}</h3>

                            <p>{video.channel_name}</p>
                        </Link>
                    ))}

                </div>
            )}

        </div>
    );
}

export default History;
