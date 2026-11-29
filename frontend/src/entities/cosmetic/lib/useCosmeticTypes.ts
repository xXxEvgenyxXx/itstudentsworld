import { useQuery } from "@tanstack/react-query";
import { cosmeticApi } from "../api/cosmeticApi";

export function useCosmeticTypes() {
  return useQuery({
    queryKey: ["cosmetic-types"],
    queryFn: () => cosmeticApi.fetchTypes(),
    staleTime: 1000 * 60 * 60, 
  });
}