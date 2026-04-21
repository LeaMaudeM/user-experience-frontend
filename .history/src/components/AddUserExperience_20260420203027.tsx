import { useState } from "react";
import type { JSX } from "react";
import { AddUserExperienceForm } from "./AddUserExperienceForm";
import { DisplayUserExperience } from "./DisplayUserExperience";
import type { UserExperience } from "./UserExperience";

/**
 * @summary
 * Acts as a container component that manages creating and displaying
 * a user experience.
 *
 * @description
 * This component stores a {@link UserExperience} object created from user input.
 * It connects two child components:
 * - {@link AddUserExperienceForm}, which collects user input and sends it up
 * - {@link DisplayUserExperience}, which shows the saved data
 *
 * The component follows React’s one-way data flow:
 * state is updated using a setter function and passed to child components as props.
 *
 * @remarks
 * - The state starts as undefined until a user experience is created.
 * - The form component updates the state using the setter function.
 * - The display component must handle undefined values safely.
 *
 * @returns {JSX.Element}
 * A React fragment containing the form and display components.
 */
export function AddUserExperience(): JSX.Element {
  const [added, setAdded] = useState<UserExperience>();

  return (
    <>
      <AddUserExperienceForm setAdded={setAdded} />
      <DisplayUserExperience
        userExperience={added}
        heading="The added user experience is defined as followed: "
      />
    </>
  );
}
