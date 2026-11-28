
import { useEffect, useState } from "react";
import { getShorts } from "../services/VideoApi";
import "./Shorts.css";

function Shorts() {
    const [shorts, setShorts] = useState([]);

    useEffect(() => {
        getShorts()
            .then((response) => {
                setShorts(response.data);
            })
            .catch((error) => {
                console.log("Shorts error:", error);
            });
    }, []);

    return (
        <div className="shorts-container">
            <h2>Shorts</h2>

            <div className="shorts-list">
                {shorts.length === 0 ? (
                    <p>No Shorts available</p>
                ) : (
                    shorts.map((short) => (
                        <div className="short-card" key={short.id}>
                            <iframe
                                src={short.video_url}
                                title={short.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Shorts;
