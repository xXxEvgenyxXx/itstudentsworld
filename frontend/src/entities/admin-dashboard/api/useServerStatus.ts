import { useQuery } from "@tanstack/react-query";
import { getServerStatus } from "./adminDashboardApi";

export function useServerStatus() {
  return useQuery({
    queryKey: ["admin", "server-status"],
    queryFn: () => getServerStatus(),
    refetchInterval: 5000,
    refetchIntervalInBackground: true,
  });
}