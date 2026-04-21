import { useState, type JSX } from "react";
import { DisplayUserExperience } from "./DisplayUserExperience";
import type { UserExperience } from "./UserExperience";
import "./SingleUserExperience.css";

/**
 * @summary
 * Retrieves and displays a single user experience from the backend.
 *
 * @description
 * This component lets the user enter an ID and fetch a specific
 * {@link UserExperience} from the backend API. When the button is clicked,
 * a GET request is sent and the result is stored in state.
 *
 * The data is then passed to the {@link DisplayUserExperience} component
 * for display.
 *
 * @remarks
 * - The user experience starts as undefined until fetched.
 * - Data is fetched manually using a button click.
 * - The component expects the backend to return a valid UserExperience object.
 * - The ID is entered by the user through an input field.
 *
 * @returns {JSX.Element}
 * A container that includes:
 * - An input field for the user experience ID
 * - A button to fetch the data
 * - A component that displays the result
 *
 * @throws {Error}
 * May throw or propagate errors if the network request fails
 * or if the response cannot be parsed as JSON.
 */
export function SingleUserExperience(): JSX.Element {
  const [id, setId] = useState<string>();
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
    <div className="find-one-div">
      <label htmlFor="ID" className="label">
        User Experience ID:
      </label>
      <input
        type="text"
        placeholder="User Experience ID..."
        id="ID"
        className="input"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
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
