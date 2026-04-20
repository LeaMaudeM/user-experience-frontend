import type { JSX } from "react";
import type { UserExperience } from "./UserExperience";
import "./ListUserExperiences.css";

/**
 * @summary
 * Renders a list of user experiences.
 *
 * @description
 * This component receives an array of {@link UserExperience} objects and
 * displays each one as a formatted list item. Each entry summarizes the
 * user's description, years of experience, and associated experience types
 * such as technical skills, soft skills, awards, and hobbies.
 *
 * The component uses the `map` function to iterate over the array and
 * dynamically generate list elements.
 *
 * @remarks
 * - Each list item uses `user_ID` as a unique key.
 * - Optional chaining is used to safely access nested properties.
 * - Default values ("None") are displayed when optional fields are missing.
 * - If the array is empty, only the header will be displayed.
 *
 * @param {{
 *   userExperiences: UserExperience[];
 * }} props
 * The component props.
 *
 * @param {UserExperience[]} props.userExperiences
 * An array of user experience objects to be displayed.
 *
 * @returns {JSX.Element}
 * A fragment containing a heading and a list of formatted user experiences.
 *
 * @throws {TypeError}
 * May throw if the provided array contains improperly structured
 * {@link UserExperience} objects.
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
