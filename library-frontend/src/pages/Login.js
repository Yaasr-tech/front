import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState(""); // username from backend
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://127.0.0.1:8000/library/login/", {
        username,
        password,
      });

      // Save token to localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("currentUser", username);

      // Redirect to Books page
      navigate("/books");
    } catch (err) {
      setError("Invalid credentials. Please check username and password.");
      console.error(err);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page-wrapper" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
        <div style={{ width: "100%", maxWidth: "400px", backgroundColor: "rgba(255,255,255,0.85)", padding: "20px", borderRadius: "10px" }}>
          <h3 className="text-center mb-3">Login</h3>
          {error && <p className="text-danger text-center">{error}</p>}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label>Username</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
              />
            </div>
            <div className="mb-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">Login</button>
            <div className="text-center mt-3">
              <p>Don't have an account? <a href="/register">Register here</a></p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
