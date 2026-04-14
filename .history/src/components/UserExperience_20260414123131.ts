export interface ExperienceTypes {
  technical_skills?: string[];
  soft_skills?: string[];
  hobbies?: string[];
  awards?: string[];
}
export interface UserExperience {
  user_ID: number;
  description: string;
  years_of_experience: number;
  experience_types?: ExperienceTypes | undefined;
}
