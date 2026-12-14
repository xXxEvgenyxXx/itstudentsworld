import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { allRoutes } from "./routes";
import { ApiAuthListener } from "../providers/ApiAuthListener";
import { ProtectedRoute } from "./guards/ProtectedRoute";
import { Suspense } from "react";
import { Spin } from "antd";
import {
  PublicLayout,
  UserLayout,
  AdminLayout,
  AuthLayout,
} from "@/app/layouts";
import { CookieConsent } from "@/widgets/CookieConsent";

export function AppRouter() {
  return (
    <Router>
      <ApiAuthListener />
      <CookieConsent />

      <Suspense
        fallback={
          <div style={{ display: "flex", justifyContent: "center", padding: 100 }}>
            <Spin size="large" />
          </div>
        }
      >
        <Routes>
          <Route element={<PublicLayout />}>
            {Object.values(allRoutes.publicRoutes).map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<route.element />}
              />
            ))}
          </Route>

          <Route element={<AuthLayout />}>
            {Object.values(allRoutes.authRoutes).map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<route.element />}
              />
            ))}
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<UserLayout />}>
              {Object.values(allRoutes.userRoutes).map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={<route.element />}
                />
              ))}
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["admin", "owner"]} />}>
            <Route element={<AdminLayout />}>
              {Object.values(allRoutes.adminRoutes).map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={<route.element />}
                />
              ))}
            </Route>
          </Route>

          <Route
            path="*"
            element={
              <div style={{ padding: 50, textAlign: "center" }}>
                <h1>404 - Страница не найдена</h1>
              </div>
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}