/**
 * Mail-Versand ueber SMTP (Google Workspace).
 * Anmeldung mit dem echten Konto, Absender ist der Alias.
 *
 * Grundsatz: KEINE Antworten im Mailtext. Nur Name, welcher Bogen und der
 * Link zum Notion-Eintrag. Die Antworten sind Gesundheitsdaten und gehoeren
 * nicht in ein Postfach.
 */
import nodemailer from 'nodemailer'
import type { Transporter } from 'nodemailer'

let transport: Transporter | null = null

function hole() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null
  if (!transport) {
    transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      secure: Number(SMTP_PORT ?? 587) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  }
  return transport
}

const ABSENDER = () => process.env.SMTP_FROM || process.env.SMTP_USER || ''

/** Hinweis an Angela: neuer Eingang. Ohne Antworten. */
export async function meldeEingang(opts: {
  name: string
  bogen: string
  notionUrl: string
  kundin: 'vorhanden' | 'neu' | 'fehlt'
  /* Kurze Hinweise zu CRM-Uebernahme und Kalorienrechner.
     Enthalten nur Feldnamen und Links, niemals Antwortwerte. */
  nachrichten?: string[]
}) {
  const t = hole()
  if (!t) { console.error('[mail] SMTP nicht eingerichtet'); return }
  const warnung =
    opts.kundin === 'vorhanden'
      ? ''
      : opts.kundin === 'neu'
        ? '\n\nNEU IM CRM: Zu dieser E-Mail gab es noch keinen Eintrag. Ich habe eine Kund*in mit Status „Anfrage" angelegt und verknüpft. Bitte prüf den Eintrag und ergänze die Paketbuchung.'
        : '\n\nACHTUNG: Der CRM-Eintrag konnte weder gefunden noch angelegt werden. Die Verknüpfung musst du von Hand setzen.'
  try {
    await t.sendMail({
      from: ABSENDER(),
      to: ABSENDER(),
      subject: `Neuer Fragebogen: ${opts.name} — ${opts.bogen}`,
      text:
        `${opts.name} hat den Fragebogen „${opts.bogen}" ausgefüllt.\n\n` +
        `Eingegangen: ${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })}\n` +
        `Eintrag ansehen: ${opts.notionUrl}` +
        warnung +
        (opts.nachrichten?.length ? '\n\n' + opts.nachrichten.map((n) => '• ' + n).join('\n') : '') +
        `\n\nDie Antworten stehen nur in Notion, nicht in dieser Mail.`,
    })
  } catch (e) {
    console.error('[mail] Hinweis an Angela fehlgeschlagen:', (e as Error).message)
  }
}

/** Bestaetigung an die Kund*in. Ohne Antworten. */
export async function bestaetige(opts: {
  an: string; vorname: string; bogen: string; weiterer?: string; abschluss?: string
}) {
  const t = hole()
  if (!t) return
  const weiter = opts.weiterer
    ? `\n\nEs fehlt noch ein kurzer zweiter Teil: ${opts.weiterer}`
    : opts.abschluss
      ? `\n\n${opts.abschluss}`
      : '\n\nIch schaue mir deine Antworten in Ruhe an und melde mich bei dir.'
  try {
    await t.sendMail({
      from: ABSENDER(),
      to: opts.an,
      subject: 'Dein Fragebogen ist angekommen',
      text:
        `Hallo ${opts.vorname},\n\n` +
        `danke — dein Fragebogen „${opts.bogen}" ist bei mir angekommen.` +
        weiter +
        `\n\nDeine Angaben liegen in meinem privaten Bereich und werden ausschließlich für deinen ` +
        `Fahrplan verwendet. Keine Weitergabe an Dritte. Wenn du möchtest, dass ich sie lösche, ` +
        `schreib mir einfach.\n\n` +
        `Herzlich\nAngela\n\nStay hungry. Never go hungry.`,
    })
  } catch (e) {
    console.error('[mail] Bestätigung fehlgeschlagen:', (e as Error).message)
  }
}

/** Fehlermeldung an Angela, wenn ein Eingang nicht gespeichert werden konnte. */
export async function meldeFehler(opts: { name: string; bogen: string; grund: string }) {
  const t = hole()
  if (!t) return
  try {
    await t.sendMail({
      from: ABSENDER(),
      to: ABSENDER(),
      subject: `FEHLER: Fragebogen von ${opts.name} konnte nicht gespeichert werden`,
      text:
        `Der Fragebogen „${opts.bogen}" von ${opts.name} konnte nicht in Notion angelegt werden.\n\n` +
        `Grund: ${opts.grund}\n\n` +
        `Die Person hat eine Fehlermeldung gesehen und kann es erneut versuchen. ` +
        `Ihr Zwischenstand ist im Browser erhalten geblieben.\n\n` +
        `Prüf, ob die Notion-Connection noch mit der Datenbank verbunden ist.`,
    })
  } catch (e) {
    console.error('[mail] Fehlermeldung fehlgeschlagen:', (e as Error).message)
  }
}
