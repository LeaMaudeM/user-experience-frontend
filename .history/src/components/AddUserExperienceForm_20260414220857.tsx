import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";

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

    // For the following code snippets (.split(",").map((skill) => skill.trim()).filter((skill) => skill !== ""))
    // References: https://www.geeksforgeeks.org/javascript/convert-comma-separated-string-to-array-using-javascript/
    const response = await fetch("http://localhost:1339/userExperiences/", {
      method: "POST",
      body: JSON.stringify({
        user_ID: idRef.current?.value || "No data to display.",
        description: descriptionRef.current?.value || "No data to display.",
        years_of_experience:
          yearsOfExperienceRef.current?.value || "No data to display.",
        technical_skills:
          technicalSkillsRef.current?.value
            .split(",")
            .map((skill) => skill.trim())
            .filter((skill) => skill !== "") || "No data to display.",
        soft_skills:
          softSkillsRef.current?.value
            .split(",")
            .map((skill) => skill.trim())
            .filter((skill) => skill !== "") || "No data to display.",
        awards:
          awardsRef.current?.value
            .split(",")
            .map((skill) => skill.trim())
            .filter((skill) => skill !== "") || "No data to display.",
        hobbies:
          hobbiesRef.current?.value
            .split(",")
            .map((skill) => skill.trim())
            .filter((skill) => skill !== "") || "No data to display.",
      }),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    });
    const result = await response.json();
    setAdded(result);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">User ID</label>
      <input type="text" placeholder="UserID..." ref={idRef} required />

      <label htmlFor="type">Description</label>
      <input
        type="text"
        placeholder="Description..."
        ref={descriptionRef}
        required
      />

      <label htmlFor="type">Years of Experience</label>
      <input
        type="text"
        placeholder="Years of Experience..."
        ref={yearsOfExperienceRef}
        required
      />

      <label htmlFor="type">Technical Skills</label>
      <input
        type="text"
        placeholder="Technical Skills..."
        ref={technicalSkillsRef}
      />

      <label htmlFor="type">Soft Skills</label>
      <input type="text" placeholder="Soft Skills..." ref={softSkillsRef} />

      <label htmlFor="type">Awards</label>
      <input type="text" placeholder="Awards..." ref={awardsRef} />

      <label htmlFor="type">Technical Skills</label>
      <input
        type="text"
        placeholder="Technical Skills..."
        ref={technicalSkillsRef}
      />
      <button type="submit"> Add Pokemon</button>
    </form>
  );
}
