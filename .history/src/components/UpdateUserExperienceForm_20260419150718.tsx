import { useState } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";
import "./UpdateUserExperienceForm.css";

export function UpdateUserExperienceForm({
  setUpdated,
}: {
  setUpdated: (val: UserExperience) => void;
}): JSX.Element {
  const [oldID, setOldID] = useState("");
  const [newID, setNewID] = useState("");

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const response = await fetch(
      `http://localhost:1339/userExperiences/${oldID}`,
      {
        method: "PUT",
        body: JSON.stringify({
          new_id: Number(newID),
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
      <label className="label" htmlFor="oldID">
        Current ID:
      </label>
      <input
        className="input"
        type="text"
        placeholder="Current ID..."
        onChange={(e) => setOldID(e.target.value)}
      />

      <label className="label" htmlFor="newID">
        New ID:
      </label>
      <input
        className="input"
        type="text"
        placeholder="New ID..."
        onChange={(e) => setNewID(e.target.value)}
      />
      <button className="update-btn" type="submit">
        Update User Experience ID
      </button>
    </form>
  );
}
