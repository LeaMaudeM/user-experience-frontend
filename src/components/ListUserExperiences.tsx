import type { JSX } from "react";
import type { UserExperience } from "./UserExperience";

export function ListUserExperiences({
  userExperiences,
}: {
  userExperiences: UserExperience[];
}): JSX.Element {
  return (
    <>
      <h2></h2>
      <h2>List of User Experiences:</h2>
      <div>
        {userExperiences.map((userExperience) => (
          <div key={userExperience.user_ID}>
            {userExperience.user_ID}
            {userExperience.description}
            Years of Experience: {userExperience.years_of_experience}
            Technical Skills:{" "}
            {userExperience.experience_types?.technical_skills}
            Soft Skills: {userExperience.experience_types?.soft_skills}
            Awards: {userExperience.experience_types?.awards}
            Hobbies: {userExperience.experience_types?.hobbies}
          </div>
        ))}
      </div>
      <h2></h2>
    </>
  );
}
