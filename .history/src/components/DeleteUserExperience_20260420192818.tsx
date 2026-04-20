import { useState } from "react";
import type { JSX } from "react";
import { DeleteUserExperienceForm } from "./DeleteUserExperienceForm";
import { DisplayUserExperience } from "./DisplayUserExperience";
import type { UserExperience } from "./UserExperience";

export function DeleteUserExperience(): JSX.Element {
  const [deleted, setDeleted] = useState<UserExperience>();

  return (
    <>
      <DeleteUserExperienceForm setDeleted={setDeleted} />
      <DisplayUserExperience
        userExperience={deleted}
        heading="The deleted user experience was defined as followed: "
      />
    </>
  );
}
