import type { JSX } from "react";
import { Link } from "react-router-dom";
import { NavButton } from "./NavButton";

function Header(): JSX.Element {
  return (
    <div>
      <div>
        <NavButton to="/" label="Visit Home" />
        <NavButton to="/add" label="Add a New User Experience" />
        <NavButton to="/all" label="Get All User Experiences" />
        <NavButton to="/single" label="Get a Single User Experience"/>Get a Single User Experience</NavButton>
        <NavButton to="/update">Update a User Experience</NavButton>
      </div>
    </div>
  );
}

export default Header;
