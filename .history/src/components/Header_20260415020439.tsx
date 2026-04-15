import type { JSX } from "react";
import { Link } from "react-router-dom";
import { NavButton } from "./NavButton";

function Header(): JSX.Element {
  return (
    <div>
      <div>
        <NavLink to="/">Visit Home</NavLink>
        <NavLink to="/add">Add a New User Experience</NavLink>
        <NavLink to="/all">Get All User Experiences</NavLink>
        <NavLink to="/single">Get a Single User Experience</NavLink>
        <NavLink to="/update">Update a User Experience</NavLink>
      </div>
    </div>
  );
}

export default Header;
