import { MessageCircle } from "lucide-react";

export function WhatsAppFloatingButton({ whatsapp }: { whatsapp: string }) {
  const message = encodeURIComponent(
    "Hi Om Traders, I'd like to know more about your products.",
  );

  return (
    <a
      href={`https://wa.me/${whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-success text-white shadow-floating transition-transform duration-300 hover:scale-110"
    >
      <MessageCircle size={26} />
    </a>
  );
}
