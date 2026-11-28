import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import WatchVideo from "./pages/WatchVideo";
import Shorts from "./pages/Shorts";
import Subscriptions from "./pages/Subscriptions";
import History from "./pages/History";
import WatchLater from "./pages/WatchLater";
import LikedVideos from "./pages/LikedVideos";

import "./App.css";

function App() {

    const [searchTerm, setSearchTerm] = useState("");

    return (
        <>
            <Navbar setSearchTerm={setSearchTerm} />

            <div className="app-container">
                <Sidebar />

                <main className="content">
                  <Routes>
                      <Route
                          path="/"
                          element={<Home searchTerm={searchTerm} />}
                      />

                      <Route
                          path="/video/:id"
                          element={<WatchVideo />}
                      />

                      <Route
                          path="/shorts"
                          element={<Shorts />}
                       />

                      <Route
                          path="/subscriptions"
                          element={<Subscriptions />}
                      />
                      <Route 
                          path="/history" 
                          element={<History />} 
                      />

                      <Route 
                          path="/watch-later" 
                          element={<WatchLater />} 
                      />

                      <Route 
                          path="/liked-videos" 
                          element={<LikedVideos />}
                      />

                  </Routes>
                </main>
            </div>
        </>
    );
}

export default App;