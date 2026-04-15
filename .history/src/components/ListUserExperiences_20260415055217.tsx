import type { JSX } from "react";
import type { UserExperience } from "./UserExperience";
import "./ListUserExperiences.css";

export function ListUserExperiences({
  userExperiences,
}: {
  userExperiences: UserExperience[];
}): JSX.Element {
  return (
    <>
      <h2 className="header">List of User Experiences:</h2>
      <ul>
        {userExperiences.map((userExperience) => (
          <li key={userExperience.user_ID}>
            {userExperience.user_ID}
            {userExperience.description}
            Years of Experience: {userExperience.years_of_experience}
            Technical Skills:{" "}
            {userExperience.experience_types?.technical_skills}
            Soft Skills: {userExperience.experience_types?.soft_skills}
            Awards: {userExperience.experience_types?.awards}
            Hobbies: {userExperience.experience_types?.hobbies}
          </li>
        ))}
      </ul>
    </>
  );
}
