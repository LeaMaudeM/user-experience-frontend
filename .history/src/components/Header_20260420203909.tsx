import type { JSX } from "react";
import { NavButton } from "./NavButton";
import "./Header.css";

/**
 * @summary
 * Renders the header section with navigation links for the application.
 *
 * @description
 * This component shows a set of navigation buttons that let users move
 * between different pages of the application, such as adding, viewing,
 * updating, or deleting user experiences.
 *
 * It uses the {@link NavButton} component for each navigation link.
 *
 * @remarks
 * - The component is static and does not use props or state.
 * - Navigation routes are hardcoded.
 * - Styling is handled through an external CSS file.
 *
 * @returns {JSX.Element}
 * A header container with navigation buttons for different routes.
 */
function Header(): JSX.Element {
  return (
    <div className="header">
      <div className="navigation-links">
        <NavButton to="/" label="Visit Home" />
        <NavButton to="/add" label="Add a UE" />
        <NavButton to="/all" label="Get All UEs" />
        <NavButton to="/single" label="Get a Single UE" />
        <NavButton to="/update" label="Update a UE" />
        <NavButton to="/delete" label="Delete a UE" />
      </div>
    </div>
  );
}

export default Header;
