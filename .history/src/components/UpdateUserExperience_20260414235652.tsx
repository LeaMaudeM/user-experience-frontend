import { DisplayUserExperience } from "./DisplayUserExperience";
import { UpdatePokemonForm } from "./UpdatePokemonForm";
import type { Pokemon } from "./Pokemon";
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
