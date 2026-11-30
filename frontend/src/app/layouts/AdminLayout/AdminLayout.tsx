import { Footer } from "@/widgets/Footer";
import { Header } from "@/widgets/Header";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Menu, Button, Dropdown } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { allRoutes } from "@/app/router/routes";
import { useMediaQuery } from "@/shared/lib/useMediaQuery";
import s from "./AdminLayout.module.scss";

const routeLabels: Record<string, string> = {
  "/admin/dashboard": "Панель мониторинга",
  "/admin/users": "Пользователи",
  "/admin/transactions": "Транзакции",
  "/admin/cosmetics": "Косметика",
};

export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width: 1024px)");

  // Формируем элементы меню из констант
  const menuItems = Object.values(allRoutes.adminRoutes).map((route) => ({
    key: route.path,
    label: routeLabels[route.path] || route.path,
  }));

  const handleMenuClick = (key: string) => {
    navigate(key);
  };

  return (
    <>
      <Header />
      <div className={s.adminLayoutContentWrapper}>
        {isMobile ? (
          <div className={s.mobileMenuWrapper}>
            <Dropdown
              menu={{
                items: menuItems,
                onClick: ({ key }) => handleMenuClick(key),
                selectedKeys: [location.pathname],
              }}
              trigger={["click"]}
              overlayClassName={s.adminDropdown}
            >
              <Button icon={<MenuOutlined />} className={s.mobileMenuBtn}>
                Меню администрирования
              </Button>
            </Dropdown>
          </div>
        ) : (
          <nav className={s.navWrapper}>
            <Menu
              mode="horizontal"
              selectedKeys={[location.pathname]}
              items={menuItems}
              disabledOverflow={true}
              onClick={({ key }) => handleMenuClick(key)}
              className={s.menu}
            />
          </nav>
        )}

        <main className={s.main}>
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  );
}
