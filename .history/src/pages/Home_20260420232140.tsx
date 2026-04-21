import type { JSX } from "react";
import "./Home.css";
import { useSearchParams, useLocation } from "react-router-dom";

function Home(): JSX.Element {
  return (
    <h2 className="welcome-home">Welcome to the Active Portfolio website!</h2>
  );
}

export default Home;
