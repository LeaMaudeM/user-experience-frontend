import { useState, type JSX } from "react";
import { DisplayUserExperience } from "./DisplayUserExperience";
import type { UserExperience } from "./UserExperience";

export function SingleUserExperience(): JSX.Element {
  const [userExperience, setUserExperience] = useState<UserExperience>();
}
