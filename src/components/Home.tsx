import type { JSX } from "react";
import { SingleUserExperience } from "./SingleUserExperience";
import { AllUserExperiences } from "./AllUserExperiences";

function Home(): JSX.Element {
  return (
    <>
      <h2>Welcome to the Active Portfolio website!</h2>
      <SingleUserExperience />
      <AllUserExperiences />
    </>
  );
}

export default Home;
