// The line under the contact letter once it is sent, on the laptop and the phone.
//   sent      opened in WhatsApp (no API)
//   received  saved in the studio's inbox
//   check     the API refused a field, which is now highlighted
//   failed    the API could not take it: offer WhatsApp, with the letter written
import { TEXT } from '../../lib/content';
import { tr } from '../../lib/prefs';

export default function LetterNote({ note, wa }) {
  if (!note) return null;
  if (note === 'failed')
    return (
      <span>
        {tr(TEXT.letter.failed)}{' '}
        <a className="letter-wa" href={wa} target="_blank" rel="noopener noreferrer">
          {tr(TEXT.letter.onWhatsapp)}
        </a>
      </span>
    );
  return <span>{tr(TEXT.letter[note])}</span>;
}
