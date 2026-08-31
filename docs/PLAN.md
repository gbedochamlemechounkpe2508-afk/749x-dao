# Plan : 749X.Dao — MVP

> PRD source : `docs/PRD.md`
> Rédigé sans validation interactive (session automatisée) — découpage proposé à valider au retour de l'utilisateur.

## Décisions architecturales

- **Forme du produit** : application mobile (Android/iOS), navigation par onglets en bas d'écran — Catalogue, Rechercher, Soumettre (bouton central mis en avant), Classement, Profil — plus les écrans secondaires Fiche vidéo et Abonnement, accessibles depuis ces onglets. Pas de version web complète au MVP.
- **Schéma (formes clés)** :
  - `Utilisateur` — identifiant, email, statut d'abonnement, langue préférée.
  - `VideoReferee` — lien YouTube, titre/miniature récupérés, traductions, genre(s), commentaire du référent, référent, date de soumission.
  - `Genre` — catégorie extensible (réincarnation, harem, cultivation/immortalité, culture, microdrama, ...).
  - `ClicValide` — utilisateur, vidéo référée, horodatage ; unique par (utilisateur, vidéo, mois) ; exclut le clic du référent sur sa propre soumission.
  - `Reaction` — type de réaction (plusieurs types possibles, à la manière de Facebook — pas un simple like/dislike binaire), utilisateur, vidéo référée.
  - `Commentaire` — texte, utilisateur, vidéo référée.
  - `PeriodeClassement` — mois, revenu total, pourcentage alloué au pool, montant du pool.
  - `RecompenseVersee` — période, référent, rang, montant.
- **Authentification/autorisation** : compte requis pour toute action d'écriture (soumettre, commenter, aimer) ; navigation et visionnage du catalogue possibles sans compte. Double authentification obligatoire spécifiquement avant toute action touchant l'argent (réclamer une récompense, modifier les coordonnées de versement), conformément à `docs/SECURITY.md`.
- **Frontières des services tiers** : API YouTube (métadonnées uniquement, jamais d'hébergement vidéo) ; service de traduction automatique des titres/descriptions ; agrégateur de paiement Mobile Money/carte adapté à l'Afrique de l'Ouest francophone (Stripe explicitement écarté, indisponible au Bénin) ; réseau publicitaire standard pour les utilisateurs non-abonnés.

---

## Phase 1 : Parcourir et découvrir le catalogue

**User stories** : US-1, US-5, US-6, US-14, US-15

### Ce qu'on livre

Un visiteur, sans compte, arrive sur le catalogue, voit les vidéos référées (titre traduit, miniature, genre), peut filtrer par genre. Un état vide clair s'affiche si un filtre ne retourne rien ; un lien devenu invalide, privé ou supprimé sur YouTube est signalé visuellement plutôt que de mener à une erreur.

### Critères d'acceptation

- [ ] Le catalogue affiche au moins les vidéos de démonstration chargées au départ, avec titre et miniature.
- [ ] Le filtre par genre restreint correctement la liste affichée.
- [ ] Un filtre sans résultat affiche un état vide compréhensible, pas une page blanche.
- [ ] Une vidéo dont le lien YouTube est mort affiche un signal visuel clair au lieu d'un lien cassé silencieux.

## Bloquée par

- Aucune — démarrable immédiatement.

---

## Phase 2 : Comptes utilisateurs et soumission de vidéos

**User stories** : US-3, US-4, US-16

### Ce qu'on livre

Création de compte et connexion. Un utilisateur connecté peut soumettre un lien YouTube, le classer par genre, ajouter un commentaire personnel expliquant son appréciation ; le titre et la miniature sont récupérés automatiquement. Un utilisateur peut signaler une vidéo ou un commentaire inapproprié.

### Critères d'acceptation

- [ ] Un visiteur peut créer un compte et se connecter.
- [ ] Un utilisateur connecté peut soumettre un lien YouTube avec au moins un genre et un commentaire.
- [ ] Le titre et la miniature apparaissent automatiquement en moins de 10 secondes après soumission.
- [ ] Un signalement de contenu est enregistré et consultable côté modération.

## Bloquée par

- Phase 1 (le catalogue doit exister pour intégrer les nouvelles soumissions).

---

## Phase 3 : Interaction communautaire

**User stories** : US-2, US-7, US-12

### Ce qu'on livre

Un utilisateur connecté peut consulter, écrire des commentaires, réagir (plusieurs types de réaction, façon Facebook) à une vidéo référée, et reçoit une notification quand on répond à son commentaire.

### Critères d'acceptation

- [ ] Les commentaires d'une vidéo sont visibles par tout utilisateur connecté.
- [ ] Un utilisateur connecté peut poster un commentaire et réagir à une vidéo avec au moins deux types de réaction distincts.
- [ ] Une réponse à un commentaire génère une notification pour son auteur.

## Bloquée par

- Phase 2 (nécessite des comptes et des vidéos soumises).

---

## Phase 4 : Suivi des clics et classement pondéré

**User stories** : US-8, US-18

### Ce qu'on livre

Chaque clic valide sur un lien référé est comptabilisé une seule fois par utilisateur, par vidéo, par mois — le clic du référent sur sa propre soumission ne compte jamais. Un score de classement combine le volume de clics valides et le taux de réactions positives (pas un simple ratio). Le classement mensuel est affiché dans un ordre décroissant clair.

### Critères d'acceptation

- [ ] Un clic sur le lien d'une vidéo référée est enregistré comme clic valide, sauf s'il provient du référent lui-même ou d'un doublon du même utilisateur ce mois-ci.
- [ ] Le score de classement d'une vidéo à fort volume de clics avec bon taux de réactions positives dépasse celui d'une vidéo à très faible volume même à 100 % de réactions positives.
- [ ] Le classement mensuel affiche les référents en ordre décroissant de score.

## Bloquée par

- Phase 3 (le score dépend des réactions) et Phase 2 (les clics portent sur des vidéos soumises).

---

## Phase 5 : Abonnement freemium

**User stories** : (décision d'implémentation du PRD — accès freemium)

### Ce qu'on livre

Un utilisateur connecté peut souscrire un abonnement payant via un moyen de paiement local (Mobile Money/carte). Son statut d'abonné est reflété dans son compte et disponible pour les autres fonctionnalités (récompenses, publicité).

### Critères d'acceptation

- [ ] Un utilisateur peut souscrire un abonnement et voir son statut passer à « abonné ».
- [ ] Un utilisateur peut résilier ou consulter l'état de son abonnement depuis son compte.
- [ ] Le paiement passe par un moyen adapté à l'Afrique de l'Ouest francophone (pas de dépendance à un processeur indisponible au Bénin).

## Bloquée par

- Phase 2 (comptes utilisateurs).

---

## Phase 6 : Versement des récompenses

**User stories** : US-9, US-10, US-17

### Ce qu'on livre

À la fin de chaque mois, les 5 meilleurs référents abonnés reçoivent une part décroissante du pool de récompenses, fixé à 25 % du revenu réel généré ce mois-là. Un référent non-abonné bien classé voit le montant qu'il aurait touché s'il avait été abonné. Le revenu total et le montant du pool sont affichés publiquement avant chaque versement.

### Critères d'acceptation

- [ ] Le pool du mois est calculé comme 25 % du revenu réel encaissé, jamais avancé de trésorerie externe.
- [ ] Les 5 meilleurs référents abonnés reçoivent un montant décroissant selon leur rang (le 1er plus que le 5e).
- [ ] Un référent non-abonné dans le top 5 voit affiché le montant qu'il aurait perçu s'il avait été abonné.
- [ ] Le revenu total et la part allouée au pool sont visibles publiquement avant le versement.
- [ ] Le versement est effectué dans les 7 jours suivant la fin du mois.

## Bloquée par

- Phase 4 (classement) et Phase 5 (statut d'abonnement, pour déterminer l'éligibilité réelle au versement).

---

## Phase 7 : Publicité pour les utilisateurs non-abonnés

**User stories** : US-11

### Ce qu'on livre

Un utilisateur non-abonné voit des publicités pendant sa navigation ; un abonné n'en voit aucune sur l'ensemble des pages.

### Critères d'acceptation

- [ ] Un utilisateur non-abonné voit un emplacement publicitaire actif sur les pages principales.
- [ ] Un abonné ne voit aucune publicité, sur aucune page.

## Bloquée par

- Phase 5 (le statut d'abonnement doit exister pour distinguer les deux expériences).

---

## Phase 8 : Flux personnalisé

**User stories** : US-13

### Ce qu'on livre

Un utilisateur connecté voit un flux de nouvelles vidéos correspondant aux genres qu'il a déjà aimés, en complément du catalogue général.

### Critères d'acceptation

- [ ] Le flux personnalisé ne propose que des vidéos dont le genre correspond aux réactions positives déjà données par l'utilisateur.
- [ ] Un utilisateur sans historique de réactions voit un flux par défaut cohérent (pas un flux vide).

## Bloquée par

- Phase 3 (nécessite des réactions existantes) et Phase 1 (catalogue).

---

*Hors plan (voir Hors périmètre du PRD)* : partenariats créateurs formalisés, version web complète, modération automatisée par IA, multi-devises complet. Ces items restent en Notes complémentaires du PRD pour une itération future.
