import { MainPage } from "@/pages/MainPage";
import { AboutPage } from "@/pages/AboutPage";
import { PrivacyPage } from "@/pages/PrivacyPage";

import { lazy } from "react";

const ShopPage = lazy(() => import("@/pages/ShopPage"));

export const publicRoutes = {
  MAIN_PAGE: {
    path: "/",
    element: MainPage,
    access: "public",
  },
  SHOP_PAGE: {
    path: "/shop",
    element: ShopPage,
    access: "public",
  },
  ABOUT_PAGE: {
    path: "/about",
    element: AboutPage,
    access: "public",
  },
  PRIVACY_PAGE: {
    path: "/privacy-policy",
    element: PrivacyPage,
    access: "public",
  },
};
