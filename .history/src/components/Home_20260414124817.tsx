import type { JSX } from "react";
import { useState } from "react";
import { SingleUserExperience } from "./SingleUserExperience";

function Home(): JSX.Element {
  return (
    <>
      <h2>Welcome to the Active Portfolio website!</h2>
      <SingleUserExperience />
    </>
  );
}

export default Home;
