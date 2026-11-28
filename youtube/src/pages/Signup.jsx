
import { Link } from "react-router-dom";
import "./Auth.css";

function Signup() {
    return (
        <div className="auth-container">

            <form className="auth-box">
                <h1>▶ YouTube</h1>
                <h2>Create Account</h2>

                <input
                    type="text"
                    placeholder="Enter Name"
                    required
                />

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

                <input
                    type="password"
                    placeholder="Confirm Password"
                    required
                />

                <button type="submit">Sign Up</button>

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

                <Link to="/">Back to Home</Link>
            </form>

        </div>
    );
}

export default Signup;
