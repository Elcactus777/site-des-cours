# Contribuer

1. Créer une branche ou un fork et proposer une pull request.
2. Choisir un identifiant unique, en minuscules sans espaces (ex. r320).
3. Copier les quatre fichiers d'une matière : rXXX-cours.html, rXXX-quiz.html, rXXX-questions.js, rXXX-sources.html. Adapter id, titres, liens et data-subject.
4. Ajouter une entrée à subjects.js : id, title, description, status (pending ou ready), sources (noms des fichiers).
5. Rédiger le cours à partir des supports et lier les documents originaux autorisés à la diffusion depuis la page sources.
6. Rédiger au moins 120 questions distinctes et vérifiées, classées par chapitre, dans rXXX-questions.js :

```js
window.QUESTIONS = [
  { id: "r307-001", chapter: "Classes", question: "Quel mot-clé instancie un objet en Java ?", options: ["new", "class", "extends", "void"], correct: 0, explanation: "new crée une instance." }
];
```

correct est l'index de la bonne réponse (commence à 0). Les options sont mélangées par le moteur. Explication pédagogique obligatoire. Éviter les doublons, ambiguïtés et questions hors programme. Ne pas publier des documents propriétaires ou personnels sans autorisation. Passer status à ready uniquement quand le cours, les sources et 120 questions sont prêts.

7. Vérifier les liens et tester sur téléphone. Garder les chemins relatifs. Ne modifier le moteur commun que si nécessaire.

## Niveau de détail des cours
Chaque matière doit être un véritable cours de révision, pas une simple fiche : définitions, raisonnement explicite, exemples concrets commentés, comparaisons, schémas si utiles, pièges fréquents et exercices résolus à déplier. Organiser par chapitres avec sommaire cliquable, références aux pages d’origine, exemples de code ou commandes lorsque pertinent, et fiche synthèse. Ne pas intégrer les QCM dans les pages de cours. Adapter les détails au programme fourni.

## Corrections des QCM
Chaque question contient une explication directe (explanation), un approfondissement pédagogique (detail : raisonnement, exemple concret, comparaison ou piège à éviter) et une référence au chapitre correspondant (courseSection : identifiant HTML, ex. ch1). Ne pas se contenter de répéter la bonne réponse. Les champs sont compatibles avec le moteur commun, qui affiche la correction, puis permet de la revoir en fin de session.

## Visuels des cours et des QCM

- Déposer les images optimisées dans `assets/visuals/<identifiant>/`, avec des noms explicites (PNG pour les schémas, JPG pour les captures).
- Dans le cours, insérer une `<figure class="course-figure">` dans le chapitre concerné, avec image `loading="lazy"`, texte alternatif, légende et lien d’agrandissement. Pour une capture de PDF, indiquer le document et sa page (`document.pdf#page=N`).
- Dans la banque de questions, les champs facultatifs `image` (chemin relatif), `imageAlt` (description accessible) et `imageCaption` (instruction neutre, sans révéler la réponse) activent une figure dans le quiz et la correction finale. Conserver `courseSection`, `correct`, `explanation` et `detail`. Les questions visuelles doivent réellement faire interpréter la figure.
- Ne pas remplacer les banques existantes. Vérifier les liens, l’affichage mobile, les droits de diffusion et l’absence d’identifiants secrets dans les captures. Les schémas originaux n’ont pas besoin de PDF source.
