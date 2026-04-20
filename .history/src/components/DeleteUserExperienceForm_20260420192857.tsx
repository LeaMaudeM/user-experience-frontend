import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";
import "./AddUserExperienceForm.css";

export function DeleteUserExperienceForm({
  setDeleted,
}: {
  setDeleted: (val: UserExperience) => void;
}): JSX.Element {
  const idRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const response = await fetch("http://localhost:1339/userExperiences", {
      method: "POST",
      body: JSON.stringify({
        id: Number(idRef.current?.value),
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
    setDeleted(result);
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
        ref={idRef}
        required
      />

      <button className="add-btn" type="submit">
        {" "}
        Delete User Experience
      </button>
    </form>
  );
}
