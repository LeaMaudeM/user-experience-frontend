import { useRef } from "react";
import type { JSX, SubmitEvent } from "react";
import type { UserExperience } from "./UserExperience";

export function AddUserExperienceForm({
  setAdded,
}: {
  setAdded: (val: UserExperience) => void;
}): JSX.Element {
  const nameRef = useRef<HTMLInputElement>(null);
  const typeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const response = await fetch("http://localhost:1339/userExperiences/", {
      method: "POST",
      body: JSON.stringify({
        name: nameRef.current?.value || "",
        type: typeRef.current?.value || "",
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
      <label htmlFor="name">Name </label>
      <input type="text" placeholder="Name..." ref={nameRef} required />

      <label htmlFor="type"> Type </label>
      <input type="text" placeholder="Type..." ref={typeRef} required />
      <button type="submit"> Add Pokemon</button>
    </form>
  );
}
