# DESIGN — 749X.Dao

*Révisé suite aux corrections du retour utilisateur : application mobile (plus web), esthétique demandée explicitement comme un mélange Facebook × Netflix, réactions multiples façon Facebook plutôt qu'un simple j'aime/je n'aime pas.*

## Proposition

**AESTHETIC : hybride social × streaming, mobile d'abord** — Facebook pour la couche sociale et la structure de navigation (familière, rassurante, on sait immédiatement où cliquer), Netflix pour la couche contenu (fond sombre pensé pour regarder des vignettes vidéo pendant des heures, énergie visuelle sur ce qui est populaire/tendance). Concrètement : un bleu proche de celui de Facebook porte les actions et la navigation (s'abonner, réagir, onglets), un rouge proche de celui de Netflix porte l'énergie du contenu (badges de classement, mise en avant), sur un fond quasi-noir neutre façon interface de streaming.

**DECORATION : intentionnel** — cartes vidéo en pleine largeur façon fil Facebook pour le flux communautaire (soumissions, commentaires), rangées horizontales défilantes par genre façon Netflix pour la découverte. Pas d'encadré à coin arrondi + bordure gauche colorée ; la miniature reste l'élément dominant de chaque carte.

**LAYOUT : mobile d'abord, navigation par onglets** — barre de navigation basse à 5 entrées : Catalogue, Rechercher, Soumettre (bouton central mis en avant), Classement, Profil. L'écran d'accueil s'organise en rangées horizontales par genre (comme les rangées Netflix), avec un fil vertical secondaire pour l'activité communautaire récente (commentaires, réactions) dans l'esprit d'un fil Facebook.

**COLOR** (en oklch) :
- Fond principal : `oklch(0.14 0 0)` — noir neutre façon interface de streaming, sans teinte dominante.
- Surface carte : `oklch(0.19 0 0)`.
- Texte principal : `oklch(0.96 0 0)`.
- Texte secondaire : `oklch(0.65 0 0)`.
- Bleu (actions, navigation, réactions, abonnement) : `oklch(0.55 0.19 258)` — proche du bleu Facebook.
- Rouge (classement, contenu tendance, badges) : `oklch(0.55 0.22 25)` — proche du rouge Netflix.

*SAFE* : fond neutre sombre + un accent par fonction (bleu = action sociale, rouge = contenu/classement) — distinction claire entre "ce qui est une interaction" et "ce qui est du contenu chaud", cohérent sur un écran de taille mobile où l'espace est limité.
*RISK, à dire franchement* : mélanger deux palettes de marques mondialement reconnaissables (Facebook, Netflix) fait courir le risque que le produit se lise comme une imitation des deux plutôt que comme sa propre identité — c'est le compromis assumé d'une demande explicite. Pour limiter ce risque, aucun logo, wordmark ou élément d'interface propre à Facebook/Netflix n'est repris : seule la logique de couleur et de structure de navigation s'en inspire.

**TYPOGRAPHIE** : titres et éléments d'accroche en *Archivo* (sans-serif à forte présence, grotesque bold — le registre "plateforme de streaming"), interface et corps de texte en *Manrope* (lisible, neutre, registre "application sociale"). Les langues hors alphabet latin s'appuient sur les polices système pour rester lisibles.

**SPACING** : rythme mobile serré mais respirant — grille de base 8px, 16px de marge latérale d'écran, 12px de gouttière entre cartes d'une même rangée.

**MOTION** : léger effet d'agrandissement au toucher sur une carte de rangée (façon Netflix), petite animation de "pop" sur le bouton de réaction au tap (façon Facebook) — reste discret ailleurs.

## Aperçu

Voir `docs/design-preview.html` — spécimen typographique, palette de couleurs et un mockup d'écran mobile (catalogue + réactions).
