import type { JSX } from "react";
import { NavLink, useNavigate } from "react-router";

export function HomeButton(): JSX.Element {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/");
  };

  return (
    <NavLink
      className="home"
      to="/"
      style={{
        backgroundColor: "lightblue",
        border: "none",
        color: "white",
        padding: "15px 32px",
        textAlign: "center",
        textDecoration: "none",
        display: "inline-block",
        fontSize: "16px",
      }}
      onClick={handleClick}
    >
      Home
    </NavLink>
  );
}
