window.QUESTIONS = [
  {
    "id": "r308-001",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Une classe représente quoi ?",
    "options": [
      "Un modèle d’état et de comportement",
      "Une instance unique obligatoire",
      "Un package compilé",
      "Une adresse mémoire"
    ],
    "correct": 0,
    "explanation": "Une classe définit les attributs et méthodes de ses instances.",
    "courseSection": "ch1",
    "detail": "La programmation orientée objet (POO) regroupe l’état et le comportement dans une classe. Un objet est une instance de cette classe : deux instances de Materiel peuvent avoir des numéros de série différents, mais les mêmes méthodes."
  },
  {
    "id": "r308-002",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Deux objets de même classe ont-ils forcément les mêmes valeurs d’attributs ?",
    "options": [
      "Non, chacun a son état d’instance",
      "Oui, toujours",
      "Oui, sauf si static",
      "Non, ils ont des méthodes différentes"
    ],
    "correct": 0,
    "explanation": "Les attributs d’instance appartiennent à chaque objet.",
    "courseSection": "ch1",
    "detail": "La programmation orientée objet (POO) regroupe l’état et le comportement dans une classe. Un objet est une instance de cette classe : deux instances de Materiel peuvent avoir des numéros de série différents, mais les mêmes méthodes."
  },
  {
    "id": "r308-003",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Quel objectif est favorisé par l’encapsulation ?",
    "options": [
      "Protéger l’état interne et la maintenance",
      "Partager obligatoirement tous les attributs",
      "Supprimer tous les constructeurs",
      "Interdire la composition"
    ],
    "correct": 0,
    "explanation": "L’interface publique contrôle les accès.",
    "courseSection": "ch1",
    "detail": "Les objectifs sont la maintenance, la réutilisation et l'évolution. L’encapsulation protège l’état interne ; l’héritage spécialise un type ; le polymorphisme choisit le comportement adapté à l’objet réel."
  },
  {
    "id": "r308-004",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Dans un parc, quel lien entre Parc et Materiel est adapté ?",
    "options": [
      "Composition ou agrégation",
      "Héritage de Parc vers Materiel",
      "Polymorphisme statique uniquement",
      "Singleton imposé"
    ],
    "correct": 0,
    "explanation": "Le parc contient des matériels, il n’en est pas un.",
    "courseSection": "ch1",
    "detail": "Un parc contient des matériels mais n'est pas lui-même un matériel. Il faut une collection. Le switch est une spécialisation de matériel et peut hériter de Materiel."
  },
  {
    "id": "r308-005",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Quelle relation justifie le mieux un héritage ?",
    "options": [
      "Switch est un Materiel",
      "Parc possède un Materiel",
      "Une méthode appelle une autre",
      "Un fichier contient du texte"
    ],
    "correct": 0,
    "explanation": "L’héritage exprime une spécialisation de type.",
    "courseSection": "ch1",
    "detail": "Une relation « est un » peut justifier l’héritage, alors qu'une relation « possède un » correspond plutôt à une composition."
  },
  {
    "id": "r308-006",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Quel est le produit habituel de javac ?",
    "options": [
      "Du bytecode .class",
      "Un fichier FXML",
      "Une image Docker",
      "Un fichier Python"
    ],
    "correct": 0,
    "explanation": "Le bytecode est exécuté par une JVM.",
    "courseSection": "ch1",
    "detail": "Le compilateur produit du bytecode exécuté par la JVM."
  },
  {
    "id": "r308-007",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Quel rôle joue la JVM ?",
    "options": [
      "Exécuter le bytecode Java",
      "Écrire les fichiers .java",
      "Remplacer les attributs par des packages",
      "Fournir le type statique d’une variable Python"
    ],
    "correct": 0,
    "explanation": "Le runtime exécute le bytecode compilé.",
    "courseSection": "ch1",
    "detail": "Java est typé statiquement : chaque variable possède un type connu à la compilation. Le compilateur produit du bytecode exécuté par la JVM."
  },
  {
    "id": "r308-008",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Que signifie le typage statique ?",
    "options": [
      "Le type d’une variable est connu à la compilation",
      "Toutes les variables sont static",
      "Les objets ne peuvent jamais changer d’état",
      "Les méthodes sont forcément abstraites"
    ],
    "correct": 0,
    "explanation": "Le compilateur vérifie les usages selon les types déclarés.",
    "courseSection": "ch1",
    "detail": "Java est typé statiquement : chaque variable possède un type connu à la compilation. Le compilateur produit du bytecode exécuté par la JVM. Cela diffère de Python, où les noms ne possèdent pas de type statique fixé de la même façon."
  },
  {
    "id": "r308-009",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Avant d’implémenter les TD, quelle étape est la plus utile ?",
    "options": [
      "Définir classes, responsabilités et signatures",
      "Déclarer toutes les variables public",
      "Écrire uniquement main",
      "Créer une classe par instruction"
    ],
    "correct": 0,
    "explanation": "La conception réduit les incohérences lors de l’implémentation.",
    "courseSection": "ch1",
    "detail": "Avant de coder, identifier les entités, les responsabilités, les attributs et signatures des méthodes."
  },
  {
    "id": "r308-010",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Quel principe permet de traiter plusieurs types de matériels via Materiel ?",
    "options": [
      "Polymorphisme",
      "Concaténation",
      "Sérialisation",
      "Compilation native"
    ],
    "correct": 0,
    "explanation": "Les implémentations spécialisées partagent un contrat commun.",
    "courseSection": "ch1",
    "detail": "L’encapsulation protège l’état interne ; l’héritage spécialise un type ; le polymorphisme choisit le comportement adapté à l’objet réel."
  },
  {
    "id": "r308-011",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quelle déclaration permet de placer une classe dans le package parc ?",
    "options": [
      "package parc;",
      "import parc;",
      "class package parc;",
      "namespace parc;"
    ],
    "correct": 0,
    "explanation": "package déclare le package de la classe.",
    "courseSection": "ch2",
    "detail": "La déclaration package précède les imports. Une classe publique se place dans un fichier de même nom (Materiel.java pour public class Materiel)."
  },
  {
    "id": "r308-012",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Dans quel fichier mettre public class Materiel ?",
    "options": [
      "Materiel.java",
      "materiel.class",
      "Parc.java",
      "Materiel.fxml"
    ],
    "correct": 0,
    "explanation": "Le nom du fichier source doit correspondre à la classe publique.",
    "courseSection": "ch2",
    "detail": "Une classe publique se place dans un fichier de même nom (Materiel.java pour public class Materiel)."
  },
  {
    "id": "r308-013",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quel modificateur rend un champ accessible uniquement dans sa classe ?",
    "options": [
      "private",
      "protected",
      "public",
      "static"
    ],
    "correct": 0,
    "explanation": "private restreint l’accès au contexte de la classe.",
    "courseSection": "ch2",
    "detail": "private interdit l'accès direct au champ depuis les autres classes ; l'objet expose éventuellement des méthodes publiques qui contrôlent les modifications. Sans modificateur, le champ serait accessible dans le package."
  },
  {
    "id": "r308-014",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Sans modificateur, un membre est accessible où ?",
    "options": [
      "Dans son package",
      "Uniquement dans une sous-classe",
      "Partout",
      "Uniquement dans main"
    ],
    "correct": 0,
    "explanation": "La visibilité package-private s’applique au package.",
    "courseSection": "ch2",
    "detail": "Un package regroupe les classes et évite les collisions de noms. Il correspond normalement à une arborescence."
  },
  {
    "id": "r308-015",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quel modificateur permet notamment l’accès depuis une sous-classe hors package dans les conditions Java ?",
    "options": [
      "protected",
      "private",
      "final",
      "abstract"
    ],
    "correct": 0,
    "explanation": "protected autorise l’accès aux sous-classes et au package.",
    "courseSection": "ch2",
    "detail": "protected → Même package et accès autorisé depuis les sous-classes"
  },
  {
    "id": "r308-016",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Que signifie void dans une signature ?",
    "options": [
      "Aucune valeur renvoyée",
      "Aucune instruction autorisée",
      "Paramètres nécessairement vides",
      "Méthode privée"
    ],
    "correct": 0,
    "explanation": "Une méthode void peut effectuer des actions sans valeur de retour.",
    "courseSection": "ch2",
    "detail": "Une méthode déclare un type de retour, un nom et des paramètres typés. void signifie que la méthode ne retourne pas de valeur."
  },
  {
    "id": "r308-017",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quelle signature est le point d’entrée conventionnel ?",
    "options": [
      "public static void main(String[] args)",
      "private void main()",
      "public int main(String args)",
      "static class main()"
    ],
    "correct": 0,
    "explanation": "La JVM reconnaît cette forme de main.",
    "courseSection": "ch2",
    "detail": "La méthode public static void main(String[] args) est le point d'entrée conventionnel d’un programme ; le tableau args contient les arguments de lancement."
  },
  {
    "id": "r308-018",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quel est l’intérêt d’un getter ?",
    "options": [
      "Donner accès en lecture à un attribut selon un contrat",
      "Créer automatiquement une nouvelle instance",
      "Autoriser toutes les écritures",
      "Supprimer le champ privé"
    ],
    "correct": 0,
    "explanation": "Le getter contrôle l’interface de consultation.",
    "courseSection": "ch2",
    "detail": "Les attributs sont généralement privés ; un getter expose une lecture, et un setter valide une modification."
  },
  {
    "id": "r308-019",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "À quoi sert un setter validant une marque ?",
    "options": [
      "Éviter d’assigner une valeur non conforme",
      "Rendre l’attribut static",
      "Transformer la classe en interface",
      "Remplacer equals"
    ],
    "correct": 0,
    "explanation": "Le setter centralise les invariants.",
    "courseSection": "ch2",
    "detail": "Un setter centralise les contrôles et permet de modifier l’implémentation sans changer ses clients."
  },
  {
    "id": "r308-020",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quel nom suit la convention Java pour une méthode ?",
    "options": [
      "getNumeroSerie",
      "GetNumeroSerie",
      "GET_NUMERO_SERIE",
      "numero-serie"
    ],
    "correct": 0,
    "explanation": "Le nom de méthode utilise camelCase.",
    "courseSection": "ch2",
    "detail": "Une méthode déclare un type de retour, un nom et des paramètres typés. void signifie que la méthode ne retourne pas de valeur."
  },
  {
    "id": "r308-021",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Lequel est un type primitif ?",
    "options": [
      "boolean",
      "String",
      "Integer",
      "ArrayList"
    ],
    "correct": 0,
    "explanation": "boolean est l’un des huit types primitifs Java.",
    "courseSection": "ch3",
    "detail": "Java distingue huit types primitifs (byte, short, int, long, float, double, char, boolean) et les types références (classes, interfaces, tableaux)."
  },
  {
    "id": "r308-022",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Que vaut new int[3][0] conceptuellement pour les éléments d’une première dimension, si on considère plutôt int[] a=new int[3] ?",
    "options": [
      "Les éléments de a valent 0",
      "Les éléments de a valent null",
      "Le tableau a est de taille 0",
      "Les valeurs sont aléatoires"
    ],
    "correct": 0,
    "explanation": "Les composants int sont initialisés à zéro.",
    "courseSection": "ch3",
    "detail": "Les éléments d’un tableau d’objets sont initialement null ; ceux d’un tableau d’int sont initialement 0."
  },
  {
    "id": "r308-023",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Quel est le dernier indice valide d’un tableau t non vide ?",
    "options": [
      "t.length-1",
      "t.length",
      "t.size()",
      "1"
    ],
    "correct": 0,
    "explanation": "Les indices commencent à 0.",
    "courseSection": "ch3",
    "detail": "Un accès scores[scores.length] déclenche une exception : le dernier indice est length-1."
  },
  {
    "id": "r308-024",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Que produit l’accès t[t.length] ?",
    "options": [
      "ArrayIndexOutOfBoundsException",
      "La dernière valeur",
      "null",
      "Un agrandissement du tableau"
    ],
    "correct": 0,
    "explanation": "Cet indice se trouve en dehors du tableau.",
    "courseSection": "ch3",
    "detail": "Un accès scores[scores.length] déclenche une exception : le dernier indice est length-1."
  },
  {
    "id": "r308-025",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Que vaut 7 / 2 si les deux opérandes sont int ?",
    "options": [
      "3",
      "3.5",
      "4",
      "1"
    ],
    "correct": 0,
    "explanation": "La division entière tronque vers zéro.",
    "courseSection": "ch3",
    "detail": "Sur deux int, / produit une division entière. == compare des références par identité ; equals peut comparer leur contenu."
  },
  {
    "id": "r308-026",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Que vaut 7 % 2 ?",
    "options": [
      "1",
      "3",
      "3.5",
      "0"
    ],
    "correct": 0,
    "explanation": "% renvoie le reste de la division.",
    "courseSection": "ch3",
    "detail": "7 = 3 × 2 + 1. L'opérateur % retourne le reste 1, alors que la division entière 7 / 2 retourne le quotient 3. Ce sont deux opérations différentes."
  },
  {
    "id": "r308-027",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Après String s = null, que risque s.length() ?",
    "options": [
      "NullPointerException",
      "IOException",
      "Une longueur 0",
      "Une conversion automatique en chaîne vide"
    ],
    "correct": 0,
    "explanation": "Une référence null ne désigne aucun objet.",
    "courseSection": "ch3",
    "detail": "La variable s ne contient aucune référence d'objet. Appeler length() exige une instance de String ; Java lève donc NullPointerException. Tester s != null avant l'appel évite ce cas."
  },
  {
    "id": "r308-028",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Quelle boucle convient à tous les éléments d’un int[] a sans indice ?",
    "options": [
      "for (int n : a)",
      "for (int n : a.length)",
      "while (a)",
      "for (a : int n)"
    ],
    "correct": 0,
    "explanation": "La boucle for-each parcourt directement les éléments.",
    "courseSection": "ch3",
    "detail": "if/else sélectionne une branche, while répète tant que la condition est vraie, for contrôle généralement un indice, et for-each parcourt les éléments. && et || court-circuitent ; le reste d'une division entière est obtenu par %. Sur deux int, / produit une division entière. == compare des références par identité ; equals peut comparer leur contenu."
  },
  {
    "id": "r308-029",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Pourquoi x != null && x.isBlank() peut éviter une exception ?",
    "options": [
      "Le second opérande n’est pas évalué si x est null",
      "&& transforme null en String",
      "isBlank n’accède à aucun objet",
      "Le compilateur alloue x"
    ],
    "correct": 0,
    "explanation": "&& effectue un court-circuit.",
    "courseSection": "ch3",
    "detail": "Avec &&, Java évalue d'abord x != null. Si c'est false, le résultat de toute la condition est déjà false et x.isBlank() n'est pas exécuté. L'opérateur & entre booléens ne court-circuite pas."
  },
  {
    "id": "r308-030",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Si deux variables désignent le même objet et l’une le modifie, l’autre voit-elle la modification ?",
    "options": [
      "Oui",
      "Non car affectation clone",
      "Uniquement pour static",
      "Seulement pour String immuable"
    ],
    "correct": 0,
    "explanation": "Les deux références désignent la même instance.",
    "courseSection": "ch3",
    "detail": "Une affectation entre références ne duplique pas l'objet ; les deux variables peuvent désigner la même instance."
  },
  {
    "id": "r308-031",
    "chapter": "Constructeurs, this, static et final",
    "question": "Quel membre est un constructeur valide de Parc ?",
    "options": [
      "Parc(String nom) {}",
      "void Parc(String nom) {}",
      "int Parc() {}",
      "constructor Parc() {}"
    ],
    "correct": 0,
    "explanation": "Un constructeur porte le nom de la classe et n’a pas de type de retour.",
    "courseSection": "ch4",
    "detail": "Un constructeur porte le nom de la classe et ne déclare aucun type de retour. new réserve un objet et appelle son constructeur."
  },
  {
    "id": "r308-032",
    "chapter": "Constructeurs, this, static et final",
    "question": "Que fait new Parc() ?",
    "options": [
      "Crée une instance et appelle un constructeur",
      "Déclare seulement un type",
      "Appelle une méthode static",
      "Détruit un parc"
    ],
    "correct": 0,
    "explanation": "new alloue et initialise l’objet.",
    "courseSection": "ch4",
    "detail": "Un constructeur porte le nom de la classe et ne déclare aucun type de retour. new réserve un objet et appelle son constructeur."
  },
  {
    "id": "r308-033",
    "chapter": "Constructeurs, this, static et final",
    "question": "Quand Java ajoute-t-il le constructeur sans argument implicite ?",
    "options": [
      "Si aucun constructeur n’est déclaré",
      "Toujours",
      "Seulement si la classe est abstraite",
      "Seulement si main existe"
    ],
    "correct": 0,
    "explanation": "Déclarer un constructeur supprime le constructeur par défaut implicite.",
    "courseSection": "ch4",
    "detail": "Java fournit un constructeur sans paramètre implicite uniquement si aucun constructeur n’est écrit."
  },
  {
    "id": "r308-034",
    "chapter": "Constructeurs, this, static et final",
    "question": "Dans this.nom = nom, que désigne this.nom ?",
    "options": [
      "L’attribut de l’objet courant",
      "Le paramètre local",
      "Une variable statique",
      "Un package"
    ],
    "correct": 0,
    "explanation": "this distingue le champ du paramètre.",
    "courseSection": "ch4",
    "detail": "On peut surcharger plusieurs constructeurs, et this(...) appelle un autre constructeur de la même classe en première instruction. this désigne l’objet courant ; il distingue un attribut d’un paramètre de même nom."
  },
  {
    "id": "r308-035",
    "chapter": "Constructeurs, this, static et final",
    "question": "Que fait this(\"RT\") au début d’un constructeur ?",
    "options": [
      "Appelle un autre constructeur de la même classe",
      "Crée une autre instance indépendante",
      "Appelle le parent",
      "Change le package"
    ],
    "correct": 0,
    "explanation": "this(...) délègue à un autre constructeur.",
    "courseSection": "ch4",
    "detail": "On peut surcharger plusieurs constructeurs, et this(...) appelle un autre constructeur de la même classe en première instruction. this désigne l’objet courant ; il distingue un attribut d’un paramètre de même nom."
  },
  {
    "id": "r308-036",
    "chapter": "Constructeurs, this, static et final",
    "question": "Où est conservé un champ static compteur ?",
    "options": [
      "Au niveau de la classe",
      "Dans chaque objet séparément",
      "Dans chaque variable locale",
      "Dans chaque package"
    ],
    "correct": 0,
    "explanation": "Le champ appartient à la classe.",
    "courseSection": "ch4",
    "detail": "Un attribut d’instance existe séparément dans chaque objet. Un attribut static appartient à la classe et est partagé entre ses instances."
  },
  {
    "id": "r308-037",
    "chapter": "Constructeurs, this, static et final",
    "question": "Une méthode static peut-elle utiliser directement this ?",
    "options": [
      "Non",
      "Oui si public",
      "Oui si elle est main",
      "Oui si final"
    ],
    "correct": 0,
    "explanation": "Elle ne s’exécute pas sur un objet courant.",
    "courseSection": "ch4",
    "detail": "Une méthode static n’a pas d’objet courant et ne peut pas accéder directement à un attribut non statique. final sur un attribut signifie qu’il ne peut être réaffecté après initialisation ; sur une référence, il n’empêche pas forcément la mutation de l’objet référencé."
  },
  {
    "id": "r308-038",
    "chapter": "Constructeurs, this, static et final",
    "question": "Deux objets ont chacun un champ non static n initialisé à 0. Si a.n++, que vaut b.n ?",
    "options": [
      "0",
      "1",
      "2",
      "null"
    ],
    "correct": 0,
    "explanation": "Les deux champs d’instance sont distincts.",
    "courseSection": "ch4",
    "detail": "nombre vaut 2 et il est partagé. Chaque parc possède sa propre liste, donc deux listes. Si machines était static, les deux instances partageraient une liste unique : ce serait une erreur de modélisation."
  },
  {
    "id": "r308-039",
    "chapter": "Constructeurs, this, static et final",
    "question": "Que signifie final List<String> l = new ArrayList<>() ?",
    "options": [
      "La référence ne peut être réaffectée, mais la liste peut être modifiée",
      "La liste ne peut contenir aucune valeur",
      "La liste est statique",
      "Tout ajout provoque une erreur"
    ],
    "correct": 0,
    "explanation": "final ne rend pas automatiquement l’objet immuable.",
    "courseSection": "ch4",
    "detail": "Une méthode static n’a pas d’objet courant et ne peut pas accéder directement à un attribut non statique. final sur un attribut signifie qu’il ne peut être réaffecté après initialisation ; sur une référence, il n’empêche pas forcément la mutation de l’objet référencé."
  },
  {
    "id": "r308-040",
    "chapter": "Constructeurs, this, static et final",
    "question": "Quelles sont les conséquences de deux constructeurs Parc() et Parc(String) ?",
    "options": [
      "Ils constituent une surcharge",
      "Ils constituent une redéfinition",
      "Ils sont interdits",
      "Le premier doit être static"
    ],
    "correct": 0,
    "explanation": "Les signatures diffèrent par les paramètres.",
    "courseSection": "ch4",
    "detail": "Ces deux constructeurs ont le même nom mais des listes de paramètres différentes. Le compilateur choisit le constructeur correspondant aux arguments de new Parc(...), ce qui est une surcharge et non une redéfinition."
  },
  {
    "id": "r308-041",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Quel mot-clé permet à Switch d’hériter de Materiel ?",
    "options": [
      "extends",
      "implements",
      "import",
      "superclass"
    ],
    "correct": 0,
    "explanation": "extends définit une superclasse.",
    "courseSection": "ch5",
    "detail": "extends construit une spécialisation ; Java permet une seule superclasse directe. super(...) appelle un constructeur du parent et doit précéder les autres instructions."
  },
  {
    "id": "r308-042",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Combien de superclasses directes une classe Java peut-elle étendre ?",
    "options": [
      "Une au maximum",
      "Deux",
      "Autant que nécessaire",
      "Aucune"
    ],
    "correct": 0,
    "explanation": "Java utilise l’héritage simple de classes.",
    "courseSection": "ch5",
    "detail": "extends construit une spécialisation ; Java permet une seule superclasse directe. super(...) appelle un constructeur du parent et doit précéder les autres instructions. Une classe abstraite ne peut pas être instanciée directement mais peut posséder attributs, constructeurs et méthodes concrètes."
  },
  {
    "id": "r308-043",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Quel appel initialise la partie parent dans un constructeur enfant ?",
    "options": [
      "super(...)",
      "this.parent(...)",
      "new super()",
      "extends(...)"
    ],
    "correct": 0,
    "explanation": "super appelle un constructeur de la superclasse.",
    "courseSection": "ch5",
    "detail": "extends construit une spécialisation ; Java permet une seule superclasse directe. super(...) appelle un constructeur du parent et doit précéder les autres instructions."
  },
  {
    "id": "r308-044",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Peut-on instancier directement une classe déclarée abstract ?",
    "options": [
      "Non",
      "Oui avec new",
      "Seulement avec static",
      "Oui sans constructeur"
    ],
    "correct": 0,
    "explanation": "Une classe abstraite est destinée à être spécialisée.",
    "courseSection": "ch5",
    "detail": "Une classe abstraite ne peut pas être instanciée directement mais peut posséder attributs, constructeurs et méthodes concrètes."
  },
  {
    "id": "r308-045",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Quel cas correspond à une redéfinition ?",
    "options": [
      "Une méthode enfant avec signature compatible et même nom",
      "Deux méthodes avec uniquement des retours différents",
      "Une classe contenant un attribut parent",
      "Un autre package du même nom"
    ],
    "correct": 0,
    "explanation": "La redéfinition remplace un comportement hérité.",
    "courseSection": "ch5",
    "detail": "La redéfinition (override) donne une nouvelle implémentation d'une méthode héritée avec une signature compatible ; @Override permet au compilateur de vérifier l’intention. super.methode() appelle la version parent. La surcharge (overload) utilise le même nom mais des paramètres différents, sélectionnés selon les types connus à la compilation."
  },
  {
    "id": "r308-046",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Quel cas correspond à une surcharge ?",
    "options": [
      "afficher() et afficher(int n)",
      "Deux afficher() ne différant que par leur type de retour",
      "Deux champs afficher",
      "Une méthode abstract non implémentée"
    ],
    "correct": 0,
    "explanation": "Les listes de paramètres diffèrent.",
    "courseSection": "ch5",
    "detail": "La surcharge (overload) utilise le même nom mais des paramètres différents, sélectionnés selon les types connus à la compilation."
  },
  {
    "id": "r308-047",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Materiel m = new Switch(...); m.description() appelle quelle version si elle est redéfinie ?",
    "options": [
      "Celle de Switch",
      "Toujours celle de Materiel",
      "Les deux systématiquement",
      "Aucune à cause du type déclaré"
    ],
    "correct": 0,
    "explanation": "La liaison dynamique utilise le type réel.",
    "courseSection": "ch5",
    "detail": "Le polymorphisme dynamique sélectionne une méthode d’instance redéfinie selon le type véritable de l'objet. Une référence Materiel peut contenir un Switch ; l’inverse nécessite une conversion vérifiée."
  },
  {
    "id": "r308-048",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Que contrôle le type déclaré de m ?",
    "options": [
      "Les méthodes que le compilateur autorise à appeler",
      "Le comportement des méthodes redéfinies à lui seul",
      "Le type de fichier JSON",
      "L’adresse mémoire réelle"
    ],
    "correct": 0,
    "explanation": "Le compilateur utilise le type statique pour l’accès aux membres.",
    "courseSection": "ch5",
    "detail": "La redéfinition (override) donne une nouvelle implémentation d'une méthode héritée avec une signature compatible ; @Override permet au compilateur de vérifier l’intention. super.methode() appelle la version parent."
  },
  {
    "id": "r308-049",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Quel opérateur teste la compatibilité avec un type ?",
    "options": [
      "instanceof",
      "typeof",
      "extends",
      "== null"
    ],
    "correct": 0,
    "explanation": "instanceof vérifie l’appartenance à un type et ses sous-types.",
    "courseSection": "ch5",
    "detail": "Le type déclaré détermine quelles méthodes sont accessibles au compilateur. instanceof vérifie la compatibilité avec un type ; getClass() fournit la classe concrète exacte."
  },
  {
    "id": "r308-050",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "À quoi sert @Override ?",
    "options": [
      "Vérifier que la méthode redéfinit un membre compatible",
      "Rendre la méthode static",
      "Autoriser plusieurs superclasses",
      "Transformer une méthode en constructeur"
    ],
    "correct": 0,
    "explanation": "Le compilateur signale une annotation incorrecte.",
    "courseSection": "ch5",
    "detail": "La redéfinition (override) donne une nouvelle implémentation d'une méthode héritée avec une signature compatible ; @Override permet au compilateur de vérifier l’intention. super.methode() appelle la version parent."
  },
  {
    "id": "r308-051",
    "chapter": "Interfaces et généricité",
    "question": "Quel mot-clé associe une classe à une interface ?",
    "options": [
      "implements",
      "extends uniquement",
      "import",
      "instanceof"
    ],
    "correct": 0,
    "explanation": "Une classe implémente le contrat d’une interface.",
    "courseSection": "ch6",
    "detail": "Une interface définit un contrat de méthodes. Une classe peut implémenter plusieurs interfaces avec implements tout en étendant une seule classe."
  },
  {
    "id": "r308-052",
    "chapter": "Interfaces et généricité",
    "question": "Une classe peut-elle implémenter plusieurs interfaces ?",
    "options": [
      "Oui",
      "Non",
      "Seulement si static",
      "Seulement si elle n’a pas de méthode"
    ],
    "correct": 0,
    "explanation": "Java autorise plusieurs interfaces.",
    "courseSection": "ch6",
    "detail": "Une classe peut implémenter plusieurs interfaces avec implements tout en étendant une seule classe."
  },
  {
    "id": "r308-053",
    "chapter": "Interfaces et généricité",
    "question": "Quel avantage donne une interface Connectable ?",
    "options": [
      "Différents types peuvent offrir le même comportement",
      "Toutes les classes partagent obligatoirement un même attribut",
      "Elle crée les instances automatiquement",
      "Elle rend le programme non typé"
    ],
    "correct": 0,
    "explanation": "Le contrat permet une manipulation polymorphe.",
    "courseSection": "ch6",
    "detail": "Le contrat Connectable définit les opérations. Chaque classe implémente son comportement propre."
  },
  {
    "id": "r308-054",
    "chapter": "Interfaces et généricité",
    "question": "Les champs d’une interface sont implicitement quoi ?",
    "options": [
      "public static final",
      "private mutable",
      "protected non static",
      "abstract volatile"
    ],
    "correct": 0,
    "explanation": "Ils représentent des constantes.",
    "courseSection": "ch6",
    "detail": "Une interface peut déclarer des méthodes abstraites publiques et, dans Java moderne, des méthodes default, static et privées ; ses champs sont implicitement public static final."
  },
  {
    "id": "r308-055",
    "chapter": "Interfaces et généricité",
    "question": "Quelle déclaration est valide pour une liste d’entiers ?",
    "options": [
      "List<Integer>",
      "List<int>",
      "List<integer>",
      "List<boolean>"
    ],
    "correct": 0,
    "explanation": "Les arguments génériques sont des types références.",
    "courseSection": "ch6",
    "detail": "Les arguments génériques sont des types références : List<Integer> plutôt que List<int>. L’autoboxing convertit int en Integer automatiquement dans de nombreux cas."
  },
  {
    "id": "r308-056",
    "chapter": "Interfaces et généricité",
    "question": "À quoi correspond T dans class Boite<T> ?",
    "options": [
      "Un paramètre de type",
      "Une variable d’instance nommée T",
      "Un constructeur",
      "Un package"
    ],
    "correct": 0,
    "explanation": "T représente un type fourni par l’utilisateur de la classe.",
    "courseSection": "ch6",
    "detail": "T est un paramètre générique : Boite<String> et Boite<Integer> utilisent la même définition de classe avec des types différents. Le compilateur peut vérifier les types avant l'exécution."
  },
  {
    "id": "r308-057",
    "chapter": "Interfaces et généricité",
    "question": "Quel avantage des génériques ?",
    "options": [
      "Contrôles de type à la compilation",
      "Suppression de tous les contrôles d’exécution",
      "Augmentation systématique de la mémoire",
      "Héritage multiple de classes"
    ],
    "correct": 0,
    "explanation": "Ils évitent des conversions et ajouts incompatibles.",
    "courseSection": "ch6",
    "detail": "Les génériques assurent des contrôles à la compilation, évitant les conversions risquées."
  },
  {
    "id": "r308-058",
    "chapter": "Interfaces et généricité",
    "question": "List<Switch> est-elle automatiquement List<Materiel> ?",
    "options": [
      "Non",
      "Oui toujours",
      "Oui si Materiel est abstract",
      "Uniquement si elles sont static"
    ],
    "correct": 0,
    "explanation": "Les génériques Java sont invariants.",
    "courseSection": "ch6",
    "detail": "L’autoboxing convertit int en Integer automatiquement dans de nombreux cas. Une List<Switch> n’est pas une List<Materiel>, car on pourrait autrement y ajouter un autre matériel incompatible."
  },
  {
    "id": "r308-059",
    "chapter": "Interfaces et généricité",
    "question": "Que permet l’autoboxing ?",
    "options": [
      "Convertir automatiquement un primitif en wrapper comme Integer",
      "Convertir String en int toujours",
      "Cloner une List",
      "Créer un tableau sans taille"
    ],
    "correct": 0,
    "explanation": "Le compilateur effectue certaines conversions primitif-wrapper.",
    "courseSection": "ch6",
    "detail": "L’autoboxing convertit int en Integer automatiquement dans de nombreux cas."
  },
  {
    "id": "r308-060",
    "chapter": "Interfaces et généricité",
    "question": "Une interface Java moderne peut-elle posséder une méthode default ?",
    "options": [
      "Oui",
      "Non jamais",
      "Uniquement si le type est Serializable",
      "Seulement si elle hérite d’une classe"
    ],
    "correct": 0,
    "explanation": "Les interfaces peuvent fournir une implémentation par défaut.",
    "courseSection": "ch6",
    "detail": "Une interface peut déclarer des méthodes abstraites publiques et, dans Java moderne, des méthodes default, static et privées ; ses champs sont implicitement public static final."
  },
  {
    "id": "r308-061",
    "chapter": "Collections, String et recherche",
    "question": "Quelle classe de chaîne est immuable ?",
    "options": [
      "String",
      "StringBuilder",
      "ArrayList",
      "HashMap"
    ],
    "correct": 0,
    "explanation": "Une opération sur String produit une nouvelle valeur.",
    "courseSection": "ch7",
    "detail": "String est immuable : une modification apparente produit une nouvelle chaîne. StringBuilder est adapté à des concaténations successives. equals compare le contenu d’une chaîne ; == compare les références."
  },
  {
    "id": "r308-062",
    "chapter": "Collections, String et recherche",
    "question": "Quelle classe convient pour des concaténations répétées ?",
    "options": [
      "StringBuilder",
      "String uniquement",
      "HashSet",
      "ResultSet"
    ],
    "correct": 0,
    "explanation": "StringBuilder est modifiable.",
    "courseSection": "ch7",
    "detail": "StringBuilder est adapté à des concaténations successives. equals compare le contenu d’une chaîne ; == compare les références."
  },
  {
    "id": "r308-063",
    "chapter": "Collections, String et recherche",
    "question": "Quelle méthode compare le contenu de deux String ?",
    "options": [
      "equals",
      "== dans tous les cas",
      "compareRef",
      "instanceof"
    ],
    "correct": 0,
    "explanation": "equals compare leur contenu.",
    "courseSection": "ch7",
    "detail": "String est immuable : une modification apparente produit une nouvelle chaîne. StringBuilder est adapté à des concaténations successives. equals compare le contenu d’une chaîne ; == compare les références."
  },
  {
    "id": "r308-064",
    "chapter": "Collections, String et recherche",
    "question": "Quelle structure permet des éléments ordonnés accessibles par indice et une taille dynamique ?",
    "options": [
      "ArrayList",
      "HashSet",
      "HashMap",
      "int[]"
    ],
    "correct": 0,
    "explanation": "ArrayList est une liste dynamique.",
    "courseSection": "ch7",
    "detail": "ArrayList → Liste extensible et ordonnée → add, get, set, remove, size"
  },
  {
    "id": "r308-065",
    "chapter": "Collections, String et recherche",
    "question": "Quelle structure convient pour des éléments uniques ?",
    "options": [
      "HashSet",
      "ArrayList",
      "LinkedList",
      "StringBuilder"
    ],
    "correct": 0,
    "explanation": "Set représente un ensemble.",
    "courseSection": "ch7",
    "detail": "Set / HashSet → Éléments uniques selon equals/hashCode → add, contains"
  },
  {
    "id": "r308-066",
    "chapter": "Collections, String et recherche",
    "question": "Quelle structure associe numéro de série à matériel ?",
    "options": [
      "Map",
      "Set uniquement",
      "String",
      "Scanner"
    ],
    "correct": 0,
    "explanation": "Une Map associe des clés à des valeurs.",
    "courseSection": "ch7",
    "detail": "Utiliser Map<String,Materiel> avec numéro de série pour clé. put peut écraser une valeur : tester containsKey ou utiliser putIfAbsent. Pour l’affichage ordonné, choisir éventuellement une structure conservant l’ordre d’insertion."
  },
  {
    "id": "r308-067",
    "chapter": "Collections, String et recherche",
    "question": "Que fait map.put(k,v) si k existe déjà ?",
    "options": [
      "Remplace la valeur associée",
      "Ajoute une seconde entrée avec même clé",
      "Lève toujours une exception",
      "Supprime la clé"
    ],
    "correct": 0,
    "explanation": "Une Map ne contient qu’une valeur par clé.",
    "courseSection": "ch7",
    "detail": "Map / HashMap → Une valeur associée à une clé unique → put, get, containsKey, remove"
  },
  {
    "id": "r308-068",
    "chapter": "Collections, String et recherche",
    "question": "Que renvoie list.size() ?",
    "options": [
      "Le nombre d’éléments",
      "La capacité maximale",
      "Le dernier indice",
      "La taille en octets"
    ],
    "correct": 0,
    "explanation": "size mesure les éléments présents.",
    "courseSection": "ch7",
    "detail": "size() indique le nombre d'éléments actuellement contenus dans la liste. Une liste de trois objets a size() == 3 et ses indices accessibles sont 0, 1 et 2."
  },
  {
    "id": "r308-069",
    "chapter": "Collections, String et recherche",
    "question": "Que renvoie set.add(x) si x est déjà dans un HashSet selon equals/hashCode ?",
    "options": [
      "false",
      "true en ajoutant un doublon",
      "null",
      "La taille du Set"
    ],
    "correct": 0,
    "explanation": "Le set ne rajoute pas un élément déjà présent.",
    "courseSection": "ch7",
    "detail": "Set / HashSet → Éléments uniques selon equals/hashCode → add, contains"
  },
  {
    "id": "r308-070",
    "chapter": "Collections, String et recherche",
    "question": "Quel choix facilite une recherche par clé unique ?",
    "options": [
      "HashMap",
      "Parcours complet de StringBuilder",
      "Tableau de taille 1",
      "LinkedList sans index métier"
    ],
    "correct": 0,
    "explanation": "Le hachage permet généralement un accès direct efficace.",
    "courseSection": "ch7",
    "detail": "Map / HashMap → Une valeur associée à une clé unique → put, get, containsKey, remove"
  },
  {
    "id": "r308-071",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel mot-clé lance réellement une exception ?",
    "options": [
      "throw",
      "throws",
      "catch",
      "finally"
    ],
    "correct": 0,
    "explanation": "throw déclenche l’exception.",
    "courseSection": "ch8",
    "detail": "Une exception signale une situation anormale. throw lance un objet exception ; throws déclare qu’une méthode peut laisser remonter une exception."
  },
  {
    "id": "r308-072",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel mot-clé déclare qu’une méthode peut propager une exception ?",
    "options": [
      "throws",
      "throw",
      "try",
      "final"
    ],
    "correct": 0,
    "explanation": "throws apparaît dans la signature.",
    "courseSection": "ch8",
    "detail": "Une exception signale une situation anormale. throw lance un objet exception ; throws déclare qu’une méthode peut laisser remonter une exception."
  },
  {
    "id": "r308-073",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel bloc contient le code susceptible de lever une exception ?",
    "options": [
      "try",
      "catch uniquement",
      "finally uniquement",
      "static"
    ],
    "correct": 0,
    "explanation": "try encadre le code protégé.",
    "courseSection": "ch8",
    "detail": "try contient le code risqué, catch sélectionne un type d'exception compatible, finally sert au nettoyage normalement exécuté même à la sortie du try."
  },
  {
    "id": "r308-074",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel catch doit apparaître en premier entre IOException et Exception ?",
    "options": [
      "IOException",
      "Exception",
      "Peu importe",
      "Aucun des deux"
    ],
    "correct": 0,
    "explanation": "Le plus spécifique doit précéder le plus général.",
    "courseSection": "ch8",
    "detail": "IOException) doivent être traitées ou déclarées. RuntimeException et ses sous-classes ne sont pas soumises à cette obligation de compilation."
  },
  {
    "id": "r308-075",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel mécanisme ferme automatiquement BufferedReader ?",
    "options": [
      "try-with-resources",
      "while",
      "throw",
      "static"
    ],
    "correct": 0,
    "explanation": "Les ressources AutoCloseable sont fermées à la sortie.",
    "courseSection": "ch8",
    "detail": "Le try-with-resources ferme automatiquement les ressources AutoCloseable, même si une erreur survient."
  },
  {
    "id": "r308-076",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quelle exception indique une référence null déréférencée ?",
    "options": [
      "NullPointerException",
      "SQLException",
      "IOException obligatoirement",
      "ClassNotFoundException"
    ],
    "correct": 0,
    "explanation": "Une référence null ne désigne pas d’objet.",
    "courseSection": "ch8",
    "detail": "Une référence null ne pointe vers aucun objet. Un appel de méthode ou un accès à un champ sur cette référence déclenche NullPointerException ; c'est différent d'un indice de tableau invalide."
  },
  {
    "id": "r308-077",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quelle différence entre print et println ?",
    "options": [
      "println ajoute un saut de ligne",
      "print ajoute un saut de ligne",
      "print est interdit en main",
      "Aucune"
    ],
    "correct": 0,
    "explanation": "println termine la ligne.",
    "courseSection": "ch8",
    "detail": "System.out.print affiche sans retour à la ligne, println en ajoute un."
  },
  {
    "id": "r308-078",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Que renvoie readLine() en fin de flux ?",
    "options": [
      "null",
      "Une chaîne vide systématiquement",
      "0",
      "false"
    ],
    "correct": 0,
    "explanation": "null indique la fin du flux.",
    "courseSection": "ch8",
    "detail": "BufferedReader lit des lignes via readLine() et retourne null en fin de flux ; Reader traite des caractères, InputStream des octets."
  },
  {
    "id": "r308-079",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel type lit des octets ?",
    "options": [
      "InputStream",
      "Reader",
      "StringBuilder",
      "ResultSet"
    ],
    "correct": 0,
    "explanation": "InputStream traite des octets.",
    "courseSection": "ch8",
    "detail": "BufferedReader lit des lignes via readLine() et retourne null en fin de flux ; Reader traite des caractères, InputStream des octets."
  },
  {
    "id": "r308-080",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quelle classe permet de lire des saisies clavier via System.in ?",
    "options": [
      "Scanner",
      "ObjectOutputStream",
      "HashSet",
      "FXMLLoader"
    ],
    "correct": 0,
    "explanation": "Scanner analyse un flux d’entrée.",
    "courseSection": "ch8",
    "detail": "Scanner peut lire au clavier, dans un texte ou un fichier. BufferedReader lit des lignes via readLine() et retourne null en fin de flux ; Reader traite des caractères, InputStream des octets."
  },
  {
    "id": "r308-081",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle syntaxe représente un objet JSON ?",
    "options": [
      "{\"nom\":\"RT\"}",
      "[\"nom\":\"RT\"]",
      "nom=RT",
      "<nom>RT</nom>"
    ],
    "correct": 0,
    "explanation": "Un objet JSON est composé de paires clé-valeur.",
    "courseSection": "ch9",
    "detail": "Les accolades délimitent un objet JSON et les guillemets entourent son nom de propriété et sa valeur chaîne. Les crochets désigneraient un tableau ; les clés d'un objet JSON doivent être des chaînes."
  },
  {
    "id": "r308-082",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle syntaxe représente un tableau JSON ?",
    "options": [
      "[1,2,3]",
      "{1,2,3}",
      "(1;2;3)",
      "<1,2,3>"
    ],
    "correct": 0,
    "explanation": "Un tableau JSON est délimité par des crochets.",
    "courseSection": "ch9",
    "detail": "JSON est un format d’échange textuel : objet entre accolades avec clés et valeurs, tableau entre crochets, valeurs chaînes, nombres, booléens, null, objets et tableaux."
  },
  {
    "id": "r308-083",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle classe org.json représente un objet JSON ?",
    "options": [
      "JSONObject",
      "JSONArray",
      "ObjectOutputStream",
      "BufferedReader"
    ],
    "correct": 0,
    "explanation": "JSONObject représente des paires clé-valeur.",
    "courseSection": "ch9",
    "detail": "Le support utilise org.json, une bibliothèque externe à Java SE. JSONObject fournit put/get et JSONArray permet de construire une liste ; les clés sont des chaînes de caractères."
  },
  {
    "id": "r308-084",
    "chapter": "JSON et sérialisation des objets",
    "question": "org.json est-elle incluse dans Java SE standard ?",
    "options": [
      "Non",
      "Oui toujours",
      "Oui uniquement dans main",
      "Oui par java.sql"
    ],
    "correct": 0,
    "explanation": "Il s’agit d’une bibliothèque externe.",
    "courseSection": "ch9",
    "detail": "Ne pas désérialiser des données Java d’origine non fiable."
  },
  {
    "id": "r308-085",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle interface signale qu’un objet peut être sérialisé par Java ?",
    "options": [
      "Serializable",
      "Runnable",
      "Comparable",
      "Collection"
    ],
    "correct": 0,
    "explanation": "Serializable est l’interface marqueur.",
    "courseSection": "ch9",
    "detail": "La sérialisation Java convertit un graphe d’objets en données binaires. Une classe doit implémenter Serializable et ses objets référencés doivent être sérialisables (sauf champs transient)."
  },
  {
    "id": "r308-086",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle méthode écrit un objet sérialisé ?",
    "options": [
      "writeObject",
      "writeLine",
      "putObject",
      "executeUpdate"
    ],
    "correct": 0,
    "explanation": "ObjectOutputStream.writeObject écrit un graphe sérialisable.",
    "courseSection": "ch9",
    "detail": "ObjectOutputStream.writeObject écrit ; ObjectInputStream.readObject lit et retourne Object. serialVersionUID aide à vérifier la compatibilité."
  },
  {
    "id": "r308-087",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle méthode lit un objet sérialisé ?",
    "options": [
      "readObject",
      "readLine",
      "nextString",
      "getObjectInput"
    ],
    "correct": 0,
    "explanation": "ObjectInputStream.readObject renvoie une référence Object.",
    "courseSection": "ch9",
    "detail": "ObjectOutputStream.writeObject écrit ; ObjectInputStream.readObject lit et retourne Object. serialVersionUID aide à vérifier la compatibilité."
  },
  {
    "id": "r308-088",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quel modificateur exclut un champ de la sérialisation par défaut ?",
    "options": [
      "transient",
      "public",
      "protected",
      "volatile"
    ],
    "correct": 0,
    "explanation": "transient indique que le champ n’est pas sérialisé par défaut.",
    "courseSection": "ch9",
    "detail": "La sérialisation Java convertit un graphe d’objets en données binaires. Une classe doit implémenter Serializable et ses objets référencés doivent être sérialisables (sauf champs transient)."
  },
  {
    "id": "r308-089",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quel intérêt du JSON par rapport à la sérialisation Java ?",
    "options": [
      "Format textuel portable entre langages",
      "Conserve toujours toutes les méthodes",
      "Aucun besoin de définir les champs",
      "Protège cryptographiquement les fichiers"
    ],
    "correct": 0,
    "explanation": "JSON échange des données plutôt que des instances Java vivantes.",
    "courseSection": "ch9",
    "detail": "JSON est un format d’échange textuel : objet entre accolades avec clés et valeurs, tableau entre crochets, valeurs chaînes, nombres, booléens, null, objets et tableaux. Le support utilise org.json, une bibliothèque externe à Java SE."
  },
  {
    "id": "r308-090",
    "chapter": "JSON et sérialisation des objets",
    "question": "Pourquoi ne pas lire des objets sérialisés provenant d’une source inconnue ?",
    "options": [
      "La désérialisation peut déclencher des comportements dangereux",
      "On ne peut jamais convertir un Object",
      "Un fichier binaire ne peut pas être lu",
      "Serializable exige un mot de passe"
    ],
    "correct": 0,
    "explanation": "La désérialisation de données non fiables pose un risque de sécurité.",
    "courseSection": "ch9",
    "detail": "Un flux d'objets Java peut entraîner l'exécution de logique de désérialisation avant même que l'application n'utilise l'objet. Ne désérialiser que des sources maîtrisées, avec validation et filtrage adaptés."
  },
  {
    "id": "r308-091",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quelle méthode définit Runnable ?",
    "options": [
      "run()",
      "call()",
      "start()",
      "get()"
    ],
    "correct": 0,
    "explanation": "Runnable décrit une action sans résultat.",
    "courseSection": "ch10",
    "detail": "Runnable définit run() sans valeur de retour ; Callable<V> définit call() avec un résultat et peut lever une exception vérifiée."
  },
  {
    "id": "r308-092",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quelle interface permet de retourner un résultat de tâche ?",
    "options": [
      "Callable<V>",
      "Runnable",
      "Serializable",
      "Iterable"
    ],
    "correct": 0,
    "explanation": "Callable.call retourne V.",
    "courseSection": "ch10",
    "detail": "Une tâche lente ne doit pas nécessairement bloquer le fil principal. Runnable définit run() sans valeur de retour ; Callable<V> définit call() avec un résultat et peut lever une exception vérifiée."
  },
  {
    "id": "r308-093",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quel executor exécute une seule tâche à la fois ?",
    "options": [
      "newSingleThreadExecutor()",
      "newFixedThreadPool(8)",
      "newCachedThreadPool()",
      "newSingleThreadScheduler()"
    ],
    "correct": 0,
    "explanation": "L'executor mono-thread traite les tâches séquentiellement.",
    "courseSection": "ch10",
    "detail": "Executors.newSingleThreadExecutor() exécute les tâches une par une ; newFixedThreadPool(n) utilise un nombre borné de threads. execute convient à Runnable ; submit retourne un Future permettant de récupérer un résultat ou d’attendre la fin."
  },
  {
    "id": "r308-094",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Que fait submit sur ExecutorService ?",
    "options": [
      "Soumet une tâche et retourne un Future",
      "Exécute forcément sur le thread appelant",
      "Ferme le pool",
      "Crée un objet JSON"
    ],
    "correct": 0,
    "explanation": "Future permet de récupérer ou suivre le résultat.",
    "courseSection": "ch10",
    "detail": "ExecutorService gère des threads et planifie les tâches. Executors.newSingleThreadExecutor() exécute les tâches une par une ; newFixedThreadPool(n) utilise un nombre borné de threads. execute convient à Runnable ; submit retourne un Future permettant de récupérer un résultat ou d’attendre la fin."
  },
  {
    "id": "r308-095",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Que fait Future.get() avant la fin d’une tâche ?",
    "options": [
      "Peut bloquer",
      "Renvoie toujours 0",
      "Annule la tâche",
      "Ignore le calcul"
    ],
    "correct": 0,
    "explanation": "get attend le résultat si nécessaire.",
    "courseSection": "ch10",
    "detail": "Une tâche lente ne doit pas nécessairement bloquer le fil principal. Runnable définit run() sans valeur de retour ; Callable<V> définit call() avec un résultat et peut lever une exception vérifiée."
  },
  {
    "id": "r308-096",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quel appel lance réellement un Thread séparé ?",
    "options": [
      "start()",
      "run() direct",
      "join()",
      "toString()"
    ],
    "correct": 0,
    "explanation": "start démarre un nouveau thread d’exécution.",
    "courseSection": "ch10",
    "detail": "start() demande à la JVM de démarrer un nouveau thread qui exécutera run(). Appeler run() directement est un appel de méthode ordinaire : le code s'exécute dans le thread courant."
  },
  {
    "id": "r308-097",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quel appel attend la fin d’un Thread ?",
    "options": [
      "join()",
      "start()",
      "sleep() uniquement",
      "notifyAll()"
    ],
    "correct": 0,
    "explanation": "join bloque le thread appelant jusqu’à la fin.",
    "courseSection": "ch10",
    "detail": "join() bloque le thread appelant jusqu'à la terminaison du thread visé (ou interruption/expiration selon la variante). start() lance le thread et ne signifie pas que son calcul est déjà fini."
  },
  {
    "id": "r308-098",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Que fait shutdown sur un ExecutorService ?",
    "options": [
      "Refuse les nouvelles tâches et laisse finir celles soumises",
      "Tue toujours instantanément toutes les tâches",
      "Redémarre le pool",
      "Annule automatiquement tous les Futures"
    ],
    "correct": 0,
    "explanation": "Il engage un arrêt ordonné.",
    "courseSection": "ch10",
    "detail": "Future.get() bloque si le résultat n’est pas encore disponible. shutdown refuse les nouvelles tâches mais laisse terminer les tâches soumises."
  },
  {
    "id": "r308-099",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Pourquoi compteur++ simultané peut-il être incorrect ?",
    "options": [
      "Lecture et écriture ne forment pas nécessairement une opération atomique",
      "Java interdit int aux threads",
      "Les threads ne partagent jamais d’objet",
      "Le compteur devient String"
    ],
    "correct": 0,
    "explanation": "Une concurrence peut perdre une mise à jour.",
    "courseSection": "ch10",
    "detail": "Cette opération composée peut perdre une mise à jour. Utiliser une section synchronisée ou une structure atomique comme AtomicInteger selon le besoin."
  },
  {
    "id": "r308-100",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quel outil peut fournir un incrément atomique ?",
    "options": [
      "AtomicInteger",
      "StringBuilder",
      "ArrayList",
      "Scanner"
    ],
    "correct": 0,
    "explanation": "AtomicInteger fournit des opérations atomiques.",
    "courseSection": "ch10",
    "detail": "Cette opération composée peut perdre une mise à jour. Utiliser une section synchronisée ou une structure atomique comme AtomicInteger selon le besoin."
  },
  {
    "id": "r308-101",
    "chapter": "JDBC et SQLite",
    "question": "Que signifie JDBC ?",
    "options": [
      "Java Database Connectivity",
      "Java Data Binary Compilation",
      "Java Desktop Basic Control",
      "Java Docker Build Connection"
    ],
    "correct": 0,
    "explanation": "JDBC fournit l’accès à des bases de données.",
    "courseSection": "ch11",
    "detail": "JDBC signifie Java Database Connectivity. Le package java.sql fournit Connection, PreparedStatement et ResultSet."
  },
  {
    "id": "r308-102",
    "chapter": "JDBC et SQLite",
    "question": "Quel objet représente une connexion SQL ?",
    "options": [
      "Connection",
      "ResultSet",
      "Scanner",
      "JSONObject"
    ],
    "correct": 0,
    "explanation": "Connection permet de communiquer avec la base.",
    "courseSection": "ch11",
    "detail": "Connection représente la connexion avec la base, et PreparedStatement contient une requête paramétrée."
  },
  {
    "id": "r308-103",
    "chapter": "JDBC et SQLite",
    "question": "Quelle classe prépare une requête avec paramètres ?",
    "options": [
      "PreparedStatement",
      "StringBuilder seul",
      "ObjectInputStream",
      "Thread"
    ],
    "correct": 0,
    "explanation": "PreparedStatement associe SQL et paramètres.",
    "courseSection": "ch11",
    "detail": "Connection représente la connexion avec la base, et PreparedStatement contient une requête paramétrée."
  },
  {
    "id": "r308-104",
    "chapter": "JDBC et SQLite",
    "question": "À quel indice commence setString pour les paramètres JDBC ?",
    "options": [
      "1",
      "0",
      "-1",
      "2"
    ],
    "correct": 0,
    "explanation": "JDBC numérote les paramètres à partir de 1.",
    "courseSection": "ch11",
    "detail": "Les indices de paramètres commencent à 1. Cette approche est préférable à la concaténation de chaînes de données dans SQL, notamment pour éviter les injections. executeUpdate exécute INSERT/UPDATE/DELETE et retourne le nombre de lignes affectées ; executeQuery produit un ResultSet pour SELECT."
  },
  {
    "id": "r308-105",
    "chapter": "JDBC et SQLite",
    "question": "Quelle méthode utiliser pour INSERT ?",
    "options": [
      "executeUpdate",
      "executeQuery uniquement",
      "readLine",
      "next"
    ],
    "correct": 0,
    "explanation": "executeUpdate renvoie le nombre de lignes affectées.",
    "courseSection": "ch11",
    "detail": "Cette approche est préférable à la concaténation de chaînes de données dans SQL, notamment pour éviter les injections. executeUpdate exécute INSERT/UPDATE/DELETE et retourne le nombre de lignes affectées ; executeQuery produit un ResultSet pour SELECT."
  },
  {
    "id": "r308-106",
    "chapter": "JDBC et SQLite",
    "question": "Quelle méthode retourne un ResultSet pour SELECT ?",
    "options": [
      "executeQuery",
      "executeUpdate",
      "writeObject",
      "setString"
    ],
    "correct": 0,
    "explanation": "executeQuery retourne les lignes sélectionnées.",
    "courseSection": "ch11",
    "detail": "Cette approche est préférable à la concaténation de chaînes de données dans SQL, notamment pour éviter les injections. executeUpdate exécute INSERT/UPDATE/DELETE et retourne le nombre de lignes affectées ; executeQuery produit un ResultSet pour SELECT."
  },
  {
    "id": "r308-107",
    "chapter": "JDBC et SQLite",
    "question": "Où se trouve initialement le curseur du ResultSet ?",
    "options": [
      "Avant la première ligne",
      "Sur la première ligne",
      "Sur la dernière ligne",
      "Sur la ligne zéro non lue"
    ],
    "correct": 0,
    "explanation": "Il faut appeler next() avant de lire.",
    "courseSection": "ch11",
    "detail": "Le curseur est initialement avant la première ligne et next() avance, retourne false lorsqu’il n’y en a plus."
  },
  {
    "id": "r308-108",
    "chapter": "JDBC et SQLite",
    "question": "Que renvoie rs.next() quand il n’y a plus de ligne ?",
    "options": [
      "false",
      "true",
      "null",
      "0"
    ],
    "correct": 0,
    "explanation": "Le booléen indique si une ligne est disponible.",
    "courseSection": "ch11",
    "detail": "Le curseur est initialement avant la première ligne et next() avance, retourne false lorsqu’il n’y en a plus."
  },
  {
    "id": "r308-109",
    "chapter": "JDBC et SQLite",
    "question": "Pourquoi utiliser des paramètres plutôt que concaténer une saisie dans SQL ?",
    "options": [
      "Séparer données et code SQL et prévenir les injections",
      "Rendre toute base gratuite",
      "Rendre le SQL statique",
      "Supprimer les contraintes relationnelles"
    ],
    "correct": 0,
    "explanation": "La requête paramétrée traite les saisies comme des données.",
    "courseSection": "ch11",
    "detail": "Les indices de paramètres commencent à 1. Cette approche est préférable à la concaténation de chaînes de données dans SQL, notamment pour éviter les injections. executeUpdate exécute INSERT/UPDATE/DELETE et retourne le nombre de lignes affectées ; executeQuery produit un ResultSet pour SELECT."
  },
  {
    "id": "r308-110",
    "chapter": "JDBC et SQLite",
    "question": "Quel préfixe d’URL correspond à SQLite avec JDBC ?",
    "options": [
      "jdbc:sqlite:",
      "http:sqlite:",
      "sql://java",
      "file:jdbc:"
    ],
    "correct": 0,
    "explanation": "Le pilote SQLite JDBC interprète ce schéma.",
    "courseSection": "ch11",
    "detail": "Pour SQLite, l’URL suit généralement la forme jdbc:sqlite:fichier.db."
  },
  {
    "id": "r308-111",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel pattern cherche à garantir une seule instance d’une classe ?",
    "options": [
      "Singleton",
      "Décorateur",
      "Fabrique",
      "Adaptateur"
    ],
    "correct": 0,
    "explanation": "Singleton contrôle la création de son instance.",
    "courseSection": "ch12",
    "detail": "Un design pattern est une solution réutilisable de conception. Le Singleton vise une seule instance accessible via une méthode statique ; constructeur privé et instance statique."
  },
  {
    "id": "r308-112",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel modificateur de constructeur est courant dans un Singleton ?",
    "options": [
      "private",
      "public",
      "protected nécessairement",
      "abstract"
    ],
    "correct": 0,
    "explanation": "private empêche l’instanciation directe extérieure.",
    "courseSection": "ch12",
    "detail": "Le Singleton vise une seule instance accessible via une méthode statique ; constructeur privé et instance statique."
  },
  {
    "id": "r308-113",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel membre permet souvent d’accéder à l’instance singleton ?",
    "options": [
      "Une méthode static getInstance()",
      "Un constructeur public",
      "Une constante locale",
      "Un attribut public mutable de chaque objet"
    ],
    "correct": 0,
    "explanation": "La méthode retourne l’instance commune.",
    "courseSection": "ch12",
    "detail": "Le Singleton vise une seule instance accessible via une méthode statique ; constructeur privé et instance statique."
  },
  {
    "id": "r308-114",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel pattern choisit une classe concrète à instancier selon un paramètre ?",
    "options": [
      "Fabrique",
      "Singleton",
      "Décorateur",
      "Observer"
    ],
    "correct": 0,
    "explanation": "La Fabrique centralise la création d’objets.",
    "courseSection": "ch12",
    "detail": "Une Fabrique centralise la création d’objets selon un paramètre et retourne souvent un type commun (interface ou classe abstraite)."
  },
  {
    "id": "r308-115",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Que retourne typiquement une Fabrique de matériels ?",
    "options": [
      "Un type commun Materiel",
      "Toujours Switch quelle que soit l’entrée",
      "Un int obligatoire",
      "Une classe non instanciée systématiquement"
    ],
    "correct": 0,
    "explanation": "Le client manipule l’abstraction.",
    "courseSection": "ch12",
    "detail": "Une Fabrique centralise la création d’objets selon un paramètre et retourne souvent un type commun (interface ou classe abstraite). Elle évite que le code client connaisse les constructeurs concrets."
  },
  {
    "id": "r308-116",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel pattern ajoute des comportements par enveloppement ?",
    "options": [
      "Décorateur",
      "Singleton",
      "Fabrique",
      "Héritage simple exclusivement"
    ],
    "correct": 0,
    "explanation": "Le décorateur délègue à l’objet enveloppé.",
    "courseSection": "ch12",
    "detail": "Le Décorateur ajoute des comportements en enveloppant un objet qui respecte le même contrat."
  },
  {
    "id": "r308-117",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel contrat respecte généralement l’objet décoré et son décorateur ?",
    "options": [
      "La même interface",
      "Deux packages sans rapport",
      "Une seule classe finale différente",
      "Un constructeur static"
    ],
    "correct": 0,
    "explanation": "Le décorateur est substituable au composant.",
    "courseSection": "ch12",
    "detail": "Le Décorateur ajoute des comportements en enveloppant un objet qui respecte le même contrat."
  },
  {
    "id": "r308-118",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Pourquoi préférer des décorateurs pour des options combinables ?",
    "options": [
      "Éviter une classe par combinaison",
      "Interdire la composition",
      "Éliminer le polymorphisme",
      "Partager toutes les valeurs en static"
    ],
    "correct": 0,
    "explanation": "On peut composer des comportements à l’exécution.",
    "courseSection": "ch12",
    "detail": "Une Fabrique centralise la création d’objets selon un paramètre et retourne souvent un type commun (interface ou classe abstraite). Elle évite que le code client connaisse les constructeurs concrets. Le Décorateur ajoute des comportements en enveloppant un objet qui respecte le même contrat. Plusieurs décorateurs sont combinables dynamiquement ; cela évite la prolifération de sous-classes pour chaque combinaison."
  },
  {
    "id": "r308-119",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Un Singleton est-il nécessaire pour chaque classe métier ?",
    "options": [
      "Non",
      "Oui",
      "Seulement si elle implémente une interface",
      "Toujours si elle possède un constructeur"
    ],
    "correct": 0,
    "explanation": "Il faut utiliser le pattern lorsqu’une instance unique est un besoin réel.",
    "courseSection": "ch12",
    "detail": "Un design pattern est une solution réutilisable de conception. Le Singleton vise une seule instance accessible via une méthode statique ; constructeur privé et instance statique."
  },
  {
    "id": "r308-120",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Une fabrique remplace-t-elle le constructeur de tous les objets ?",
    "options": [
      "Non, elle choisit et appelle leur construction",
      "Oui, new devient interdit",
      "Oui, les objets n’ont plus d’état",
      "Non, elle n’est qu’une collection"
    ],
    "correct": 0,
    "explanation": "La fabrique encapsule la décision de création.",
    "courseSection": "ch12",
    "detail": "Une Fabrique centralise la création d’objets selon un paramètre et retourne souvent un type commun (interface ou classe abstraite). Elle évite que le code client connaisse les constructeurs concrets."
  },
  {
    "id": "r308-121",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quel attribut identifie un matériel de façon unique dans le TD ?",
    "options": [
      "Numéro de série",
      "Marque",
      "Nom de classe",
      "Quantité de RAM"
    ],
    "correct": 0,
    "explanation": "Le numéro de série distingue les équipements.",
    "courseSection": "ch13",
    "detail": "Une classe abstraite Materiel contient le numéro de série et la marque ; Switch ajoute le nombre de ports ; Ordinateur ajoute RAM, CPU et stockage ; Portable spécialise Ordinateur avec batterie."
  },
  {
    "id": "r308-122",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Un switch nécessite surtout quelle information spécifique ?",
    "options": [
      "Nombre de ports",
      "Batterie",
      "Auteur",
      "État d’emprunt"
    ],
    "correct": 0,
    "explanation": "Il s’agit du caractère propre du switch dans le TD.",
    "courseSection": "ch13",
    "detail": "Une classe abstraite Materiel contient le numéro de série et la marque ; Switch ajoute le nombre de ports ; Ordinateur ajoute RAM, CPU et stockage ; Portable spécialise Ordinateur avec batterie."
  },
  {
    "id": "r308-123",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quel attribut justifie la spécialisation Portable par rapport à un ordinateur fixe ?",
    "options": [
      "Batterie",
      "Nombre de livres",
      "Numéro de série uniquement",
      "Titre"
    ],
    "correct": 0,
    "explanation": "Le portable ajoute une batterie.",
    "courseSection": "ch13",
    "detail": "Une classe abstraite Materiel contient le numéro de série et la marque ; Switch ajoute le nombre de ports ; Ordinateur ajoute RAM, CPU et stockage ; Portable spécialise Ordinateur avec batterie."
  },
  {
    "id": "r308-124",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Pourquoi rendre Materiel abstraite dans le TD ?",
    "options": [
      "Interdire les équipements génériques non spécialisés",
      "Empêcher l’héritage",
      "Interdire ses constructeurs",
      "Garantir un seul matériel"
    ],
    "correct": 0,
    "explanation": "Le type commun reste utilisable comme référence.",
    "courseSection": "ch13",
    "detail": "Une classe abstraite Materiel contient le numéro de série et la marque ; Switch ajoute le nombre de ports ; Ordinateur ajoute RAM, CPU et stockage ; Portable spécialise Ordinateur avec batterie."
  },
  {
    "id": "r308-125",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quel choix représente plusieurs exemplaires d’un même livre ?",
    "options": [
      "Livre contenant une collection d’Exemplaire",
      "Chaque Livre possède le même emplacement global",
      "Un singleton Exemplaire",
      "Une classe par exemplaire imprimé"
    ],
    "correct": 0,
    "explanation": "L’exemplaire porte l’état et l’emplacement.",
    "courseSection": "ch13",
    "detail": "Livre représente les informations communes ; Exemplaire représente une copie physique, son emplacement et son état de prêt."
  },
  {
    "id": "r308-126",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Où stocker l’état de prêt lorsqu’un livre a plusieurs exemplaires ?",
    "options": [
      "Dans chaque Exemplaire",
      "Dans un champ static de Livre",
      "Uniquement dans le nom du livre",
      "Dans la classe Auteur"
    ],
    "correct": 0,
    "explanation": "Chaque copie peut avoir son état propre.",
    "courseSection": "ch13",
    "detail": "Le TD bibliothèque demande des types de livres (roman, BD, journal), possibilité de prêt, plusieurs exemplaires par livre et persistance JSON/sérialisation. Livre représente les informations communes ; Exemplaire représente une copie physique, son emplacement et son état de prêt."
  },
  {
    "id": "r308-127",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quelle méthode permet de tester un type concret exact ?",
    "options": [
      "getClass()",
      "instanceof dans tous les cas",
      "equals sur le nom de série",
      "toString obligatoirement"
    ],
    "correct": 0,
    "explanation": "getClass renvoie la classe d’exécution exacte.",
    "courseSection": "ch13",
    "detail": "getClass() retourne la classe réelle à l'exécution. Pour vérifier exactement Switch, on peut comparer m.getClass() == Switch.class ; instanceof accepte aussi les sous-classes compatibles."
  },
  {
    "id": "r308-128",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Pourquoi mémoriser les machines déjà visitées lors d’une recherche de connexions ?",
    "options": [
      "Éviter les parcours cycliques et doublons",
      "Augmenter artificiellement le nombre de machines",
      "Supprimer les connexions",
      "Rendre les classes statiques"
    ],
    "correct": 0,
    "explanation": "Un graphe peut comporter des cycles.",
    "courseSection": "ch13",
    "detail": "Pour gérer des machines connectées, un graphe représente les relations ; un parcours récursif doit mémoriser les nœuds déjà visités pour éviter les cycles."
  },
  {
    "id": "r308-129",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quel modèle facilite les liens entre plusieurs matériels ?",
    "options": [
      "Une collection de voisins par machine",
      "Une seule variable static voisine pour toutes",
      "Un fichier CSS",
      "Un nombre de ports sans référence"
    ],
    "correct": 0,
    "explanation": "Les relations sont représentées explicitement.",
    "courseSection": "ch13",
    "detail": "Une collection de voisins représente la relation entre les équipements sans imposer que l'un hérite de l'autre. On peut ajouter plusieurs liens, parcourir les voisins et contrôler les doublons."
  },
  {
    "id": "r308-130",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quel test est essentiel après avoir implémenté la sauvegarde ?",
    "options": [
      "Créer un parc, l’enregistrer, le recharger et vérifier le contenu",
      "Vérifier seulement que main compile",
      "Supprimer la collection",
      "Afficher une chaîne vide"
    ],
    "correct": 0,
    "explanation": "Un aller-retour vérifie la persistance.",
    "courseSection": "ch13",
    "detail": "Le test aller-retour vérifie que les informations sauvegardées suffisent à reconstruire les objets et leur état. Vérifier notamment marques, numéros de série, types et associations après le chargement."
  },
  {
    "id": "r308-vis-references",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Après b = a, puis b.age = 21, quelle valeur lit a.age ?",
    "options": [
      "21",
      "20",
      "null",
      "Erreur de compilation"
    ],
    "correct": 0,
    "explanation": "Les deux variables pointent vers le même objet ; modifier celui-ci par b modifie l'état observé via a.",
    "courseSection": "ch3",
    "detail": "Deux variables peuvent référencer la même instance ; une copie de référence n'est pas un clonage.",
    "image": "assets/visuals/r308/references.png",
    "imageAlt": "Références Java et objet partagé. Variables a et b pointant toutes deux vers la même instance après affectation b = a.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r308-vis-inheritance",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Si Animal x = new Chat(); puis x.parler(), quelle méthode s'exécute ?",
    "options": [
      "Chat.parler()",
      "Animal.parler() systématiquement",
      "Chien.parler()",
      "Aucune, type incompatible"
    ],
    "correct": 0,
    "explanation": "Le dispatch dynamique choisit la redéfinition selon le type réel de l'objet (Chat), pas seulement le type déclaré Animal.",
    "courseSection": "ch5",
    "detail": "Les classes filles redéfinissent une méthode d'instance de la classe mère.",
    "image": "assets/visuals/r308/inheritance.png",
    "imageAlt": "Héritage et polymorphisme. Animal : parler() ; Chien : parler() → « Wouf » ; Chat : parler() → « Miaou »",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r308-vis-collections",
    "chapter": "Collections, String et recherche",
    "question": "Quelle structure du schéma représente directement la fréquence d'apparition de chaque lettre ?",
    "options": [
      "Map<String,Integer>",
      "List<String> seule",
      "Set<String> seul",
      "String seul"
    ],
    "correct": 0,
    "explanation": "Les valeurs de la Map représentent les compteurs associés aux clés A et B. Une liste brute ne code pas directement cette association.",
    "courseSection": "ch7",
    "detail": "Une liste conserve des occurrences ; un ensemble évite les doublons ; une map associe une clé à une valeur.",
    "image": "assets/visuals/r308/collections.png",
    "imageAlt": "Liste, ensemble et association. Structure ; Contenu ; List<String> ; A ;  B ;  A ; Set<String> ; A ; B ; Map<String ; Integer> ; A → 2 ; B → 1",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r308-vis-threads",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quel objet du schéma permet au thread appelant de récupérer la valeur calculée ?",
    "options": [
      "Future",
      "Callable uniquement",
      "String",
      "ExecutorService.shutdown()"
    ],
    "correct": 0,
    "explanation": "Future représente le résultat futur d'une tâche. get peut bloquer jusqu'à achèvement ou signaler une exception.",
    "courseSection": "ch10",
    "detail": "Une tâche Callable peut renvoyer une valeur ; Future permet de récupérer son résultat.",
    "image": "assets/visuals/r308/threads.png",
    "imageAlt": "Exécution de tâches Java. Thread appelant ; submit(Callable) ; ExecutorService ; File d'attente + workers ; Callable ; Calcul du résultat ; Future ; Résultat / exception",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r308-vis-jdbc",
    "chapter": "JDBC et SQLite",
    "question": "Dans le schéma, où lit-on les colonnes renvoyées par un SELECT ?",
    "options": [
      "ResultSet",
      "Connection",
      "PreparedStatement seul",
      "close()"
    ],
    "correct": 0,
    "explanation": "ResultSet donne accès au curseur et aux valeurs des lignes ; next() le fait avancer.",
    "courseSection": "ch11",
    "detail": "La requête est préparée et exécutée, puis les lignes sont parcourues.",
    "image": "assets/visuals/r308/jdbc.png",
    "imageAlt": "Cycle d'une requête SQL paramétrée. Connection ; Connexion DB ; PreparedStatement ; SQL + paramètres ; executeQuery() ; SELECT ; ResultSet ; Parcourir next() ; close() ; Libérer ressources",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r308-vis-pdf-classe-objets",
    "chapter": "Constructeurs, this, static et final",
    "question": "Sur la figure, les trois maisons correspondent à quoi en Java ?",
    "options": [
      "Trois instances d’une même classe",
      "Trois superclasses différentes",
      "Trois méthodes statiques",
      "Trois packages"
    ],
    "correct": 0,
    "explanation": "Une classe décrit un modèle ; plusieurs appels de constructeur produisent des objets distincts.",
    "courseSection": "ch4",
    "detail": "Pour retrouver ce visuel et son contexte, consulter cours-v2.pdf, page 44, ou le chapitre lié.",
    "image": "assets/visuals/r308/pdf-classe-objets.jpg",
    "imageAlt": "Classe et instances. Une classe est comparée à un modèle dont plusieurs objets peuvent être construits.",
    "imageCaption": "Extrait du support (page 44) — cliquer pour agrandir."
  },
  {
    "id": "r308-vis-pdf-redefinition",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Dans le code de l’image, pourquoi la méthode x() de B redéfinit-elle celle de A ?",
    "options": [
      "Même nom et même liste de paramètres",
      "Deux paramètres supplémentaires",
      "Même type de retour uniquement",
      "B n’hérite pas de A"
    ],
    "correct": 0,
    "explanation": "La redéfinition conserve la signature d’une méthode héritée ; une signature différente constitue une surcharge.",
    "courseSection": "ch5",
    "detail": "Pour retrouver ce visuel et son contexte, consulter cours-v2.pdf, page 52, ou le chapitre lié.",
    "image": "assets/visuals/r308/pdf-redefinition.jpg",
    "imageAlt": "Redéfinition et surcharge. L’exemple oppose une même signature dans une sous-classe à deux signatures distinctes.",
    "imageCaption": "Extrait du support (page 52) — cliquer pour agrandir."
  },
  {
    "id": "r308-vis-pdf-serialisation",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quel appel visible dans l’extrait lit l’objet sérialisé ?",
    "options": [
      "readObject()",
      "writeObject()",
      "println()",
      "start()"
    ],
    "correct": 0,
    "explanation": "ObjectInputStream.readObject() reconstruit l’objet depuis le flux ; un cast peut être nécessaire.",
    "courseSection": "ch9",
    "detail": "Pour retrouver ce visuel et son contexte, consulter cours-partie2.pdf, page 21, ou le chapitre lié.",
    "image": "assets/visuals/r308/pdf-serialisation.jpg",
    "imageAlt": "Désérialisation. L’exemple lit un objet précédemment sérialisé via un flux d’objets.",
    "imageCaption": "Extrait du support (page 21) — cliquer pour agrandir."
  }
];
