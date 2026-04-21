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
 * Renders a navigation button that links to a route.
 *
 * @description
 * This component creates a styled button inside a React Router link.
 * It checks if the current URL matches the target route and changes the style
 * to show which page is active.
 *
 * @remarks
 * - Uses `useResolvedPath` to get the full path of the route.
 * - Uses `useMatch` to check if the route is currently active.
 * - Applies `activeButtonStyle` when active, otherwise `buttonStyle`.
 * - Requires React Router to work properly.
 *
 * @param {{
 *   to: string;
 *   label: string;
 * }} props
 * The component props.
 *
 * @param {string} props.to
 * The route path to navigate to when clicking the button.
 *
 * @param {string} props.label
 * The text shown inside the button.
 *
 * @returns {JSX.Element}
 * A navigation link with a styled button that routes to a page.
 *
 * @throws {Error}
 * May throw if the component is used outside of a React Router context.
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
