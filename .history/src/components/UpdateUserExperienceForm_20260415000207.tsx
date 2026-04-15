import { useState } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";

export function UpdateUserExperienceForm({
  setUpdated,
}: {
  setUpdated: (val: UserExperience) => void;
}): JSX.Element {
  const [oldID, setOldName] = useState<string | null>(null);
  const [newID, setNewID] = useState<string | null>(null);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const response = await fetch("http://localhost:1339/userExperiences/:id", {
      method: "PUT",
      body: JSON.stringify({
        oldID: oldID,
        newID: newID,
      }),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    });
    const result = await response.json();
    setUpdated(result);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="oldName"> Current Name </label>
      <input
        type="text"
        placeholder="CurrentName..."
        onChange={(e) => setOldName(e.target.value)}
      />

      <label htmlFor="newName"> New Name </label>
      <input
        type="text"
        placeholder="New Name..."
        onChange={(e) => setNewID(e.target.value)}
      />
      <button type="submit"> Update Pokemon</button>
    </form>
  );
}
