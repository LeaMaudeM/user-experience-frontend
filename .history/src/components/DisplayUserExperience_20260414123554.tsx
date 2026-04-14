import { JSX } from "react";
import { UserExperience } from "./UserExperience";

export function DisplayUserExperience(props: {
  userExperience: UserExperience | undefined;
  heading: string;
}): JSX.Element {
  return (
    <>
      {props.userExperience ? (
        <></>
      ) : (
        <h3>No user experience to display (yet!) </h3>
      )}
    </>
  );
}
