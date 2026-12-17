# Site des cours

Hub statique de révision, compatible GitHub Pages et téléphone, sans installation ni framework.

## Structure

- index.html : accueil et liste des matières.
- subjects.js : registre central, une entrée par identifiant de matière.
- rXXX-cours.html : cours autonome.
- rXXX-quiz.html : page autonome de QCM.
- rXXX-questions.js : banque de questions.
- rXXX-sources.html : index des documents originaux autorisés.
- style.css, hub.js, quiz.js : assets et moteur commun.
- Documents originaux à la racine, nom intact sauf conflit.

## Contribuer

Consulter CONTRIBUTING.md et AGENTS.md. R303 (Windows Server) : 12 chapitres, 128 questions, 3 PDF. R306 (Télécommunications optiques) : 10 chapitres, 128 questions, 1 PDF. R307 (Réseaux d’accès — MPLS/VPN) : 12 chapitres, 128 questions, 4 PDF dont le prérequis R302, 4 animations HTML. R308 (Java) : 13 chapitres, 138 questions, 4 PDF. R309 (JavaFX) : 11 chapitres, 129 questions, 3 PDF. R319 : 10 chapitres, 132 questions, 1 PDF. Le PDF R306 regroupe les pages filmées des deux supports de cours.

CCNA1 : 17 chapitres, 153 questions, 7 travaux pratiques, calculateurs binaire et IPv4 CIDR. Support indépendant basé sur le programme public Cisco ITN ; références externes dans ccna1-sources.html, aucun PDF original fourni.

CCNA2 : 16 chapitres, 150 questions, 12 travaux pratiques, simulateurs STP et sélection de route IPv4. Support indépendant basé sur le programme public Cisco SRWE ; références externes dans ccna2-sources.html, aucun PDF original fourni.

GitHub Pages : Settings → Pages → Deploy from a branch → main → / (root).

59 visuels (captures de supports et schémas pédagogiques) et 59 nouvelles questions illustrées. Dans chaque QCM, sélectionner « Questions avec image » pour un entraînement ciblé.

## Visuels des cours et des QCM

- Déposer les images optimisées dans `assets/visuals/<identifiant>/`, avec des noms explicites (PNG pour les schémas, JPG pour les captures).
- Dans le cours, insérer une `<figure class="course-figure">` dans le chapitre concerné, avec image `loading="lazy"`, texte alternatif, légende et lien d’agrandissement. Pour une capture de PDF, indiquer le document et sa page (`document.pdf#page=N`).
- Dans la banque de questions, les champs facultatifs `image` (chemin relatif), `imageAlt` (description accessible) et `imageCaption` (instruction neutre, sans révéler la réponse) activent une figure dans le quiz et la correction finale. Conserver `courseSection`, `correct`, `explanation` et `detail`. Les questions visuelles doivent réellement faire interpréter la figure.
- Ne pas remplacer les banques existantes. Vérifier les liens, l’affichage mobile, les droits de diffusion et l’absence d’identifiants secrets dans les captures. Les schémas originaux n’ont pas besoin de PDF source.
