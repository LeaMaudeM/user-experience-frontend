import { useState } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";
import "./UpdateUserExperienceForm.css";
import { useNavigate } from "react-router-dom";

/**
 * @summary
 * Provides a form to update an existing user experience.
 *
 * @description
 * This component allows the user to update a {@link UserExperience} by sending
 * a PUT request to the backend.
 *
 * It collects the current user ID and the new values (description and years of experience),
 * then sends them to the backend. When the request succeeds, the updated object is passed
 * to the parent component using the `setUpdated` callback.
 *
 * @remarks
 * - The user ID identifies which record will be updated.
 * - The new values are sent in the request body.
 * - Input values are stored as strings and converted when needed.
 * - The component assumes the backend returns a valid UserExperience object.
 *
 * @param {{
 *   setUpdated: (val: UserExperience) => void;
 * }} props
 * The component props.
 *
 * @param {(val: UserExperience) => void} props.setUpdated
 * Function used to send the updated UserExperience to the parent component.
 *
 * @returns {JSX.Element}
 * A form containing:
 * - Input for user experience ID
 * - Input for new description
 * - Input for new years of experience
 * - Submit button to update the record
 */
export function UpdateUserExperienceForm({
  setUpdated,
}: {
  setUpdated: (val: UserExperience) => void;
}): JSX.Element {
  const navigate = useNavigate();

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
    const text = await response.text();
    const result = text ? JSON.parse(text) : {};
    if (response.status === 400) {
      navigate("/usererror", {
        state: {
          errorMessage: result?.errorMessage ?? "Unknown error",
        },
      });
    } else if (response.status === 500) {
      navigate("/systemerror", {
        state: { errorMessage: result.errorMessage },
      });
    } else {
      setUpdated(result);
    }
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
