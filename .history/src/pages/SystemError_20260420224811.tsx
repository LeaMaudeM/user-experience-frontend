import { Link } from "react-router-dom";

function SystemError({ errorMessage }: { errorMessage: string }) {
  return (
    <div>
      <h1>Oops! A system error occurred.</h1>
      <p>{errorMessage}</p>
      <Link to="/">Home</Link>
    </div>
  );
}

export default SystemError;
