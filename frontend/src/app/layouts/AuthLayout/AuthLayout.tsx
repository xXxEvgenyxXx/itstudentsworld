import { Outlet } from "react-router";
import s from "./AuthLayout.module.scss";

export function AuthLayout() {
  return (
    <main className={s.main}>
        <Outlet />
    </main>
  );
}
