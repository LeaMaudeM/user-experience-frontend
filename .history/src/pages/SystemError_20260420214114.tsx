import { Link } from "react-router-dom";

export function SystemError({ errorMessage }) {
  return (
    <div>
      <h1>Oops! A system error occurred.</h1>
      <p>{errorMessage}</p>
      <Link to="/">Home</Link>
    </div>
  );
}
