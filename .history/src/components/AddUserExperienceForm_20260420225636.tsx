import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";
import "./AddUserExperienceForm.css";
import { useNavigate } from "react-router";

/**
 * @summary
 * Renders a form used to create and submit a new UserExperience.
 *
 * @description
 * This component takes user input from form fields and sends it to a backend using a POST request.
 * If the request is successful, the new UserExperience object is sent to the parent component
 * using the provided setter function.
 *
 * @remarks
 * - Required fields must be filled before submitting.
 * - Optional fields default to "None" if left empty.
 * - The form stops the default browser submit action.
 * - Data is sent as JSON to the backend endpoint.
 * - It expects the backend to return a valid UserExperience object.
 *
 * @param {{
 *   setAdded: (val: UserExperience) => void;
 * }} props
 * The component props.
 *
 * @param {(val: UserExperience) => void} props.setAdded
 * Function used to update the parent component with the new UserExperience.
 *
 * @returns {JSX.Element}
 * A form with input fields and a submit button.
 *
 * @throws {TypeError}
 * May happen if input values cannot be converted properly (example: invalid number input).
 *
 * @throws {Error}
 * Logs an error if the backend response is not successful (response.ok is false).
 */
export function AddUserExperienceForm({
  setAdded,
}: {
  setAdded: (val: UserExperience) => void;
}): JSX.Element {
  const navigate = useNavigate();

  const idRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLInputElement>(null);
  const yearsOfExperienceRef = useRef<HTMLInputElement>(null);
  const technicalSkillsRef = useRef<HTMLInputElement>(null);
  const softSkillsRef = useRef<HTMLInputElement>(null);
  const awardsRef = useRef<HTMLInputElement>(null);
  const hobbiesRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const response = await fetch("http://localhost:1339/userExperiences", {
      method: "POST",
      body: JSON.stringify({
        id: Number(idRef.current?.value),
        description: descriptionRef.current?.value,
        yearsOfExperience: parseInt(yearsOfExperienceRef.current?.value || "0"),
        experiences: {
          technical_skills: technicalSkillsRef.current?.value || "None",
          soft_skills: softSkillsRef.current?.value || "None",
          awards: awardsRef.current?.value || "None",
          hobbies: hobbiesRef.current?.value || "None",
        },
      }),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    });

    // This --> LOOKED ONLINE!
    const text = await response.text();
    const result = text ? JSON.parse(text) : {}; // <-- safe parse

    if (response.status === 400) {
      navigate("/usererror", {
        state: { errorMessage: result?.errorMessage ?? "Unknown error" },
      });
    } else if (response.status === 500) {
      navigate("/systemerror", {
        state: { errorMessage: result?.errorMessage ?? "Unknown system error" },
      });
    } else {
      setAdded(result);
    }
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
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

      <label className="label" htmlFor="type">
        Description:
      </label>
      <input
        className="input"
        type="text"
        placeholder="Description..."
        ref={descriptionRef}
        required
      />

      <label className="label" htmlFor="type">
        Years of Experience:
      </label>
      <input
        className="input"
        type="text"
        placeholder="Years of Experience..."
        ref={yearsOfExperienceRef}
        required
      />

      <label className="label" htmlFor="type">
        Technical Skills:
      </label>
      <input
        className="input"
        type="text"
        placeholder="Technical Skills..."
        ref={technicalSkillsRef}
      />

      <label className="label" htmlFor="type">
        Soft Skills:
      </label>
      <input
        className="input"
        type="text"
        placeholder="Soft Skills..."
        ref={softSkillsRef}
      />

      <label className="label" htmlFor="type">
        Awards:
      </label>
      <input
        className="input"
        type="text"
        placeholder="Awards..."
        ref={awardsRef}
      />

      <label className="label" htmlFor="type">
        Hobbies:
      </label>
      <input
        className="input"
        type="text"
        placeholder="Hobbies..."
        ref={hobbiesRef}
      />
      <button className="add-btn" type="submit">
        {" "}
        Add User Experience
      </button>
    </form>
  );
}
