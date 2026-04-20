import { useState } from "react";
import type { JSX } from "react";
import { AddUserExperienceForm } from "./AddUserExperienceForm";
import { DisplayUserExperience } from "./DisplayUserExperience";
import type { UserExperience } from "./UserExperience";

export function DeleteUserExperience(): JSX.Element {
  const [added, setAdded] = useState<UserExperience>();

  return (
    <>
      <AddUserExperienceForm setAdded={setAdded} />
      <DisplayUserExperience
        userExperience={added}
        heading="The added user experience is defined as followed: "
      />
    </>
  );
}
