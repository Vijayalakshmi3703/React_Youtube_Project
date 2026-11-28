
import { Link } from "react-router-dom";
import "./Auth.css";

function Login() {
    return (
        <div className="auth-container">

            <form className="auth-box">
                <h1>▶ YouTube</h1>
                <h2>Login</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    required
                />

                <button type="submit">Login</button>

                <p>
                    Don't have an account?
                    <Link to="/signup"> Sign Up</Link>
                </p>

                <Link to="/">Back to Home</Link>
            </form>

        </div>
    );
}

export default Login;
