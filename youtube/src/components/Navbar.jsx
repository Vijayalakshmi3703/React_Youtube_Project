
import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser, loginUser } from "../services/VideoApi";
import "./Navbar.css";

function Navbar({ setSearchTerm }) {
    const [showNotifications, setShowNotifications] = useState(false);
    const [authType, setAuthType] = useState("");
    const [loggedIn, setLoggedIn] = useState(
        !!localStorage.getItem("access")
    );

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAuth = async (e) => {
        e.preventDefault();

        setMessage("");

        if (authType === "signup" && password !== confirmPassword) {
            setMessage("Passwords do not match");
            return;
        }

        setLoading(true);

        try {
            if (authType === "signup") {
                const response = await registerUser({
                    name,
                    email,
                    password
                });

                setMessage(response.data.message);

                setName("");
                setPassword("");
                setConfirmPassword("");

                // Registration success; switch to login
                setAuthType("login");

            } else {
                const response = await loginUser({
                    username: email,
                    password
                });

                localStorage.setItem("access", response.data.access);
                localStorage.setItem("refresh", response.data.refresh);

                setLoggedIn(true);
                setAuthType("");
                setEmail("");
                setPassword("");
                setMessage("");
            }

        } catch (error) {
            setMessage(
                error.response?.data?.error ||
                error.response?.data?.detail ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        setLoggedIn(false);
    };

    return (
        <nav className="navbar">

            <Link to="/" className="logo">
                ▶ YouTube
            </Link>

            <div className="search">
                <input
                    type="text"
                    placeholder="Search"
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button>🔍</button>
            </div>

            <div className="profile">

                <button
                    onClick={() => setShowNotifications(!showNotifications)}
                >
                    🔔
                </button>

                {showNotifications && (
                    <div className="notification-popup">
                        <h3>Notifications</h3>
                        <p>No new notifications</p>
                    </div>
                )}

                {loggedIn ? (
                    <button
                        className="auth-nav-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                ) : (
                    <>
                        <button
                            className="auth-nav-btn"
                            onClick={() => {
                                setAuthType("login");
                                setMessage("");
                                setShowNotifications(false);
                            }}
                        >
                            Login
                        </button>

                        <button
                            className="auth-nav-btn signup-btn"
                            onClick={() => {
                                setAuthType("signup");
                                setMessage("");
                                setShowNotifications(false);
                            }}
                        >
                            Sign Up
                        </button>
                    </>
                )}

            </div>

            {authType && (
                <div
                    className="auth-overlay"
                    onClick={() => {
                        setAuthType("");
                        setMessage("");
                    }}
                >
                    <div
                        className="auth-popup"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="auth-close"
                            onClick={() => {
                                setAuthType("");
                                setMessage("");
                            }}
                        >
                            ✕
                        </button>

                        <h2>
                            {authType === "login"
                                ? "Login"
                                : "Create Account"}
                        </h2>

                        <form onSubmit={handleAuth}>

                            {authType === "signup" && (
                                <input
                                    type="text"
                                    placeholder="Enter Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            )}

                            <input
                                type="email"
                                placeholder="Enter Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />

                            <input
                                type="password"
                                placeholder="Enter Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            {authType === "signup" && (
                                <input
                                    type="password"
                                    placeholder="Confirm Password"
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
                                    required
                                />
                            )}

                            <button type="submit" disabled={loading}>
                                {loading
                                    ? "Please wait..."
                                    : authType === "login"
                                        ? "Login"
                                        : "Sign Up"}
                            </button>

                        </form>

                        {message && <p>{message}</p>}

                        <p>
                            {authType === "login"
                                ? "Don't have an account?"
                                : "Already have an account?"}

                            <span
                                className="auth-switch"
                                onClick={() => {
                                    setAuthType(
                                        authType === "login"
                                            ? "signup"
                                            : "login"
                                    );
                                    setMessage("");
                                }}
                            >
                                {authType === "login"
                                    ? " Sign Up"
                                    : " Login"}
                            </span>
                        </p>

                    </div>
                </div>
            )}

        </nav>
    );
}

export default Navbar;
