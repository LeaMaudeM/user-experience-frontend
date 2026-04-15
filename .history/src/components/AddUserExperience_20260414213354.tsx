import { AddUserExperienceForm } from "./AddUserExperienceForm";
import { DisplayUserExperience } from "./DisplayUserExperience";
import { useState } from "react";
import type { JSX } from "react";
import type { UserExperience } from "./UserExperience";

export function AddPokemon(): JSX.Element {
  const [added, setAdded] = useState<Pokemon>();

  return (
    <>
      <AddPokemonForm setAdded={setAdded} />
      <DisplayPokemon pokemon={added} />
    </>
  );
}
