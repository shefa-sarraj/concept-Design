// The contact letter. With an API (VITE_API_URL), sending saves it in the studio's
// inbox. Without one, or if the API cannot take it, it goes through WhatsApp: a chat
// with the studio opens, with the visitor's details and message already written,
// in the site's language.
import { api, API_URL } from './api';
import { CONTACT, TEXT } from './content';
import { getLang, tr } from './prefs';

export const hasApi = Boolean(API_URL);

const field = (form, n) => String(form.elements[n]?.value ?? '').trim();

export function letterLink(form) {
  // The service as the visitor read it, not the option's value (English on phones).
  const service = form.elements.service?.selectedOptions[0]?.textContent.trim() ?? '';
  const lines = [
    tr(TEXT.whatsapp.hello),
    '',
    `${tr(TEXT.whatsapp.name)}: ${field(form, 'name')}`,
    `${tr(TEXT.letter.email)}: ${field(form, 'email')}`,
  ];
  if (field(form, 'phone')) lines.push(`${tr(TEXT.letter.phone)}: ${field(form, 'phone')}`);
  lines.push(`${tr(TEXT.letter.topic)}: ${service}`, '', field(form, 'message'));
  return `https://wa.me/${CONTACT.letterTo}?text=${encodeURIComponent(lines.join('\n'))}`;
}

// Call straight from the click or submit, so the browser lets the new tab open.
export function sendLetter(form) {
  window.open(letterLink(form), '_blank', 'noopener');
}

// Sends the letter to the API. Resolves to one of:
//   { ok: true }                    saved in the inbox
//   { ok: false, fields: ['email'] } the API refused these fields
//   { ok: false }                   the API could not be reached, or failed
export async function postLetter(form) {
  const select = form.elements.service;
  const letter = {
    name: field(form, 'name'),
    email: field(form, 'email'),
    phone: field(form, 'phone'),
    // The API takes the service in English, whatever language the visitor reads.
    service: CONTACT.topics[select?.selectedIndex ?? 0] ?? CONTACT.topics[0],
    message: field(form, 'message'),
    lang: getLang(),
  };
  try {
    const response = await api('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(letter),
    });
    if (response.ok) return { ok: true };
    if (response.status === 422) {
      const { detail = [] } = await response.json();
      const fields = detail.map((d) => d.loc?.[1]).filter((n) => n in letter);
      if (fields.length) return { ok: false, fields: [...new Set(fields)] };
    }
  } catch {
    // Offline, asleep or timed out: fall through to WhatsApp.
  }
  return { ok: false };
}
