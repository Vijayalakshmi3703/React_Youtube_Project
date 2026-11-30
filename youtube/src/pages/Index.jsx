import { useEffect, useState } from "react";
import { getAllVideos } from "../services/VideoApi";
import VideoCard from "../components/VideoCard";
import "./index.css"

function Home({ searchTerm }) {

    const [videos, setVideos] = useState([]);

    useEffect(() => {
        getAllVideos()
            .then((response) => {
                setVideos(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);


    const filteredVideos = videos.filter((video) =>
        video.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );


    return (
        <div className="video-grid">

            {filteredVideos.map((video) => (
                <VideoCard
                    key={video.id}
                    video={video}
                />
            ))}

        </div>
    );
}

export default Home;