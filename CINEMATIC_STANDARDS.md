# Production de la cinématique

## Master et copie du jeu

FINAL R01 utilise les 480 images de la caméra R06, rendues en 1920 × 1080 à 30 i/s avec Eevee et 48 échantillons. Le séquenceur Blender conserve cinq pistes de 16 secondes. Le rendu image emploie la caméra et le compositeur. Après rendu, `scripts/encode_final_r01.py` assemble les PNG et le mix stéréo, termine le raccord vers le véritable bureau et produit deux MP4 H.264 BT.709 avec index en tête. Le master utilise CRF 12 et AAC 256 kbit/s, la copie web CRF 21 et AAC 160 kbit/s.

Le mix PCM final, charnière comprise, mesure −33,7 LUFS intégrés et −16,2 dBTP. Les chaussures suivent les appuis du personnage. Le bruit de fermeture provient du hors-champ, après que le regard a quitté la porte. Vérifier la lisibilité du geste, le premier clic avec le son, le plein écran, la lecture entière et le premier double-clic sur le bureau.

## Preset 19-41 Cinematic Low Poly

Blender 5.2.2, Eevee, AgX avec contraste Medium High et exposition −0,07 IL. Prévisualisation en PNG 1280 × 720, 30 i/s, 48 échantillons. Ombres avec 4 rayons et 10 pas. Flou de mouvement avec obturateur de 0,12 image. Objectif de 28 mm, ouverture f/8 à sept lamelles. La mise au point passe de 0,77 m pour la poignée à 35 m sur la tour, revient à environ 1 m sur le fauteuil, puis termine à 0,361 m sur la dalle.

Le groupe permanent de compositeur applique Fog Glow au seuil de 1,6 avec une force de 0,13, puis une saturation de 0,96. La perspective atmosphérique est réglée sur les matériaux du décor avec des mélanges progressifs de 0,2 %, 2,4 % et 4,5 %. La scène R06 éclaire la zone de travail depuis la liseuse (11 W, disque de 17 cm), avec un retour froid piloté par la baie. La lumière de dalle monte après le contact et atteint 2,1 W. Les enregistrements séparés et le mix R05 restent la référence de cette révision. L’assemblage copie le flux AAC existant.

Comparer poignée, baie, accoudoir, bouton et dernier cadre aux mêmes numéros que la version validée. Mesurer sur la géométrie évaluée. Pour le fauteuil, conserver les surfaces de la structure et du coussin à la prise. Réserver la réduction libre aux pièces sans contact. L’export bibliothèque et le contrôle de lecture sont reproductibles depuis les scripts du dépôt.


Ouvrir la scène emballée de référence dans Blender 5.2.2. Sauvegarder chaque révision sous un nouveau nom. Utiliser Eevee, AgX et une lumière diffuse avec une direction identifiable. Pour la revue, produire des PNG numérotés en 854 × 480 à 30 images par seconde. Assembler en MP4 H.264 avec audio AAC. Conserver les images pour reprendre un rendu interrompu.

Le regard précède le geste. Pour la poignée, l'origine de rotation est la broche. La prise suit la béquille puis la charnière jusqu'au lâcher. Le fauteuil reste visible et repose au sol. Le corps le contourne par le côté avant de descendre sur l'assise. Le contact de l'index avec le bouton précède la montée de lumière dans la dalle physique. Le dernier cadre doit reprendre le bureau existant.

Contrôler les contacts en mouvement et en gros plan, les trajectoires de tête et le raccord écran. Monter des extraits de prises autorisées aux événements, conserver le niveau de l'extérieur en retrait. Archiver les décisions, les limites constatées, les versions et le prochain geste dans DEVELOPMENT_STATUS.md. Réserver le master navigateur à la validation de la copie de revue.
