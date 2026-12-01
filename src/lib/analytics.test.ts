import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import { createElement } from "react";
import { trackEvent, updateConsent, useContactTracking } from "./analytics";

type W = Window & { gtag?: (...a: unknown[]) => void };
let gtag: ReturnType<typeof vi.fn>;

beforeEach(() => {
  gtag = vi.fn();
  (window as W).gtag = gtag;
});
afterEach(() => {
  delete (window as W).gtag;
});

describe("analytics", () => {
  it("atualiza o consentimento do GA4", () => {
    updateConsent(true);
    updateConsent(false);
    expect(gtag).toHaveBeenNthCalledWith(1, "consent", "update", { analytics_storage: "granted" });
    expect(gtag).toHaveBeenNthCalledWith(2, "consent", "update", { analytics_storage: "denied" });
  });

  it("não quebra quando o gtag não existe", () => {
    delete (window as W).gtag;
    expect(() => trackEvent("x")).not.toThrow();
    expect(() => updateConsent(true)).not.toThrow();
  });

  it("registra contact_click para WhatsApp, e-mail, telefone e LinkedIn", () => {
    const Probe = () => {
      useContactTracking();
      return createElement(
        "section",
        { id: "contato" },
        createElement("a", { href: "https://wa.me/5500000000000", "data-testid": "wa" }),
        createElement("a", { href: "mailto:a@b.c", "data-testid": "mail" }),
        createElement("a", { href: "tel:+5500000000000", "data-testid": "tel" }),
        createElement("a", { href: "https://www.linkedin.com/in/x", "data-testid": "in" }),
        createElement("a", { href: "https://exemplo.com", "data-testid": "other" }),
      );
    };
    const { getByTestId } = render(createElement(Probe));
    for (const id of ["wa", "mail", "tel", "in", "other"]) fireEvent.click(getByTestId(id));

    const events = gtag.mock.calls.filter((c) => c[0] === "event").map((c) => c[2]);
    expect(events).toEqual([
      { method: "whatsapp", link_location: "contato" },
      { method: "email", link_location: "contato" },
      { method: "telefone", link_location: "contato" },
      { method: "linkedin", link_location: "contato" },
    ]);
  });

  it("prioriza data-track-location", () => {
    const Probe = () => {
      useContactTracking();
      return createElement("a", { href: "https://wa.me/1", "data-track-location": "botao_flutuante", "data-testid": "b" });
    };
    const { getByTestId } = render(createElement(Probe));
    fireEvent.click(getByTestId("b"));
    expect(gtag).toHaveBeenCalledWith("event", "contact_click", { method: "whatsapp", link_location: "botao_flutuante" });
  });
});
