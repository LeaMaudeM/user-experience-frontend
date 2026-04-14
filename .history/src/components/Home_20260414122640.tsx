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
          <h3>The current user experience:</h3>
          <h3>ID: {userExperience?.user_ID}</h3>
          <h3>Description: {userExperience?.description}</h3>
          <h3>Years of Experience: {userExperience?.years_of_experience}</h3>
          <h3>
            Technical Skills:{" "}
            {userExperience?.experience_types?.technical_skills}
          </h3>
          <h3>Soft Skills: {userExperience?.experience_types?.soft_skills}</h3>
          <h3>Awards: {userExperience?.experience_types?.awards}</h3>
          <h3>Hobbies: {userExperience?.experience_types?.technical_skills}</h3>
        </>
      ) : (
        <h3>No user experience to display (yet!)</h3>
      )}
    </>
  );
}

export default Home;
