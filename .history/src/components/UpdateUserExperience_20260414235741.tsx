import { useState } from "react";
import type { JSX } from "react";
import { DisplayUserExperience } from "./DisplayUserExperience";
import { UpdateUserExperienceForm } from "./UpdateUserExperienceForm";
import type { UserExperience } from "./UserExperience";

export function UpdateUserExperience(): JSX.Element {
  const [updated, setUpdated] = useState<UserExperience>();

  return (
    <>
      <UpdatePokemonForm setUpdated={setUpdated} />
      <DisplayPokemon pokemon={updated} />
    </>
  );
}
