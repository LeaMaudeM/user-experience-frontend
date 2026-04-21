import { useState } from "react";
import type { JSX } from "react";
import { DeleteUserExperienceForm } from "./DeleteUserExperienceForm";
import "./DeleteUserExperienceForm.css";

export function DeleteUserExperience(): JSX.Element {
  const [deleted, setDeleted] = useState<string>();

  return (
    <div className="delete-user-experience">
      <DeleteUserExperienceForm setDeleted={setDeleted} />
      {deleted && <p className="message">{deleted}</p>}
    </div>
  );
}
