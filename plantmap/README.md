# Plantmap

Application web installable (PWA) pour cartographier et suivre les végétaux d'un
verger ou d'une forêt-jardin : photo aérienne, fiches, photos, GPS et météo.

**En ligne :** https://peresremi-creator.github.io/Verger/plantmap/
Sur Android, Chrome → ⋮ → *Ajouter à l'écran d'accueil*.

## Aucune donnée dans ce dépôt

Ce dossier ne contient que le code. Aucune parcelle, aucune coordonnée, aucun
inventaire n'y figure. L'application démarre vierge et se centre sur la position
GPS de l'appareil.

Les plantes, photos et réglages vivent dans l'IndexedDB du navigateur, sur le
téléphone, et n'en sortent jamais : il n'y a pas de serveur. Le bouton
⚙️ → *Exporter* produit une sauvegarde `.json` (photos comprises) que
⚙️ → *Importer* relit — c'est aussi par là qu'on charge un inventaire existant,
depuis un fichier que l'on garde privé.

*Importer* accepte aussi un export de l'application Verger (le dossier parent) :
les végétaux relevés au GPS gardent leur position mesurée, et ceux placés sur la
photo aérienne sont géoréférencés avec les mêmes repères de calage, au centimètre.
Photos, variétés, états et journaux suivent.

## Fonctions

- Fonds : ortho IGN, satellite Esri, plan IGN, OpenStreetMap, calque cadastral,
  ou import d'une vue aérienne personnelle (fonctionne hors ligne).
- Placement par visée, par GPS, ou par glissement des marqueurs.
- Fiche par végétal : espèce, variété, strate, état, date, hauteur, provenance,
  notes, photos prises à l'appareil.
- Météo de la parcelle : température, humidité et température du sol, 7 jours,
  alerte de gel.
- Hors ligne complet via service worker ; les tuiles déjà vues restent en cache.
- Relevé GPS moyenné : l'application écoute plusieurs secondes, écarte les mesures
  nettement moins précises que la meilleure et pondère le reste par 1/précision².
  La précision atteinte est affichée et enregistrée avec le végétal.
- Calendrier d'entretien déduit de l'espèce : taille, traitements, récolte, avec
  les fenêtres décalées selon l'altitude du site et le jour conseillé selon la
  météo (ni gel pour une taille, ni pluie avant un traitement). Chaque tâche
  ouvre une fiche : points d'attention, gestes, erreurs à éviter.

## Fichiers

`index.html` (Leaflet inclus, aucune dépendance externe) · `sw.js` ·
`manifest.webmanifest` · `icon-*.png`

Sous licence des choix de son auteur ; Leaflet est sous licence BSD-2-Clause.
