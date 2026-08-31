# PRD — 749X.Dao

*Nom retenu : **749X.Dao**. « Dao » (道, dào) est la romanisation pinyin moderne du même mot que l'ancien « Tao » (romanisation Wade-Giles) — même caractère chinois, même prononciation, deux façons différentes de l'écrire en alphabet latin. Dans les fictions de cultivation (romans, donghua), le Dao désigne le chemin philosophique propre à un personnage — pas une technique ni un pouvoir, mais la conviction intérieure qui façonne ses choix, sa progression et ses percées. Choix graphique volontairement codé, dans l'esprit des noms déjà présents dans cette niche (9anime, 4chan) plutôt qu'un nom descriptif classique.*

## Problème

Les amateurs de contenus vidéo de niche et de longue durée — séries d'animation chinoise (donghua), microdramas, animés et séries de tous styles — passent plusieurs heures par jour à regarder ce type de contenu sur YouTube, parfois au fil de dizaines de saisons. Ils peinent pourtant à trouver de nouvelles vidéos qui correspondent précisément à leur goût : les algorithmes de recommandation généralistes de YouTube ne sont pas conçus pour ce niveau de spécificité thématique, que ce soit un sous-genre de cultivation (réincarnation, harem, immortalité) ou un format court comme le microdrama. Quand un fan découvre une pépite qui correspond exactement à ce qu'il aime, il n'a aucun endroit dédié où la cataloguer ni la partager avec d'autres fans du même style — la découverte repose sur le bouche-à-oreille dispersé sur des plateformes génériques mal adaptées à cette diversité de contenus.

## Solution

Une application mobile communautaire où les membres soumettent des liens de vidéos YouTube qu'ils apprécient, en les classant par genre/thème et en expliquant brièvement ce qu'ils ont aimé. L'application récupère automatiquement le titre et la miniature de la vidéo et les traduit en plusieurs langues, pour servir une communauté culturellement et linguistiquement diverse. Les membres peuvent parcourir ce catalogue par genre, commenter et réagir à chaque vidéo référée avec plusieurs types de réactions (à la manière de Facebook, plus nuancé qu'un simple j'aime/je n'aime pas). Un classement mensuel récompense les membres dont les recommandations génèrent le plus d'engagement réel (clics et réactions positives) au sein de l'application, avec des récompenses monétaires versées aux meilleurs contributeurs abonnés — transformant une passion déjà pratiquée au quotidien en source de revenu potentielle.

## Utilisateur cible

Des fans passionnés de contenu vidéo de niche à consommation intensive (plusieurs heures par jour), typiquement des séries d'animation chinoise ou des genres culturellement proches, frustrés par l'incapacité des plateformes généralistes à leur proposer du contenu vraiment adapté à leurs goûts spécifiques. Ce sont des personnes actives dans des communautés de fans, à l'aise pour partager leur avis et discuter de leurs découvertes, et pour les plus investies, motivées par la possibilité de gagner de l'argent en partageant ce qu'elles regardent déjà. Le public est international et multilingue dès le départ, avec un premier noyau attendu en Afrique de l'Ouest francophone.

## User Stories

1. En tant que visiteur non-inscrit, je veux parcourir le catalogue de vidéos référées, afin de découvrir du contenu sans créer de compte.
2. En tant qu'utilisateur inscrit (gratuit ou abonné), je veux voir les commentaires sur une vidéo référée, afin de me faire un avis avant de cliquer.
3. En tant qu'utilisateur inscrit, je veux soumettre un lien YouTube que j'apprécie, afin de le partager avec la communauté.
4. En tant qu'utilisateur qui soumet une vidéo, je veux la classer par genre/thème (réincarnation, harem, cultivation, culture, etc.) et ajouter un commentaire personnel expliquant ce que j'ai apprécié, afin d'aider les autres à décider de cliquer.
5. En tant qu'utilisateur, je veux filtrer et trier le catalogue par genre, afin de retrouver rapidement des vidéos qui correspondent à mon goût.
6. En tant qu'utilisateur, je veux voir le titre de la vidéo traduit dans ma langue, afin de comprendre le contenu même si la vidéo est dans une langue que je ne maîtrise pas.
7. En tant qu'utilisateur inscrit, je veux commenter et réagir à une vidéo référée avec plusieurs types de réactions (à la manière de Facebook), afin de partager un avis plus nuancé qu'un simple j'aime/je n'aime pas.
8. En tant qu'abonné, je veux consulter le classement mensuel des meilleurs référents selon les clics et réactions positives générés via l'application, afin de suivre ma position et celle des autres.
9. En tant qu'abonné classé parmi les 5 meilleurs référents du mois, je veux recevoir une part du pool de récompenses proportionnelle à mon classement, afin d'être rémunéré pour la qualité de mes recommandations.
10. En tant qu'utilisateur non-abonné dont une vidéo référée est bien classée, je veux voir le montant que j'aurais touché si j'avais été abonné, afin de comprendre concrètement l'intérêt de m'abonner.
11. En tant qu'abonné, je veux naviguer sans publicité, afin d'avoir une expérience plus agréable que les utilisateurs gratuits.
12. En tant qu'utilisateur inscrit, je veux recevoir une notification quand on répond à mon commentaire ou quand une vidéo que j'ai référée change de classement, afin de rester engagé dans la communauté.
13. En tant qu'utilisateur, je veux consulter un flux personnalisé de nouvelles vidéos correspondant aux genres que j'apprécie, afin de découvrir du nouveau contenu sans effort de recherche.
14. En tant que nouvel utilisateur, je veux voir un état vide clair quand le catalogue ou mes résultats de recherche ne contiennent rien, afin de comprendre quoi faire ensuite.
15. En tant qu'utilisateur, je veux qu'un lien invalide, privé ou supprimé sur YouTube soit signalé clairement dans le catalogue, afin de ne pas cliquer sur un lien mort.
16. En tant qu'utilisateur, je veux signaler une vidéo ou un commentaire inapproprié (illégal, pornographique, violent, haineux), afin d'aider à maintenir une communauté saine malgré l'absence de filtre par genre.
17. En tant qu'abonné, je veux voir de façon transparente le revenu total généré et la part réservée au pool de récompenses chaque mois, afin de faire confiance au système de classement et de paiement.
18. En tant qu'utilisateur, je veux voir le classement affiché dans un ordre décroissant clair, afin de comprendre ma position exacte et l'écart avec les autres.

## Critères de succès

- Un visiteur peut parcourir le catalogue et cliquer sur une vidéo référée sans créer de compte.
- Le titre et la miniature d'une vidéo soumise apparaissent automatiquement en moins de 10 secondes après la soumission du lien.
- Le classement mensuel des 5 meilleurs référents est publié et les récompenses versées dans les 7 jours suivant la fin du mois.
- Le revenu total du mois et la part exacte allouée au pool de récompenses sont affichés publiquement avant chaque versement.
- Un utilisateur peut filtrer le catalogue par genre et ne voir que les vidéos correspondantes.
- Aucune publicité n'est affichée à un abonné sur l'ensemble des pages de navigation.
- Un utilisateur non-abonné dont une vidéo entre dans le top 5 du mois voit affiché le montant qu'il aurait touché s'il avait été abonné.
- Le titre et la description affichés d'une vidéo soumise sont disponibles dans au moins 3 langues au lancement.

## Hors périmètre

- Hébergement des vidéos elles-mêmes : l'application ne référence que des liens YouTube, jamais de contenu hébergé directement.
- Partenariats formels avec les créateurs YouTube (item futur, pas MVP).
- Version web complète comme plateforme principale — le MVP cible une application mobile en priorité.
- Support complet multi-devises pour les abonnements et versements — un mode de paiement adapté à l'Afrique de l'Ouest francophone au lancement, extension internationale plus tard.
- Messagerie privée entre utilisateurs.
- Modération automatisée par intelligence artificielle — au MVP, modération manuelle et signalement communautaire uniquement.
- Comptabilisation des vues à partir du compteur public YouTube — seules les vues générées via l'application comptent pour le classement.
- Paiement ou récompense en cryptomonnaie.
- Partage égal des récompenses entre les 5 premiers — la répartition est toujours décroissante.

## Décisions d'implémentation

- Le classement combine le volume de clics valides et le taux de réactions positives plutôt qu'un simple ratio, pour qu'une vidéo avec très peu de clics ne domine pas injustement une vidéo avec un historique plus large.
- Les 5 premiers référents du mois reçoivent une part décroissante du pool (le 1er touche plus que le 5e).
- Le pool de récompenses du premier mois est fixé à 25 % des revenus réels générés ce mois-là, sans avance ni subvention externe. Ce taux est amené à diminuer les mois suivants puis à se stabiliser, selon un calendrier annoncé publiquement à l'avance.
- Tous les utilisateurs inscrits, abonnés ou non, peuvent référer des vidéos et apparaître dans le classement ; seuls les abonnés reçoivent effectivement le versement des récompenses.
- Les utilisateurs non-abonnés voient des publicités pendant leur navigation ; les abonnés n'en voient aucune.
- Toute vidéo référée doit être accompagnée d'au moins une catégorie de genre choisie dans une liste prédéfinie et extensible (réincarnation, harem, cultivation/immortalité, culture, etc.), et d'un court commentaire personnel du référent expliquant son appréciation.
- Aucune hiérarchie éditoriale entre les genres : tous sont traités à égalité dans la découverte et le classement.
- Un contenu signalé par la communauté et confirmé comme illégal, pornographique, violent ou haineux est retiré du catalogue.
- L'expérience est pensée mobile d'abord (navigation par onglets, écrans plein écran), dans un esprit familier proche des applications sociales et de streaming grand public (Facebook, Netflix) que la cible connaît déjà.

## Notes complémentaires

- Risque : dépendance à l'API YouTube pour récupérer titre et miniature — un changement de politique ou de quota de Google affecterait directement cette fonctionnalité.
- Risque produit classique de plateforme à deux faces (référents vs abonnés) au démarrage : mitigé par la stratégie de lancement prévue (chaîne YouTube existante de plusieurs milliers d'abonnés reconvertie, communauté fidélisée avant la fin du développement, pool de récompenses financé dès le premier mois par les revenus réels).
- Dépendance externe : les processeurs de paiement internationaux usuels (Stripe notamment) ne sont pas disponibles au Bénin ; la solution de paiement s'appuiera sur les moyens dominants en Afrique de l'Ouest (Mobile Money, agrégateurs locaux) — à détailler techniquement dans `/planifie`.
- Hypothèse : le premier noyau d'utilisateurs et d'abonnés proviendra majoritairement d'Afrique de l'Ouest francophone via la chaîne YouTube du fondateur, avant une éventuelle expansion internationale.
- Obligations fiscales et réglementaires (Bénin et pays des abonnés/bénéficiaires internationaux) à valider avec un professionnel avant l'activation réelle des paiements — repris en détail dans `/securise`.
- Item futur : partenariats officiels avec les créateurs YouTube dont le contenu est fréquemment référencé, une fois des données de trafic réelles disponibles pour appuyer la démarche.
- Item futur : réseau publicitaire standard comme source de revenu complémentaire côté utilisateurs gratuits.
