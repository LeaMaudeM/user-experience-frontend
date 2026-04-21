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
 * Represents a full user experience entry.
 *
 * @description
 * This interface defines the structure of a user experience object used in the app.
 * It includes an ID, a description, years of experience, and optional extra details
 * stored in {@link ExperienceTypes}.
 *
 * @remarks
 * - `user_ID` is the unique identifier.
 * - `description` describes the experience.
 * - `years_of_experience` stores total years.
 * - `experience_types` is optional and groups extra information.
 *
 * @property {number} user_ID
 * Unique ID for the user experience.
 *
 * @property {string} description
 * Short description of the experience.
 *
 * @property {number} years_of_experience
 * Total number of years of experience.
 *
 * @property {ExperienceTypes | undefined} [experience_types]
 * Optional grouped details like skills, awards, and hobbies.
 */
export interface UserExperience {
  user_ID: number;
  description: string;
  years_of_experience: number;
  experience_types?: ExperienceTypes | undefined;
}
