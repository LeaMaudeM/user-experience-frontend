import { Link, NavLink, useLocation } from "react-router-dom";
import "./UserError.css";
import { NavButton } from "../components/NavButton";

function UserError() {
  const location = useLocation();
  const errorMessage = location.state?.errorMessage ?? "Unknown user error";

  return (
    <div>
      <h1 className="error">Something went wrong.</h1>
      <p>{errorMessage}</p>
      <NavLink to="/">
        <button className="home-btn">
          <p>Home</p>
        </button>
      </NavLink>
    </div>
  );
}

export default UserError;
