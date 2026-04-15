interface ExperienceTypes {
  technical_skills?: string[];
  soft_skills?: string[];
  awards?: string[];
  hobbies?: string[];
}
export interface UserExperience {
  user_ID: number;
  description: string;
  years_of_experience: number;
  experience_types?: ExperienceTypes | undefined;
}
