import type { JSX } from "react";
import type { UserExperience } from "./UserExperience";
import "./ListUserExperiences.css";

/**
 * @summary
 * Renders a list of user experiences.
 *
 * @description
 * This component takes an array of {@link UserExperience} objects and displays
 * each one in a readable format. It shows the description, years of experience,
 * and optional details like technical skills, soft skills, awards, and hobbies.
 *
 * It uses the `map` function to create a list of items from the array.
 *
 * @remarks
 * - Each item uses `user_ID` as a unique key.
 * - Optional chaining is used to safely access nested properties.
 * - Missing optional fields are shown as "None".
 * - If the array is empty, only the title is displayed.
 *
 * @param {{
 *   userExperiences: UserExperience[];
 * }} props
 * The component props.
 *
 * @param {UserExperience[]} props.userExperiences
 * The list of user experiences to display.
 *
 * @returns {JSX.Element}
 * A fragment containing a title and a list of user experiences.
 *
 * @throws {TypeError}
 * May occur if items in the array do not match the expected
 * {@link UserExperience} structure.
 */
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
