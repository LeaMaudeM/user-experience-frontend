import type { JSX } from "react";
import type { UserExperience } from "./UserExperience";
import "./DisplayUserExperience.css";

/**
 * @summary
 * Displays a single user experience or a fallback message if none is provided.
 *
 * @description
 * This component receives a {@link UserExperience} object and renders its
 * properties in a structured format. If no user experience is provided
 * (i.e., the value is undefined), a default message is displayed instead.
 *
 * The component uses conditional rendering to determine whether to show
 * the user experience details or the fallback message.
 *
 * @remarks
 * - The component safely accesses nested properties using optional chaining.
 * - It assumes the structure of UserExperience matches the expected schema.
 * - If `userExperience` is undefined, no detailed data is rendered.
 *
 * @param {{
 *   userExperience: UserExperience | undefined;
 *   heading: string;
 * }} props
 * The component props.
 *
 * @param {UserExperience | undefined} props.userExperience
 * The user experience object to display. If undefined, a fallback message is shown.
 *
 * @param {string} props.heading
 * A heading displayed above the user experience details when data is available.
 *
 * @returns {JSX.Element}
 * A container displaying either:
 * - The formatted user experience details
 * - A message indicating no data is available
 *
 * @throws {TypeError}
 * May throw if the provided userExperience object does not match
 * the expected structure.
 */
export function DisplayUserExperience(props: {
  userExperience: UserExperience | undefined;
  heading: string;
}): JSX.Element {
  return (
    <div className="result-add">
      {props.userExperience ? (
        <>
          <h3 className="display-h3">{props.heading}</h3>
          <h4 className="display-h4">ID: {props.userExperience.user_ID}</h4>
          <h4 className="display-h4">
            Description: {props.userExperience.description}
          </h4>
          <h4 className="display-h4">
            Years of Experience: {props.userExperience.years_of_experience}
          </h4>
          <h4 className="display-h4">
            Technical Skills:{" "}
            {props.userExperience.experience_types?.technical_skills}
          </h4>
          <h4 className="display-h4">
            Soft Skills: {props.userExperience.experience_types?.soft_skills}
          </h4>
          <h4 className="display-h4">
            Awards: {props.userExperience.experience_types?.awards}
          </h4>
          <h4 className="display-h4">
            Hobbies: {props.userExperience.experience_types?.hobbies}
          </h4>
        </>
      ) : (
        <h3 className="display-h3">No user experience to display (yet!)</h3>
      )}
    </div>
  );
}
