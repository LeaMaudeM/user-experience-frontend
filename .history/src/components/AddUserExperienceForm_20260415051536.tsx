import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";
import "./AddUserExperienceForm.css";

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
      <br />
      <input
        className="input"
        type="text"
        placeholder="UserID..."
        ref={idRef}
        required
      />
      <br />

      <label className="label" htmlFor="type">
        Description:
      </label>
      <br />
      <input
        className="input"
        type="text"
        placeholder="Description..."
        ref={descriptionRef}
        required
      />
      <br />

      <label className="label" htmlFor="type">
        Years of Experience:
      </label>
      <br />
      <input
        className="input"
        type="text"
        placeholder="Years of Experience..."
        ref={yearsOfExperienceRef}
        required
      />
      <br />

      <label className="label" htmlFor="type">
        Technical Skills:
      </label>
      <br />
      <input
        className="input"
        type="text"
        placeholder="Technical Skills..."
        ref={technicalSkillsRef}
      />
      <br />

      <label className="label" htmlFor="type">
        Soft Skills:
      </label>
      <br />
      <input
        className="input"
        type="text"
        placeholder="Soft Skills..."
        ref={softSkillsRef}
      />
      <br />

      <label className="label" htmlFor="type">
        Awards:
      </label>
      <br />
      <input
        className="input"
        type="text"
        placeholder="Awards..."
        ref={awardsRef}
      />
      <br />

      <label className="label" htmlFor="type">
        Hobbies:
      </label>
      <br />
      <input
        className="input"
        type="text"
        placeholder="Hobbies..."
        ref={hobbiesRef}
      />
      <br />
      <button type="submit"> Add User Experience</button>
    </form>
  );
}
