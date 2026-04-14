import type { JSX } from "react";
import { useState } from "react";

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

  return <></>;
}

export default Home;
