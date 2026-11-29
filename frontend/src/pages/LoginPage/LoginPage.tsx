import { Navigate, useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/entities/user";
import { LoginForm } from "@/features/store/auth/ui";
import { Card, Button, Typography } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { allRoutes } from "@/app/router/routes";
import s from "./LoginPage.module.scss";

const { Text } = Typography;

export const LoginPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Если уже авторизован - принудительно на профиль
  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  // Формируем кастомный заголовок для карточки
  const cardTitle = (
    <div className={s.titleWrapper}>
      <Button
        type="text"
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate(-1)}
        className={s.backButton}
      />
      <span>Вход в аккаунт</span>
    </div>
  );

  return (
    <div className={s.pageWrapper}>
      <Card className={s.formCard} title={cardTitle}>
        <LoginForm />
        
        {/* Ссылка на регистрацию */}
        <div className={s.authLinkWrapper}>
          <Text className={s.authText}>Нет аккаунта? </Text>
          <Link
            to={allRoutes.authRoutes.REGISTER_PAGE.path}
            className={s.authLink}
          >
            Зарегистрироваться
          </Link>
        </div>
      </Card>
    </div>
  );
};