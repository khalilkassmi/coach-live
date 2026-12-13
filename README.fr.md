<div align="center">

<a href="https://coach-live-khalil.pages.dev"><img src="docs/hero.webp" width="100%" alt="Coach Live compte des pompes en direct, avec une note et une correction à voix haute pour chaque répétition"></a>

<br>

## 👉 [coach-live-khalil.pages.dev](https://coach-live-khalil.pages.dev)

**Ouvre le lien sur ton téléphone et entraîne-toi.** Rien à installer, sans compte, gratuit.

[English](README.md)

</div>

Pose ton téléphone au sol, choisis un exercice et entraîne-toi. Coach Live te regarde par la caméra, **compte tes répétitions, note chacune sur 100 et te dit à voix haute quoi corriger**. Tout tourne dans le navigateur : la vidéo ne quitte jamais ton appareil.

## Démo

41 secondes, mets le son pour entendre le coach.

https://github.com/user-attachments/assets/17256ea1-977f-4908-b602-e68e7a52839b

## Ce que fait l'app

- **Elle compte les vraies répétitions.** Les demi-répétitions et les tremblements sont rejetés.
- **Elle note ta forme.** Profondeur, bras tendus, rythme, inclinaison du buste : chaque exercice a ses propres critères.
- **Elle te parle.** « Descends plus bas », « Tends complètement les bras » : une correction courte, juste après la répétition.
- **Elle chronomètre le gainage.** Planche, gainage latéral, hollow, suspension, marches chargées, en vérifiant ta posture.
- **Elle analyse une vidéo déjà filmée.** Tu as la courbe d'angle, le détail de chaque répétition et la correction principale.
- **Elle suit tes progrès.** Historique par exercice, gardé seulement sur ton appareil, avec export.
- **150 exercices**, 8 groupes musculaires : machines, poulies, poids libres, poids du corps. En français et en anglais.

<img src="docs/screens.webp" width="100%" alt="Quatre écrans : coach en direct, bilan de série, groupes musculaires et historique">

<sub>Vrais écrans d'analyse. L'écran d'historique montre des données d'exemple.</sub>

## La lancer chez toi

```bash
git clone https://github.com/khalilkassmi/coach-live.git
cd coach-live
python -m http.server 8640 -d web
```

Ouvre <http://localhost:8640>. La caméra demande `localhost` ou HTTPS : pour essayer ta propre version sur un téléphone, mets le dossier `web/` sur un hébergement statique.

Le fonctionnement technique, les apps Android et iOS et l'ajout d'un exercice sont expliqués dans le [README en anglais](README.md#how-it-works).

## Limites connues

- Filme-toi de profil quand l'app le demande. Les développés filmés de face, bras vers l'objectif, sont mal comptés.
- Sur un téléphone lent, les répétitions très rapides (environ une par seconde) peuvent être manquées.
- La note est un repère : la même vidéo analysée deux fois peut varier d'environ 5 points.
- C'est une aide à l'entraînement, **pas un avis médical**.

## Participer

Le plus utile : entraîne-toi avec, puis [signale un exercice mal compté](https://github.com/khalilkassmi/coach-live/issues/new?template=miscount.yml), en français ou en anglais.

Si Coach Live te sert, une ⭐ aide les autres à la trouver.

## Licence

Code sous [AGPL-3.0](LICENSE). Les photos, les polices, MediaPipe et les modèles gardent leur propre licence : voir [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Par [Khalil Kassmi](https://github.com/khalilkassmi), avec Claude Code comme binôme de programmation.
