import type { JSX } from "react";
import { useState } from "react";
import type { UserExperience } from "./UserExperience.tsx";
import { ListUserExperiences } from "./ListUserExperiences.tsx";
import "./DisplayUserExperience.css";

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
      <button className="read-all-btn" onClick={callGetAllUserExperiences}>
        Get All User Experiences
      </button>
      <ListUserExperiences userExperiences={userExperiences} />
    </div>
  );
}
