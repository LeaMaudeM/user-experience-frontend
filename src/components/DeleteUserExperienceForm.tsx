import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";
import "./DeleteUserExperienceForm.css";

export function DeleteUserExperienceForm({
  setDeleted,
}: {
  setDeleted: (val: string) => void;
}): JSX.Element {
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

    const result = await response.text();
    console.log(result);
    setDeleted(result);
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
