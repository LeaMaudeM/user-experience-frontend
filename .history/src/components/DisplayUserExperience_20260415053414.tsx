import type { JSX } from "react";
import type { UserExperience } from "./UserExperience";
import "./DisplayUserExperience.css";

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
