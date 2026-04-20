import { useState } from "react";
import type { JSX } from "react";
import { DeleteUserExperienceForm } from "./DeleteUserExperienceForm";
import { DisplayUserExperience } from "./DisplayUserExperience";

export function DeleteUserExperience(): JSX.Element {
  const [deleted, setDeleted] = useState<string>();

  return (
    <>
      <DeleteUserExperienceForm setDeleted={setDeleted} />
      <DisplayUserExperience heading="The user experience was successfully deleted from the database!" />
    </>
  );
}
