import { useQuery } from "@tanstack/react-query";
import { cosmeticApi } from "../api/cosmeticApi";
import type { CosmeticsQueryParams } from "../model/types";

export function useCosmetics(params?: CosmeticsQueryParams) {
  return useQuery({
    queryKey: ["cosmetics", params],
    queryFn: () => cosmeticApi.fetchAll(params),
    placeholderData: (prev) => prev, // Чтобы не было мигания при смене фильтров
  });
}
