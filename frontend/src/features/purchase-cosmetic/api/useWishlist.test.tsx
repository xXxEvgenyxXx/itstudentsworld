import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useWishlist } from "./useWishlist";
import { api } from "@/shared/api";
import { message } from "antd";
import type { ReactNode } from "react";
import type { AxiosResponse } from "axios";

vi.mock("@/shared/api", () => ({
  api: {
    post: vi.fn(),
    get: vi.fn(),
  },
}));

const mockSetUser = vi.fn();
vi.mock("@/entities/user", () => ({
  useAuthStore: (selector: (state: { setUser: typeof mockSetUser }) => unknown) =>
    selector({ setUser: mockSetUser }),
}));

describe("useWishlist", () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    vi.clearAllMocks();
    // мок для message
    const mockMessageReturn = Object.assign(
      () => {},
      { then: vi.fn().mockResolvedValue(true) },
    ) as unknown as ReturnType<typeof message.success>;

    vi.spyOn(message, "success").mockReturnValue(mockMessageReturn);
    vi.spyOn(message, "info").mockReturnValue(mockMessageReturn);

    queryClient = new QueryClient({
      defaultOptions: { mutations: { retry: false } },
    });

    vi.mocked(api.get).mockResolvedValue({
      data: { id: 1, wishlist: [] },
    } as unknown as AxiosResponse);
  });

  const createWrapper = (client: QueryClient) => {
    return function Wrapper({ children }: { children: ReactNode }) {
      return (
        <QueryClientProvider client={client}>
          {children}
        </QueryClientProvider>
      );
    };
  };

  it("должен добавлять в избранное (status: added)", async () => {
    vi.mocked(api.post).mockResolvedValueOnce({
      data: { status: "added" },
    } as unknown as AxiosResponse);

    const { result } = renderHook(() => useWishlist(), {
      wrapper: createWrapper(queryClient),
    });

    result.current.mutate(42);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(api.post).toHaveBeenCalledWith("/wishlist/toggle", {
      cosmetic_item_id: 42,
    });
    expect(message.success).toHaveBeenCalledWith("Добавлено в избранное");
  });

  it("должен удалять из избранного (status: removed)", async () => {
    vi.mocked(api.post).mockResolvedValueOnce({
      data: { status: "removed" },
    } as unknown as AxiosResponse);

    const { result } = renderHook(() => useWishlist(), {
      wrapper: createWrapper(queryClient),
    });

    result.current.mutate(42);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(api.post).toHaveBeenCalledWith("/wishlist/toggle", {
      cosmetic_item_id: 42,
    });
    expect(message.info).toHaveBeenCalledWith("Удалено из избранного");
  });
});