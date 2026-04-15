import type { JSX } from "react";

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
