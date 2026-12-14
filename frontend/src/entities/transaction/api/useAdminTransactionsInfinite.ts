import { useInfiniteQuery } from "@tanstack/react-query";
import { api } from "@/shared/api";
import type { Transaction } from "../model/types";

export interface AdminTransactionsResponse {
  data: Transaction[];
  total: number;
  current_page: number;
  last_page: number;
  per_page: number;
}

export interface AdminTransactionsInfiniteParams {
  search?: string;
  status?: string;
  type?: string;
}

export function useAdminTransactionsInfinite(
  params: AdminTransactionsInfiniteParams,
) {
  return useInfiniteQuery({
    queryKey: ["admin", "transactions", params],
    queryFn: async ({ pageParam }) => {
      const { data } = await api.get<AdminTransactionsResponse>(
        "/admin/transactions",
        {
          params: {
            page: pageParam,
            search: params.search || undefined,
            status: params.status || undefined,
            type: params.type || undefined,
          },
        },
      );
      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce((acc, page) => acc + page.data.length, 0);
      return loaded < lastPage.total ? allPages.length + 1 : undefined;
    },
    placeholderData: (prev) => prev,
  });
}