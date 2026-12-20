# Verger — Plan de plantation

Application web d'une seule page pour suivre un verger et un jardin.
Elle est publiée comme Artifact claude.ai :
https://claude.ai/artifact/2BuEy32W5Dd3vWg3R51XeK

## Contenu

- `index.html` : la page complète (HTML, CSS et JavaScript en ligne).
- `assets/fond.svg` : fond neutre affiché tant qu'aucune photo aérienne n'a été importée.

## Fonctions

- **Carte** : photo aérienne zoomable, un repère par végétal, ajout par appui sur la carte,
  position GPS et guidage vers un arbre.
- **Agenda / fil** : tâches du mois par végétal (taille, récolte, traitements), à cocher.
- **Fiche de chaque végétal** : aperçu, calendrier, pollinisation, plantes compagnes,
  photos, journal, infos.
- **Pépinière** : suivi des semis, boutures et divisions (démarrage → reprise → élevage → prêt à planter).

## Données

Le dépôt ne contient que le code : aucune parcelle, aucune coordonnée, aucun inventaire.

La photo aérienne qui sert de fond n'est pas publiée. Elle s'importe une fois depuis
l'application (« Transférer les données » → *Fond de plan*) et reste dans le navigateur.
Les plantes, fiches et photos vivent dans la base de l'Artifact sur claude.ai, et dans
le navigateur du téléphone sur la version terrain.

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

Republier `index.html` sur l'URL de l'Artifact ci-dessus. Le fond de plan n'est pas
un fichier joint : il s'importe depuis l'application.

## Plantmap

Le dossier `plantmap/` contient une seconde application, installable sur Android :
https://peresremi-creator.github.io/Verger/plantmap/
