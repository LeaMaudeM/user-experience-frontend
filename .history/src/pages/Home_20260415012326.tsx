import type { JSX } from "react";
import { SingleUserExperience } from "../components/SingleUserExperience";
import { AllUserExperiences } from "../components/AllUserExperiences";
import { AddUserExperience } from "../components/AddUserExperience";
import { UpdateUserExperience } from "../components/UpdateUserExperience";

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
