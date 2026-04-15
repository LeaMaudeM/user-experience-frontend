import { useState } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";

export function UpdateUserExperienceForm({
  setUpdated,
}: {
  setUpdated: (val: UserExperience) => void;
}): JSX.Element {
  const [oldID, setOldID] = useState<string | null>(null);
  const [newID, setNewID] = useState<string | null>(null);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const response = await fetch(
      `http://localhost:1339/userExperiences/${oldID}`,
      {
        method: "PUT",
        body: JSON.stringify({
          oldID: oldID,
          newID: newID,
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
    <form onSubmit={handleSubmit}>
      <label htmlFor="oldID">Current ID</label>
      <input
        type="text"
        placeholder="Current ID..."
        onChange={(e) => setOldID(e.target.value)}
      />

      <label htmlFor="newID">New ID</label>
      <input
        type="text"
        placeholder="New ID..."
        onChange={(e) => setNewID(e.target.value)}
      />
      <button type="submit">Update User Experience ID</button>
    </form>
  );
}
