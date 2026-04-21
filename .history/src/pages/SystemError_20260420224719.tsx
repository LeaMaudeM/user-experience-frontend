import { Link, useLocation } from "react-router-dom";

function SystemError({ errorMessage }: { errorMessage: string }) {
  const location = useLocation();
  const errorMessage = location.state?.errorMessage ?? "Unknown user error";

  return (
    <div>
      <h1>Oops! A system error occurred.</h1>
      <p>{errorMessage}</p>
      <Link to="/">Home</Link>
    </div>
  );
}

export default SystemError;
