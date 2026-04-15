import { DisplayUserExperience } from "./DisplayUserExperience";
import { UpdateUserExperienceForm } from "./UpdateUserExperienceForm";
import type { UserExperience } from "./UserExperience";
import { useState } from "react";
import type { JSX } from "react";

export function UpdatePokemon(): JSX.Element {
  const [updated, setUpdated] = useState<Pokemon>();

  return (
    <>
      <UpdatePokemonForm setUpdated={setUpdated} />
      <DisplayPokemon pokemon={updated} />
    </>
  );
}
