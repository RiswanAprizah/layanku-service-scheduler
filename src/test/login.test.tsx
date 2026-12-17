import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const navigate = vi.hoisted(() => vi.fn());

vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  useNavigate: () => navigate,
}));

import { Index } from "@/routes/index";

afterEach(() => {
  cleanup();
  navigate.mockReset();
});

describe("Demo login", () => {
  it("requires an email or phone number and a password", () => {
    render(<Index />);

    fireEvent.click(screen.getByRole("button", { name: "Masuk" }));
    expect(navigate).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Email / Nomor HP"), {
      target: { value: "rina@mail.id" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Masuk" }));
    expect(navigate).not.toHaveBeenCalled();
  });

  it.each([
    { role: "Client", identity: "081234567802", destination: "/client" },
    { role: "Admin", identity: "rina@mail.id", destination: "/admin" },
  ])("opens the $role portal with demo credentials", ({ role, identity, destination }) => {
    render(<Index />);
    fireEvent.change(screen.getByLabelText("Email / Nomor HP"), { target: { value: identity } });
    fireEvent.change(screen.getByLabelText("Kata Sandi"), { target: { value: "apa saja" } });
    fireEvent.click(screen.getByRole("radio", { name: role }));
    fireEvent.click(screen.getByRole("button", { name: "Masuk" }));

    expect(navigate).toHaveBeenCalledWith({ to: destination });
  });
});
