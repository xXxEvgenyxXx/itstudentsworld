import { Card, Col, Row, Statistic, Table, Typography } from "antd";
import { DATA_CY } from "@/shared/config";
import { useAdminDashboard, useServerStatus } from "@/entities/admin-dashboard";
import { getAdminDashboardRecentColumns } from "./AdminDashboardPageColumns";
import styles from "./AdminDashboardPage.module.scss";

const { Title } = Typography;

export function AdminDashboardPage() {
  const { data, isLoading } = useAdminDashboard();
  const { data: server, isLoading: isServerLoading } = useServerStatus();

  if (isLoading) {
    return <div className={styles.loading}>Загрузка...</div>;
  }

  if (!data) {
    return null;
  }

  const columns = getAdminDashboardRecentColumns();
  const isOnline = server?.status === "online";

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <Title level={2}>Панель мониторинга</Title>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12} lg={6}>
          <Card>
            <Statistic
              title={
                <span className={styles.statTitle}>Всего пользователей</span>
              }
              value={data.stats.users.total}
              data-cy={DATA_CY.admin.dashboard.STAT_TOTAL_USERS}
            />
            <div className={styles.statDetails}>
              Забанено: {data.stats.users.banned} | Админов:{" "}
              {data.stats.users.admins}
            </div>
          </Card>
        </Col>

        <Col xs={24} md={12} lg={6}>
          <Card>
            <Statistic
              title={<span className={styles.statTitle}>Общая выручка</span>}
              value={data.stats.transactions.revenue}
              precision={2}
              suffix="₽"
              data-cy={DATA_CY.admin.dashboard.STAT_REVENUE}
            />
            <div className={styles.statDetails}>
              Всего транзакций: {data.stats.transactions.total} | В ожидании:{" "}
              {data.stats.transactions.pending}
            </div>
          </Card>
        </Col>

        <Col xs={24} md={12} lg={6}>
          <Card>
            <Statistic
              title={
                <span className={styles.statTitlePrimary}>
                  Ошибки транзакций
                </span>
              }
              value={data.stats.transactions.failed}
              data-cy={DATA_CY.admin.dashboard.STAT_FAILED_TX}
            />
            <div className={styles.statDetails}>
              Косметика в магазине: {data.stats.shop.total_cosmetics}
            </div>
          </Card>
        </Col>

        <Col xs={24} md={12} lg={6}>
          <Card data-cy="dashboard-server-status">
            <Statistic
              title={
                <span
                  className={
                    isOnline ? styles.serverOnlineTitle : styles.serverOfflineTitle
                  }
                >
                  Minecraft-сервер
                </span>
              }
              value={
                isServerLoading
                  ? "Проверка..."
                  : isOnline
                    ? "Онлайн"
                    : "Офлайн"
              }
              className={isOnline ? styles.serverOnline : styles.serverOffline}
            />
            <div className={styles.statDetails}>
              {isOnline ? (
                <>
                  Игроков: {server?.online ?? 0}
                  {server?.max_players != null
                    ? ` / ${server.max_players}`
                    : ""}
                  {server?.tps != null ? ` | TPS: ${server.tps.toFixed(1)}` : ""}
                </>
              ) : (
                <>Сервер не отвечает на heartbeat</>
              )}
            </div>
          </Card>
        </Col>
      </Row>

      <Card title="Последние транзакции" className={styles.transactionsCard}>
        <Table
          dataSource={data.recent_transactions}
          rowKey="id"
          pagination={false}
          size="small"
          columns={columns}
          scroll={{ x: 1000 }}
        />
      </Card>
    </div>
  );
}