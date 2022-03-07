import { User } from "../types";

export const checkIsManagement = (user: User): boolean => {
  return ["administrator", "management"].includes(user.role || "");
};

export const checkPermission = (user: User, permission: string): boolean => {
  return user.role === "administrator" || user?.permissions?.includes(permission);
};
