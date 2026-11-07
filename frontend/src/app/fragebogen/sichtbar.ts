/**
 * Fragen, die nur fuer Frauen oder nur fuer Maenner gelten (z. B. Bart, Make-up,
 * Zyklus). Wird im Browser (ausblenden) und auf dem Server (Antworten verwerfen)
 * gleich verwendet.
 *
 * Regel: ausgeblendet wird nur, wenn das andere Geschlecht angegeben ist.
 * Ohne Angabe oder bei „divers / keine Angabe" erscheint alles.
 */

export type NurFuer = 'weiblich' | 'männlich'

export function istSichtbar(
  frage: { nurFuer?: NurFuer },
  antworten: Record<string, unknown>,
  geschlechtFeld?: string,
): boolean {
  if (!frage.nurFuer || !geschlechtFeld) return true
  const anderes = frage.nurFuer === 'weiblich' ? 'männlich' : 'weiblich'
  return antworten[geschlechtFeld] !== anderes
}
