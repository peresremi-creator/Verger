# Verger — Plan de plantation Mardore

Application web d'une seule page pour suivre le verger et le jardin de Mardore.
Elle est publiée comme Artifact claude.ai :
https://claude.ai/artifact/2BuEy32W5Dd3vWg3R51XeK

## Contenu

- `index.html` : la page complète (HTML, CSS et JavaScript en ligne).
- `assets/parcelle.jpg` : photo aérienne de la parcelle (847 × 552) qui sert de fond à la carte.

## Fonctions

- **Carte** : photo aérienne zoomable, un repère par végétal, ajout par appui sur la carte,
  position GPS et guidage vers un arbre.
- **Agenda / fil** : tâches du mois par végétal (taille, récolte, traitements), à cocher.
- **Fiche de chaque végétal** : aperçu, calendrier, pollinisation, plantes compagnes,
  photos, journal, infos.
- **Pépinière** : suivi des semis, boutures et divisions (démarrage → reprise → élevage → prêt à planter).

## Données

Les données vivent dans la base partagée de l'Artifact (collections `plantes`, `fiches`,
`photos`, `pepiniere`, `conseils`, `reglages`), pas dans ce dépôt.
Le dépôt ne contient que le code de la page.

## Version terrain (GPS)

claude.ai bloque l'accès au GPS dans ses pages. La même page est donc aussi servie par
GitHub Pages, où la localisation fonctionne : https://peresremi-creator.github.io/Verger/

Hors de claude.ai, les données restent dans le navigateur du téléphone. Le bouton
« Transférer les données » (flèches dans la barre du haut) exporte tout le verger en `.json`
(photos comprises) et réimporte un tel fichier. L'import ajoute et remplace par identifiant,
il ne supprime rien.

Activation (une fois) : Settings → Pages → « Deploy from a branch », branche
`claude/projet-verger-s0x1xy`, dossier `/ (root)`.

## Publier une nouvelle version

Republier `index.html` sur l'URL de l'Artifact ci-dessus, avec `assets/parcelle.jpg`
dans les fichiers joints (chemin publié `assets/parcelle.jpg`).
