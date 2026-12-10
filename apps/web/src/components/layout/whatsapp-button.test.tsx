import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sharedCopy } from "@/components/shared/copy";
import { WhatsAppButton } from "./whatsapp-button";

describe("WhatsAppButton", () => {
  it("opens a WhatsApp chat with the business in a new tab", () => {
    render(<WhatsAppButton />);
    const link = screen.getByRole("link", { name: sharedCopy.whatsappButton });
    expect(link.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
