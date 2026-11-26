import { site, whatsappHref } from '@/content/site';

export function WhatsAppButton() {
  return (
    <>
      <a className="side-tab" href={site.catalogueHref} download aria-label="Download the Minhas Metals catalogue (PDF)">
        Download catalogue
        <i aria-hidden="true">↓</i>
      </a>
      <a className="wa-btn" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat with Minhas Metals on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9.2 7.8c-.4 0-.9.4-.9 1.3 0 2.9 3.3 6.4 6.6 6.6.9 0 1.4-.6 1.4-1l-.1-.8-1.9-.9-.9.9c-1.1-.4-2.2-1.5-2.7-2.6l.9-.9-.8-1.9-.9-.1Z" fill="currentColor" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </>
  );
}
