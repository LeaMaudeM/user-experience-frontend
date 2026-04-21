import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";
import "./DeleteUserExperienceForm.css";
import { useNavigate } from "react-router-dom";

/**
 * @summary
 * Renders a form used to delete a user experience.
 *
 * @description
 * This component takes a user ID input and sends a DELETE request
 * to the backend to remove the matching user experience.
 *
 * If the request is successful, the backend response message is
 * passed to the parent component using the provided setter function.
 *
 * @remarks
 * - The user ID field is required.
 * - The form prevents the default browser submit behavior.
 * - A success message is stored in parent state after deletion.
 * - Errors are logged if the backend request fails.
 *
 * @param {{
 *   setDeleted: (val: string) => void;
 * }} props
 * The component props.
 *
 * @param {(val: string) => void} props.setDeleted
 * Function used to send the backend response message to the parent component.
 *
 * @returns {JSX.Element}
 * A form with an input field and a delete button.
 */
export function DeleteUserExperienceForm({
  setDeleted,
}: {
  setDeleted: (val: string) => void;
}): JSX.Element {
  const navigate = useNavigate();
  const idRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const id = idRef.current?.value;
    const response = await fetch(
      `http://localhost:1339/userExperiences/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
      },
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Backend error:", errorText);
      return;
    }

    if (!response.ok) {
      const error = await response.json();
      if (response.status === 400) {
        navigate("/usererror", {
          state: { errorMessage: error.errorMessage },
        });
      } else if (response.status === 500) {
        navigate("/systemerror", {
          state: { errorMessage: "Something went wrong with the system." },
        });
      }
      return;
    }

    const result = await response.text();
    setDeleted(result);

    const result = await response.text();
    if (response.status === 400) {
      navigate("/usererror", {
        state: { errorMessage: "Something went wrong with the user request." },
      });
    } else if (response.status === 500) {
      navigate("/systemerror", {
        state: { errorMessage: "Something went wrong with the system." },
      });
    } else {
      setDeleted(result);
    }
  };

  return (
    <form className="delete-form" onSubmit={handleSubmit}>
      <label className="label" htmlFor="name">
        User ID:
      </label>
      <input
        className="input"
        type="text"
        placeholder="UserID..."
        ref={idRef}
        required
      />

      <button className="delete-btn" type="submit">
        {" "}
        Delete User Experience
      </button>
    </form>
  );
}
