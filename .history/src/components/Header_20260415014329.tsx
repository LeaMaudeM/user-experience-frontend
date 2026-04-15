import type { JSX } from "react";
import { Link } from "react-router-dom";

function Header(): JSX.Element {
  return (
    <div>
      <div>
        <Link to="/">Visit Home</Link>
        <Link to="/add">Visit Home</Link>
        <Link to="/all">Get All User Experiences</Link>
        <Link to="/single">Get a Single User Experience</Link>
        <Link to="/update">Update a User Experience</Link>
      </div>
    </div>
  );
}

export default Header;
