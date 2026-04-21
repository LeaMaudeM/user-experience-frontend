import type { JSX } from "react";
import "./Footer.css";

/**
 * @summary
 * Renders the footer section of the application.
 *
 * @description
 * This component displays a footer with copyright information (NEVER changes).
 * It is meant to be placed at the bottom of the page.
 *
 * @remarks
 * - The content is static and does not use props or state.
 * - Styling is handled through the related CSS file.
 *
 * @returns {JSX.Element}
 * A footer element containing copyright information.
 */
function Footer(): JSX.Element {
  return (
    <footer className="footer">
      Copyright © 2026 Léa-Maude Montpetit. All rights reserved.
    </footer>
  );
}

export default Footer;
