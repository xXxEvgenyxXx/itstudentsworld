import { useInfiniteQuery } from "@tanstack/react-query";
import { api } from "@/shared/api";
import type { CosmeticItem } from "../model/types";

export interface AdminCosmeticsResponse {
  data: CosmeticItem[];
  total: number;
  current_page: number;
  last_page: number;
  per_page: number;
}

export interface AdminCosmeticsInfiniteParams {
  search?: string;
  type?: string;
  status?: string;
}

export function useAdminCosmeticsInfinite(
  params: AdminCosmeticsInfiniteParams,
) {
  return useInfiniteQuery({
    queryKey: ["admin", "cosmetics", params],
    queryFn: async ({ pageParam }) => {
      const { data } = await api.get<AdminCosmeticsResponse>(
        "/admin/cosmetic-items",
        {
          params: {
            page: pageParam,
            search: params.search || undefined,
            type: params.type || undefined,
            status: params.status || undefined,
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