import { useState } from "react";
import type { JSX } from "react";
import { DeleteUserExperienceForm } from "./DeleteUserExperienceForm";

export function DeleteUserExperience(): JSX.Element {
  const [deleted, setDeleted] = useState<string>();

  return (
    <>
      <DeleteUserExperienceForm setDeleted={setDeleted} />
      {deleted && <p className="message">{deleted}</p>}
    </>
  );
}
