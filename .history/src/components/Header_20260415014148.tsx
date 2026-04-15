import type { JSX } from "react";
import { Link } from "react-router-dom";

function Header(): JSX.Element {
  return (
    <div>
      <div>
        <Link to="/" label="Home" />
        <Link to="/about/:employee" label="About Us" />
        <NavButton to="/contact" label="Contact Us" />
      </div>
    </div>
  );
}

export default Header;
