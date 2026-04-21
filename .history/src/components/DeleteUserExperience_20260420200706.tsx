import { useState } from "react";
import type { JSX } from "react";
import { DeleteUserExperienceForm } from "./DeleteUserExperienceForm";

export function DeleteUserExperience(): JSX.Element {
  const [setDeleted] = useState<string>();

  return (
    <>
      <DeleteUserExperienceForm setDeleted={setDeleted} />
    </>
  );
}
