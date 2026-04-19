import { useState, type JSX } from "react";
import { DisplayUserExperience } from "./DisplayUserExperience";
import type { UserExperience } from "./UserExperience";
import "./SingleUserExperience.css";

export function SingleUserExperience(): JSX.Element {
  const [userExperience, setUserExperience] = useState<UserExperience>();

  const callGetUserExperience = async () => {
    const response = await fetch(
      "http://localhost:1339/userExperiences/2571674",
      { method: "GET" },
    );
    const result = await response.json();
    setUserExperience(result);
  };

  return (
    <div>
      <h2 className="header">User Experience with ID 2571674</h2>
      <button className="read-one-btn" onClick={callGetUserExperience}>
        Get User Experience with ID 2571674
      </button>

      <DisplayUserExperience
        userExperience={userExperience}
        heading="The retrieved user experience is :"
      />
    </div>
  );
}
