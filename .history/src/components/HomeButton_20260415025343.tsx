import type { JSX } from "react";
import { NavLink, useNavigate } from "react-router";

export function HomeButton(): JSX.Element {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/");
  };

  return (
    <NavLink to="/" onClick={handleClick}>
      Home
    </NavLink>
  );
}
