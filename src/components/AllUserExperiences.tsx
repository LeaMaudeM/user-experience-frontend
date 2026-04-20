import type { JSX } from "react";
import { useState } from "react";
import type { UserExperience } from "./UserExperience.tsx";
import { ListUserExperiences } from "./ListUserExperiences.tsx";
import "./AllUserExperiences.css";

/**
 * @summary
 * Displays and retrieves all user experiences from the backend.
 *
 * @description
 * This component manages a collection of {@link UserExperience} objects.
 * It provides a button that, when clicked, triggers a request to a backend API
 * to fetch all stored user experiences.
 *
 * The retrieved data is stored in component state and passed to the
 * {@link ListUserExperiences} component for rendering.
 *
 * @remarks
 * - Initially, the list of user experiences is empty.
 * - Data is fetched only when the user clicks the button.
 * - The component assumes the backend returns a valid array of UserExperience objects.
 * - No error handling is explicitly implemented for failed requests.
 *
 * @returns {JSX.Element}
 * A container including:
 * - A list displaying all user experiences
 * - A button to trigger data retrieval from the backend
 *
 * @throws {Error}
 * May throw or propagate errors if the network request fails
 * or if the response cannot be parsed as JSON.
 */
export function AllUserExperiences(): JSX.Element {
  const [userExperiences, setUserExperiences] = useState<UserExperience[]>([]);

  const callGetAllUserExperiences = async () => {
    const response = await fetch("http://localhost:1339/userExperiences/all", {
      method: "GET",
    });
    const result = await response.json();
    setUserExperiences(result);
  };

  return (
    <div>
      <ListUserExperiences userExperiences={userExperiences} />
      <button className="read-all-btn" onClick={callGetAllUserExperiences}>
        Get All User Experiences
      </button>
    </div>
  );
}
