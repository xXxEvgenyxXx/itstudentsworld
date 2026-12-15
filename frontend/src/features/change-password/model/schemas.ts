import { z } from "zod";

export const changePasswordSchema = z
  .object({
    current_password: z.string().min(1, "Введите текущий пароль"),
    password: z.string().min(8, "Пароль должен быть не менее 8 символов"),
    password_confirmation: z.string(),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Пароли не совпадают",
    path: ["password_confirmation"],
  });

export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;