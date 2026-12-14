import { lazy } from "react";

const AdminDashboardPage = lazy(() =>
  import("@/pages/AdminDashboardPage").then((m) => ({ default: m.AdminDashboardPage })),
);
const AdminUsersPage = lazy(() =>
  import("@/pages/AdminUsersPage").then((m) => ({ default: m.AdminUsersPage })),
);
const AdminTransactionsPage = lazy(() =>
  import("@/pages/AdminTransactionsPage").then((m) => ({ default: m.AdminTransactionsPage })),
);
const AdminCosmeticsPage = lazy(() =>
  import("@/pages/AdminCosmeticsPage").then((m) => ({ default: m.AdminCosmeticsPage })),
);

export const adminRoutes = {
  ADMIN_DASHBOARD_PAGE: {
    path: "/admin/dashboard",
    element: AdminDashboardPage,
    access: "admin",
  },
  ADMIN_USERS_PAGE: {
    path: "/admin/users",
    element: AdminUsersPage,
    access: "admin",
  },
  ADMIN_TRANSACTIONS_PAGE: {
    path: "/admin/transactions",
    element: AdminTransactionsPage,
    access: "admin",
  },
  ADMIN_COSMETICS_PAGE: {
    path: "/admin/cosmetics",
    element: AdminCosmeticsPage,
    access: "admin",
  },
};
