import { useState } from "react";
import type { JSX } from "react";
import { DisplayUserExperience } from "./DisplayUserExperience";
import { UpdateUserExperienceForm } from "./UpdateUserExperienceForm";
import type { UserExperience } from "./UserExperience";

/**
 * @summary
 * Handles updating and displaying a user experience.
 *
 * @description
 * This component manages the state of an updated {@link UserExperience}.
 * It connects the {@link UpdateUserExperienceForm} component, which handles
 * user input for updating an existing entry, with the
 * {@link DisplayUserExperience} component, which shows the updated result.
 *
 * The updated data is stored in state and passed to the display component
 * after the update is completed.
 *
 * @remarks
 * - The state starts as undefined until an update happens.
 * - The form component sends update data and updates the state.
 * - The display component must handle undefined values safely.
 * - This component follows React’s one-way data flow.
 *
 * @returns {JSX.Element}
 * A fragment containing:
 * - A form to update a user experience
 * - A display component showing the updated result
 *
 * @throws {TypeError}
 * May occur if the updated data does not match the expected
 * {@link UserExperience} structure.
 */
export function UpdateUserExperience(): JSX.Element {
  const [updated, setUpdated] = useState<UserExperience>();

  return (
    <>
      <UpdateUserExperienceForm setUpdated={setUpdated} />
      <DisplayUserExperience
        userExperience={updated}
        heading="The updated user experience is defined as followed: "
      />
    </>
  );
}
