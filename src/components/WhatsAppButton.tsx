import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5583996555296?text=" +
  encodeURIComponent("Olá, Jordy! Vi seu portfólio e gostaria de conversar.");

const WhatsAppButton = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    data-track-location="botao_flutuante"
    aria-label="Conversar no WhatsApp"
    className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110 glow-effect"
  >
    <MessageCircle size={26} />
  </a>
);

export default WhatsAppButton;
