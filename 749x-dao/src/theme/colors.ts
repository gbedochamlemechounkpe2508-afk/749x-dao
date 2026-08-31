/**
 * Palette de l'application, convertie depuis docs/DESIGN.md (valeurs oklch)
 * en sRGB hexadécimal, parce que React Native StyleSheet ne comprend pas
 * la fonction CSS oklch(). Si la palette de docs/DESIGN.md change, régénérer
 * ces valeurs avec la même formule de conversion (voir historique de commit).
 */
export const colors = {
  /** oklch(0.14 0 0) — fond principal, noir neutre façon interface de streaming */
  background: '#090909',
  /** oklch(0.08 0 0) — fond de page le plus profond (utilisé par l'aperçu design) */
  backgroundDeep: '#020202',
  /** oklch(0.19 0 0) — surface de carte */
  card: '#141414',
  /** oklch(0.28 0 0) — séparateurs / bordures discrètes */
  border: '#292929',
  /** oklch(0.96 0 0) — texte principal */
  text: '#f2f2f2',
  /** oklch(0.65 0 0) — texte secondaire */
  textDim: '#8f8f8f',
  /** oklch(0.55 0.19 258) — bleu : actions, navigation, réactions, abonnement */
  blue: '#156cdd',
  /** oklch(0.55 0.22 25) — rouge : classement, contenu tendance, badges */
  red: '#d40924',
} as const;

export type ColorToken = keyof typeof colors;
