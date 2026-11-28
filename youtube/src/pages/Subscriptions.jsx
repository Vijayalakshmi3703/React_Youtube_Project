
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllVideos } from "../services/VideoApi";
import "./Subcription.css"

function Subscriptions() {

    const [videos, setVideos] = useState([]);
    const [subscribedChannels, setSubscribedChannels] = useState([]);

    useEffect(() => {
        getAllVideos()
            .then((response) => {
                setVideos(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

        const savedChannels =
            JSON.parse(localStorage.getItem("subscribedChannels")) || [];

        setSubscribedChannels(savedChannels);
    }, []);

    const channels = [
        ...new Set(videos.map((video) => video.channel_name))
    ];

    const handleSubscribe = (channel) => {

        let updatedChannels;

        if (subscribedChannels.includes(channel)) {
            updatedChannels = subscribedChannels.filter(
                (item) => item !== channel
            );
        } else {
            updatedChannels = [...subscribedChannels, channel];
        }

        setSubscribedChannels(updatedChannels);

        localStorage.setItem(
            "subscribedChannels",
            JSON.stringify(updatedChannels)
        );
    };

    const subscribedVideos = videos.filter((video) =>
        subscribedChannels.includes(video.channel_name)
    );

    return (
        <div className="subscriptions-page">

            <h1>Subscriptions</h1>

            <h2>Channels</h2>

            {channels.map((channel) => (
                <div key={channel} className="channel-item">

                    <h3>{channel}</h3>

                    <button onClick={() => handleSubscribe(channel)}>
                        {subscribedChannels.includes(channel)
                            ? "Subscribed ✓"
                            : "Subscribe"}
                    </button>

                </div>
            ))}

            <hr />

            <h2>Subscribed Videos</h2>

            {subscribedVideos.length === 0 ? (
                <p>No subscribed videos yet.</p>
            ) : (
                <div className="video-grid">

                    {subscribedVideos.map((video) => (
                        <div key={video.id} className="video-card">

                            <Link to={`/video/${video.id}`}>
                                <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                />

                                <h3>{video.title}</h3>
                            </Link>

                            <p>{video.channel_name}</p>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Subscriptions;
