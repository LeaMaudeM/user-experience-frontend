import type { JSX } from "react";
import type { UserExperiences } from "./DisplayUserExperience";

export function ListUserExperiences({
  userExperiences,
}: {
  userExperiences: UserExperiences[];
}): JSX.Element {
  return (
    <>
      <h2></h2>
      <h2>List of User Experiences:</h2>
      <div>
        {userExperiences.map((userExperience) => (
          <div key={pokemon._id}>
            {pokemon.name} is from the type {pokemon.type}.
          </div>
        ))}
      </div>
      <h2></h2>
    </>
  );
}
