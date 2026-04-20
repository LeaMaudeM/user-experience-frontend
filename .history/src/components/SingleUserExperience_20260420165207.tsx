import { useState, type JSX } from "react";
import { DisplayUserExperience } from "./DisplayUserExperience";
import type { UserExperience } from "./UserExperience";
import "./SingleUserExperience.css";

/**
 * @summary
 * Retrieves and displays a single user experience from the backend.
 *
 * @description
 * This component allows the user to fetch a specific {@link UserExperience}
 * from the backend API using a predefined ID. When the user clicks the button,
 * a GET request is sent, and the retrieved data is stored in component state.
 *
 * The fetched user experience is then passed to the
 * {@link DisplayUserExperience} component for rendering.
 *
 * @remarks
 * - The user experience is initially undefined until fetched.
 * - Data retrieval is triggered manually via a button click.
 * - The component assumes the backend returns a valid UserExperience object.
 * - The ID is currently hardcoded in the request URL.
 *
 * @returns {JSX.Element}
 * A container including:
 * - A heading indicating the requested user experience
 * - A button to fetch the data
 * - A display component showing the retrieved result
 *
 * @throws {Error}
 * May throw or propagate errors if the network request fails
 * or if the response cannot be parsed as JSON.
 */
export function SingleUserExperience(): JSX.Element {
  const [id, setId] = useState<number>(0);
  const [userExperience, setUserExperience] = useState<UserExperience>();

  const callGetUserExperience = async () => {
    const response = await fetch(
      `http://localhost:1339/userExperiences/${id}`,
      { method: "GET" },
    );
    const result = await response.json();
    setUserExperience(result);
  };

  return (
    <div>
      <label htmlFor="ID" className="label">
        User Experience ID:
      </label>
      <input
        type="number"
        id="ID"
        className="input"
        value={id}
        onChange={(e) => setId(Number(e.target.value))}
      />
      <h2 className="header">User Experience with ID {id}:</h2>
      <button className="read-one-btn" onClick={callGetUserExperience}>
        Get User Experience
      </button>

      <DisplayUserExperience
        userExperience={userExperience}
        heading="The retrieved user experience is :"
      />
    </div>
  );
}
