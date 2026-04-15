import type { JSX } from "react";
import { NavButton } from "./NavButton";
import "./Header.module.css";

function Header(): JSX.Element {
  return (
    <div className="header">
      <div className="navigation-links">
        <NavButton to="/" label="Visit Home" />
        <NavButton to="/add" label="Add a UE" />
        <NavButton to="/all" label="Get All UEs" />
        <NavButton to="/single" label="Get a Single UE" />
        <NavButton to="/update" label="Update a UE" />
      </div>
    </div>
  );
}

export default Header;
