import { Link, useLocation } from "react-router-dom";
import "./SystemError.css";

function SystemError() {
  const location = useLocation();
  const errorMessage = location.state?.errorMessage ?? "Unknown system error";

  return (
    <div className="error">
      <h1>Oops! A system error occurred.</h1>
      <p>{errorMessage}</p>
      <Link to="/">Home</Link>
    </div>
  );
}

export default SystemError;
