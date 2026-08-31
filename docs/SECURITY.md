# SECURITY — 749X.Dao

## Modèle de menace

Ce produit manipule des comptes utilisateurs (identifiants, emails), du contenu communautaire (liens référés, commentaires, réactions), et surtout des flux financiers réels (abonnements encaissés, récompenses mensuelles versées aux meilleurs référents). Le pire scénario : la compromission d'un compte ou la manipulation du système de classement permettant de détourner de l'argent réel — que ce soit via un compte piraté, une fraude sur les clics/réactions comptabilisés, ou une fuite des données de paiement des utilisateurs.

## Authentification & Contrôle d'accès

Rôles nécessaires dès le MVP : visiteur (non connecté, lecture seule), utilisateur inscrit gratuit, abonné, modérateur, administrateur — chacun avec le minimum de privilèges requis (référence OWASP A01 Broken Access Control).

- **Traité maintenant** : authentification à deux facteurs **obligatoire** avant toute action touchant l'argent (réclamer une récompense, modifier les coordonnées de versement) — risque Élevé, coût faible à intégrer dès le départ.
- **Traité maintenant** : limitation du nombre de tentatives de connexion (protection brute-force), sessions à durée de vie courte avec renouvellement — référence OWASP A07 Authentication Failures.
- **Accepté comme dette** : authentification à deux facteurs non obligatoire pour la simple navigation/consultation (risque Faible pour un compte sans accès à de l'argent) — à réévaluer si le volume d'utilisateurs grandit.

## Protection des données

- **Traité maintenant** : aucune donnée de paiement brute (numéro de carte, identifiants Mobile Money) n'est stockée par l'application — cette responsabilité est déléguée à l'agrégateur de paiement, l'application ne conserve qu'un identifiant de transaction. Chiffrement en transit (TLS) obligatoire sur l'ensemble du site, non négociable.
- **Traité maintenant** : chaque utilisateur ne peut consulter ou modifier que ses propres données de compte et ses propres soumissions — contrôle d'accès imposé au niveau de la base de données, pas seulement dans le code applicatif, pour qu'un bug applicatif ne puisse pas exposer les données d'un autre utilisateur.
- **Accepté comme dette (Moyen)** : politique de rétention précise (durée de conservation des données de classement et de paiement) reportée à la validation avec le professionnel fiscal déjà identifié dans le PRD — échéance : avant le premier versement réel.

## Code applicatif

- **Traité maintenant** : validation stricte côté serveur de tout lien soumis — seuls les domaines YouTube sont acceptés avant toute récupération de métadonnées, pour éviter qu'un lien malveillant fasse effectuer une requête arbitraire au serveur (risque de type SSRF, adjacent à OWASP A05 Injection).
- **Traité maintenant** : requêtes paramétrées systématiques, échappement de tout contenu utilisateur affiché à d'autres (commentaires, description de soumission) contre les injections de script (XSS).
- **Traité maintenant, risque Élevé spécifique au produit** : anti-fraude sur le comptage des clics — un clic d'un utilisateur sur sa propre vidéo référée ne compte pas, et un même compte ne peut faire compter qu'un clic par vidéo sur une période donnée. Sans ça, le système de récompense devient trivialement contournable dès le lancement.
- **Traité maintenant** : messages d'erreur génériques côté utilisateur, aucune fuite de détail technique interne (référence A10 Mishandling of Exceptional Conditions).

## Infra & Dépendances

- **Traité maintenant, non négociable** : aucun secret (clé API YouTube, identifiants du prestataire de paiement) en clair dans le code ou committé — gestion via variables d'environnement ou gestionnaire de secrets dès le premier commit.
- **Traité maintenant** : scan automatique des dépendances activé dès la mise en place du projet (coût faible, outils gratuits disponibles).
- **Accepté comme dette (Moyen)** : rate limiting et protection anti-abus complets en périphérie (WAF) reportés après le MVP — une limitation applicative basique suffit tant que le trafic reste faible ; à revoir dès que la stratégie de lancement (chaîne YouTube) génère un afflux notable.

## Conformité

- Le public visé est international dès le départ (potentiellement des utilisateurs européens) : bonnes pratiques RGPD appliquées par défaut (consentement explicite, droit à l'effacement du compte, minimisation des données collectées) même sans certitude d'utilisateurs UE immédiats — moins coûteux à intégrer maintenant qu'à corriger après coup.
- Obligations fiscales et réglementaires sur les versements (Bénin et pays des bénéficiaires internationaux) : **dette assumée explicitement**, à valider avec un professionnel avant l'activation réelle des paiements — voir Notes complémentaires du PRD.
- Certification SOC 2 : non applicable au stade actuel (produit grand public, pas de vente B2B).

## Supervision & Incidents

- **Traité maintenant, risque Élevé** : journal d'audit sur toutes les actions liées à l'argent (clics comptabilisés, calcul du classement, déclenchement des versements) — indispensable pour trancher un litige avec un utilisateur sur un montant, et cohérent avec la transparence déjà prévue dans le PRD (revenus et pool affichés publiquement).
- **Accepté comme dette (Moyen)** : alerting automatisé sur anomalies (pic soudain de clics sur un compte, typique d'une tentative de fraude) reporté après les premiers mois — une vérification manuelle mensuelle du classement avant versement suffit tant que le volume reste gérable.
- Plan de réponse minimal : capacité à geler un versement suspect avant son envoi, et procédure de communication publique en cas d'incident, cohérente avec la transparence déjà annoncée aux utilisateurs.

## Dette de sécurité assumée

- MFA non obligatoire pour la navigation simple (Faible) — à réévaluer avec la croissance.
- Alerting automatisé sur anomalies de fraude (Moyen) — vérification manuelle en attendant, à automatiser avant une croissance significative du volume.
- Rate limiting complet en périphérie (Moyen) — protection applicative basique en attendant.
- Politique de rétention précise et conformité fiscale/légale des versements (Élevé) — échéance ferme : avant le premier versement réel, validation obligatoire avec un professionnel.

---

**Règle non négociable, toujours valable** : aucun secret, clé API ou identifiant ne doit jamais apparaître en clair dans le code ou être committé dans le dépôt — même en dette assumée, ce point n'est jamais reporté.
