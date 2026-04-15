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
          <li className="all-ue" key={userExperience.user_ID}>
            User {userExperience.user_ID} is a {userExperience.description} with{" "}
            {userExperience.years_of_experience} years of experience. Their
            technical skills include{" "}
            {userExperience.experience_types?.technical_skills || "None"}, and
            their soft skills include{" "}
            {userExperience.experience_types?.soft_skills || "None"}. Awards:{" "}
            {userExperience.experience_types?.awards || "None"}. Hobbies:{" "}
            {userExperience.experience_types?.hobbies || "None"}.
          </li>
        ))}
      </ul>
    </>
  );
}
