import { LoginPage } from "@/pages/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage";

export const authRoutes = {
    LOGIN_PAGE: {
        path: "/login",
        element: LoginPage,
        access: "public",
    },
    REGISTER_PAGE: {
        path: "/register",
        element: RegisterPage,
        access: "public",
    },
}