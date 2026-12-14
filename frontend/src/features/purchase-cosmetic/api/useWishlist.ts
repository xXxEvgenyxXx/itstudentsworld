import { useAuthStore } from "@/entities/user";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/shared/api";
import { message } from "antd";

export function useWishlist() {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: async (cosmeticId: number) => {
      const { data } = await api.post("/wishlist/toggle", {
        cosmetic_item_id: cosmeticId,
      });
      return data;
    },
    onSuccess: async (data) => {
      const { data: freshUser } = await api.get("/auth/me");
      setUser(freshUser);
      queryClient.setQueryData(["auth", "me"], freshUser);

      if (data.status === "added") message.success("Добавлено в избранное");
      if (data.status === "removed") message.info("Удалено из избранного");
    },
  });
}
