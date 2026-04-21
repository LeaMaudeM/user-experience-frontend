import { Link, useLocation } from "react-router-dom";

export function UserError() {
  const { state } = useLocation();

  return (
    <div>
      <h1>Something went wrong.</h1>
      <p>{state.errorMessage}</p>
      <Link to="/">Home</Link>
    </div>
  );
}
