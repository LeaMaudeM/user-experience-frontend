import type { JSX } from "react";
import type { UserExperience } from "./UserExperience";

export function DisplayUserExperience(props: {
  userExperience: UserExperience | undefined;
  heading: string;
}): JSX.Element {
  return (
    <>
      {props.userExperience ? (
        <div className="result-add">
          <p className="display-h3">{props.heading}</p>
          <p className="display-h4">ID: {props.userExperience.user_ID}</p>
          <p className="display-h4">
            Description: {props.userExperience.description}
          </p>
          <p className="display-h4">
            Years of Experience: {props.userExperience.years_of_experience}
          </p>
          <p className="display-h4">
            Technical Skills:{" "}
            {props.userExperience.experience_types?.technical_skills}
          </p>
          <p className="display-h4">
            Soft Skills: {props.userExperience.experience_types?.soft_skills}
          </p>
          <p className="display-h4">
            Awards: {props.userExperience.experience_types?.awards}
          </p>
          <p className="display-h4">
            Hobbies: {props.userExperience.experience_types?.hobbies}
          </p>
        </div>
      ) : (
        <h3 className="display-h3">No user experience to display (yet!)</h3>
      )}
    </>
  );
}
