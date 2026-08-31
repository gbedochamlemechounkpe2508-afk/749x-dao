import { VideoReferee } from '../types/catalogue';

/**
 * Vidéos de démonstration chargées au démarrage — Phase 1 (docs/PLAN.md).
 * Critère d'acceptation : "Le catalogue affiche au moins les vidéos de
 * démonstration chargées au départ, avec titre et miniature."
 *
 * Les miniatures utilisent un service de placeholder déterministe (pas de
 * vraies vidéos YouTube ici) : à partir de la Phase 2, titre et miniature
 * seront récupérés automatiquement depuis l'API YouTube au moment de la
 * soumission d'un lien réel.
 *
 * Remarque volontaire : la vidéo "5" simule un lien mort pour exercer le
 * critère d'acceptation "Une vidéo dont le lien YouTube est mort affiche
 * un signal visuel clair". Le genre "harem" n'a volontairement aucune
 * vidéo associée ici, pour pouvoir exercer l'état vide du filtre par genre.
 */
export const DEMO_VIDEOS: VideoReferee[] = [
  {
    id: '1',
    title: 'Saison 25 — L\'Ascension du Maître Déchu',
    thumbnailUrl: 'https://picsum.photos/seed/749xdao-1/400/225',
    genres: ['cultivation'],
    referrerHandle: '@lemec_c',
    referrerComment: 'La meilleure arc de progression de la saison, sans débat.',
  },
  {
    id: '2',
    title: 'Pavillon Céleste — Ép. 12',
    thumbnailUrl: 'https://picsum.photos/seed/749xdao-2/400/225',
    genres: ['cultivation', 'reincarnation'],
    referrerHandle: '@nova.reads',
    referrerComment: 'Le twist de mi-saison change tout le sens de l\'histoire.',
  },
  {
    id: '3',
    title: 'Renaître Seigneur',
    thumbnailUrl: 'https://picsum.photos/seed/749xdao-3/400/225',
    genres: ['reincarnation'],
    referrerHandle: '@kai_watches',
    referrerComment: 'Animation un peu inégale mais l\'histoire vaut le coup.',
  },
  {
    id: '4',
    title: 'Le Contrat Secret — Ép. 1',
    thumbnailUrl: 'https://picsum.photos/seed/749xdao-4/400/225',
    genres: ['microdrama'],
    referrerHandle: '@sora.picks',
    referrerComment: 'Format court parfait pour une pause déjeuner.',
  },
  {
    id: '5',
    title: 'Retour à Séoul — Ép. 3',
    thumbnailUrl: 'https://picsum.photos/seed/749xdao-5/400/225',
    genres: ['microdrama'],
    referrerHandle: '@sora.picks',
    referrerComment: 'Lien signalé par la communauté — vidéo retirée par la chaîne.',
    isLinkBroken: true,
  },
  {
    id: '6',
    title: 'Légendes et Rites d\'un Empire Oublié',
    thumbnailUrl: 'https://picsum.photos/seed/749xdao-6/400/225',
    genres: ['culture'],
    referrerHandle: '@lemec_c',
    referrerComment: 'Un vrai travail de fond sur le contexte historique.',
  },
];
