import type { RouteObject } from "react-router";
import LoginPage from "../pages/Admin/Auth/LoginPage";
import AdminDashboardPage from "@/pages/Admin/Dashboard";

const adminRoutes: RouteObject[] = [
    {
        path: "admin/login",
        element: <LoginPage />
    },
    {
        path: "admin",
        element: <AdminDashboardPage />
    }
]

export default adminRoutes