import type { JSX } from "react";
import { Link } from "react-router-dom";

function Header(): JSX.Element {
  return (
    <div>
      <div>
        <NavButton to="/" label="Home" />
        <NavButton to="/about/:employee" label="About Us" />
        <NavButton to="/contact" label="Contact Us" />
      </div>
    </div>
  );
}

export default Header;
