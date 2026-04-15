import type { JSX } from "react";
import { Link } from "react-router-dom";

function Header(): JSX.Element {
  return (
    <div>
      <div>
        <Link to="/">Visit Home</Link>
        <Link to="/about/:employee" label="About Us" />
        <Link to="/contact" label="Contact Us" />
      </div>
    </div>
  );
}

export default Header;
