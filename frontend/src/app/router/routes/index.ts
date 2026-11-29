import { publicRoutes } from "./publicRoutes";
import { userRoutes } from "./userRoutes";
import { adminRoutes } from "./adminRoutes";
import { authRoutes } from "./authRoutes";

export const allRoutes = {
  publicRoutes: publicRoutes,
  authRoutes: authRoutes,
  userRoutes: userRoutes,
  adminRoutes: adminRoutes,
};
