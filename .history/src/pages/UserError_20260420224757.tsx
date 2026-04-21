import { Link, useLocation } from "react-router-dom";

function UserError() {
  const { state } = useLocation();

  return (
    <div>
      <h1>Something went wrong.</h1>
      <p>{state.errorMessage}</p>
      <Link to="/">Home</Link>
    </div>
  );
}

export default UserError;
