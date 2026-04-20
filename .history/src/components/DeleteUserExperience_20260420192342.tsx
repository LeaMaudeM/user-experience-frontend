import { useState } from "react";
import type { JSX } from "react";
import { AddUserExperienceForm } from "./AddUserExperienceForm";
import { DisplayUserExperience } from "./DisplayUserExperience";
import type { UserExperience } from "./UserExperience";

export function DeleteUserExperience(): JSX.Element {
  const [deleted, setDeleted] = useState<UserExperience>();

  return (
    <>
      <AddUserExperienceForm setAdded={setDeleted} />
      <DisplayUserExperience
        userExperience={deleted}
        heading="The deleted user experience is defined as followed: "
      />
    </>
  );
}
