/**
 * @summary
 * Represents categorized skill and interest information for a user experience.
 *
 * @description
 * This interface groups optional information about a user's experience,
 * such as technical skills, soft skills, awards, and hobbies.
 *
 * @remarks
 * - All fields are optional.
 * - Each field, when provided, is an array of strings.
 * - Used inside {@link UserExperience}.
 */
interface ExperienceTypes {
  technical_skills?: string[];
  soft_skills?: string[];
  awards?: string[];
  hobbies?: string[];
}

/**
 * @summary
 * Represents a complete user experience entry.
 *
 * @description
 * This interface defines the structure of a user experience object used in the application.
 * It includes a unique identifier, a description, years of experience, and an optional
 * set of categorized experience details stored in {@link ExperienceTypes}.
 *
 * @remarks
 * - `user_ID` uniquely identifies the user experience.
 * - `description` provides a textual summary of the experience.
 * - `years_of_experience` stores the total number of years.
 * - `experience_types` is optional and contains categorized skill data.
 *
 * @property {number} user_ID
 * Unique identifier for the user experience.
 *
 * @property {string} description
 * Textual description of the user's experience.
 *
 * @property {number} years_of_experience
 * Total number of years of experience.
 *
 * @property {ExperienceTypes | undefined} [experience_types]
 * Optional categorized experience details such as skills, awards, and hobbies.
 */
export interface UserExperience {
  user_ID: number;
  description: string;
  years_of_experience: number;
  experience_types?: ExperienceTypes | undefined;
}
