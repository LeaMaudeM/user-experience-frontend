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
          <div key={userExperience.ID}>
            {userExperience.name} is from the type {userExperience.type}.
          </div>
        ))}
      </div>
      <h2></h2>
    </>
  );
}
