import { useMutation } from "@tanstack/react-query";
import { api, parseApiError, type ApiException } from "@/shared/api";
import { message } from "antd";
import type { ChangePasswordFormData } from "../model/schemas";

interface ChangePasswordVariables {
  userId: number;
  data: ChangePasswordFormData;
}

export function useChangePassword() {
  return useMutation({
    mutationFn: async ({ userId, data }: ChangePasswordVariables) => {
      const { data: response } = await api.patch(
        `/users/${userId}/password`,
        data,
      );
      return response;
    },
    onSuccess: () => {
      message.success("Пароль успешно изменён");
    },
    onError: (error: ApiException) => {
      // Ошибку также покажем в модалке, тут просто уведомление
      message.error(parseApiError(error).message);
    },
  });
}