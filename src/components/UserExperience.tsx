/**
 * @summary
 * Represents categorized skill and interest information for a user experience.
 *
 * @description
 * This interface groups optional arrays of descriptive attributes related to
 * a user's experience, including technical skills, soft skills, awards, and hobbies.
 * Each property is optional and may be omitted if no data is available.
 *
 * @remarks
 * - All fields are optional and may be undefined.
 * - Each field, when present, is an array of strings.
 * - Used as a nested structure within {@link UserExperience}.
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
