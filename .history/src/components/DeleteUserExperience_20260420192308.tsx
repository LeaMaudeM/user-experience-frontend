import { useState } from "react";
import type { JSX } from "react";
import { AddUserExperienceForm } from "./AddUserExperienceForm";
import { DisplayUserExperience } from "./DisplayUserExperience";
import type { UserExperience } from "./UserExperience";

/**
 * @summary
 * Acts as a container component that manages the creation and display
 * of a user experience.
 *
 * @description
 * This component maintains the state of a {@link UserExperience} object
 * created through user input. It connects two child components:
 * - {@link AddUserExperienceForm}, which collects and submits user data
 * - {@link DisplayUserExperience}, which renders the resulting data
 *
 * The component follows React’s unidirectional data flow:
 * data is updated via a state setter function and passed down as props.
 *
 * @remarks
 * - The state is initially undefined until a user experience is created.
 * - The form component updates the state using the provided setter function.
 * - The display component must handle undefined values safely.
 *
 * @returns {JSX.Element}
 * A React fragment containing the form and display components.
 *
 * @throws {TypeError}
 * May propagate errors if invalid or improperly structured
 * {@link UserExperience} data is provided by child components.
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
