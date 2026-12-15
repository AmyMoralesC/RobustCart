import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/utils";
import { useNoticeStore } from "../store/noticeStore";
import { NoticeToast, ERROR_NOTICE_MS, SUCCESS_NOTICE_MS } from "./NoticeToast";

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  useNoticeStore.setState({ notice: null });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("NoticeToast", () => {
  it("announces errors assertively and successes politely", () => {
    useNoticeStore.getState().notify({ tone: "error", title: "Compra no autorizada", description: "No estás autorizado." });
    const { unmount } = renderWithQuery(<NoticeToast />);
    expect(screen.getByRole("alert")).toHaveTextContent("Compra no autorizada");
    unmount();

    useNoticeStore.getState().notify({ tone: "success", title: "Pedido confirmado", description: "1 producto" });
    renderWithQuery(<NoticeToast />);
    expect(screen.getByRole("status")).toHaveTextContent("Pedido confirmado");
  });

  it("keeps an error longer than a success before it clears", () => {
    useNoticeStore.getState().notify({ tone: "error", title: "Error", description: "x" });
    renderWithQuery(<NoticeToast />);

    act(() => {
      vi.advanceTimersByTime(SUCCESS_NOTICE_MS);
    });
    expect(screen.getByRole("alert")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(ERROR_NOTICE_MS - SUCCESS_NOTICE_MS);
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("can be dismissed by the user", async () => {
    useNoticeStore.getState().notify({ tone: "success", title: "Listo", description: "y" });
    renderWithQuery(<NoticeToast />);

    await userEvent.click(screen.getByRole("button", { name: "Cerrar aviso" }));

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
