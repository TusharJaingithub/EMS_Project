import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";
import { logoutUser } from "../services/authentication";
import { useContext } from "react";
import { myContext } from "../../../context/MyContext";

export default function Navbar() {
  const { user, setUser } = useContext(myContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      alert("User logged out successfully...");
      setUser(null);
      navigate("/login");
    } catch (err) {
      console.log(err);
      alert("Some internal Error happened please try again later");
    }
  };

  return (
    <nav className="ems-navbar">
      <div className="nav-left">
        <h2 className="logo-cont" onClick={() => navigate("/")}>
          EMS
        </h2>
      </div>

      <div className="nav-center">
        <ul className="link-list-cont">
          <li className="navabarBtn" onClick={() => navigate("/")}>
            Home
          </li>

          <li className="navabarBtn" onClick={() => navigate("/addEmp")}>
            Add Employee
          </li>

          <li className="navabarBtn" onClick={() => navigate("/about-us")}>
            About
          </li>
        </ul>
      </div>

      <div className="nav-right">
        <div className="dropdown">
          <img
            className="dropdown-toggle user-img"
            data-bs-toggle="dropdown"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJAVgEZdN3i24u5KqiegG9MCyzQPyAgKvmMw&s"
            alt="user-img"
          />

          <ul className="dropdown-menu dropdown-menu-end">
            {user ? (
              <>
                <li
                  className="dropdown-item"
                  onClick={handleLogout}
                  style={{ cursor: "pointer" }}
                >
                  Logout
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link className="dropdown-item" to="/login">
                    Login
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}