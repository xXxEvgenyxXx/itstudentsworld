import { api } from "@/shared/api";
import type { AdminDashboardResponse, ServerStatusResponse } from "../model/types";

export async function getAdminDashboard() {
  const { data } = await api.get<AdminDashboardResponse>("/admin/dashboard");
  return data;
}

export async function getServerStatus() {
  const { data } = await api.get<ServerStatusResponse>("/admin/server-status");
  return data;
}
