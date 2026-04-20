import type { JSX } from "react";
import { NavButton } from "./NavButton";
import "./Header.css";

/**
 * @summary
 * Renders the header section with navigation links for the application.
 *
 * @description
 * This component displays a set of navigation buttons that allow users
 * to access different pages of the application, such as viewing, adding,
 * retrieving, or updating user experiences.
 *
 * Each navigation option is implemented using the {@link NavButton} component,
 * which handles routing to the specified path.
 *
 * @remarks
 * - The component is static and does not use props or state.
 * - Navigation paths are hardcoded.
 * - Styling is applied through an external CSS file.
 *
 * @returns {JSX.Element}
 * A header container with navigation buttons linking to different routes.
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
