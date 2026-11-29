import { Navigate, useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/entities/user";
import { RegisterForm } from "@/features/store/auth/ui";
import { Card, Button, Typography } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { allRoutes } from "@/app/router/routes";
import s from "./RegisterPage.module.scss";

const { Text } = Typography;

export const RegisterPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Если уже авторизован - принудительно на профиль
  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  const cardTitle = (
    <div className={s.titleWrapper}>
      <Button
        type="text"
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate(-1)}
        className={s.backButton}
      />
      <span>Регистрация</span>
    </div>
  );

  return (
    <div className={s.pageWrapper}>
      <Card className={s.formCard} title={cardTitle}>
        <RegisterForm />
        
        <div className={s.authLinkWrapper}>
          <Text className={s.authText}>Уже есть аккаунт? </Text>
          <Link
            to={allRoutes.authRoutes.LOGIN_PAGE.path}
            className={s.authLink}
          >
            Войти
          </Link>
        </div>
      </Card>
    </div>
  );
};