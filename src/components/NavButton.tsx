import { NavLink, useResolvedPath, useMatch } from "react-router-dom";
import type { CSSProperties, JSX } from "react";

const buttonStyle: CSSProperties = {
  backgroundColor: "darkgreen",
  border: "none",
  color: "white",
  padding: "15px 32px",
  textAlign: "center",
  textDecoration: "none",
  display: "inline-block",
  fontSize: "16px",
};
const activeButtonStyle: CSSProperties = {
  backgroundColor: "lightgreen",
  border: "none",
  color: "black",
  padding: "15px 32px",
  textAlign: "center",
  textDecoration: "none",
  display: "inline-block",
  fontSize: "16px",
};

export function NavButton(props: { to: string; label: string }): JSX.Element {
  const resolved = useResolvedPath(props.to);
  const match = useMatch({ path: resolved.pathname, end: true });

  return (
    <NavLink to={props.to}>
      <button style={match ? activeButtonStyle : buttonStyle}>
        <p>{props.label}</p>
      </button>
    </NavLink>
  );
}
