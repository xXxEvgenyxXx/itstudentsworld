import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth, useLogout } from "@/entities/user";
import { Button, Space, Drawer } from "antd";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";
import { DATA_CY } from "@/shared/config";
import { allRoutes } from "@/app/router/routes";
import { useMediaQuery } from "@/shared/lib/useMediaQuery";
import s from "./Header.module.scss";
import { clsx } from "clsx";

export function Header() {
  const { user, isAuthenticated } = useAuth();
  const isAdmin = user?.role.alias === "admin" || user?.role.alias === "owner";
  const { mutate: logout } = useLogout();
  const location = useLocation();

  const isMobile = useMediaQuery("(max-width: 1024px)");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    clsx(s.headerLink, { [s.active]: isActive });
  const getAdminNavClass = ({ isActive }: { isActive: boolean }) =>
    clsx(s.headerLink, {
      [s.active]: isActive || location.pathname.startsWith("/admin"),
    });

  const closeDrawer = () => setIsDrawerOpen(false);

  // Функция рендера ссылок (используется в десктопе и в мобильном меню)
  const renderNavLinks = () => (
    <>
      <NavLink
        end
        to={allRoutes.publicRoutes.MAIN_PAGE.path}
        className={getNavClass}
        onClick={closeDrawer}
      >
        Главная
      </NavLink>
      <NavLink
        end
        to={allRoutes.publicRoutes.ABOUT_PAGE.path}
        className={getNavClass}
        onClick={closeDrawer}
      >
        О сервере
      </NavLink>
      <NavLink
        end
        to={allRoutes.publicRoutes.SHOP_PAGE.path}
        className={getNavClass}
        onClick={closeDrawer}
      >
        Магазин
      </NavLink>
      {isAdmin && (
        <NavLink
          to={allRoutes.adminRoutes.ADMIN_DASHBOARD_PAGE.path}
          className={getAdminNavClass}
          onClick={closeDrawer}
        >
          Администрирование
        </NavLink>
      )}
    </>
  );

  // Функция рендера кнопок авторизации
  const renderAuthButtons = () => (
    <>
      {isAuthenticated ? (
        <>
          <NavLink
            to={allRoutes.userRoutes.PROFILE_PAGE.path}
            data-cy={DATA_CY.header.USERNAME}
            className={getNavClass}
            onClick={closeDrawer}
            end
          >
            {user?.login}
          </NavLink>
          <Button
            className={s.navButton}
            data-cy={DATA_CY.header.LOGOUT_BTN}
            onClick={() => {
              logout();
              closeDrawer();
            }}
          >
            Выйти
          </Button>
        </>
      ) : (
        <>
          <Link to={allRoutes.authRoutes.LOGIN_PAGE.path} onClick={closeDrawer}>
            <Button className={s.navButton} type="text">
              Войти
            </Button>
          </Link>
          <Link
            to={allRoutes.authRoutes.REGISTER_PAGE.path}
            onClick={closeDrawer}
          >
            <Button className={s.navButton} type="primary">
              Регистрация
            </Button>
          </Link>
        </>
      )}
    </>
  );

  return (
    <header className={s.header}>
      <Link
        to={allRoutes.publicRoutes.MAIN_PAGE.path}
        className={s.logoWrapper}
      >
        <img
          className={s.logo}
          src="/images/header-logo.svg"
          alt="Мир студента IT"
        />
      </Link>

      {/* Десктоп версия */}
      {!isMobile && (
        <>
          <nav className={s.nav}>{renderNavLinks()}</nav>
          <Space size="large" className={s.nav}>
            {renderAuthButtons()}
          </Space>
        </>
      )}

      {/* Мобильная версия */}
      {isMobile && (
        <>
          <Button
            className={s.burgerBtn}
            icon={<MenuOutlined />}
            onClick={() => setIsDrawerOpen(true)}
          />

          <Drawer
            placement="right"
            open={isDrawerOpen}
            onClose={closeDrawer}
            closable={false}
            width={280}
            className={s.mobileDrawer}
          >
            <div className={s.drawerHeader}>
              <Button
                type="text"
                icon={<CloseOutlined />}
                onClick={closeDrawer}
                className={s.closeBtn}
              />
            </div>

            <nav className={s.drawerNav}>{renderNavLinks()}</nav>

            <div className={s.drawerAuth}>{renderAuthButtons()}</div>
          </Drawer>
        </>
      )}
    </header>
  );
}
