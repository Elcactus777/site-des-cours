window.QUESTIONS = [
  {
    "id": "r307-001",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Une classe représente quoi ?",
    "options": [
      "Un modèle d’état et de comportement",
      "Une instance unique obligatoire",
      "Un package compilé",
      "Une adresse mémoire"
    ],
    "correct": 0,
    "explanation": "Une classe définit les attributs et méthodes de ses instances."
  },
  {
    "id": "r307-002",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Deux objets de même classe ont-ils forcément les mêmes valeurs d’attributs ?",
    "options": [
      "Non, chacun a son état d’instance",
      "Oui, toujours",
      "Oui, sauf si static",
      "Non, ils ont des méthodes différentes"
    ],
    "correct": 0,
    "explanation": "Les attributs d’instance appartiennent à chaque objet."
  },
  {
    "id": "r307-003",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Quel objectif est favorisé par l’encapsulation ?",
    "options": [
      "Protéger l’état interne et la maintenance",
      "Partager obligatoirement tous les attributs",
      "Supprimer tous les constructeurs",
      "Interdire la composition"
    ],
    "correct": 0,
    "explanation": "L’interface publique contrôle les accès."
  },
  {
    "id": "r307-004",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Dans un parc, quel lien entre Parc et Materiel est adapté ?",
    "options": [
      "Composition ou agrégation",
      "Héritage de Parc vers Materiel",
      "Polymorphisme statique uniquement",
      "Singleton imposé"
    ],
    "correct": 0,
    "explanation": "Le parc contient des matériels, il n’en est pas un."
  },
  {
    "id": "r307-005",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Quelle relation justifie le mieux un héritage ?",
    "options": [
      "Switch est un Materiel",
      "Parc possède un Materiel",
      "Une méthode appelle une autre",
      "Un fichier contient du texte"
    ],
    "correct": 0,
    "explanation": "L’héritage exprime une spécialisation de type."
  },
  {
    "id": "r307-006",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Quel est le produit habituel de javac ?",
    "options": [
      "Du bytecode .class",
      "Un fichier FXML",
      "Une image Docker",
      "Un fichier Python"
    ],
    "correct": 0,
    "explanation": "Le bytecode est exécuté par une JVM."
  },
  {
    "id": "r307-007",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Quel rôle joue la JVM ?",
    "options": [
      "Exécuter le bytecode Java",
      "Écrire les fichiers .java",
      "Remplacer les attributs par des packages",
      "Fournir le type statique d’une variable Python"
    ],
    "correct": 0,
    "explanation": "Le runtime exécute le bytecode compilé."
  },
  {
    "id": "r307-008",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Que signifie le typage statique ?",
    "options": [
      "Le type d’une variable est connu à la compilation",
      "Toutes les variables sont static",
      "Les objets ne peuvent jamais changer d’état",
      "Les méthodes sont forcément abstraites"
    ],
    "correct": 0,
    "explanation": "Le compilateur vérifie les usages selon les types déclarés."
  },
  {
    "id": "r307-009",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Avant d’implémenter les TD, quelle étape est la plus utile ?",
    "options": [
      "Définir classes, responsabilités et signatures",
      "Déclarer toutes les variables public",
      "Écrire uniquement main",
      "Créer une classe par instruction"
    ],
    "correct": 0,
    "explanation": "La conception réduit les incohérences lors de l’implémentation."
  },
  {
    "id": "r307-010",
    "chapter": "Paradigmes et conception orientée objet",
    "question": "Quel principe permet de traiter plusieurs types de matériels via Materiel ?",
    "options": [
      "Polymorphisme",
      "Concaténation",
      "Sérialisation",
      "Compilation native"
    ],
    "correct": 0,
    "explanation": "Les implémentations spécialisées partagent un contrat commun."
  },
  {
    "id": "r307-011",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quelle déclaration permet de placer une classe dans le package parc ?",
    "options": [
      "package parc;",
      "import parc;",
      "class package parc;",
      "namespace parc;"
    ],
    "correct": 0,
    "explanation": "package déclare le package de la classe."
  },
  {
    "id": "r307-012",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Dans quel fichier mettre public class Materiel ?",
    "options": [
      "Materiel.java",
      "materiel.class",
      "Parc.java",
      "Materiel.fxml"
    ],
    "correct": 0,
    "explanation": "Le nom du fichier source doit correspondre à la classe publique."
  },
  {
    "id": "r307-013",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quel modificateur rend un champ accessible uniquement dans sa classe ?",
    "options": [
      "private",
      "protected",
      "public",
      "static"
    ],
    "correct": 0,
    "explanation": "private restreint l’accès au contexte de la classe."
  },
  {
    "id": "r307-014",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Sans modificateur, un membre est accessible où ?",
    "options": [
      "Dans son package",
      "Uniquement dans une sous-classe",
      "Partout",
      "Uniquement dans main"
    ],
    "correct": 0,
    "explanation": "La visibilité package-private s’applique au package."
  },
  {
    "id": "r307-015",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quel modificateur permet notamment l’accès depuis une sous-classe hors package dans les conditions Java ?",
    "options": [
      "protected",
      "private",
      "final",
      "abstract"
    ],
    "correct": 0,
    "explanation": "protected autorise l’accès aux sous-classes et au package."
  },
  {
    "id": "r307-016",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Que signifie void dans une signature ?",
    "options": [
      "Aucune valeur renvoyée",
      "Aucune instruction autorisée",
      "Paramètres nécessairement vides",
      "Méthode privée"
    ],
    "correct": 0,
    "explanation": "Une méthode void peut effectuer des actions sans valeur de retour."
  },
  {
    "id": "r307-017",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quelle signature est le point d’entrée conventionnel ?",
    "options": [
      "public static void main(String[] args)",
      "private void main()",
      "public int main(String args)",
      "static class main()"
    ],
    "correct": 0,
    "explanation": "La JVM reconnaît cette forme de main."
  },
  {
    "id": "r307-018",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quel est l’intérêt d’un getter ?",
    "options": [
      "Donner accès en lecture à un attribut selon un contrat",
      "Créer automatiquement une nouvelle instance",
      "Autoriser toutes les écritures",
      "Supprimer le champ privé"
    ],
    "correct": 0,
    "explanation": "Le getter contrôle l’interface de consultation."
  },
  {
    "id": "r307-019",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "À quoi sert un setter validant une marque ?",
    "options": [
      "Éviter d’assigner une valeur non conforme",
      "Rendre l’attribut static",
      "Transformer la classe en interface",
      "Remplacer equals"
    ],
    "correct": 0,
    "explanation": "Le setter centralise les invariants."
  },
  {
    "id": "r307-020",
    "chapter": "Classes, packages, méthodes et visibilité",
    "question": "Quel nom suit la convention Java pour une méthode ?",
    "options": [
      "getNumeroSerie",
      "GetNumeroSerie",
      "GET_NUMERO_SERIE",
      "numero-serie"
    ],
    "correct": 0,
    "explanation": "Le nom de méthode utilise camelCase."
  },
  {
    "id": "r307-021",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Lequel est un type primitif ?",
    "options": [
      "boolean",
      "String",
      "Integer",
      "ArrayList"
    ],
    "correct": 0,
    "explanation": "boolean est l’un des huit types primitifs Java."
  },
  {
    "id": "r307-022",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Que vaut new int[3][0] conceptuellement pour les éléments d’une première dimension, si on considère plutôt int[] a=new int[3] ?",
    "options": [
      "Les éléments de a valent 0",
      "Les éléments de a valent null",
      "Le tableau a est de taille 0",
      "Les valeurs sont aléatoires"
    ],
    "correct": 0,
    "explanation": "Les composants int sont initialisés à zéro."
  },
  {
    "id": "r307-023",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Quel est le dernier indice valide d’un tableau t non vide ?",
    "options": [
      "t.length-1",
      "t.length",
      "t.size()",
      "1"
    ],
    "correct": 0,
    "explanation": "Les indices commencent à 0."
  },
  {
    "id": "r307-024",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Que produit l’accès t[t.length] ?",
    "options": [
      "ArrayIndexOutOfBoundsException",
      "La dernière valeur",
      "null",
      "Un agrandissement du tableau"
    ],
    "correct": 0,
    "explanation": "Cet indice se trouve en dehors du tableau."
  },
  {
    "id": "r307-025",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Que vaut 7 / 2 si les deux opérandes sont int ?",
    "options": [
      "3",
      "3.5",
      "4",
      "1"
    ],
    "correct": 0,
    "explanation": "La division entière tronque vers zéro."
  },
  {
    "id": "r307-026",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Que vaut 7 % 2 ?",
    "options": [
      "1",
      "3",
      "3.5",
      "0"
    ],
    "correct": 0,
    "explanation": "% renvoie le reste de la division."
  },
  {
    "id": "r307-027",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Après String s = null, que risque s.length() ?",
    "options": [
      "NullPointerException",
      "IOException",
      "Une longueur 0",
      "Une conversion automatique en chaîne vide"
    ],
    "correct": 0,
    "explanation": "Une référence null ne désigne aucun objet."
  },
  {
    "id": "r307-028",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Quelle boucle convient à tous les éléments d’un int[] a sans indice ?",
    "options": [
      "for (int n : a)",
      "for (int n : a.length)",
      "while (a)",
      "for (a : int n)"
    ],
    "correct": 0,
    "explanation": "La boucle for-each parcourt directement les éléments."
  },
  {
    "id": "r307-029",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Pourquoi x != null && x.isBlank() peut éviter une exception ?",
    "options": [
      "Le second opérande n’est pas évalué si x est null",
      "&& transforme null en String",
      "isBlank n’accède à aucun objet",
      "Le compilateur alloue x"
    ],
    "correct": 0,
    "explanation": "&& effectue un court-circuit."
  },
  {
    "id": "r307-030",
    "chapter": "Types, références, tableaux et contrôle",
    "question": "Si deux variables désignent le même objet et l’une le modifie, l’autre voit-elle la modification ?",
    "options": [
      "Oui",
      "Non car affectation clone",
      "Uniquement pour static",
      "Seulement pour String immuable"
    ],
    "correct": 0,
    "explanation": "Les deux références désignent la même instance."
  },
  {
    "id": "r307-031",
    "chapter": "Constructeurs, this, static et final",
    "question": "Quel membre est un constructeur valide de Parc ?",
    "options": [
      "Parc(String nom) {}",
      "void Parc(String nom) {}",
      "int Parc() {}",
      "constructor Parc() {}"
    ],
    "correct": 0,
    "explanation": "Un constructeur porte le nom de la classe et n’a pas de type de retour."
  },
  {
    "id": "r307-032",
    "chapter": "Constructeurs, this, static et final",
    "question": "Que fait new Parc() ?",
    "options": [
      "Crée une instance et appelle un constructeur",
      "Déclare seulement un type",
      "Appelle une méthode static",
      "Détruit un parc"
    ],
    "correct": 0,
    "explanation": "new alloue et initialise l’objet."
  },
  {
    "id": "r307-033",
    "chapter": "Constructeurs, this, static et final",
    "question": "Quand Java ajoute-t-il le constructeur sans argument implicite ?",
    "options": [
      "Si aucun constructeur n’est déclaré",
      "Toujours",
      "Seulement si la classe est abstraite",
      "Seulement si main existe"
    ],
    "correct": 0,
    "explanation": "Déclarer un constructeur supprime le constructeur par défaut implicite."
  },
  {
    "id": "r307-034",
    "chapter": "Constructeurs, this, static et final",
    "question": "Dans this.nom = nom, que désigne this.nom ?",
    "options": [
      "L’attribut de l’objet courant",
      "Le paramètre local",
      "Une variable statique",
      "Un package"
    ],
    "correct": 0,
    "explanation": "this distingue le champ du paramètre."
  },
  {
    "id": "r307-035",
    "chapter": "Constructeurs, this, static et final",
    "question": "Que fait this(\"RT\") au début d’un constructeur ?",
    "options": [
      "Appelle un autre constructeur de la même classe",
      "Crée une autre instance indépendante",
      "Appelle le parent",
      "Change le package"
    ],
    "correct": 0,
    "explanation": "this(...) délègue à un autre constructeur."
  },
  {
    "id": "r307-036",
    "chapter": "Constructeurs, this, static et final",
    "question": "Où est conservé un champ static compteur ?",
    "options": [
      "Au niveau de la classe",
      "Dans chaque objet séparément",
      "Dans chaque variable locale",
      "Dans chaque package"
    ],
    "correct": 0,
    "explanation": "Le champ appartient à la classe."
  },
  {
    "id": "r307-037",
    "chapter": "Constructeurs, this, static et final",
    "question": "Une méthode static peut-elle utiliser directement this ?",
    "options": [
      "Non",
      "Oui si public",
      "Oui si elle est main",
      "Oui si final"
    ],
    "correct": 0,
    "explanation": "Elle ne s’exécute pas sur un objet courant."
  },
  {
    "id": "r307-038",
    "chapter": "Constructeurs, this, static et final",
    "question": "Deux objets ont chacun un champ non static n initialisé à 0. Si a.n++, que vaut b.n ?",
    "options": [
      "0",
      "1",
      "2",
      "null"
    ],
    "correct": 0,
    "explanation": "Les deux champs d’instance sont distincts."
  },
  {
    "id": "r307-039",
    "chapter": "Constructeurs, this, static et final",
    "question": "Que signifie final List<String> l = new ArrayList<>() ?",
    "options": [
      "La référence ne peut être réaffectée, mais la liste peut être modifiée",
      "La liste ne peut contenir aucune valeur",
      "La liste est statique",
      "Tout ajout provoque une erreur"
    ],
    "correct": 0,
    "explanation": "final ne rend pas automatiquement l’objet immuable."
  },
  {
    "id": "r307-040",
    "chapter": "Constructeurs, this, static et final",
    "question": "Quelles sont les conséquences de deux constructeurs Parc() et Parc(String) ?",
    "options": [
      "Ils constituent une surcharge",
      "Ils constituent une redéfinition",
      "Ils sont interdits",
      "Le premier doit être static"
    ],
    "correct": 0,
    "explanation": "Les signatures diffèrent par les paramètres."
  },
  {
    "id": "r307-041",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Quel mot-clé permet à Switch d’hériter de Materiel ?",
    "options": [
      "extends",
      "implements",
      "import",
      "superclass"
    ],
    "correct": 0,
    "explanation": "extends définit une superclasse."
  },
  {
    "id": "r307-042",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Combien de superclasses directes une classe Java peut-elle étendre ?",
    "options": [
      "Une au maximum",
      "Deux",
      "Autant que nécessaire",
      "Aucune"
    ],
    "correct": 0,
    "explanation": "Java utilise l’héritage simple de classes."
  },
  {
    "id": "r307-043",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Quel appel initialise la partie parent dans un constructeur enfant ?",
    "options": [
      "super(...)",
      "this.parent(...)",
      "new super()",
      "extends(...)"
    ],
    "correct": 0,
    "explanation": "super appelle un constructeur de la superclasse."
  },
  {
    "id": "r307-044",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Peut-on instancier directement une classe déclarée abstract ?",
    "options": [
      "Non",
      "Oui avec new",
      "Seulement avec static",
      "Oui sans constructeur"
    ],
    "correct": 0,
    "explanation": "Une classe abstraite est destinée à être spécialisée."
  },
  {
    "id": "r307-045",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Quel cas correspond à une redéfinition ?",
    "options": [
      "Une méthode enfant avec signature compatible et même nom",
      "Deux méthodes avec uniquement des retours différents",
      "Une classe contenant un attribut parent",
      "Un autre package du même nom"
    ],
    "correct": 0,
    "explanation": "La redéfinition remplace un comportement hérité."
  },
  {
    "id": "r307-046",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Quel cas correspond à une surcharge ?",
    "options": [
      "afficher() et afficher(int n)",
      "Deux afficher() ne différant que par leur type de retour",
      "Deux champs afficher",
      "Une méthode abstract non implémentée"
    ],
    "correct": 0,
    "explanation": "Les listes de paramètres diffèrent."
  },
  {
    "id": "r307-047",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Materiel m = new Switch(...); m.description() appelle quelle version si elle est redéfinie ?",
    "options": [
      "Celle de Switch",
      "Toujours celle de Materiel",
      "Les deux systématiquement",
      "Aucune à cause du type déclaré"
    ],
    "correct": 0,
    "explanation": "La liaison dynamique utilise le type réel."
  },
  {
    "id": "r307-048",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Que contrôle le type déclaré de m ?",
    "options": [
      "Les méthodes que le compilateur autorise à appeler",
      "Le comportement des méthodes redéfinies à lui seul",
      "Le type de fichier JSON",
      "L’adresse mémoire réelle"
    ],
    "correct": 0,
    "explanation": "Le compilateur utilise le type statique pour l’accès aux membres."
  },
  {
    "id": "r307-049",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "Quel opérateur teste la compatibilité avec un type ?",
    "options": [
      "instanceof",
      "typeof",
      "extends",
      "== null"
    ],
    "correct": 0,
    "explanation": "instanceof vérifie l’appartenance à un type et ses sous-types."
  },
  {
    "id": "r307-050",
    "chapter": "Héritage, abstraction et polymorphisme",
    "question": "À quoi sert @Override ?",
    "options": [
      "Vérifier que la méthode redéfinit un membre compatible",
      "Rendre la méthode static",
      "Autoriser plusieurs superclasses",
      "Transformer une méthode en constructeur"
    ],
    "correct": 0,
    "explanation": "Le compilateur signale une annotation incorrecte."
  },
  {
    "id": "r307-051",
    "chapter": "Interfaces et généricité",
    "question": "Quel mot-clé associe une classe à une interface ?",
    "options": [
      "implements",
      "extends uniquement",
      "import",
      "instanceof"
    ],
    "correct": 0,
    "explanation": "Une classe implémente le contrat d’une interface."
  },
  {
    "id": "r307-052",
    "chapter": "Interfaces et généricité",
    "question": "Une classe peut-elle implémenter plusieurs interfaces ?",
    "options": [
      "Oui",
      "Non",
      "Seulement si static",
      "Seulement si elle n’a pas de méthode"
    ],
    "correct": 0,
    "explanation": "Java autorise plusieurs interfaces."
  },
  {
    "id": "r307-053",
    "chapter": "Interfaces et généricité",
    "question": "Quel avantage donne une interface Connectable ?",
    "options": [
      "Différents types peuvent offrir le même comportement",
      "Toutes les classes partagent obligatoirement un même attribut",
      "Elle crée les instances automatiquement",
      "Elle rend le programme non typé"
    ],
    "correct": 0,
    "explanation": "Le contrat permet une manipulation polymorphe."
  },
  {
    "id": "r307-054",
    "chapter": "Interfaces et généricité",
    "question": "Les champs d’une interface sont implicitement quoi ?",
    "options": [
      "public static final",
      "private mutable",
      "protected non static",
      "abstract volatile"
    ],
    "correct": 0,
    "explanation": "Ils représentent des constantes."
  },
  {
    "id": "r307-055",
    "chapter": "Interfaces et généricité",
    "question": "Quelle déclaration est valide pour une liste d’entiers ?",
    "options": [
      "List<Integer>",
      "List<int>",
      "List<integer>",
      "List<boolean>"
    ],
    "correct": 0,
    "explanation": "Les arguments génériques sont des types références."
  },
  {
    "id": "r307-056",
    "chapter": "Interfaces et généricité",
    "question": "À quoi correspond T dans class Boite<T> ?",
    "options": [
      "Un paramètre de type",
      "Une variable d’instance nommée T",
      "Un constructeur",
      "Un package"
    ],
    "correct": 0,
    "explanation": "T représente un type fourni par l’utilisateur de la classe."
  },
  {
    "id": "r307-057",
    "chapter": "Interfaces et généricité",
    "question": "Quel avantage des génériques ?",
    "options": [
      "Contrôles de type à la compilation",
      "Suppression de tous les contrôles d’exécution",
      "Augmentation systématique de la mémoire",
      "Héritage multiple de classes"
    ],
    "correct": 0,
    "explanation": "Ils évitent des conversions et ajouts incompatibles."
  },
  {
    "id": "r307-058",
    "chapter": "Interfaces et généricité",
    "question": "List<Switch> est-elle automatiquement List<Materiel> ?",
    "options": [
      "Non",
      "Oui toujours",
      "Oui si Materiel est abstract",
      "Uniquement si elles sont static"
    ],
    "correct": 0,
    "explanation": "Les génériques Java sont invariants."
  },
  {
    "id": "r307-059",
    "chapter": "Interfaces et généricité",
    "question": "Que permet l’autoboxing ?",
    "options": [
      "Convertir automatiquement un primitif en wrapper comme Integer",
      "Convertir String en int toujours",
      "Cloner une List",
      "Créer un tableau sans taille"
    ],
    "correct": 0,
    "explanation": "Le compilateur effectue certaines conversions primitif-wrapper."
  },
  {
    "id": "r307-060",
    "chapter": "Interfaces et généricité",
    "question": "Une interface Java moderne peut-elle posséder une méthode default ?",
    "options": [
      "Oui",
      "Non jamais",
      "Uniquement si le type est Serializable",
      "Seulement si elle hérite d’une classe"
    ],
    "correct": 0,
    "explanation": "Les interfaces peuvent fournir une implémentation par défaut."
  },
  {
    "id": "r307-061",
    "chapter": "Collections, String et recherche",
    "question": "Quelle classe de chaîne est immuable ?",
    "options": [
      "String",
      "StringBuilder",
      "ArrayList",
      "HashMap"
    ],
    "correct": 0,
    "explanation": "Une opération sur String produit une nouvelle valeur."
  },
  {
    "id": "r307-062",
    "chapter": "Collections, String et recherche",
    "question": "Quelle classe convient pour des concaténations répétées ?",
    "options": [
      "StringBuilder",
      "String uniquement",
      "HashSet",
      "ResultSet"
    ],
    "correct": 0,
    "explanation": "StringBuilder est modifiable."
  },
  {
    "id": "r307-063",
    "chapter": "Collections, String et recherche",
    "question": "Quelle méthode compare le contenu de deux String ?",
    "options": [
      "equals",
      "== dans tous les cas",
      "compareRef",
      "instanceof"
    ],
    "correct": 0,
    "explanation": "equals compare leur contenu."
  },
  {
    "id": "r307-064",
    "chapter": "Collections, String et recherche",
    "question": "Quelle structure permet des éléments ordonnés accessibles par indice et une taille dynamique ?",
    "options": [
      "ArrayList",
      "HashSet",
      "HashMap",
      "int[]"
    ],
    "correct": 0,
    "explanation": "ArrayList est une liste dynamique."
  },
  {
    "id": "r307-065",
    "chapter": "Collections, String et recherche",
    "question": "Quelle structure convient pour des éléments uniques ?",
    "options": [
      "HashSet",
      "ArrayList",
      "LinkedList",
      "StringBuilder"
    ],
    "correct": 0,
    "explanation": "Set représente un ensemble."
  },
  {
    "id": "r307-066",
    "chapter": "Collections, String et recherche",
    "question": "Quelle structure associe numéro de série à matériel ?",
    "options": [
      "Map",
      "Set uniquement",
      "String",
      "Scanner"
    ],
    "correct": 0,
    "explanation": "Une Map associe des clés à des valeurs."
  },
  {
    "id": "r307-067",
    "chapter": "Collections, String et recherche",
    "question": "Que fait map.put(k,v) si k existe déjà ?",
    "options": [
      "Remplace la valeur associée",
      "Ajoute une seconde entrée avec même clé",
      "Lève toujours une exception",
      "Supprime la clé"
    ],
    "correct": 0,
    "explanation": "Une Map ne contient qu’une valeur par clé."
  },
  {
    "id": "r307-068",
    "chapter": "Collections, String et recherche",
    "question": "Que renvoie list.size() ?",
    "options": [
      "Le nombre d’éléments",
      "La capacité maximale",
      "Le dernier indice",
      "La taille en octets"
    ],
    "correct": 0,
    "explanation": "size mesure les éléments présents."
  },
  {
    "id": "r307-069",
    "chapter": "Collections, String et recherche",
    "question": "Que renvoie set.add(x) si x est déjà dans un HashSet selon equals/hashCode ?",
    "options": [
      "false",
      "true en ajoutant un doublon",
      "null",
      "La taille du Set"
    ],
    "correct": 0,
    "explanation": "Le set ne rajoute pas un élément déjà présent."
  },
  {
    "id": "r307-070",
    "chapter": "Collections, String et recherche",
    "question": "Quel choix facilite une recherche par clé unique ?",
    "options": [
      "HashMap",
      "Parcours complet de StringBuilder",
      "Tableau de taille 1",
      "LinkedList sans index métier"
    ],
    "correct": 0,
    "explanation": "Le hachage permet généralement un accès direct efficace."
  },
  {
    "id": "r307-071",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel mot-clé lance réellement une exception ?",
    "options": [
      "throw",
      "throws",
      "catch",
      "finally"
    ],
    "correct": 0,
    "explanation": "throw déclenche l’exception."
  },
  {
    "id": "r307-072",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel mot-clé déclare qu’une méthode peut propager une exception ?",
    "options": [
      "throws",
      "throw",
      "try",
      "final"
    ],
    "correct": 0,
    "explanation": "throws apparaît dans la signature."
  },
  {
    "id": "r307-073",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel bloc contient le code susceptible de lever une exception ?",
    "options": [
      "try",
      "catch uniquement",
      "finally uniquement",
      "static"
    ],
    "correct": 0,
    "explanation": "try encadre le code protégé."
  },
  {
    "id": "r307-074",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel catch doit apparaître en premier entre IOException et Exception ?",
    "options": [
      "IOException",
      "Exception",
      "Peu importe",
      "Aucun des deux"
    ],
    "correct": 0,
    "explanation": "Le plus spécifique doit précéder le plus général."
  },
  {
    "id": "r307-075",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel mécanisme ferme automatiquement BufferedReader ?",
    "options": [
      "try-with-resources",
      "while",
      "throw",
      "static"
    ],
    "correct": 0,
    "explanation": "Les ressources AutoCloseable sont fermées à la sortie."
  },
  {
    "id": "r307-076",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quelle exception indique une référence null déréférencée ?",
    "options": [
      "NullPointerException",
      "SQLException",
      "IOException obligatoirement",
      "ClassNotFoundException"
    ],
    "correct": 0,
    "explanation": "Une référence null ne désigne pas d’objet."
  },
  {
    "id": "r307-077",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quelle différence entre print et println ?",
    "options": [
      "println ajoute un saut de ligne",
      "print ajoute un saut de ligne",
      "print est interdit en main",
      "Aucune"
    ],
    "correct": 0,
    "explanation": "println termine la ligne."
  },
  {
    "id": "r307-078",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Que renvoie readLine() en fin de flux ?",
    "options": [
      "null",
      "Une chaîne vide systématiquement",
      "0",
      "false"
    ],
    "correct": 0,
    "explanation": "null indique la fin du flux."
  },
  {
    "id": "r307-079",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quel type lit des octets ?",
    "options": [
      "InputStream",
      "Reader",
      "StringBuilder",
      "ResultSet"
    ],
    "correct": 0,
    "explanation": "InputStream traite des octets."
  },
  {
    "id": "r307-080",
    "chapter": "Exceptions et entrées-sorties",
    "question": "Quelle classe permet de lire des saisies clavier via System.in ?",
    "options": [
      "Scanner",
      "ObjectOutputStream",
      "HashSet",
      "FXMLLoader"
    ],
    "correct": 0,
    "explanation": "Scanner analyse un flux d’entrée."
  },
  {
    "id": "r307-081",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle syntaxe représente un objet JSON ?",
    "options": [
      "{\"nom\":\"RT\"}",
      "[\"nom\":\"RT\"]",
      "nom=RT",
      "<nom>RT</nom>"
    ],
    "correct": 0,
    "explanation": "Un objet JSON est composé de paires clé-valeur."
  },
  {
    "id": "r307-082",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle syntaxe représente un tableau JSON ?",
    "options": [
      "[1,2,3]",
      "{1,2,3}",
      "(1;2;3)",
      "<1,2,3>"
    ],
    "correct": 0,
    "explanation": "Un tableau JSON est délimité par des crochets."
  },
  {
    "id": "r307-083",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle classe org.json représente un objet JSON ?",
    "options": [
      "JSONObject",
      "JSONArray",
      "ObjectOutputStream",
      "BufferedReader"
    ],
    "correct": 0,
    "explanation": "JSONObject représente des paires clé-valeur."
  },
  {
    "id": "r307-084",
    "chapter": "JSON et sérialisation des objets",
    "question": "org.json est-elle incluse dans Java SE standard ?",
    "options": [
      "Non",
      "Oui toujours",
      "Oui uniquement dans main",
      "Oui par java.sql"
    ],
    "correct": 0,
    "explanation": "Il s’agit d’une bibliothèque externe."
  },
  {
    "id": "r307-085",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle interface signale qu’un objet peut être sérialisé par Java ?",
    "options": [
      "Serializable",
      "Runnable",
      "Comparable",
      "Collection"
    ],
    "correct": 0,
    "explanation": "Serializable est l’interface marqueur."
  },
  {
    "id": "r307-086",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle méthode écrit un objet sérialisé ?",
    "options": [
      "writeObject",
      "writeLine",
      "putObject",
      "executeUpdate"
    ],
    "correct": 0,
    "explanation": "ObjectOutputStream.writeObject écrit un graphe sérialisable."
  },
  {
    "id": "r307-087",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quelle méthode lit un objet sérialisé ?",
    "options": [
      "readObject",
      "readLine",
      "nextString",
      "getObjectInput"
    ],
    "correct": 0,
    "explanation": "ObjectInputStream.readObject renvoie une référence Object."
  },
  {
    "id": "r307-088",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quel modificateur exclut un champ de la sérialisation par défaut ?",
    "options": [
      "transient",
      "public",
      "protected",
      "volatile"
    ],
    "correct": 0,
    "explanation": "transient indique que le champ n’est pas sérialisé par défaut."
  },
  {
    "id": "r307-089",
    "chapter": "JSON et sérialisation des objets",
    "question": "Quel intérêt du JSON par rapport à la sérialisation Java ?",
    "options": [
      "Format textuel portable entre langages",
      "Conserve toujours toutes les méthodes",
      "Aucun besoin de définir les champs",
      "Protège cryptographiquement les fichiers"
    ],
    "correct": 0,
    "explanation": "JSON échange des données plutôt que des instances Java vivantes."
  },
  {
    "id": "r307-090",
    "chapter": "JSON et sérialisation des objets",
    "question": "Pourquoi ne pas lire des objets sérialisés provenant d’une source inconnue ?",
    "options": [
      "La désérialisation peut déclencher des comportements dangereux",
      "On ne peut jamais convertir un Object",
      "Un fichier binaire ne peut pas être lu",
      "Serializable exige un mot de passe"
    ],
    "correct": 0,
    "explanation": "La désérialisation de données non fiables pose un risque de sécurité."
  },
  {
    "id": "r307-091",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quelle méthode définit Runnable ?",
    "options": [
      "run()",
      "call()",
      "start()",
      "get()"
    ],
    "correct": 0,
    "explanation": "Runnable décrit une action sans résultat."
  },
  {
    "id": "r307-092",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quelle interface permet de retourner un résultat de tâche ?",
    "options": [
      "Callable<V>",
      "Runnable",
      "Serializable",
      "Iterable"
    ],
    "correct": 0,
    "explanation": "Callable.call retourne V."
  },
  {
    "id": "r307-093",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quel executor exécute une seule tâche à la fois ?",
    "options": [
      "newSingleThreadExecutor()",
      "newFixedThreadPool(8)",
      "newCachedThreadPool()",
      "newSingleThreadScheduler()"
    ],
    "correct": 0,
    "explanation": "L'executor mono-thread traite les tâches séquentiellement."
  },
  {
    "id": "r307-094",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Que fait submit sur ExecutorService ?",
    "options": [
      "Soumet une tâche et retourne un Future",
      "Exécute forcément sur le thread appelant",
      "Ferme le pool",
      "Crée un objet JSON"
    ],
    "correct": 0,
    "explanation": "Future permet de récupérer ou suivre le résultat."
  },
  {
    "id": "r307-095",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Que fait Future.get() avant la fin d’une tâche ?",
    "options": [
      "Peut bloquer",
      "Renvoie toujours 0",
      "Annule la tâche",
      "Ignore le calcul"
    ],
    "correct": 0,
    "explanation": "get attend le résultat si nécessaire."
  },
  {
    "id": "r307-096",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quel appel lance réellement un Thread séparé ?",
    "options": [
      "start()",
      "run() direct",
      "join()",
      "toString()"
    ],
    "correct": 0,
    "explanation": "start démarre un nouveau thread d’exécution."
  },
  {
    "id": "r307-097",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quel appel attend la fin d’un Thread ?",
    "options": [
      "join()",
      "start()",
      "sleep() uniquement",
      "notifyAll()"
    ],
    "correct": 0,
    "explanation": "join bloque le thread appelant jusqu’à la fin."
  },
  {
    "id": "r307-098",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Que fait shutdown sur un ExecutorService ?",
    "options": [
      "Refuse les nouvelles tâches et laisse finir celles soumises",
      "Tue toujours instantanément toutes les tâches",
      "Redémarre le pool",
      "Annule automatiquement tous les Futures"
    ],
    "correct": 0,
    "explanation": "Il engage un arrêt ordonné."
  },
  {
    "id": "r307-099",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Pourquoi compteur++ simultané peut-il être incorrect ?",
    "options": [
      "Lecture et écriture ne forment pas nécessairement une opération atomique",
      "Java interdit int aux threads",
      "Les threads ne partagent jamais d’objet",
      "Le compteur devient String"
    ],
    "correct": 0,
    "explanation": "Une concurrence peut perdre une mise à jour."
  },
  {
    "id": "r307-100",
    "chapter": "Threads, executors, Runnable et Callable",
    "question": "Quel outil peut fournir un incrément atomique ?",
    "options": [
      "AtomicInteger",
      "StringBuilder",
      "ArrayList",
      "Scanner"
    ],
    "correct": 0,
    "explanation": "AtomicInteger fournit des opérations atomiques."
  },
  {
    "id": "r307-101",
    "chapter": "JDBC et SQLite",
    "question": "Que signifie JDBC ?",
    "options": [
      "Java Database Connectivity",
      "Java Data Binary Compilation",
      "Java Desktop Basic Control",
      "Java Docker Build Connection"
    ],
    "correct": 0,
    "explanation": "JDBC fournit l’accès à des bases de données."
  },
  {
    "id": "r307-102",
    "chapter": "JDBC et SQLite",
    "question": "Quel objet représente une connexion SQL ?",
    "options": [
      "Connection",
      "ResultSet",
      "Scanner",
      "JSONObject"
    ],
    "correct": 0,
    "explanation": "Connection permet de communiquer avec la base."
  },
  {
    "id": "r307-103",
    "chapter": "JDBC et SQLite",
    "question": "Quelle classe prépare une requête avec paramètres ?",
    "options": [
      "PreparedStatement",
      "StringBuilder seul",
      "ObjectInputStream",
      "Thread"
    ],
    "correct": 0,
    "explanation": "PreparedStatement associe SQL et paramètres."
  },
  {
    "id": "r307-104",
    "chapter": "JDBC et SQLite",
    "question": "À quel indice commence setString pour les paramètres JDBC ?",
    "options": [
      "1",
      "0",
      "-1",
      "2"
    ],
    "correct": 0,
    "explanation": "JDBC numérote les paramètres à partir de 1."
  },
  {
    "id": "r307-105",
    "chapter": "JDBC et SQLite",
    "question": "Quelle méthode utiliser pour INSERT ?",
    "options": [
      "executeUpdate",
      "executeQuery uniquement",
      "readLine",
      "next"
    ],
    "correct": 0,
    "explanation": "executeUpdate renvoie le nombre de lignes affectées."
  },
  {
    "id": "r307-106",
    "chapter": "JDBC et SQLite",
    "question": "Quelle méthode retourne un ResultSet pour SELECT ?",
    "options": [
      "executeQuery",
      "executeUpdate",
      "writeObject",
      "setString"
    ],
    "correct": 0,
    "explanation": "executeQuery retourne les lignes sélectionnées."
  },
  {
    "id": "r307-107",
    "chapter": "JDBC et SQLite",
    "question": "Où se trouve initialement le curseur du ResultSet ?",
    "options": [
      "Avant la première ligne",
      "Sur la première ligne",
      "Sur la dernière ligne",
      "Sur la ligne zéro non lue"
    ],
    "correct": 0,
    "explanation": "Il faut appeler next() avant de lire."
  },
  {
    "id": "r307-108",
    "chapter": "JDBC et SQLite",
    "question": "Que renvoie rs.next() quand il n’y a plus de ligne ?",
    "options": [
      "false",
      "true",
      "null",
      "0"
    ],
    "correct": 0,
    "explanation": "Le booléen indique si une ligne est disponible."
  },
  {
    "id": "r307-109",
    "chapter": "JDBC et SQLite",
    "question": "Pourquoi utiliser des paramètres plutôt que concaténer une saisie dans SQL ?",
    "options": [
      "Séparer données et code SQL et prévenir les injections",
      "Rendre toute base gratuite",
      "Rendre le SQL statique",
      "Supprimer les contraintes relationnelles"
    ],
    "correct": 0,
    "explanation": "La requête paramétrée traite les saisies comme des données."
  },
  {
    "id": "r307-110",
    "chapter": "JDBC et SQLite",
    "question": "Quel préfixe d’URL correspond à SQLite avec JDBC ?",
    "options": [
      "jdbc:sqlite:",
      "http:sqlite:",
      "sql://java",
      "file:jdbc:"
    ],
    "correct": 0,
    "explanation": "Le pilote SQLite JDBC interprète ce schéma."
  },
  {
    "id": "r307-111",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel pattern cherche à garantir une seule instance d’une classe ?",
    "options": [
      "Singleton",
      "Décorateur",
      "Fabrique",
      "Adaptateur"
    ],
    "correct": 0,
    "explanation": "Singleton contrôle la création de son instance."
  },
  {
    "id": "r307-112",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel modificateur de constructeur est courant dans un Singleton ?",
    "options": [
      "private",
      "public",
      "protected nécessairement",
      "abstract"
    ],
    "correct": 0,
    "explanation": "private empêche l’instanciation directe extérieure."
  },
  {
    "id": "r307-113",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel membre permet souvent d’accéder à l’instance singleton ?",
    "options": [
      "Une méthode static getInstance()",
      "Un constructeur public",
      "Une constante locale",
      "Un attribut public mutable de chaque objet"
    ],
    "correct": 0,
    "explanation": "La méthode retourne l’instance commune."
  },
  {
    "id": "r307-114",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel pattern choisit une classe concrète à instancier selon un paramètre ?",
    "options": [
      "Fabrique",
      "Singleton",
      "Décorateur",
      "Observer"
    ],
    "correct": 0,
    "explanation": "La Fabrique centralise la création d’objets."
  },
  {
    "id": "r307-115",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Que retourne typiquement une Fabrique de matériels ?",
    "options": [
      "Un type commun Materiel",
      "Toujours Switch quelle que soit l’entrée",
      "Un int obligatoire",
      "Une classe non instanciée systématiquement"
    ],
    "correct": 0,
    "explanation": "Le client manipule l’abstraction."
  },
  {
    "id": "r307-116",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel pattern ajoute des comportements par enveloppement ?",
    "options": [
      "Décorateur",
      "Singleton",
      "Fabrique",
      "Héritage simple exclusivement"
    ],
    "correct": 0,
    "explanation": "Le décorateur délègue à l’objet enveloppé."
  },
  {
    "id": "r307-117",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Quel contrat respecte généralement l’objet décoré et son décorateur ?",
    "options": [
      "La même interface",
      "Deux packages sans rapport",
      "Une seule classe finale différente",
      "Un constructeur static"
    ],
    "correct": 0,
    "explanation": "Le décorateur est substituable au composant."
  },
  {
    "id": "r307-118",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Pourquoi préférer des décorateurs pour des options combinables ?",
    "options": [
      "Éviter une classe par combinaison",
      "Interdire la composition",
      "Éliminer le polymorphisme",
      "Partager toutes les valeurs en static"
    ],
    "correct": 0,
    "explanation": "On peut composer des comportements à l’exécution."
  },
  {
    "id": "r307-119",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Un Singleton est-il nécessaire pour chaque classe métier ?",
    "options": [
      "Non",
      "Oui",
      "Seulement si elle implémente une interface",
      "Toujours si elle possède un constructeur"
    ],
    "correct": 0,
    "explanation": "Il faut utiliser le pattern lorsqu’une instance unique est un besoin réel."
  },
  {
    "id": "r307-120",
    "chapter": "Design patterns : Singleton, Fabrique, Décorateur",
    "question": "Une fabrique remplace-t-elle le constructeur de tous les objets ?",
    "options": [
      "Non, elle choisit et appelle leur construction",
      "Oui, new devient interdit",
      "Oui, les objets n’ont plus d’état",
      "Non, elle n’est qu’une collection"
    ],
    "correct": 0,
    "explanation": "La fabrique encapsule la décision de création."
  },
  {
    "id": "r307-121",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quel attribut identifie un matériel de façon unique dans le TD ?",
    "options": [
      "Numéro de série",
      "Marque",
      "Nom de classe",
      "Quantité de RAM"
    ],
    "correct": 0,
    "explanation": "Le numéro de série distingue les équipements."
  },
  {
    "id": "r307-122",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Un switch nécessite surtout quelle information spécifique ?",
    "options": [
      "Nombre de ports",
      "Batterie",
      "Auteur",
      "État d’emprunt"
    ],
    "correct": 0,
    "explanation": "Il s’agit du caractère propre du switch dans le TD."
  },
  {
    "id": "r307-123",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quel attribut justifie la spécialisation Portable par rapport à un ordinateur fixe ?",
    "options": [
      "Batterie",
      "Nombre de livres",
      "Numéro de série uniquement",
      "Titre"
    ],
    "correct": 0,
    "explanation": "Le portable ajoute une batterie."
  },
  {
    "id": "r307-124",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Pourquoi rendre Materiel abstraite dans le TD ?",
    "options": [
      "Interdire les équipements génériques non spécialisés",
      "Empêcher l’héritage",
      "Interdire ses constructeurs",
      "Garantir un seul matériel"
    ],
    "correct": 0,
    "explanation": "Le type commun reste utilisable comme référence."
  },
  {
    "id": "r307-125",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quel choix représente plusieurs exemplaires d’un même livre ?",
    "options": [
      "Livre contenant une collection d’Exemplaire",
      "Chaque Livre possède le même emplacement global",
      "Un singleton Exemplaire",
      "Une classe par exemplaire imprimé"
    ],
    "correct": 0,
    "explanation": "L’exemplaire porte l’état et l’emplacement."
  },
  {
    "id": "r307-126",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Où stocker l’état de prêt lorsqu’un livre a plusieurs exemplaires ?",
    "options": [
      "Dans chaque Exemplaire",
      "Dans un champ static de Livre",
      "Uniquement dans le nom du livre",
      "Dans la classe Auteur"
    ],
    "correct": 0,
    "explanation": "Chaque copie peut avoir son état propre."
  },
  {
    "id": "r307-127",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quelle méthode permet de tester un type concret exact ?",
    "options": [
      "getClass()",
      "instanceof dans tous les cas",
      "equals sur le nom de série",
      "toString obligatoirement"
    ],
    "correct": 0,
    "explanation": "getClass renvoie la classe d’exécution exacte."
  },
  {
    "id": "r307-128",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Pourquoi mémoriser les machines déjà visitées lors d’une recherche de connexions ?",
    "options": [
      "Éviter les parcours cycliques et doublons",
      "Augmenter artificiellement le nombre de machines",
      "Supprimer les connexions",
      "Rendre les classes statiques"
    ],
    "correct": 0,
    "explanation": "Un graphe peut comporter des cycles."
  },
  {
    "id": "r307-129",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quel modèle facilite les liens entre plusieurs matériels ?",
    "options": [
      "Une collection de voisins par machine",
      "Une seule variable static voisine pour toutes",
      "Un fichier CSS",
      "Un nombre de ports sans référence"
    ],
    "correct": 0,
    "explanation": "Les relations sont représentées explicitement."
  },
  {
    "id": "r307-130",
    "chapter": "TD de synthèse : parc et bibliothèque",
    "question": "Quel test est essentiel après avoir implémenté la sauvegarde ?",
    "options": [
      "Créer un parc, l’enregistrer, le recharger et vérifier le contenu",
      "Vérifier seulement que main compile",
      "Supprimer la collection",
      "Afficher une chaîne vide"
    ],
    "correct": 0,
    "explanation": "Un aller-retour vérifie la persistance."
  }
];
