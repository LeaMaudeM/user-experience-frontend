import type { JSX } from "react";
import type { UserExperience } from "./UserExperience";
import "./DisplayUserExperience.css";

/**
 * @summary
 * Displays a single user experience or a fallback message if none is provided.
 *
 * @description
 * This component receives a {@link UserExperience} object and shows its
 * details in a structured format. If no user experience is provided,
 * a default message is displayed instead.
 *
 * It uses conditional rendering to decide what to show.
 *
 * @remarks
 * - Uses optional chaining to safely access nested fields.
 * - Assumes the UserExperience object follows the expected structure.
 * - If `userExperience` is undefined, only the fallback message is shown.
 *
 * @param {{
 *   userExperience: UserExperience | undefined;
 *   heading: string;
 * }} props
 * The component props.
 *
 * @param {UserExperience | undefined} props.userExperience
 * The user experience to display. If undefined, a fallback message is shown.
 *
 * @param {string} props.heading
 * A title shown above the user experience details when data exists.
 *
 * @returns {JSX.Element}
 * A container displaying either:
 * - The user experience details
 * - A fallback message if no data is available
 *
 * @throws {TypeError}
 * May occur if the provided userExperience does not match the expected structure.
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
