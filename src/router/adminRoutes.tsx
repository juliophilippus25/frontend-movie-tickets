import type { RouteObject } from "react-router";
import LoginPage from "../pages/Admin/Auth/LoginPage";

const adminRoutes: RouteObject[] = [
    {
        path: "admin/login",
        element: <LoginPage />
    }
]

export default adminRoutes