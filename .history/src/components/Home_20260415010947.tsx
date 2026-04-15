import type { JSX } from "react";
import { SingleUserExperience } from "./SingleUserExperience";
import { AllUserExperiences } from "./AllUserExperiences";
import { AddUserExperience } from "./AddUserExperience";
import { UpdateUserExperience } from "./UpdateUserExperience";

function Home(): JSX.Element {
  return (
    <>
      <h2>Welcome to the Active Portfolio website!</h2>
      <SingleUserExperience />
      <AllUserExperiences />
      <AddUserExperience />
      <UpdateUserExperience />
    </>
  );
}

export default Home;
