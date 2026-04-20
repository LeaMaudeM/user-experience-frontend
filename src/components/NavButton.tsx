import { NavLink, useResolvedPath, useMatch } from "react-router-dom";
import type { CSSProperties, JSX } from "react";

const buttonStyle: CSSProperties = {
  backgroundColor: "#fd4da4",
  border: "none",
  color: "black",
  padding: "15px 32px",
  textAlign: "center",
  textDecoration: "none",
  display: "inline-block",
  fontSize: "14px",
};

const activeButtonStyle: CSSProperties = {
  backgroundColor: "#EA9AB2",
  border: "none",
  color: "white",
  padding: "15px 32px",
  textAlign: "center",
  textDecoration: "none",
  display: "inline-block",
  fontSize: "14px",
};

/**
 * @summary
 * Renders a navigation button that links to a specific route.
 *
 * @description
 * This component creates a styled button wrapped inside a navigation link.
 * It uses routing utilities to determine whether the current URL matches
 * the target path and conditionally applies styling to indicate the active route.
 *
 * The button visually changes when the route matches the current location.
 *
 * @remarks
 * - Uses `useResolvedPath` to resolve the target route.
 * - Uses `useMatch` to check if the current route matches the target path.
 * - Applies `activeButtonStyle` when the route is active, otherwise `buttonStyle`.
 * - Relies on React Router for navigation behavior.
 *
 * @param {{
 *   to: string;
 *   label: string;
 * }} props
 * The component props.
 *
 * @param {string} props.to
 * The target route path to navigate to when the button is clicked.
 *
 * @param {string} props.label
 * The text displayed inside the button.
 *
 * @returns {JSX.Element}
 * A navigation link containing a styled button that routes to the specified path.
 *
 * @throws {Error}
 * May throw if routing context is not available (e.g., component not used within a router).
 */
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
