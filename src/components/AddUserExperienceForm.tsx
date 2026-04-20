import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";
import "./AddUserExperienceForm.css";

/**
 * @summary
 * Renders a form used to create and submit a new UserExperience.
 *
 * @description
 * This component collects user input through multiple form fields and sends
 * the data to a backend API using a POST request. Upon successful submission,
 * the newly created UserExperience object is passed to the parent component
 * via the provided setter function.
 *
 * The form uses uncontrolled components via React refs to access input values.
 *
 * @remarks
 * - All required fields must be filled before submission.
 * - Optional fields default to "None" if left empty.
 * - The form prevents default browser submission behavior.
 * - Data is sent as JSON to a backend endpoint.
 * - The component assumes the backend returns a valid UserExperience object.
 *
 * @param {{
 *   setAdded: (val: UserExperience) => void;
 * }} props
 * The component props.
 *
 * @param {(val: UserExperience) => void} props.setAdded
 * Callback function used to update the parent component's state
 * with the newly created UserExperience.
 *
 * @returns {JSX.Element}
 * A form element containing input fields and a submit button.
 *
 * @throws {TypeError}
 * May throw if input values cannot be properly converted (e.g., invalid number parsing).
 *
 * @throws {Error}
 * Logs an error if the backend response is not successful (response.ok is false).
 */
export function AddUserExperienceForm({
  setAdded,
}: {
  setAdded: (val: UserExperience) => void;
}): JSX.Element {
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

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Backend error:", errorText);
      return;
    }

    const result = await response.json();
    setAdded(result);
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
