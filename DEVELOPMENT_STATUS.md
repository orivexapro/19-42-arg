# État du développement — 19:41

## Paris-Braise FINAL R01 · 1er décembre 2026

Validation graphique reçue pour R06 (« R062 » dans le message). L’archive R06 de référence a été vérifiée avant production. Les cinq pistes séparées, le mix stéréo, la capture native du bureau et la scène sœur Full HD sont enregistrés. Les contrôles de pose sur 480 images retrouvent la même empreinte pour les trajectoires. Le mix mesure −33,8 LUFS / −16,2 dBTP.

**Contrôle du lecteur avant encodage.** Chrome a lu la copie de revue sur le nouveau lecteur pendant le rendu du master. L’essai réel en plein écran à 800 × 600 a révélé un bouton de fermeture hors champ et la Corbeille sous la barre des tâches. Le placement corrigé permet de sélectionner, ouvrir et fermer les six icônes, de restaurer les Archives et d’ouvrir un document. Le parcours de revue a ensuite réussi, y compris reprise de sauvegarde et accès au bureau après une erreur vidéo simulée. La suite Node compte 45 tests réussis.

**2 décembre 2026.** Les 480 PNG natifs sont terminés et ont été récupérés (948 899 346 octets). Ils ont servi à encoder le master de 25 335 466 octets et la copie web de 6 125 429 octets. Un bref grincement enregistré sous CC0 accompagne l’ouverture à 1,81 s. La copie des flux H.264 a préservé les images lors de ce dernier ajustement audio. Mix final −33,7 LUFS, −16,2 dBTP. Les changements de production jusqu’à e1c6de4 (magazine et reprise des sauvegardes) ont été repris lors de l’intégration.

**Livrables.** Master dans `assets/cinematic/masters/`, vidéo du jeu et affiche dans `assets/intro/`, images dans `assets/cinematic/braise-final-r01/`. La scène et les cinq pistes restent modifiables. Utiliser `scripts/archive_final_r01.py` pour réunir les fichiers versionnés et les 480 PNG dans une archive dotée d’un manifeste SHA-256. L’archive complète contient 605 ressources, le manifeste SHA-256 et la révision Git. Contrôle CRC intégral réussi. Les copies du master et du ZIP dans `OneDrive/Documents/19-41-production` ont les mêmes empreintes que les originaux. La synchronisation sur les serveurs OneDrive n’a pas été vérifiée. Le ZIP R06 dans les deux emplacements conserve son empreinte d’origine.

**Publication vérifiée.** La révision du jeu est `3fe97465a23a9967d0c23776f4d00ded1fb4e2d8`. [GitHub Pages a déployé cette révision](https://github.com/orivexapro/19-42-arg/actions/runs/46902541018). Sur [le jeu public](https://orivexapro.github.io/19-42-arg/), Chrome a lu les 16 secondes en plein écran avec audio, 480 images décodées, aucune image perdue et aucune attente après démarrage. Les six applications, l’ouverture d’un fichier, la barre des tâches, la reprise de partie, les commandes de relecture, la langue et le passage au bureau en cas d’erreur vidéo ont été exercés. La suite Node a réussi ses 51 tests. Les MP4 publics ont été téléchargés et comparés aux originaux.

| Fichier | SHA-256 |
| --- | --- |
| Master HQ | `7c5c064915a78b0b850c6b1e0c23f5c3b64b3e879780b6b83bec3f4e88bd63d3` |
| Copie web | `93da18dd52419184d1e3e65739d42963d9b5106210799d303bc54c11cb8d1594` |
| Archive de production | `4b1c0556110b9a54f69b5a006ac529a4ddd721b71c4209a363fee111d8f9345c` |

La livraison de l’introduction est terminée. Pour une restauration, décompresser `19-41_Production_FINAL_R01.zip`, contrôler `SHA256SUMS.txt`, puis ouvrir la scène sous `assets/cinematic/blender/`.


## Paris-Braise R06 · production du 30 novembre

**Sauvegarde vérifiée.** Le ZIP de 610 entrées et 740 583 068 octets a réussi le contrôle CRC intégral. Les empreintes du MP4 et de la scène R06 dans le ZIP correspondent aux originaux. SHA-256 du ZIP : `79806d3e21423a1f177bcc8b94b9de33ae06291576442577280666a3e586e440`. Les fichiers de `outputs/` et du dossier `OneDrive/Documents/19-41-production/` ont été relus et comparés. La synchronisation distante OneDrive reste à confirmer.

Avant modification, les deux copies de la sauvegarde intégrale R05 ont été vérifiées par SHA-256 (5952d280…434faaa6). La révision de départ sur dev/cinematique-paris-30fps est 5fea76d. La scène R06, la bibliothèque du preset et le panorama original sont enregistrés dans assets/cinematic/. Le fichier de travail est blender/19-41_braise_r06.blend.

Les essais aux mêmes angles ont révélé une surexposition sur le portable et un décalage de prise après simplification du fauteuil. La version retenue réduit la puissance de la lampe, éclaire le côté droit, rétablit le retour naturel de la baie et conserve les surfaces de contact avec une dissolution limitée à 0,025 degré. Troisième comparaison effectuée sur poignée, Paris, fauteuil, bouton et écran. Les mesures de maintien sur les trois objets retrouvent 0,15 mm. Distance minimale de l’œil à la porte 23,2 cm, au fauteuil 52,4 cm, à la table 32,7 cm. Bibliothèque rouverte et preset, scène modèle et neuf collections contrôlés.

**Livraison de revue terminée.** Les 480 PNG R06 sont complets (443 981 161 octets). Le MP4 19-41_Paris-Braise_R06.mp4 dans outputs pèse 6 042 068 octets et dure 16,000 s en H.264 1280 × 720 à 30 i/s, AAC stéréo. Empreinte SHA-256 du fichier c4f7ca286a7de8ea5b9df415f5556f6495868cef5c3ae60b305d1baf2bd8ad3a. Lecture de bout en bout dans Chrome : 480 images décodées, zéro perdue et piste audio lue. FFmpeg a décodé les deux flux. L’empreinte des paquets AAC est identique sur R05 et R06 (b301865ec7791bad462eda9e974a6174de9655921520a296d27ee7217917c5f2). Une planche de cinq angles appariés a servi au choix avant le rendu complet, puis un échantillonnage du film toutes les demi-secondes au contrôle final. Indice SSIM du dernier cadre avec la capture du faux bureau : 0,9819.

**Prochaine action** — recueillir la validation artistique de la prévisualisation R06 avant toute intégration au jeu. La scène originale R05 a été comparée octet pour octet avec la sauvegarde initiale. Pour une reprise technique, ouvrir 19-41_braise_r06.blend, conserver les PNG numérotés, puis utiliser scripts/assemble_r06.py avec le fichier R05 comme source audio. L’archive 19-41_Production_R06.zip rassemble les sources, le preset, les rendus R06, les deux copies de revue et les documents. Le jeu public est à cb49d98.

**Vérification des mouvements et de la disposition.** Le commit 8d8e876 sauvegarde la scène, les variantes et le preset sur la branche de développement. Les matrices évaluées de la caméra, de la cible de regard, de la porte, de la béquille, du siège, du bouton, du poignet et des os de la main ont exactement la même empreinte dans R05 et R06 sur les 480 images. Le centre de la souris se trouve 21,8 cm à droite du bord droit du clavier en vue assise. Le déplacement relatif entre deux points des plans proche et lointain est de 5,2 pixels entre les images 98 et 132 en 720p. Les vérifications sont reproductibles avec scripts/check_r06_animation.py et scripts/check_braise.py. Les premiers PNG complets sont sur disque et la scène ignore les numéros déjà rendus lors d’une reprise.

## Copie de revue R05 — 26 novembre 2026

**Prochaine action** — regarder `19-41_Paris-Braise_R05.mp4` et recueillir le retour artistique avant le master navigateur ou toute intégration sur le site. La production publique est à cb49d98. La scène, les actions, les textures et la bibliothèque de revue sont sauvegardées sur la branche `dev/cinematique-paris-30fps` au commit a513bac (précédents jalons 7ff656c et d5b8379).

**Reprise constatée.** Blender avait terminé son travail. Les 480 PNG numérotés de 0001 à 0480 et le MP4 complet existaient déjà. Le fichier de contrôle Chrome restait local. Aucun nouveau rendu de scène n’a été nécessaire.

**Livrable.** Dans le dossier de production, `outputs/19-41_Paris-Braise_R05.mp4` fait 4 165 902 octets. Empreinte SHA-256 : `6036c1204983e53248e3def23afdb913724b2cbf7a47db8c3bc22f7bbc141872`. Vidéo H.264 de 16,000 s, 854 × 480 à 30 i/s, audio AAC stéréo 48 kHz. Le raccord des neuf dernières images utilise la capture du véritable bureau. Six prises de son enregistrées couvrent la porte, les pas, la chaise, le bouton, le démarrage et les foyers extérieurs.

**Contrôles de la copie livrée.** Décodage intégral FFmpeg sans erreur. Chrome a lu 16 s, décodé les 480 images et la piste audio, et signalé zéro image perdue. Inspection visuelle d’un échantillon toutes les demi-secondes et des trois gestes en gros plan lors de la fabrication. Son mesuré à −23 LUFS intégrés, crête vraie à −1,6 dB. Clic programmé à 12,00 s pour l’image 361, démarrage à 12,08 s. Similarité SSIM du dernier cadre avec la capture redimensionnée du bureau : 0,9814. L’écoute subjective et l’appréciation du naturel des gestes restent à valider avec le propriétaire.

**Géométrie.** Les mesures Blender sur la main déformée donnent 0,15 mm d’écart à plusieurs images de maintien sur la poignée, l’accoudoir et le bouton. Sur 480 positions, les distances minimales du point de vue sont 23,2 cm à la porte, 52,4 cm au fauteuil et 32,7 cm à la table. Le contrôle porte sur la caméra et sur les contacts échantillonnés de la main. Le personnage entier reste hors champ.

**Fichiers.** Les révisions R01 à R05 et la bibliothèque de huit collections sont dans `assets/cinematic/blender/`. La scène retenue pour la revue est `19-41_braise_r05.blend`, toutes ses images sont emballées. Les images de rendu se trouvent dans `assets/cinematic/braise-r05/`, les bruitages et le mix dans `assets/cinematic/audio/`. Les scriptages de contact et de finition sont dans `scripts/seat_contacts.py` et `scripts/finish_braise.py`. Les cinq références visuelles privées restent dans le dossier d’origine DA Game.

**Reconstruction en cas de besoin.** Utiliser `python scripts/assemble_braise.py film.mp4 --revision r05` depuis le dépôt avec FFmpeg installé. Contrôler la lecture avec `node scripts/check_review_video.mjs film.mp4`. En cas de PNG réellement manquant, ouvrir la scène R05 dans Blender 5.2.2 et rendre les seuls numéros concernés.

**Sauvegarde contrôlée.** Le ZIP `19-41_Production_R05.zip` contient 1 685 entrées et pèse 1 003 601 868 octets. Il inclut les sources au commit b89130f, les modèles et textures, les cinq révisions Blender, les scripts, les documents, les sons, les séquences numérotées et les vidéos intermédiaires et finale. La vidéo se trouve dans `revue/` à l’intérieur du ZIP. La lecture intégrale de l’archive a validé les CRC. Les empreintes de la scène R05 et du MP4 extraits correspondent aux originaux. ZIP et MP4 existent dans le dossier local `outputs/` et dans `OneDrive/Documents/19-41-production/`, avec empreintes identiques entre les deux emplacements. SHA-256 du ZIP : `5952d280c98873fe0db9ac6ac1bcbe593c5e0295ec70ba69dccda103434faaa6`. La vérification porte sur les fichiers locaux du dossier OneDrive. La confirmation de synchronisation distante reste indépendante.

## Historique du 24 novembre

Dernière mise à jour : 24 novembre 2026 — prévisualisation Blender 480p prête pour validation
Branche de production : `main`
Version de référence précédente : `9436e8c` — `feat: render archive footage in 3d and document status`

## Correction prioritaire actuelle

- Cause réelle du bureau non cliquable identifiée : `#window-layer`, placé après les icônes et couvrant tout le bureau, interceptait les entrées souris réelles même lorsqu’il était vide. Les anciens tests déclenchaient directement `dblclick` en JavaScript et ne reproduisaient pas ce blocage.
- Correctif appliqué : le calque de fenêtres ignore désormais les événements, tandis que ses fenêtres enfants les reçoivent normalement.
- Correction validée dans Chrome avec de véritables entrées souris : sélection simple, double-clic, Entrée, déplacement, réduction, restauration, maximisation, fermeture et coexistence de plusieurs fenêtres.
- Aucun calque de cinématique, canvas WebGL ou élément transparent ne reste dans la chaîne de ciblage après la transition.

## Prévisualisation Blender — prête pour validation

- Blender 5.2.2 LTS portable vérifié sur la RTX 3060 12 Go.
- Scène source `assets/cinematic/blender/19-41_intro_preview.blend` construite et ressources emballées.
- Quatre rendus Blender 1440 × 810 produits : main/poignée, pièce blanche, fenêtre/Paris et vue assise.
- Lampe, bureau et fauteuil Poly Haven CC0 intégrés ; Marble020 ambientCG CC0 adapté à 3 % ; main anatomique CC0 intégrée.
- La référence TurboSquid 1480337 reste exclue : fiche bloquée par anti-robot et gratuité non vérifiable. Un ordinateur proxy explicitement nommé est présent uniquement pour valider le cadrage.
- `ART_DIRECTION.md`, `ASSET_LIBRARY.md`, `CINEMATIC_STANDARDS.md` et `AGENTS.md` définissent désormais les règles permanentes.
- Les quatre cadrages fixes ont été validés comme base technique et mobilier ; la qualité graphique doit encore être relevée avant validation finale.
- Un panorama parisien apocalyptique original a été produit et sauvegardé dans `assets/cinematic/source_assets/generated/paris_apocalypse_panorama.png` : Paris identifiable, ville intacte, foyers dispersés et fumées, sans texte ni marque.
- La scène Blender existante a été conservée et prolongée dans `assets/cinematic/blender/19-41_intro_animation_preview.blend`.
- Le proxy d’ordinateur non vérifié a été supprimé et remplacé par le laptop Innerscene CC0 à échelle réelle.
- Poignée longue, doigts riggés, ouverture de porte, caméra subjective, regard vers Paris, déplacement du fauteuil, assise, allumage et raccord écran sont animés sur 336 images.
- Quatre enregistrements CC0 sont synchronisés : porte/poignée, pas, fauteuil et démarrage informatique.
- La copie de revue `assets/cinematic/previews/19-41_intro_preview_480p.mp4` est terminée : 854 × 480, 24 i/s, 14,00 s, H.264 + AAC, 1 970 427 octets.
- La cinématique publique et la direction artistique du faux Windows restent inchangées.

## Phase 1 — Interface informatique : terminée et revalidée

- Bureau ArchiveOS réaliste avec fond d’écran original, icônes SVG colorées et menu Démarrer.
- Clic simple = sélection ; double-clic ou Entrée = ouverture ; clic vide = désélection ; menu contextuel.
- Fenêtres déplaçables, redimensionnables, maximisables, minimisables et restaurables avec état conservé.
- Barre des tâches avec fenêtres actives/réduites, aperçu au survol et sélection directe.
- Explorateur avec historique, barre d’adresse, recherche, navigation latérale, vues grille/liste et périphériques.
- Sélecteur FRA/ENG discret dans la zone de notification.
- Suppression du panneau d’objectif permanent.

Fichiers principaux : `index.html`, `app.js`, `shell.css`, `icons.js`, `assets/archiveos-wallpaper.png`.

## Phase 2 — Cinématiques et vidéos : terminée et remplacée

- Introduction Three.js d’environ 44 secondes, strictement en première personne dès la première image.
- Main anatomique CC0 locale avec seize os articulés : approche, prise de poignée et ouverture de la porte.
- Pièce habitée avec bois, métal, tissu, verre, plâtre texturé, livres, pluie, plante, radiateur, papiers et éclairage volumétrique rétro.
- Marche subjective avec oscillation naturelle et pas, descente de caméra pour l’assise, regard vers clavier et souris, démarrage ArchiveOS et raccord progressif sur le bureau interactif.
- Sons procéduraux locaux pour la porte, les pas, la chaise et le démarrage.
- Reprise de partie sans rejouer automatiquement l’introduction ; option de relecture dans le menu Démarrer.
- Transition USB Three.js dans la même pièce.
- Vidéos CCTV, cuisine, technicien, objet tombé et reconstitution rendues en véritables scènes 3D low-poly.
- Logo ANCC furtif limité à la fenêtre temporelle prévue dans la CCTV.
- Three.js, son chargeur GLTF et le modèle anatomique sont distribués localement sous licences MIT/CC0, sans CDN ni API payante.

Fichiers principaux : `cinematics.js`, `assets/models/hand-posable.glb`, `assets/models/LICENSE-hand-posable.txt`, `assets/vendor/three.module.js`, `assets/vendor/GLTFLoader.js`, `assets/utils/BufferGeometryUtils.js`, `app.js`, `shell.css`.

## Phase 3 — Finalisation du jeu : terminée

- Code USB officiel `2311` et indice du chat trouvé le 23 novembre 2024.
- Sceau gouvernemental, matrice `2727`, restauration réseau, navigateur fictif et Cloud.
- Télé Hebdomadaire de huit pages, témoignage, CCTV, amplification audio, maintenance et objet tombé.
- Mode avion après onze clics, atlas et dossier Honduras.
- Documents administratifs, sauvegarde locale, rapport final et teaser 19:42 cohérents avec la saison 1.
- Évaluateur contrôlé avec rapport complet à 100 %, sans exiger les mystères réservés à 19:42.
- Versions française et anglaise conservées ; progression persistante.

Fichiers principaux : `puzzles.js`, `evaluator.js`, `app.js`, `game.css`, `shell.css`, `tests/puzzle-data.test.mjs`.

## Vérifications effectuées

- `node --check app.js` : réussi.
- `node --check cinematics.js` : réussi.
- `node --test` : **45/45 tests réussis**.
- Parcours navigateur local avec entrées Chrome natives : réussi sans exception JavaScript.
- Captures visuelles contrôlées aux huit moments clés : porte fermée, main en approche, prise, ouverture, marche, assise, regard clavier/écran et transition finale.
- Chaque icône du bureau est accessible ; sélection simple, double-clic réel, Entrée, glisser de fenêtre, réduction, restauration depuis la barre des tâches, maximisation et fermeture ont été rejoués.
- Parcours navigateur public complet : introduction, bureau, Explorateur, USB, sceau, matrice, réseau, Cloud, magazine, CCTV 3D, scènes secondaires, maintenance, onze clics, Honduras et rapport final **100 %**.
- GitHub Pages : workflow **Deploy to GitHub Pages #10** réussi pour `669ae4b`.
- URL publique contrôlée : `https://orivexapro.github.io/19-42-arg/`.
- Contrôle Blender de huit images de contact : poignée, prise, porte ouverte, fenêtre/Paris, fauteuil, assise, ordinateur et raccord écran.
- Décodage intégral de la prévisualisation par FFmpeg : réussi sans erreur.
- `ffprobe` : durée 14,000 s ; vidéo H.264 854 × 480 à 24 i/s ; audio AAC mono 48 kHz.
- Décodage de la scène sauvegardée par Blender 5.2.2 : 336 images, 854 × 480, 24 i/s, 62 objets.
- Suite automatisée du jeu après ajout des sources Blender : **45/45 tests réussis** ; aucun fichier du faux Windows ou de la logique de jeu n’a été modifié.

## Décisions techniques

- Application statique sans dépendance à installer et sans service payant.
- Three.js et le modèle anatomique sont épinglés et servis depuis le dépôt pour éviter une dépendance réseau d’exécution.
- Tous les médias et sons nécessaires au jeu sont locaux ou générés par le navigateur.
- Les fenêtres restent dans le DOM lorsqu’elles sont réduites afin de préserver texte, zoom, lecture et navigation.
- Les secrets non révélés de 19:42 restent caviardés ou formulés comme inconnus.

## Éléments non réalisés / risques connus

- Aucun paiement ni système d’authentification : ils nécessitent un service serveur et une configuration commerciale qui ne sont pas présents dans ce dépôt statique.
- Le dépôt public expose nécessairement les codes, textes, réponses et logique des énigmes. Pour une commercialisation, rendre les contenus protégés privés ou les servir depuis un backend authentifié.
- Le contrôle automatique couvre le parcours fonctionnel complet, mais une validation humaine finale du rythme, du confort audio et de la durée réelle reste recommandée avant une mise en vente.

## Prochaine action précise

Faire valider la copie de revue 480p par l’utilisateur. Après validation seulement, produire le master WebM/Opus et remplacer l’ancienne cinématique publique sans modifier le faux Windows.
