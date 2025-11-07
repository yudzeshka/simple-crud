import { v4 as uuidv4, validate as uuidValidate } from "uuid";

export const isValidUUID = (id: string): boolean => {
  return uuidValidate(id);
};

export const generateUUID = (): string => {
  return uuidv4();
};

export const validateUserData = (
  data: any
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data || typeof data !== "object") {
    errors.push("Invalid user data");
    return { isValid: false, errors };
  }

  if (
    !data.username ||
    typeof data.username !== "string" ||
    data.username.trim() === ""
  ) {
    errors.push("Username is required and must be a non-empty string");
  }

  if (data.age === undefined || typeof data.age !== "number" || data.age <= 0) {
    errors.push("Age is required and must be a positive number");
  }

  if (!Array.isArray(data.hobbies)) {
    errors.push("Hobbies must be an array");
  } else if (
    !data.hobbies.every((hobby: unknown) => typeof hobby === "string")
  ) {
    errors.push("Hobbies must be an array of strings");
  }

  return { isValid: errors.length === 0, errors };
};
