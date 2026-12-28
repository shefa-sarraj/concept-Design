// The contact letter is sent through WhatsApp: sending opens a chat with the studio,
// with the visitor's details and message already written, in the site's language.
// The visitor presses send in WhatsApp. There is no server.
import { CONTACT, TEXT } from './content';
import { tr } from './prefs';

export function letterLink(form) {
  const field = (n) => String(form.elements[n]?.value ?? '').trim();
  // The service as the visitor read it, not the option's value (English on phones).
  const service = form.elements.service?.selectedOptions[0]?.textContent.trim() ?? '';
  const lines = [
    tr(TEXT.whatsapp.hello),
    '',
    `${tr(TEXT.whatsapp.name)}: ${field('name')}`,
    `${tr(TEXT.letter.email)}: ${field('email')}`,
  ];
  if (field('phone')) lines.push(`${tr(TEXT.letter.phone)}: ${field('phone')}`);
  lines.push(`${tr(TEXT.letter.topic)}: ${service}`, '', field('message'));
  return `https://wa.me/${CONTACT.letterTo}?text=${encodeURIComponent(lines.join('\n'))}`;
}

// Call straight from the click or submit, so the browser lets the new tab open.
export function sendLetter(form) {
  window.open(letterLink(form), '_blank', 'noopener');
}
