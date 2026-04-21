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
 * This component manages a list of {@link UserExperience} objects.
 * It includes a button that, when clicked, sends a request to the backend
 * to fetch all user experiences.
 *
 * The data is stored in state and passed to the
 * {@link ListUserExperiences} component for display.
 *
 * @remarks
 * - The list starts empty.
 * - Data is only fetched when the button is clicked.
 * - The component assumes the backend returns a valid array of UserExperience objects.
 * - No built-in error handling is included for failed requests.
 *
 * @returns {JSX.Element}
 * A container that includes:
 * - A list of user experiences
 * - A button to load all user experiences from the backend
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
