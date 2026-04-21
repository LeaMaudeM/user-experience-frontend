import { useState } from "react";
import type { JSX } from "react";
import { DeleteUserExperienceForm } from "./DeleteUserExperienceForm";
import "./DeleteUserExperienceForm.css";

/**
 * @summary
 * Container component used to delete a user experience.
 *
 * @description
 * This component manages the deletion state of a user experience.
 * It uses {@link DeleteUserExperienceForm} to handle user input and deletion requests.
 *
 * When a deletion is successful, a message is stored in state and displayed on the screen.
 *
 * @remarks
 * - The state starts as undefined until a deletion happens.
 * - The form component updates the state using the provided setter function.
 * - A message is shown only when a deletion is completed successfully.
 *
 * @returns {JSX.Element}
 * A fragment containing:
 * - The delete form
 * - A success message if a user experience was deleted
 */
export function DeleteUserExperience(): JSX.Element {
  const [deleted, setDeleted] = useState<string>();

  return (
    <>
      <DeleteUserExperienceForm setDeleted={setDeleted} />
      {deleted && <p>{deleted}</p>}
    </>
  );
}
