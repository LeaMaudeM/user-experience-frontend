import type { JSX } from "react";
import "./Home.css";
import { useSearchParams, useLocation } from "react-router-dom";
import Alert from "react-bootstrap/Alert";

function Home(): JSX.Element {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state } = useLocation();

  return (
    <>
      {state && state.errorMessage && (
        <Alert variant="danger">{state.errorMessage}</Alert>
      )}
      <h2 className="welcome-home">
        Welcome to the Active Portfolio website{" "}
        {searchParams.get("name") || "Guest"}!
      </h2>
    </>
  );
}

export default Home;
