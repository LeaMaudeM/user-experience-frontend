import { useState } from "react";
import type { JSX } from "react";
import { DisplayUserExperience } from "./DisplayUserExperience";
import { UpdateUserExperienceForm } from "./UpdateUserExperienceForm";
import type { UserExperience } from "./UserExperience";

export function UpdateUserExperience(): JSX.Element {
  const [updated, setUpdated] = useState<UserExperience>();

  return (
    <>
      <UpdateUserExperienceForm setUpdated={setUpdated} />
      <DisplayUserExperience
        userExperience={updated}
        heading="The updated user experience is defined as followed: "
      />
    </>
  );
}
