import { useState } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";

export function UpdateUserExperienceForm({
  setUpdated,
}: {
  setUpdated: (val: UserExperience) => void;
}): JSX.Element {
  const [oldName, setOldName] = useState<string | null>(null);
  const [oldType, setOldType] = useState<string | null>(null);
  const [newName, setNewName] = useState<string | null>(null);
  const [newType, setNewType] = useState<string | null>(null);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const response = await fetch("http://localhost:1339/pokemon/", {
      method: "PUT",
      body: JSON.stringify({
        oldName: oldName,
        newName: newName,
        oldType: oldType,
        newType: newType,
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

      <label htmlFor="oldType"> Current Type </label>
      <input
        type="text"
        placeholder="Current Type..."
        onChange={(e) => setOldType(e.target.value)}
      />

      <label htmlFor="newName"> New Name </label>
      <input
        type="text"
        placeholder="New Name..."
        onChange={(e) => setNewName(e.target.value)}
      />

      <label htmlFor="newType"> New Type </label>
      <input
        type="text"
        placeholder="New Type..."
        onChange={(e) => setNewType(e.target.value)}
      />
      <button type="submit"> Update Pokemon</button>
    </form>
  );
}
