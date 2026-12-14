import { ReactNode, useRef, useEffect } from "react";
import { Table, Input, Button, Space, Typography } from "antd";
import { SearchOutlined, CloseCircleOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import styles from "./AdminPageLayout.module.scss";

const { Title } = Typography;

interface AdminPageLayoutProps<T> {
  title: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  searchPlaceholder?: string;
  searchDataCy?: string;
  filters?: ReactNode;
  actionButton?: ReactNode;
  columns: ColumnsType<T>;
  data: T[] | undefined;
  loading: boolean;
  rowKey: string | ((record: T) => React.Key);
  hasMore: boolean;
  onLoadMore: () => void;
  hasActiveFilters?: boolean;
  onResetFilters?: () => void;
}

export function AdminPageLayout<T extends object>({
  title,
  searchValue,
  onSearchChange,
  onSearchSubmit,
  searchPlaceholder = "Поиск",
  searchDataCy = "admin-search",
  filters,
  actionButton,
  columns,
  data,
  loading,
  rowKey,
  hasMore,
  onLoadMore,
  hasActiveFilters = false,
  onResetFilters,
}: AdminPageLayoutProps<T>) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const onLoadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || loading) return;

    let triggered = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !triggered) {
          triggered = true;
          onLoadMoreRef.current();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, loading]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <Title level={2}>{title}</Title>
        {actionButton && <div>{actionButton}</div>}
      </div>

      <Space className={styles.searchContainer} wrap>
        <Space.Compact className={styles.searchCompact}>
          <Input
            data-cy={searchDataCy}
            placeholder={searchPlaceholder}
            prefix={<SearchOutlined />}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            onPressEnter={onSearchSubmit}
            allowClear={{
              clearIcon: <CloseCircleOutlined className={styles.clearIcon} />,
            }}
          />
          <Button
            data-cy={`${searchDataCy}-btn`}
            type="primary"
            icon={<SearchOutlined />}
            onClick={onSearchSubmit}
          />
        </Space.Compact>

        {filters}

        {onResetFilters && (
          <Button
            disabled={!hasActiveFilters}
            onClick={onResetFilters}
            data-cy="admin-reset-filters-btn"
          >
            Сбросить фильтры
          </Button>
        )}
      </Space>

      <div className={styles.tableWrapper}>
        <Table
          columns={columns}
          dataSource={data}
          loading={loading && (!data || data.length === 0)}
          rowKey={rowKey}
          scroll={{ x: 1000 }}
          tableLayout="fixed"
          pagination={false}
        />

        {hasMore && <div ref={sentinelRef} className={styles.sentinel} />}

        {loading && data && data.length > 0 && (
          <div className={styles.loadingMore}>Загрузка...</div>
        )}
      </div>
    </div>
  );
}