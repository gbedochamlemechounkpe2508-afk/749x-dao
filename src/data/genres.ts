import { Genre } from '../types/catalogue';

/**
 * Genres de démonstration pour la Phase 1 — liste extensible en base
 * une fois Supabase branché (Phase 2). Aucune hiérarchie éditoriale entre
 * genres (PRD, Décisions d'implémentation).
 */
export const GENRES: Genre[] = [
  { id: 'cultivation', label: 'Cultivation / Immortalité' },
  { id: 'reincarnation', label: 'Réincarnation' },
  { id: 'microdrama', label: 'Microdrama' },
  { id: 'culture', label: 'Culture' },
  { id: 'harem', label: 'Harem' },
];
