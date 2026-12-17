# Instructions pour IA et contributeurs

Lire README.md et CONTRIBUTING.md avant modification. Modifier subjects.js pour ajouter une matière et créer les quatre fichiers de cette matière. Cours et QCM restent séparés. Une matière prête contient une banque d'au moins 120 questions distinctes avec correction expliquée, un cours fidèle aux sources et les fichiers originaux autorisés. Ne pas inventer le contenu d'un document absent. Conserver les emplacements réservés explicitement marqués pending. Utiliser uniquement des URLs relatives pour GitHub Pages. Vérifier la navigation et la qualité des questions avant une pull request. Ne pas réécrire les autres matières.

## Niveau de détail des cours
Chaque matière doit être un véritable cours de révision, pas une simple fiche : définitions, raisonnement explicite, exemples concrets commentés, comparaisons, schémas si utiles, pièges fréquents et exercices résolus à déplier. Organiser par chapitres avec sommaire cliquable, références aux pages d’origine, exemples de code ou commandes lorsque pertinent, et fiche synthèse. Ne pas intégrer les QCM dans les pages de cours. Adapter les détails au programme fourni.

## Corrections des QCM
Chaque question contient une explication directe (explanation), un approfondissement pédagogique (detail : raisonnement, exemple concret, comparaison ou piège à éviter) et une référence au chapitre correspondant (courseSection : identifiant HTML, ex. ch1). Ne pas se contenter de répéter la bonne réponse. Les champs sont compatibles avec le moteur commun, qui affiche la correction, puis permet de la revoir en fin de session.

## Visuels des cours et des QCM

- Déposer les images optimisées dans `assets/visuals/<identifiant>/`, avec des noms explicites (PNG pour les schémas, JPG pour les captures).
- Dans le cours, insérer une `<figure class="course-figure">` dans le chapitre concerné, avec image `loading="lazy"`, texte alternatif, légende et lien d’agrandissement. Pour une capture de PDF, indiquer le document et sa page (`document.pdf#page=N`).
- Dans la banque de questions, les champs facultatifs `image` (chemin relatif), `imageAlt` (description accessible) et `imageCaption` (instruction neutre, sans révéler la réponse) activent une figure dans le quiz et la correction finale. Conserver `courseSection`, `correct`, `explanation` et `detail`. Les questions visuelles doivent réellement faire interpréter la figure.
- Ne pas remplacer les banques existantes. Vérifier les liens, l’affichage mobile, les droits de diffusion et l’absence d’identifiants secrets dans les captures. Les schémas originaux n’ont pas besoin de PDF source.
