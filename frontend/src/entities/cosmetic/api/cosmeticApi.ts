import { api, API } from "@/shared/api";
import type {
  CosmeticItem,
  PaginatedResponse,
  CosmeticType,
  CosmeticsQueryParams,
} from "../model/types";

export const cosmeticApi = {
  fetchAll: async (
    params?: CosmeticsQueryParams,
  ): Promise<PaginatedResponse<CosmeticItem>> => {
    const { data } = await api.get<PaginatedResponse<CosmeticItem>>(
      API.cosmetics.list,
      { params },
    );
    return data;
  },

  fetchTypes: async (): Promise<CosmeticType[]> => {
    const { data } = await api.get<CosmeticType[]>("/cosmetic-types");
    return data;
  },
};
