import type { JSX } from "react";
import { useState } from "react";

interface ExperienceTypes {
  technical_skills?: string[];
  soft_skills?: string[];
  hobbies?: string[];
  awards?: string[];
}
interface UserExperience {
  user_ID: number;
  description: string;
  years_of_experience: number;
  experience_types?: ExperienceTypes | undefined;
}

function Home(): JSX.Element {
  const [userExperience, setUserExperience] = useState<UserExperience>();
  const callGetUserExperience = async () => {
    const response = await fetch(
      "http://localhost:1339/userExperiences/2571674",
      {
        method: "GET",
      },
    );
    const result = await response.json();
    setUserExperience(result);
  };

  return (
    <>
      <h2>Welcome to our Active Portfolio App!</h2>
      <button onClick={callGetUserExperience}>Find user with ID 2571674</button>

      {userExperience ? (
        <>
          <h1>The current user experience:</h1>
        </>
      ) : (
        <h4>No user experience to display (yet!)</h4>
      )}
    </>
  );
}

export default Home;
