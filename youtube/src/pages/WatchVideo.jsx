
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOneVideo } from "../services/VideoApi";

function WatchVideo() {
    const { id } = useParams();

    const [video, setVideo] = useState(null);
    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        getOneVideo(id)
            .then((response) => {
                const currentVideo = response.data;

                setVideo(currentVideo);

                // Like status
                const likedVideos =
                    JSON.parse(localStorage.getItem("likedVideos")) || [];

                setLiked(
                    likedVideos.some(
                        (item) => item.id === currentVideo.id
                    )
                );

                // Watch Later status
                const watchLater =
                    JSON.parse(localStorage.getItem("watchLater")) || [];

                setSaved(
                    watchLater.some(
                        (item) => item.id === currentVideo.id
                    )
                );

                // Watch History
                const history =
                    JSON.parse(localStorage.getItem("watchHistory")) || [];

                const updatedHistory = [
                    currentVideo,
                    ...history.filter(
                        (item) => item.id !== currentVideo.id
                    )
                ];

                localStorage.setItem(
                    "watchHistory",
                    JSON.stringify(updatedHistory)
                );
            })
            .catch((error) => {
                console.log(error);
            });
    }, [id]);

    const handleLike = () => {
        const likedVideos =
            JSON.parse(localStorage.getItem("likedVideos")) || [];

        let updatedLikedVideos;

        if (liked) {
            updatedLikedVideos = likedVideos.filter(
                (item) => item.id !== video.id
            );
        } else {
            updatedLikedVideos = [...likedVideos, video];
        }

        localStorage.setItem(
            "likedVideos",
            JSON.stringify(updatedLikedVideos)
        );

        setLiked(!liked);
    };

    const handleWatchLater = () => {
        const watchLater =
            JSON.parse(localStorage.getItem("watchLater")) || [];

        let updatedWatchLater;

        if (saved) {
            updatedWatchLater = watchLater.filter(
                (item) => item.id !== video.id
            );
        } else {
            updatedWatchLater = [...watchLater, video];
        }

        localStorage.setItem(
            "watchLater",
            JSON.stringify(updatedWatchLater)
        );

        setSaved(!saved);
    };

    if (!video) {
        return <h2>Loading...</h2>;
    }

    return (
        <div className="watch-video">

            <iframe
    width="100%"
    height="500"
    src={video.video_url}
    title={video.title}
    referrerPolicy="strict-origin-when-cross-origin"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
/>

            <h2>{video.title}</h2>

            <div className="video-actions">
                <button onClick={handleLike}>
                    {liked ? "👍 Liked" : "👍 Like"}
                </button>

                <button onClick={handleWatchLater}>
                    {saved ? "✓ Saved" : "🕒 Watch Later"}
                </button>
            </div>

            <p>{video.channel_name}</p>
            <p>{video.views} views</p>
            <p>{video.description}</p>

        </div>
    );
}

export default WatchVideo;
