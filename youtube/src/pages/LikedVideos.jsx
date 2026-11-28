
import { useEffect, useState } from "react";
import VideoCard from "../components/VideoCard";
import "./LikedVideos.css";

function LikedVideos() {

    const [likedVideos, setLikedVideos] = useState([]);

    useEffect(() => {
        const savedLikedVideos =
            JSON.parse(localStorage.getItem("likedVideos")) || [];

        setLikedVideos(savedLikedVideos);
    }, []);

    const handleUnlike = (id) => {

        const updatedVideos = likedVideos.filter(
            (video) => video.id !== id
        );

        setLikedVideos(updatedVideos);

        localStorage.setItem(
            "likedVideos",
            JSON.stringify(updatedVideos)
        );
    };

    return (
        <div className="liked-videos-page">

            <h1>Liked Videos</h1>

            <p className="liked-count">
                {likedVideos.length} liked videos
            </p>

            {likedVideos.length === 0 ? (
                <p>No liked videos yet.</p>
            ) : (
                <div className="liked-videos-grid">

                    {likedVideos.map((video) => (
                        <div className="liked-video-card" key={video.id}>

                            <VideoCard video={video} />

                            <button
                                className="unlike-btn"
                                onClick={() => handleUnlike(video.id)}
                            >
                                ♥ Unlike
                            </button>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default LikedVideos;
