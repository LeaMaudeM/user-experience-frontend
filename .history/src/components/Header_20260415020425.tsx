import type { JSX } from "react";
import { Link } from "react-router-dom";
import { NavButton } from "./NavButton";

function Header(): JSX.Element {
  return (
    <div>
      <div>
        <Link to="/">Visit Home</Link>
        <Link to="/add">Add a New User Experience</Link>
        <Link to="/all">Get All User Experiences</Link>
        <Link to="/single">Get a Single User Experience</Link>
        <Link to="/update">Update a User Experience</Link>
      </div>
    </div>
  );
}

export default Header;
