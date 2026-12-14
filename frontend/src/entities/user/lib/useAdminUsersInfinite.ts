import { useInfiniteQuery } from "@tanstack/react-query";
import { api } from "@/shared/api";
import type { User } from "../model/types";

export interface AdminUsersResponse {
  data: User[];
  total: number;
  current_page: number;
  last_page: number;
  per_page: number;
}

export function useAdminUsersInfinite(search: string, role: string) {
  return useInfiniteQuery({
    queryKey: ["admin", "users", { search, role }],
    queryFn: async ({ pageParam }) => {
      const { data } = await api.get<AdminUsersResponse>("/admin/users", {
        params: {
          page: pageParam,
          search: search || undefined,
          role: role || undefined,
        },
      });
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