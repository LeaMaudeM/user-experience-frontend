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
 * {@link DisplayUserExperience} component, which displays the updated result.
 *
 * The updated data is stored in local state and passed down to the display
 * component once the update operation is completed.
 *
 * @remarks
 * - The state is initially undefined until an update occurs.
 * - The form component is responsible for sending update data and triggering state changes.
 * - The display component must handle undefined values safely.
 * - This component follows React’s unidirectional data flow pattern.
 *
 * @returns {JSX.Element}
 * A fragment containing:
 * - A form for updating a user experience
 * - A display component showing the updated result
 *
 * @throws {TypeError}
 * May throw if the updated data does not conform to the {@link UserExperience} structure.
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
