import { Link, useLocation } from "react-router-dom";
import "./UserError.css";

function UserError() {
  const location = useLocation();
  const errorMessage = location.state?.errorMessage ?? "Unknown user error";

  return (
    <div>
      <h1
        className="console.error();
      "
      >
        Something went wrong.
      </h1>
      <p>{errorMessage}</p>
      <Link to="/">Home</Link>
    </div>
  );
}

export default UserError;
