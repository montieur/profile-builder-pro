import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;
const getGtag = () => (window as Window & { gtag?: Gtag }).gtag;

export const updateConsent = (granted: boolean) => {
  getGtag()?.("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
};

export const trackEvent = (name: string, params: Record<string, string> = {}) => {
  getGtag()?.("event", name, params);
};

const classify = (href: string): string | null => {
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("tel:")) return "telefone";
  try {
    const host = new URL(href, window.location.href).hostname;
    if (host === "wa.me") return "whatsapp";
    if (host.endsWith("linkedin.com")) return "linkedin";
  } catch {
    /* href inválido: ignora */
  }
  return null;
};

/** Evento GA4 `contact_click` em links de WhatsApp, e-mail, telefone e LinkedIn.
 *  Respeita o consentimento: sem "granted", o GA4 não grava cookies. */
export const useContactTracking = () => {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const method = classify(a.getAttribute("href") ?? "");
      if (!method) return;
      const place = a.getAttribute("data-track-location") || a.closest("section[id]")?.id || "pagina";
      trackEvent("contact_click", { method, link_location: place });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
};
