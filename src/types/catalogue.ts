/**
 * Types du catalogue — voir docs/PLAN.md, section "Décisions architecturales"
 * (schéma `VideoReferee` / `Genre`) et docs/PRD.md.
 */

/** Identifiant de genre. Liste extensible par design (voir PRD, Décisions d'implémentation). */
export type GenreId = 'reincarnation' | 'harem' | 'cultivation' | 'culture' | 'microdrama' | string;

export interface Genre {
  id: GenreId;
  label: string;
}

export interface VideoReferee {
  id: string;
  /** Titre récupéré automatiquement depuis YouTube (traduit — Phase 1 utilise des données de démo). */
  title: string;
  thumbnailUrl: string;
  genres: GenreId[];
  /** Court commentaire personnel du référent expliquant son appréciation (US-4). */
  referrerComment?: string;
  referrerHandle?: string;
  /**
   * Lien YouTube devenu invalide, privé ou supprimé (US-15).
   * En Phase 1, ce champ est simulé dans les données de démo ; en Phase 2+,
   * il sera déterminé par une vérification périodique côté serveur.
   */
  isLinkBroken?: boolean;
}
