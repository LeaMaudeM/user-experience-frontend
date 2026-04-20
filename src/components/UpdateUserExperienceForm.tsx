import { useState } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";
import "./UpdateUserExperienceForm.css";

/**
 * @summary
 * Provides a form to update the ID of an existing user experience.
 *
 * @description
 * This component allows the user to update the identifier of an existing
 * {@link UserExperience} by sending a PUT request to the backend API.
 *
 * The form collects the current ID and the new ID, then submits the update
 * request. Once the backend responds, the updated user experience is passed
 * to the parent component via the `setUpdated` callback.
 *
 * The component uses local state to manage form input values.
 *
 * @remarks
 * - The current ID (`oldID`) determines which record will be updated.
 * - The new ID (`newID`) is sent in the request body as `new_id`.
 * - Input values are stored as strings and converted when needed.
 * - The component assumes the backend returns a valid UserExperience object.
 * - No explicit error handling is implemented for failed requests.
 *
 * @param {{
 *   setUpdated: (val: UserExperience) => void;
 * }} props
 * The component props.
 *
 * @param {(val: UserExperience) => void} props.setUpdated
 * Callback function used to update the parent component with the
 * modified UserExperience returned by the backend.
 *
 * @returns {JSX.Element}
 * A form element containing:
 * - Input for the current user experience ID
 * - Input for the new ID
 * - Submit button to trigger the update request
 *
 * @throws {Error}
 * May throw or propagate errors if the network request fails
 * or if the response cannot be parsed as JSON.
 */
export function UpdateUserExperienceForm({
  setUpdated,
}: {
  setUpdated: (val: UserExperience) => void;
}): JSX.Element {
  const [userId, setUserId] = useState("");
  const [newYOE, setNewYOE] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const response = await fetch(
      `http://localhost:1339/userExperiences/${userId}`,
      {
        method: "PUT",
        body: JSON.stringify({
          new_description: newDescription,
          new_yoe: Number(newYOE),
        }),
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
      },
    );
    const result = await response.json();
    setUpdated(result);
  };

  return (
    <form className="update-form" onSubmit={handleSubmit}>
      <label className="label">User Experience ID:</label>
      <input
        className="input"
        type="text"
        placeholder="User Experience ID..."
        onChange={(e) => setUserId(e.target.value)}
      />

      <label className="label">New Description:</label>
      <input
        className="input"
        type="text"
        placeholder="New Description..."
        onChange={(e) => setNewDescription(e.target.value)}
      />

      <label className="label">New Years Of Experience:</label>
      <input
        className="input"
        type="text"
        placeholder="New Year(s) Of Experience..."
        onChange={(e) => setNewYOE(e.target.value)}
      />
      <button className="update-btn" type="submit">
        Update User Experience
      </button>
    </form>
  );
}
