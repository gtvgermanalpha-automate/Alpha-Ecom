import { siteConfig } from "@/lib/site";

/**
 * Floating WhatsApp chat button, bottom right on every page. It only renders
 * when a number is set under Site settings in the CMS; clearing the field
 * hides it again.
 */
export function WhatsAppButton() {
  const number = ((siteConfig as { whatsapp?: string }).whatsapp ?? "").replace(/\D/g, "");
  if (!number) return null;
  return (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgba(11,11,34,0.5)] outline-offset-4 transition-transform duration-200 ease-out hover:scale-105 active:scale-95 print:hidden"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden>
        <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.87L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2Zm0 1.67a8.23 8.23 0 1 1-4.2 15.3l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1 7-12.59Zm-3.3 3.6c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.27 0 1.34.97 2.63 1.11 2.81.13.18 1.87 3 4.63 4.09.65.28 1.16.45 1.55.57.65.21 1.25.18 1.72.11.52-.08 1.61-.66 1.84-1.3.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.31-.27-.14-1.61-.8-1.86-.89-.25-.09-.43-.13-.61.14-.18.27-.7.88-.86 1.07-.16.18-.32.2-.59.07a7.4 7.4 0 0 1-2.18-1.35 8.2 8.2 0 0 1-1.51-1.88c-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.6-1.46-.83-2-.21-.52-.43-.45-.6-.46l-.55-.03Z" />
      </svg>
    </a>
  );
}
