import type { JSX } from "react";
import type { useState } from "react";

function Home(): JSX.Element {
  const callGetUserExperience = async () => {
    const response = await fetch(
      "http://localhost:1339/userExperiences/2571674",
      {
        method: "GET",
      },
    );
    const result = await response.json();
    alert(JSON.stringify(result));
  };

  return (
    <>
      <h2>Welcome to our Active Portfolio App!</h2>
      <button onClick={callGetUserExperience}>Find user with ID 2571674</button>
    </>
  );
}

export default Home;
