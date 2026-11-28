import { Link } from "react-router-dom";
import "./Sidebar.css"

function Sidebar() {
    return (
        <aside className="sidebar">

            <Link to="/" className="sidebar-link">
                🏠 Home
            </Link>

            <Link to="/shorts" className="sidebar-link">
                🎬 Shorts
            </Link>

            <Link to="/subscriptions" className="sidebar-link">
                📺 Subscriptions
            </Link>

            <hr />

            <Link to="/history" className="sidebar-link">
                📜 History
            </Link>

            <Link to="/watch-later" className="sidebar-link">
                🕒 Watch Later
            </Link>

            <Link to="/liked-videos" className="sidebar-link">
                👍 Liked Videos
            </Link>

        </aside>
    );
}

export default Sidebar;