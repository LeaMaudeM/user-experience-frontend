import type { JSX } from "react";
import { Link } from "react-router-dom";

function Header(): JSX.Element {
  return (
    <div>
      <div>
        <Link to="/">Visit Home</Link>
        <Link to="/add">Visit Home</Link>
        <Link to="/all">Visit Home</Link>
        <Link to="/single">Visit Home</Link>
        <Link to="/update">Visit Home</Link>
      </div>
    </div>
  );
}

export default Header;
