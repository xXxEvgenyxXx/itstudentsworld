import { Select } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { DATA_CY } from "@/shared/config";
import { useAdminFilters } from "@/shared/lib/useAdminFilters";
import { useAdminTransactionsInfinite } from "@/entities/transaction/api/useAdminTransactionsInfinite";
import type { Transaction } from "@/entities/transaction";
import { AdminPageLayout } from "@/widgets/AdminPageLayout";
import { getAdminTransactionsColumns } from "./AdminTransactionsPageColumns";

export function AdminTransactionsPage() {
  const {
    searchInput,
    setSearchInput,
    searchQuery,
    handleSearchSubmit,
    filters,
    setFilter,
    resetFilters,
    hasActiveFilters,
  } = useAdminFilters({ status: "", type: "" });

  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useAdminTransactionsInfinite({
      search: searchQuery || undefined,
      status: filters.status || undefined,
      type: filters.type || undefined,
    });

  const transactions = data?.pages.flatMap((page) => page.data) ?? [];

  const columns = getAdminTransactionsColumns();

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  return (
    <AdminPageLayout<Transaction>
      title="Управление транзакциями"
      searchValue={searchInput}
      searchDataCy={DATA_CY.admin.transactions.SEARCH}
      onSearchChange={setSearchInput}
      onSearchSubmit={handleSearchSubmit}
      searchPlaceholder="Поиск по ID или логину пользователя"
      hasActiveFilters={hasActiveFilters}
      onResetFilters={resetFilters}
      filters={
        <>
          <Select
            placeholder="Фильтр по статусу"
            allowClear={{
              clearIcon: <CloseCircleOutlined style={{ fontSize: 16 }} />,
            }}
            style={{ width: 200 }}
            value={filters.status || undefined}
            onChange={(val) => setFilter("status", val || "")}
            data-cy={DATA_CY.admin.transactions.STATUS_FILTER}
            classNames={{
              suffix: "custom-select-suffix",
              clear: "custom-select-clear",
            }}
            styles={{
              suffix: {
                color: "var(--text-main)",
                transition: "color 0.3s",
              },
              clear: { color: "var(--text-main)" },
            }}
            options={[
              { value: "success", label: "Успешно" },
              { value: "failed", label: "Ошибка" },
              { value: "pending", label: "В ожидании" },
            ]}
          />
          <Select
            placeholder="Фильтр по типу"
            allowClear={{
              clearIcon: <CloseCircleOutlined style={{ fontSize: 16 }} />,
            }}
            style={{ width: 200 }}
            value={filters.type || undefined}
            onChange={(val) => setFilter("type", val || "")}
            data-cy={DATA_CY.admin.transactions.TYPE_FILTER}
            classNames={{
              suffix: "custom-select-suffix",
              clear: "custom-select-clear",
            }}
            styles={{
              suffix: {
                color: "var(--text-main)",
                transition: "color 0.3s",
              },
              clear: { color: "var(--text-main)" },
            }}
            options={[
              { value: "deposit", label: "Пополнение" },
              { value: "purchase", label: "Покупка" },
              { value: "refund", label: "Возврат" },
            ]}
          />
        </>
      }
      columns={columns}
      data={transactions}
      loading={isLoading || isFetchingNextPage}
      rowKey="id"
      hasMore={Boolean(hasNextPage)}
      onLoadMore={handleLoadMore}
    />
  );
}