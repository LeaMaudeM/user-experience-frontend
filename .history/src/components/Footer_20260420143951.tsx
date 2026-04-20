import type { JSX } from "react";
import "./Footer.css";

/**
 * @summary
 * Renders the footer section of the application.
 *
 * @description
 * This component displays a static footer containing copyright
 * information for the application. It is intended to be placed
 * at the bottom of the page layout.
 *
 * @remarks
 * - The content is static and does not depend on props or state.
 * - Styling is applied via the associated CSS file.
 *
 * @returns {JSX.Element}
 * A footer element displaying copyright information.
 */
function Footer(): JSX.Element {
  return (
    <footer className="footer">
      Copyright © 2026 Léa-Maude Montpetit. All rights reserved.
    </footer>
  );
}

export default Footer;
