import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import { loginUser } from "../services/authentication";
import { myContext } from "../../../context/MyContext";

export default function Login() {
  const { setUser } = useContext(myContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(email, password);

      if (res) {
        setUser(res);
        navigate("/");
      } else {
        alert("Invalid Credentials");
      }
    } catch (err) {
      console.log(err);
      alert("Login Failed!");
    }
  };

  return (
    <div className="login">
      <div className="nav-header">
        <Link to="/">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJAVgEZdN3i24u5KqiegG9MCyzQPyAgKvmMw&s"
            className="header-logo"
            alt="logo"
          />
        </Link>
      </div>

      <div className="login-cont">
        <form className="login-form" id="loginForm" onSubmit={handleSubmit}>
          <h2 className="text-center fw-bold">Welcome to EMS</h2>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="submit-btn-cont d-flex flex-column justify-content-center align-items-center">
            <button type="submit" className="btn w-100">
              Login
            </button>

            <p className="register-cont1 mt-3">
              Don't have an account? <Link to="/register">Register</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}