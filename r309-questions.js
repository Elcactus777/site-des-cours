window.QUESTIONS = [
  {
    "id": "r309-001",
    "chapter": "Programmation événementielle et IHM",
    "question": "Quel principe caractérise la programmation événementielle ?",
    "options": [
      "Réagir à des événements reçus",
      "Exécuter uniquement une boucle de calcul fixe",
      "Programmer sans objets",
      "Interdire les interactions utilisateur"
    ],
    "correct": 0,
    "explanation": "Le programme déclenche des traitements en réponse aux événements.",
    "courseSection": "ch1",
    "detail": "Une application événementielle initialise ses composants puis attend les événements (clic, touche, changement de valeur, sélection, message réseau)."
  },
  {
    "id": "r309-002",
    "chapter": "Programmation événementielle et IHM",
    "question": "Qu’est-ce qu’un gestionnaire d’événement ?",
    "options": [
      "Du code exécuté lorsqu’un événement correspondant est distribué",
      "Un fichier CSS",
      "Un type de matériel",
      "Un Thread obligatoire par clic"
    ],
    "correct": 0,
    "explanation": "Le handler définit l’action à effectuer.",
    "courseSection": "ch1",
    "detail": "Le système distribue les événements aux gestionnaires enregistrés."
  },
  {
    "id": "r309-003",
    "chapter": "Programmation événementielle et IHM",
    "question": "Que signifie AWT ?",
    "options": [
      "Abstract Window Toolkit",
      "Application Widget Task",
      "Advanced Web Thread",
      "Automatic Window Timer"
    ],
    "correct": 0,
    "explanation": "AWT est une bibliothèque graphique historique de Java.",
    "courseSection": "ch1",
    "detail": "AWT (Abstract Window Toolkit) utilise historiquement des composants natifs de la plateforme."
  },
  {
    "id": "r309-004",
    "chapter": "Programmation événementielle et IHM",
    "question": "Quelle bibliothèque graphique a succédé historiquement à AWT pour des composants dessinés essentiellement en Java ?",
    "options": [
      "Swing",
      "JDBC",
      "JSON",
      "SQLite"
    ],
    "correct": 0,
    "explanation": "Swing offre des composants graphiques Java.",
    "courseSection": "ch1",
    "detail": "AWT (Abstract Window Toolkit) utilise historiquement des composants natifs de la plateforme. Swing introduit des composants majoritairement dessinés par Java."
  },
  {
    "id": "r309-005",
    "chapter": "Programmation événementielle et IHM",
    "question": "Quelle technologie offre un graphe de scène, CSS et FXML ?",
    "options": [
      "JavaFX",
      "JDBC",
      "AWT uniquement",
      "ObjectOutputStream"
    ],
    "correct": 0,
    "explanation": "JavaFX est la technologie étudiée.",
    "courseSection": "ch1",
    "detail": "JavaFX offre un graphe de scène, des contrôles, CSS, FXML, animation et multimédia."
  },
  {
    "id": "r309-006",
    "chapter": "Programmation événementielle et IHM",
    "question": "Quel outil permet de construire visuellement un FXML ?",
    "options": [
      "Scene Builder",
      "javac",
      "GitHub Pages",
      "Docker Swarm"
    ],
    "correct": 0,
    "explanation": "Scene Builder est un éditeur d’interfaces FXML.",
    "courseSection": "ch1",
    "detail": "Les interfaces peuvent être écrites en Java ou décrites en FXML, notamment via Scene Builder."
  },
  {
    "id": "r309-007",
    "chapter": "Programmation événementielle et IHM",
    "question": "Dans une interface, où placer une opération déclenchée par un bouton ?",
    "options": [
      "Dans le gestionnaire d’action",
      "Dans une boucle d’attente active dans main",
      "Dans la feuille CSS",
      "Dans le constructeur de String"
    ],
    "correct": 0,
    "explanation": "Le moteur d’événements appelle le gestionnaire.",
    "courseSection": "ch1",
    "detail": "Dans le gestionnaire d’action du bouton, pas dans une boucle qui attend activement le clic."
  },
  {
    "id": "r309-008",
    "chapter": "Programmation événementielle et IHM",
    "question": "Pourquoi éviter une attente active dans l’interface ?",
    "options": [
      "Elle gaspille du temps CPU et peut bloquer le traitement des événements",
      "Elle impose des classes abstraites",
      "Elle efface le FXML",
      "Elle crée un Stage supplémentaire"
    ],
    "correct": 0,
    "explanation": "La boucle JavaFX doit rester libre de traiter les événements.",
    "courseSection": "ch1",
    "detail": "Dans le gestionnaire d’action du bouton, pas dans une boucle qui attend activement le clic. La boucle d’événements JavaFX gère elle-même l’attente."
  },
  {
    "id": "r309-009",
    "chapter": "Programmation événementielle et IHM",
    "question": "Qu’est-ce qu’un événement de sélection ?",
    "options": [
      "Une notification qu’un élément sélectionné change",
      "Une réinstallation du runtime",
      "Un nouveau package Java",
      "Une conversion automatique de String en int"
    ],
    "correct": 0,
    "explanation": "L’interface peut réagir au changement de sélection.",
    "courseSection": "ch1",
    "detail": "Une application événementielle initialise ses composants puis attend les événements (clic, touche, changement de valeur, sélection, message réseau)."
  },
  {
    "id": "r309-010",
    "chapter": "Programmation événementielle et IHM",
    "question": "Le gestionnaire doit-il être invoqué lui-même en permanence pour écouter les clics ?",
    "options": [
      "Non, le runtime distribue les événements",
      "Oui, via un while(true)",
      "Oui, via Thread.sleep",
      "Oui, depuis CSS"
    ],
    "correct": 0,
    "explanation": "On enregistre le handler, puis le runtime le déclenche.",
    "courseSection": "ch1",
    "detail": "Une application événementielle initialise ses composants puis attend les événements (clic, touche, changement de valeur, sélection, message réseau). Le système distribue les événements aux gestionnaires enregistrés."
  },
  {
    "id": "r309-011",
    "chapter": "Programmation événementielle et IHM",
    "question": "Quel exemple n’est pas à lui seul un événement utilisateur ?",
    "options": [
      "La déclaration private int compteur;",
      "Un clic sur Button",
      "Une touche du clavier",
      "Une modification de sélection"
    ],
    "correct": 0,
    "explanation": "La déclaration ne décrit pas une interaction.",
    "courseSection": "ch1",
    "detail": "Déclarer un attribut crée une variable dans le programme, sans interaction utilisateur. Un clic, un changement de sélection ou une frappe sont en revanche des événements transmis aux gestionnaires."
  },
  {
    "id": "r309-012",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quelle classe étendre pour une application JavaFX classique ?",
    "options": [
      "Application",
      "Stage",
      "Scene",
      "Node"
    ],
    "correct": 0,
    "explanation": "Application fournit le cycle de vie.",
    "courseSection": "ch2",
    "detail": "Une application JavaFX étend Application et redéfinit start(Stage primaryStage). launch démarre le runtime JavaFX."
  },
  {
    "id": "r309-013",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quelle méthode reçoit le Stage principal ?",
    "options": [
      "start(Stage)",
      "main(Stage)",
      "run(Scene)",
      "initialize(Stage)"
    ],
    "correct": 0,
    "explanation": "start est appelée par le runtime.",
    "courseSection": "ch2",
    "detail": "Une application JavaFX étend Application et redéfinit start(Stage primaryStage). launch démarre le runtime JavaFX."
  },
  {
    "id": "r309-014",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quelle méthode démarre le runtime dans main ?",
    "options": [
      "launch(args)",
      "show(args)",
      "run(args)",
      "start(args) directement"
    ],
    "correct": 0,
    "explanation": "Application.launch lance JavaFX.",
    "courseSection": "ch2",
    "detail": "Une application JavaFX étend Application et redéfinit start(Stage primaryStage). launch démarre le runtime JavaFX."
  },
  {
    "id": "r309-015",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Que représente un Stage ?",
    "options": [
      "Une fenêtre",
      "Un bouton",
      "Une image",
      "Un fichier FXML"
    ],
    "correct": 0,
    "explanation": "Le Stage est le conteneur de fenêtre.",
    "courseSection": "ch2",
    "detail": "Un nouveau Stage sert à ouvrir une fenêtre distincte."
  },
  {
    "id": "r309-016",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Que représente une Scene ?",
    "options": [
      "Le contenu d’une fenêtre sous forme de graphe",
      "Une fenêtre indépendante obligatoirement",
      "Un thread de fond",
      "Un package"
    ],
    "correct": 0,
    "explanation": "La Scene comporte un nœud racine.",
    "courseSection": "ch2",
    "detail": "Le Stage représente la fenêtre, la Scene contient le graphe affiché, et le nœud racine est un Parent, souvent un layout. Les Node représentent contrôles, formes, images, conteneurs."
  },
  {
    "id": "r309-017",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quel objet est typiquement la racine d’une scène ?",
    "options": [
      "Un Parent tel que VBox",
      "Un ActionEvent",
      "Un Thread",
      "Un ResultSet"
    ],
    "correct": 0,
    "explanation": "Le Parent peut contenir des enfants.",
    "courseSection": "ch2",
    "detail": "Le Stage représente la fenêtre, la Scene contient le graphe affiché, et le nœud racine est un Parent, souvent un layout."
  },
  {
    "id": "r309-018",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quel appel associe une Scene au Stage ?",
    "options": [
      "stage.setScene(scene)",
      "scene.addStage(stage)",
      "stage.setRoot(scene)",
      "stage.launch(scene)"
    ],
    "correct": 0,
    "explanation": "setScene définit le contenu visible de la fenêtre.",
    "courseSection": "ch2",
    "detail": "Les modifications du graphe visible doivent être effectuées sur le JavaFX Application Thread. setScene associe une Scene, setTitle modifie le titre et show rend la fenêtre visible. La taille souhaitée peut être définie lors de la création de la scène, et les layouts adaptent leur contenu à l’espace disponible."
  },
  {
    "id": "r309-019",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quel appel affiche le Stage ?",
    "options": [
      "show()",
      "start()",
      "getChildren()",
      "setText()"
    ],
    "correct": 0,
    "explanation": "show rend la fenêtre visible.",
    "courseSection": "ch2",
    "detail": "Les modifications du graphe visible doivent être effectuées sur le JavaFX Application Thread. setScene associe une Scene, setTitle modifie le titre et show rend la fenêtre visible."
  },
  {
    "id": "r309-020",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Un Node peut-il appartenir simultanément à deux parents ?",
    "options": [
      "Non",
      "Oui toujours",
      "Seulement s’il est Label",
      "Seulement avec deux CSS"
    ],
    "correct": 0,
    "explanation": "Le graphe de scène impose un parent unique.",
    "courseSection": "ch2",
    "detail": "Les Node représentent contrôles, formes, images, conteneurs. Une scène active présente une structure arborescente : un nœud ne peut pas appartenir simultanément à deux parents."
  },
  {
    "id": "r309-021",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Comment changer le contenu sans nouvelle fenêtre ?",
    "options": [
      "Remplacer la scène ou sa racine",
      "Créer obligatoirement un Stage",
      "Créer un Thread",
      "Redémarrer la JVM"
    ],
    "correct": 0,
    "explanation": "Une même fenêtre peut changer d’écran.",
    "courseSection": "ch2",
    "detail": "Garder le Stage et remplacer sa Scene ou la racine de la Scene existante avec setRoot. Un nouveau Stage sert à ouvrir une fenêtre distincte."
  },
  {
    "id": "r309-022",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Sur quel thread modifier les nœuds du graphe visible ?",
    "options": [
      "JavaFX Application Thread",
      "Tout thread sans précaution",
      "Thread de compilation",
      "N’importe quel executor uniquement"
    ],
    "correct": 0,
    "explanation": "Le graphe visible est manipulé sur le thread JavaFX.",
    "courseSection": "ch2",
    "detail": "Les modifications du graphe visible doivent être effectuées sur le JavaFX Application Thread. setScene associe une Scene, setTitle modifie le titre et show rend la fenêtre visible."
  },
  {
    "id": "r309-023",
    "chapter": "Layouts et contrôles",
    "question": "Quel layout place ses enfants verticalement ?",
    "options": [
      "VBox",
      "HBox",
      "Stage",
      "StackTrace"
    ],
    "correct": 0,
    "explanation": "VBox organise une colonne.",
    "courseSection": "ch3",
    "detail": "Les layouts organisent les nœuds sans imposer leurs coordonnées absolues. VBox aligne verticalement, HBox horizontalement, BorderPane répartit cinq zones, GridPane organise une grille, StackPane superpose, FlowPane répartit selon l'espace, TilePane en tuiles. spacing règle les intervalles entre enfants, padding les marges internes, alignment l’alignement."
  },
  {
    "id": "r309-024",
    "chapter": "Layouts et contrôles",
    "question": "Quel layout place ses enfants horizontalement ?",
    "options": [
      "HBox",
      "VBox",
      "BorderPane uniquement",
      "Scene"
    ],
    "correct": 0,
    "explanation": "HBox organise une ligne.",
    "courseSection": "ch3",
    "detail": "Les layouts organisent les nœuds sans imposer leurs coordonnées absolues. VBox aligne verticalement, HBox horizontalement, BorderPane répartit cinq zones, GridPane organise une grille, StackPane superpose, FlowPane répartit selon l'espace, TilePane en tuiles. spacing règle les intervalles entre enfants, padding les marges internes, alignment l’alignement."
  },
  {
    "id": "r309-025",
    "chapter": "Layouts et contrôles",
    "question": "Quelle classe convient pour des lignes et colonnes ?",
    "options": [
      "GridPane",
      "ImageView",
      "Label",
      "Alert"
    ],
    "correct": 0,
    "explanation": "GridPane organise une grille.",
    "courseSection": "ch3",
    "detail": "GridPane : labels colonne 0, champs colonne 1. Chaque ligne conserve un alignement naturel, la fenêtre peut être redimensionnée sans calculer des coordonnées en pixels."
  },
  {
    "id": "r309-026",
    "chapter": "Layouts et contrôles",
    "question": "Quel layout possède les zones top, bottom, left, right, center ?",
    "options": [
      "BorderPane",
      "VBox",
      "GridPane uniquement",
      "FlowPane"
    ],
    "correct": 0,
    "explanation": "BorderPane organise cinq régions.",
    "courseSection": "ch3",
    "detail": "Les layouts organisent les nœuds sans imposer leurs coordonnées absolues. VBox aligne verticalement, HBox horizontalement, BorderPane répartit cinq zones, GridPane organise une grille, StackPane superpose, FlowPane répartit selon l'espace, TilePane en tuiles. spacing règle les intervalles entre enfants, padding les marges internes, alignment l’alignement."
  },
  {
    "id": "r309-027",
    "chapter": "Layouts et contrôles",
    "question": "Quel layout superpose ses enfants ?",
    "options": [
      "StackPane",
      "HBox",
      "TextArea",
      "ListView"
    ],
    "correct": 0,
    "explanation": "StackPane place les enfants empilés.",
    "courseSection": "ch3",
    "detail": "Les layouts organisent les nœuds sans imposer leurs coordonnées absolues. VBox aligne verticalement, HBox horizontalement, BorderPane répartit cinq zones, GridPane organise une grille, StackPane superpose, FlowPane répartit selon l'espace, TilePane en tuiles. spacing règle les intervalles entre enfants, padding les marges internes, alignment l’alignement."
  },
  {
    "id": "r309-028",
    "chapter": "Layouts et contrôles",
    "question": "Quel paramètre règle l’espace entre les enfants d’une VBox ?",
    "options": [
      "spacing",
      "title",
      "fx:id",
      "fitWidth"
    ],
    "correct": 0,
    "explanation": "spacing ajoute un intervalle entre les enfants.",
    "courseSection": "ch3",
    "detail": "VBox aligne verticalement, HBox horizontalement, BorderPane répartit cinq zones, GridPane organise une grille, StackPane superpose, FlowPane répartit selon l'espace, TilePane en tuiles. spacing règle les intervalles entre enfants, padding les marges internes, alignment l’alignement."
  },
  {
    "id": "r309-029",
    "chapter": "Layouts et contrôles",
    "question": "Que règle padding dans un layout ?",
    "options": [
      "La marge intérieure du conteneur",
      "La taille d’un fichier image",
      "La méthode appelée au clic",
      "Le nombre de threads"
    ],
    "correct": 0,
    "explanation": "Le padding sépare les enfants de la bordure.",
    "courseSection": "ch3",
    "detail": "Les layouts organisent les nœuds sans imposer leurs coordonnées absolues. VBox aligne verticalement, HBox horizontalement, BorderPane répartit cinq zones, GridPane organise une grille, StackPane superpose, FlowPane répartit selon l'espace, TilePane en tuiles. spacing règle les intervalles entre enfants, padding les marges internes, alignment l’alignement."
  },
  {
    "id": "r309-030",
    "chapter": "Layouts et contrôles",
    "question": "Quel contrôle permet une saisie sur plusieurs lignes ?",
    "options": [
      "TextArea",
      "TextField",
      "Label",
      "MenuItem"
    ],
    "correct": 0,
    "explanation": "TextArea est conçu pour du texte multilignes.",
    "courseSection": "ch3",
    "detail": "TextArea autorise des retours à la ligne et convient à des commentaires longs. TextField est prévu pour une seule ligne et PasswordField masque la saisie."
  },
  {
    "id": "r309-031",
    "chapter": "Layouts et contrôles",
    "question": "Quel contrôle affiche un texte non éditable par défaut ?",
    "options": [
      "Label",
      "TextField",
      "PasswordField",
      "TextArea"
    ],
    "correct": 0,
    "explanation": "Label présente du texte.",
    "courseSection": "ch3",
    "detail": "Label affiche une information telle qu'un titre ou un nom de champ, sans zone de saisie modifiable. TextField et TextArea sont conçus pour saisir du texte."
  },
  {
    "id": "r309-032",
    "chapter": "Layouts et contrôles",
    "question": "Quel objet permet des RadioButton mutuellement exclusifs ?",
    "options": [
      "ToggleGroup",
      "Scene",
      "GridPane",
      "Timeline"
    ],
    "correct": 0,
    "explanation": "Le ToggleGroup gère un choix exclusif.",
    "courseSection": "ch3",
    "detail": "CheckBox, RadioButton → Choix booléen ou exclusif avec ToggleGroup"
  },
  {
    "id": "r309-033",
    "chapter": "Layouts et contrôles",
    "question": "Quel appel lit le texte saisi dans TextField ?",
    "options": [
      "getText()",
      "getValue() obligatoirement",
      "getSelectionModel()",
      "isSelected()"
    ],
    "correct": 0,
    "explanation": "getText renvoie le texte du champ.",
    "courseSection": "ch3",
    "detail": "Pour lire une entrée, utiliser getText(), pour la modifier setText()."
  },
  {
    "id": "r309-034",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Que représente FXML ?",
    "options": [
      "Une description XML d’une interface JavaFX",
      "Du bytecode Java",
      "Un format de base SQL",
      "Une image binaire"
    ],
    "correct": 0,
    "explanation": "FXML décrit les objets de la scène.",
    "courseSection": "ch4",
    "detail": "FXML est une description XML des objets JavaFX. Le fichier contient les imports, l’arbre de composants et les propriétés."
  },
  {
    "id": "r309-035",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quel objet charge un fichier FXML ?",
    "options": [
      "FXMLLoader",
      "BufferedReader uniquement",
      "SceneBuilder en exécution obligatoire",
      "Task"
    ],
    "correct": 0,
    "explanation": "FXMLLoader construit le graphe et le contrôleur.",
    "courseSection": "ch4",
    "detail": "FXMLLoader charge le FXML et construit le graphe ainsi que le contrôleur indiqué par fx:controller."
  },
  {
    "id": "r309-036",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quelle propriété FXML relie le document à sa classe de contrôleur ?",
    "options": [
      "fx:controller",
      "fx:id",
      "onAction",
      "styleClass"
    ],
    "correct": 0,
    "explanation": "fx:controller désigne la classe de contrôleur.",
    "courseSection": "ch4",
    "detail": "Vérifier fx:controller, fx:id, nom et type du champ, @FXML, chargement avec FXMLLoader, et phase d’accès (initialize, pas constructeur)."
  },
  {
    "id": "r309-037",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quel attribut identifie un nœud pour permettre l’injection d’un champ FXML ?",
    "options": [
      "fx:id",
      "onAction",
      "spacing",
      "font-size"
    ],
    "correct": 0,
    "explanation": "fx:id correspond au nom de champ.",
    "courseSection": "ch4",
    "detail": "L’attribut fx:id doit correspondre exactement au nom de l’attribut Java, typé et marqué @FXML s’il n’est pas public. L’attribut onAction=\"#convertir\" désigne une méthode du contrôleur. initialize() est appelée après l'injection ; utiliser les champs @FXML dans le constructeur du contrôleur est trop tôt."
  },
  {
    "id": "r309-038",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quel annotation précède souvent un champ privé injecté ?",
    "options": [
      "@FXML",
      "@Override",
      "@Deprecated",
      "@Serializable"
    ],
    "correct": 0,
    "explanation": "FXMLLoader est autorisé à accéder au membre annoté.",
    "courseSection": "ch4",
    "detail": "Vérifier fx:controller, fx:id, nom et type du champ, @FXML, chargement avec FXMLLoader, et phase d’accès (initialize, pas constructeur)."
  },
  {
    "id": "r309-039",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Si FXML contient fx:id=\"titre\", quel champ doit correspondre pour un TextField ?",
    "options": [
      "@FXML private TextField titre;",
      "private String id;",
      "static int titre;",
      "private Label autre;"
    ],
    "correct": 0,
    "explanation": "Le nom et le type doivent correspondre.",
    "courseSection": "ch4",
    "detail": "L’attribut fx:id doit correspondre exactement au nom de l’attribut Java, typé et marqué @FXML s’il n’est pas public."
  },
  {
    "id": "r309-040",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quand initialize() est-elle appelée dans un contrôleur chargé ?",
    "options": [
      "Après chargement et injection des champs FXML",
      "Avant le constructeur",
      "Avant création des composants",
      "À chaque clic sur tout bouton"
    ],
    "correct": 0,
    "explanation": "L’initialisation peut utiliser les nœuds injectés.",
    "courseSection": "ch4",
    "detail": "L’attribut onAction=\"#convertir\" désigne une méthode du contrôleur. initialize() est appelée après l'injection ; utiliser les champs @FXML dans le constructeur du contrôleur est trop tôt."
  },
  {
    "id": "r309-041",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Pourquoi un champ @FXML peut être null dans le constructeur ?",
    "options": [
      "Il n’a pas encore été injecté",
      "Il est toujours impossible d’injecter un champ",
      "FXML interdit les champs privés",
      "JavaFX utilise uniquement static"
    ],
    "correct": 0,
    "explanation": "L’injection intervient lors du chargement après construction.",
    "courseSection": "ch4",
    "detail": "L’attribut onAction=\"#convertir\" désigne une méthode du contrôleur. initialize() est appelée après l'injection ; utiliser les champs @FXML dans le constructeur du contrôleur est trop tôt."
  },
  {
    "id": "r309-042",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quel appel récupère le contrôleur créé par FXMLLoader ?",
    "options": [
      "getController()",
      "getRootNode()",
      "getStage()",
      "getSource()"
    ],
    "correct": 0,
    "explanation": "Après load, getController retourne le contrôleur associé.",
    "courseSection": "ch4",
    "detail": "L’attribut onAction=\"#convertir\" désigne une méthode du contrôleur. initialize() est appelée après l'injection ; utiliser les champs @FXML dans le constructeur du contrôleur est trop tôt. Pour transmettre l’objet App, charger, récupérer loader.getController(), puis appeler une méthode init(App)."
  },
  {
    "id": "r309-043",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Pourquoi enlever static de scene et setRoot dans le TD ?",
    "options": [
      "Conserver l’état de l’instance App au lieu d’un état global",
      "Empêcher l’application de démarrer",
      "Changer le JavaFX Application Thread",
      "Interdire les FXML"
    ],
    "correct": 0,
    "explanation": "Les contrôleurs peuvent recevoir une référence App.",
    "courseSection": "ch4",
    "detail": "Le TD demande de supprimer des static superflus sur scene et les méthodes d’App : chaque instance dispose de son état. Les contrôleurs reçoivent une référence vers l’instance au lieu de passer par des variables globales."
  },
  {
    "id": "r309-044",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Où placer les fichiers FXML dans un projet Maven standard ?",
    "options": [
      "src/main/resources",
      "src/main/java uniquement",
      "bin/class uniquement",
      ".git"
    ],
    "correct": 0,
    "explanation": "Les ressources sont empaquetées sur le classpath.",
    "courseSection": "ch4",
    "detail": "Dans un projet Maven, les fichiers Java sont sous src/main/java ; FXML, images et CSS sous src/main/resources."
  },
  {
    "id": "r309-045",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quel gestionnaire est le mieux adapté à l'activation d'un Button ?",
    "options": [
      "setOnAction",
      "setCellFactory",
      "setOnSucceeded",
      "setOnScroll uniquement"
    ],
    "correct": 0,
    "explanation": "OnAction répond à l’activation logique.",
    "courseSection": "ch5",
    "detail": "Le gestionnaire reçoit un objet contenant le contexte, par exemple ActionEvent et MouseEvent. setOnAction réagit à l’activation logique d’un bouton (clavier ou souris) ou MenuItem ; setOnMouseClicked répond à un clic de souris sur un Node et permet getClickCount()."
  },
  {
    "id": "r309-046",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle méthode écoute spécifiquement un clic de souris sur un Node ?",
    "options": [
      "setOnMouseClicked",
      "setOnAction uniquement",
      "setOnKeyPressed",
      "setOnSucceeded"
    ],
    "correct": 0,
    "explanation": "Elle reçoit un MouseEvent.",
    "courseSection": "ch5",
    "detail": "Le gestionnaire reçoit un objet contenant le contexte, par exemple ActionEvent et MouseEvent. setOnAction réagit à l’activation logique d’un bouton (clavier ou souris) ou MenuItem ; setOnMouseClicked répond à un clic de souris sur un Node et permet getClickCount()."
  },
  {
    "id": "r309-047",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle expression est une lambda utilisable comme handler ?",
    "options": [
      "event -> { System.out.println(\"clic\"); }",
      "event :: { clic; }",
      "function(event) { clic; }",
      "handler(event) = clic"
    ],
    "correct": 0,
    "explanation": "La syntaxe Java d’une lambda utilise ->.",
    "courseSection": "ch5",
    "detail": "Le code event -> { ... } est une lambda implémentant une interface fonctionnelle EventHandler. setOnAction remplace le gestionnaire de cette propriété, tandis que addEventHandler peut en enregistrer plusieurs. getSource() permet d’identifier la source d’événement, getTarget() la cible. Un événement peut passer par la phase de capture (event filters) puis remonter aux parents (handlers) ; consume() interrompt sa propagation."
  },
  {
    "id": "r309-048",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quel type d’événement reçoit setOnAction ?",
    "options": [
      "ActionEvent",
      "ResultSet",
      "Task",
      "Scene"
    ],
    "correct": 0,
    "explanation": "ActionEvent contient le contexte d’action.",
    "courseSection": "ch5",
    "detail": "Un événement représente une action du système ou de l’utilisateur. Le gestionnaire reçoit un objet contenant le contexte, par exemple ActionEvent et MouseEvent. setOnAction réagit à l’activation logique d’un bouton (clavier ou souris) ou MenuItem ; setOnMouseClicked répond à un clic de souris sur un Node et permet getClickCount()."
  },
  {
    "id": "r309-049",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quel type reçoit setOnMouseClicked ?",
    "options": [
      "MouseEvent",
      "ActionEvent forcément",
      "IOException",
      "Node uniquement"
    ],
    "correct": 0,
    "explanation": "MouseEvent correspond à une action de souris.",
    "courseSection": "ch5",
    "detail": "Le gestionnaire reçoit un objet contenant le contexte, par exemple ActionEvent et MouseEvent. setOnAction réagit à l’activation logique d’un bouton (clavier ou souris) ou MenuItem ; setOnMouseClicked répond à un clic de souris sur un Node et permet getClickCount(). Une action clavier n’est pas forcément un clic de souris."
  },
  {
    "id": "r309-050",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle méthode donne le nombre de clics dans un MouseEvent ?",
    "options": [
      "getClickCount()",
      "getClicksCount()",
      "getSelectedIndex()",
      "getCount()"
    ],
    "correct": 0,
    "explanation": "getClickCount permet de distinguer simple et double clic.",
    "courseSection": "ch5",
    "detail": "getClickCount() appartient à MouseEvent et permet par exemple de distinguer un clic d'un double-clic. Il ne renvoie ni la position du pointeur ni l'objet source."
  },
  {
    "id": "r309-051",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle méthode permet d’identifier la source d’un événement ?",
    "options": [
      "getSource()",
      "getSceneRoot()",
      "getIdOnly()",
      "getText() obligatoirement"
    ],
    "correct": 0,
    "explanation": "getSource retourne la source de l’événement.",
    "courseSection": "ch5",
    "detail": "Le code event -> { ... } est une lambda implémentant une interface fonctionnelle EventHandler. setOnAction remplace le gestionnaire de cette propriété, tandis que addEventHandler peut en enregistrer plusieurs. getSource() permet d’identifier la source d’événement, getTarget() la cible."
  },
  {
    "id": "r309-052",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle méthode permet de tester un CheckMenuItem ?",
    "options": [
      "isSelected()",
      "isEmpty()",
      "getClickCount()",
      "getItems()"
    ],
    "correct": 0,
    "explanation": "isSelected représente l’état coché.",
    "courseSection": "ch5",
    "detail": "Un CheckMenuItem indique son état via isSelected()."
  },
  {
    "id": "r309-053",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Que se passe-t-il si on rappelle setOnAction avec un nouveau gestionnaire sur le même bouton ?",
    "options": [
      "Le gestionnaire de cette propriété est remplacé",
      "Les deux sont toujours ajoutés",
      "Le bouton disparaît",
      "Le nouveau est ignoré"
    ],
    "correct": 0,
    "explanation": "Une méthode set définit une seule valeur de propriété.",
    "courseSection": "ch5",
    "detail": "Le code event -> { ... } est une lambda implémentant une interface fonctionnelle EventHandler. setOnAction remplace le gestionnaire de cette propriété, tandis que addEventHandler peut en enregistrer plusieurs. getSource() permet d’identifier la source d’événement, getTarget() la cible."
  },
  {
    "id": "r309-054",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Pourquoi préférer setOnAction à setOnMouseClicked pour une action de bouton ordinaire ?",
    "options": [
      "Il prend aussi en charge une activation au clavier",
      "Il exige forcément une souris",
      "Il ne traite jamais les événements clavier",
      "Il est réservé à ListView"
    ],
    "correct": 0,
    "explanation": "L’action logique est accessible par différents moyens.",
    "courseSection": "ch5",
    "detail": "Le gestionnaire reçoit un objet contenant le contexte, par exemple ActionEvent et MouseEvent. setOnAction réagit à l’activation logique d’un bouton (clavier ou souris) ou MenuItem ; setOnMouseClicked répond à un clic de souris sur un Node et permet getClickCount(). Une action clavier n’est pas forcément un clic de souris."
  },
  {
    "id": "r309-055",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle méthode peut interrompre la propagation d’un événement ?",
    "options": [
      "consume()",
      "close()",
      "stop()",
      "remove()"
    ],
    "correct": 0,
    "explanation": "consume marque l’événement comme consommé.",
    "courseSection": "ch5",
    "detail": "Un événement peut passer par la phase de capture (event filters) puis remonter aux parents (handlers) ; consume() interrompt sa propagation."
  },
  {
    "id": "r309-056",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Comment ouvrir une seconde fenêtre indépendante ?",
    "options": [
      "Créer un autre Stage",
      "Ajouter une Scene directement dans VBox",
      "Créer un deuxième Label",
      "Appeler FXMLLoader sans Stage"
    ],
    "correct": 0,
    "explanation": "Un Stage correspond à une fenêtre.",
    "courseSection": "ch6",
    "detail": "Un Stage secondaire crée une fenêtre distincte. On peut lui définir un propriétaire et une modalité. La modalité WINDOW_MODAL bloque les interactions avec sa fenêtre propriétaire, APPLICATION_MODAL avec les autres fenêtres de l’application, tandis qu'une fenêtre non modale laisse l’utilisateur interagir ailleurs."
  },
  {
    "id": "r309-057",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quel type d’alerte convient pour une erreur ?",
    "options": [
      "AlertType.ERROR",
      "AlertType.CONFIRMATION",
      "AlertType.NONE uniquement",
      "AlertType.OK"
    ],
    "correct": 0,
    "explanation": "ERROR signale un problème.",
    "courseSection": "ch6",
    "detail": "ERROR adapte le dialogue à une situation d'échec, par exemple une valeur impossible à interpréter. WARNING signale un avertissement et CONFIRMATION demande une décision."
  },
  {
    "id": "r309-058",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quel type d’alerte demande une confirmation ?",
    "options": [
      "AlertType.CONFIRMATION",
      "AlertType.INFORMATION uniquement",
      "ButtonType.SELECT",
      "AlertType.INPUT"
    ],
    "correct": 0,
    "explanation": "CONFIRMATION demande typiquement OK ou Cancel.",
    "courseSection": "ch6",
    "detail": "Dans une confirmation, vérifier que le résultat correspond à ButtonType.OK avant d’effectuer l’action."
  },
  {
    "id": "r309-059",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quelle méthode définit l’en-tête d’une Alert ?",
    "options": [
      "setHeaderText()",
      "setTitle() uniquement",
      "setTextField()",
      "setOnAction()"
    ],
    "correct": 0,
    "explanation": "HeaderText correspond à la zone d’en-tête.",
    "courseSection": "ch6",
    "detail": "Alert utilise un type INFORMATION, WARNING, ERROR, CONFIRMATION ou NONE. setTitle modifie le titre ; setHeaderText et setContentText contrôlent les textes. show affiche sans attendre ; showAndWait attend une réponse et retourne un Optional<ButtonType> (une boucle événementielle imbriquée continue de gérer l’interface)."
  },
  {
    "id": "r309-060",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quelle méthode définit le texte principal d’une Alert ?",
    "options": [
      "setContentText()",
      "setItem()",
      "setLabelText()",
      "setGraphicText()"
    ],
    "correct": 0,
    "explanation": "ContentText est le corps du message.",
    "courseSection": "ch6",
    "detail": "Alert utilise un type INFORMATION, WARNING, ERROR, CONFIRMATION ou NONE. setTitle modifie le titre ; setHeaderText et setContentText contrôlent les textes. show affiche sans attendre ; showAndWait attend une réponse et retourne un Optional<ButtonType> (une boucle événementielle imbriquée continue de gérer l’interface)."
  },
  {
    "id": "r309-061",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quelle différence entre show et showAndWait ?",
    "options": [
      "showAndWait attend la réponse avant de retourner",
      "show bloque toujours",
      "Les deux ferment automatiquement",
      "showAndWait crée un Thread"
    ],
    "correct": 0,
    "explanation": "show affiche sans attendre le résultat.",
    "courseSection": "ch6",
    "detail": "Alert utilise un type INFORMATION, WARNING, ERROR, CONFIRMATION ou NONE. setTitle modifie le titre ; setHeaderText et setContentText contrôlent les textes. show affiche sans attendre ; showAndWait attend une réponse et retourne un Optional<ButtonType> (une boucle événementielle imbriquée continue de gérer l’interface). Dans une confirmation, vérifier que le résultat correspond à ButtonType.OK avant d’effectuer l’action."
  },
  {
    "id": "r309-062",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quel type renvoie showAndWait sur une Alert ?",
    "options": [
      "Optional<ButtonType>",
      "String",
      "boolean",
      "Stage"
    ],
    "correct": 0,
    "explanation": "Optional représente un résultat pouvant être absent.",
    "courseSection": "ch6",
    "detail": "Alert utilise un type INFORMATION, WARNING, ERROR, CONFIRMATION ou NONE. setTitle modifie le titre ; setHeaderText et setContentText contrôlent les textes. show affiche sans attendre ; showAndWait attend une réponse et retourne un Optional<ButtonType> (une boucle événementielle imbriquée continue de gérer l’interface)."
  },
  {
    "id": "r309-063",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quel type renvoie showAndWait sur TextInputDialog ?",
    "options": [
      "Optional<String>",
      "Optional<ButtonType>",
      "TextField",
      "int"
    ],
    "correct": 0,
    "explanation": "La réponse est une chaîne facultative.",
    "courseSection": "ch6",
    "detail": "TextInputDialog retourne Optional<String> ; traiter l’annulation sans appeler directement get()."
  },
  {
    "id": "r309-064",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Que risque Optional.get() quand le résultat est absent ?",
    "options": [
      "NoSuchElementException",
      "Une chaîne vide automatiquement",
      "null systématiquement",
      "SQLException"
    ],
    "correct": 0,
    "explanation": "Il faut contrôler la présence.",
    "courseSection": "ch6",
    "detail": "Un Optional vide n'a aucune valeur : appeler get() lève NoSuchElementException. Pour un dialogue fermé sans choix, utiliser isPresent(), ifPresent ou orElse selon le cas."
  },
  {
    "id": "r309-065",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quelle modalité bloque uniquement les interactions avec la fenêtre propriétaire et sa chaîne de propriétaires ?",
    "options": [
      "WINDOW_MODAL",
      "NONE",
      "APPLICATION_MODAL uniquement",
      "STAGE_MODAL"
    ],
    "correct": 0,
    "explanation": "WINDOW_MODAL concerne la fenêtre propriétaire.",
    "courseSection": "ch6",
    "detail": "La modalité WINDOW_MODAL bloque les interactions avec sa fenêtre propriétaire, APPLICATION_MODAL avec les autres fenêtres de l’application, tandis qu'une fenêtre non modale laisse l’utilisateur interagir ailleurs."
  },
  {
    "id": "r309-066",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quel code vérifie correctement le bouton OK d'une Alert ?",
    "options": [
      "result.filter(ButtonType.OK::equals).isPresent()",
      "result == ButtonType.OK",
      "result.get() == null",
      "result.isEmpty()"
    ],
    "correct": 0,
    "explanation": "L’Optional est testé sans accès dangereux.",
    "courseSection": "ch6",
    "detail": "Alert utilise un type INFORMATION, WARNING, ERROR, CONFIRMATION ou NONE. setTitle modifie le titre ; setHeaderText et setContentText contrôlent les textes. show affiche sans attendre ; showAndWait attend une réponse et retourne un Optional<ButtonType> (une boucle événementielle imbriquée continue de gérer l’interface). Dans une confirmation, vérifier que le résultat correspond à ButtonType.OK avant d’effectuer l’action."
  },
  {
    "id": "r309-067",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quel type générique affiche une liste de Film ?",
    "options": [
      "ListView<Film>",
      "ListView<int>",
      "List<Film> est une vue JavaFX automatiquement",
      "ArrayList<Stage>"
    ],
    "correct": 0,
    "explanation": "ListView est un contrôle générique.",
    "courseSection": "ch7",
    "detail": "ListView<T> affiche des objets d'une ObservableList. getItems() renvoie la liste modifiable, items.add() ajoute un élément. getSelectionModel() gère sélection et désélection ; getSelectedItem() renvoie l'objet sélectionné ou null, getSelectedIndex() retourne -1 lorsqu'il n’y a pas de sélection. select(index) ou select(objet) modifie la sélection. selectedItemProperty().addListener(...) réagit à un changement de sélection et fournit ancienne/nouvelle valeurs."
  },
  {
    "id": "r309-068",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quel appel ajoute f à la liste affichée ?",
    "options": [
      "films.getItems().add(f)",
      "films.add(f)",
      "films.setScene(f)",
      "films.getSelectionModel().add(f)"
    ],
    "correct": 0,
    "explanation": "getItems donne l’ObservableList.",
    "courseSection": "ch7",
    "detail": "ListView<T> affiche des objets d'une ObservableList. getItems() renvoie la liste modifiable, items.add() ajoute un élément. getSelectionModel() gère sélection et désélection ; getSelectedItem() renvoie l'objet sélectionné ou null, getSelectedIndex() retourne -1 lorsqu'il n’y a pas de sélection. select(index) ou select(objet) modifie la sélection. selectedItemProperty().addListener(...) réagit à un changement de sélection et fournit ancienne/nouvelle valeurs."
  },
  {
    "id": "r309-069",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quelle méthode récupère l'objet sélectionné ?",
    "options": [
      "getSelectionModel().getSelectedItem()",
      "getSelectedText()",
      "getItems() seulement",
      "getClickCount()"
    ],
    "correct": 0,
    "explanation": "Le modèle de sélection fournit la valeur.",
    "courseSection": "ch7",
    "detail": "ListView<T> affiche des objets d'une ObservableList. getItems() renvoie la liste modifiable, items.add() ajoute un élément. getSelectionModel() gère sélection et désélection ; getSelectedItem() renvoie l'objet sélectionné ou null, getSelectedIndex() retourne -1 lorsqu'il n’y a pas de sélection. select(index) ou select(objet) modifie la sélection. selectedItemProperty().addListener(...) réagit à un changement de sélection et fournit ancienne/nouvelle valeurs."
  },
  {
    "id": "r309-070",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quel indice signifie aucune sélection ?",
    "options": [
      "-1",
      "0",
      "1",
      "Integer.MAX_VALUE"
    ],
    "correct": 0,
    "explanation": "Le premier indice valide est 0.",
    "courseSection": "ch7",
    "detail": "JavaFX utilise -1 pour indiquer qu'aucune position n'est sélectionnée. L'indice 0 est celui du premier élément et ne veut pas dire que la liste n'a pas de sélection."
  },
  {
    "id": "r309-071",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Que peut renvoyer getSelectedItem() sans sélection ?",
    "options": [
      "null",
      "Le premier élément toujours",
      "Une nouvelle instance",
      "Une exception toujours"
    ],
    "correct": 0,
    "explanation": "Il faut vérifier l’absence de sélection.",
    "courseSection": "ch7",
    "detail": "ListView<T> affiche des objets d'une ObservableList. getItems() renvoie la liste modifiable, items.add() ajoute un élément. getSelectionModel() gère sélection et désélection ; getSelectedItem() renvoie l'objet sélectionné ou null, getSelectedIndex() retourne -1 lorsqu'il n’y a pas de sélection. select(index) ou select(objet) modifie la sélection. selectedItemProperty().addListener(...) réagit à un changement de sélection et fournit ancienne/nouvelle valeurs."
  },
  {
    "id": "r309-072",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Comment sélectionner le deuxième élément ?",
    "options": [
      "getSelectionModel().select(1)",
      "getSelectionModel().select(2)",
      "getItems().select(1)",
      "setSelectedItem(2)"
    ],
    "correct": 0,
    "explanation": "Les indices commencent à 0.",
    "courseSection": "ch7",
    "detail": "Les indices commencent à 0 : select(0) choisit le premier élément, select(1) le deuxième. Vérifier que la liste contient au moins deux éléments."
  },
  {
    "id": "r309-073",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quelle propriété observe un changement d’élément sélectionné ?",
    "options": [
      "selectedItemProperty()",
      "textProperty() de la ListView",
      "sceneProperty() uniquement",
      "valueOf()"
    ],
    "correct": 0,
    "explanation": "Le modèle de sélection expose la propriété.",
    "courseSection": "ch7",
    "detail": "ListView<T> affiche des objets d'une ObservableList. getItems() renvoie la liste modifiable, items.add() ajoute un élément. getSelectionModel() gère sélection et désélection ; getSelectedItem() renvoie l'objet sélectionné ou null, getSelectedIndex() retourne -1 lorsqu'il n’y a pas de sélection. select(index) ou select(objet) modifie la sélection. selectedItemProperty().addListener(...) réagit à un changement de sélection et fournit ancienne/nouvelle valeurs."
  },
  {
    "id": "r309-074",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Que personnalise setCellFactory ?",
    "options": [
      "Le rendu des cellules",
      "Le nombre de threads",
      "Le Stage",
      "Le code du modèle Film"
    ],
    "correct": 0,
    "explanation": "La fabrique crée des ListCell adaptées.",
    "courseSection": "ch7",
    "detail": "Par défaut, une cellule peut utiliser toString() pour le rendu. Une cellFactory personnalise l'apparence avec une ListCell<Film>."
  },
  {
    "id": "r309-075",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quelle méthode doit être redéfinie dans une ListCell personnalisée ?",
    "options": [
      "updateItem(T item, boolean empty)",
      "setScene(Scene)",
      "start(Stage)",
      "call() uniquement"
    ],
    "correct": 0,
    "explanation": "updateItem met à jour le contenu associé.",
    "courseSection": "ch7",
    "detail": "Une cellFactory personnalise l'apparence avec une ListCell<Film>. Les cellules sont réutilisées lors du défilement : updateItem doit appeler super.updateItem puis vider texte et graphic quand empty est vrai ou item null."
  },
  {
    "id": "r309-076",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Que faire dans updateItem quand empty est vrai ?",
    "options": [
      "Vider texte et graphic",
      "Garder l’ancienne image",
      "Ajouter un Film",
      "Appeler showAndWait systématiquement"
    ],
    "correct": 0,
    "explanation": "Les cellules sont réutilisées.",
    "courseSection": "ch7",
    "detail": "Les cellules sont réutilisées lors du défilement : updateItem doit appeler super.updateItem puis vider texte et graphic quand empty est vrai ou item null."
  },
  {
    "id": "r309-077",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Pourquoi appeler super.updateItem(item, empty) ?",
    "options": [
      "Maintenir l’état interne de la ListCell",
      "Créer une fenêtre",
      "Réinitialiser tous les films",
      "Annuler l’événement"
    ],
    "correct": 0,
    "explanation": "L’appel parent met à jour la cellule de base.",
    "courseSection": "ch7",
    "detail": "Une cellFactory personnalise l'apparence avec une ListCell<Film>. Les cellules sont réutilisées lors du défilement : updateItem doit appeler super.updateItem puis vider texte et graphic quand empty est vrai ou item null."
  },
  {
    "id": "r309-078",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quelle classe représente les données d’une image ?",
    "options": [
      "Image",
      "ImageView",
      "HBox",
      "FileWriter"
    ],
    "correct": 0,
    "explanation": "Image contient les données.",
    "courseSection": "ch8",
    "detail": "Image contient les pixels d’une ressource ; ImageView est le nœud qui affiche cette image dans le graphe. setFitWidth, setFitHeight et setPreserveRatio(true) contrôlent le rendu."
  },
  {
    "id": "r309-079",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quelle classe affiche une image dans le graphe ?",
    "options": [
      "ImageView",
      "Image uniquement",
      "FXMLLoader",
      "TextArea"
    ],
    "correct": 0,
    "explanation": "ImageView est le Node d’affichage.",
    "courseSection": "ch8",
    "detail": "Image contient les pixels d’une ressource ; ImageView est le nœud qui affiche cette image dans le graphe. setFitWidth, setFitHeight et setPreserveRatio(true) contrôlent le rendu."
  },
  {
    "id": "r309-080",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quel appel conserve les proportions de l’image ?",
    "options": [
      "setPreserveRatio(true)",
      "setRotate(true)",
      "setScaleX(true)",
      "setManaged(true)"
    ],
    "correct": 0,
    "explanation": "La conservation du ratio évite la déformation.",
    "courseSection": "ch8",
    "detail": "Image contient les pixels d’une ressource ; ImageView est le nœud qui affiche cette image dans le graphe. setFitWidth, setFitHeight et setPreserveRatio(true) contrôlent le rendu."
  },
  {
    "id": "r309-081",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Que renvoie getResource si la ressource n’existe pas ?",
    "options": [
      "null",
      "Une URL vide garantie",
      "Une ImageView vide",
      "Une IOException systématiquement"
    ],
    "correct": 0,
    "explanation": "Il faut vérifier avant toExternalForm.",
    "courseSection": "ch8",
    "detail": "Tester null avant toExternalForm pour diagnostiquer une ressource introuvable."
  },
  {
    "id": "r309-082",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Que signifie /icons/soleil.png dans getResource ?",
    "options": [
      "Un chemin depuis la racine du classpath",
      "Un chemin Windows absolu",
      "Une adresse réseau obligatoire",
      "Un package Java nommé icons.png"
    ],
    "correct": 0,
    "explanation": "Le slash initial vise la racine.",
    "courseSection": "ch8",
    "detail": "Un chemin sans / est relatif au package de la classe ; un chemin commençant par / vise la racine du classpath. getResource retourne null si le chemin est erroné, d’où une vérification utile."
  },
  {
    "id": "r309-083",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quelle méthode ajoute une feuille CSS à la scène ?",
    "options": [
      "scene.getStylesheets().add(url)",
      "scene.addStyle(url)",
      "scene.setController(url)",
      "stage.setCSS(url)"
    ],
    "correct": 0,
    "explanation": "getStylesheets fournit la liste des styles.",
    "courseSection": "ch8",
    "detail": "Une feuille CSS JavaFX peut être ajoutée à scene.getStylesheets()."
  },
  {
    "id": "r309-084",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quel sélecteur CSS cible une classe button ?",
    "options": [
      ".button",
      "#button",
      "button.id",
      "@button"
    ],
    "correct": 0,
    "explanation": "Un point indique une classe CSS.",
    "courseSection": "ch8",
    "detail": "Le style utilise notamment des propriétés -fx- (par ex. -fx-background-color, -fx-font-size). .button cible les éléments de classe CSS button, #valider cible un identifiant CSS défini avec setId, et .sidebar > .button les boutons enfants directs de sidebar."
  },
  {
    "id": "r309-085",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quel sélecteur cible le nœud d’identifiant valider ?",
    "options": [
      "#valider",
      ".valider",
      "*valider",
      "@valider"
    ],
    "correct": 0,
    "explanation": "Le dièse indique un identifiant.",
    "courseSection": "ch8",
    "detail": "Le style utilise notamment des propriétés -fx- (par ex. -fx-background-color, -fx-font-size). .button cible les éléments de classe CSS button, #valider cible un identifiant CSS défini avec setId, et .sidebar > .button les boutons enfants directs de sidebar."
  },
  {
    "id": "r309-086",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quelle propriété CSS JavaFX définit le texte en blanc ?",
    "options": [
      "-fx-text-fill: white;",
      "color-text: white;",
      "text-color: white;",
      "textProperty: white;"
    ],
    "correct": 0,
    "explanation": "Les styles JavaFX utilisent notamment -fx-text-fill.",
    "courseSection": "ch8",
    "detail": "Une feuille CSS JavaFX peut être ajoutée à scene.getStylesheets(). Le style utilise notamment des propriétés -fx- (par ex. -fx-background-color, -fx-font-size). .button cible les éléments de classe CSS button, #valider cible un identifiant CSS défini avec setId, et .sidebar > .button les boutons enfants directs de sidebar."
  },
  {
    "id": "r309-087",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Que signifie .sidebar > .button ?",
    "options": [
      "Boutons enfants directs d’un nœud de classe sidebar",
      "Tous les boutons quels que soient leurs parents",
      "Un nœud d’id sidebar",
      "Le texte des boutons uniquement"
    ],
    "correct": 0,
    "explanation": "> est un combinator d’enfant direct.",
    "courseSection": "ch8",
    "detail": "Le style utilise notamment des propriétés -fx- (par ex. -fx-background-color, -fx-font-size). .button cible les éléments de classe CSS button, #valider cible un identifiant CSS défini avec setId, et .sidebar > .button les boutons enfants directs de sidebar."
  },
  {
    "id": "r309-088",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quel sélecteur s’applique au survol ?",
    "options": [
      ":hover",
      ":stage",
      ":clicked toujours",
      "@FXML"
    ],
    "correct": 0,
    "explanation": "hover désigne une pseudo-classe.",
    "courseSection": "ch8",
    "detail": "La pseudo-classe :hover s’applique au survol. getStyleClass().add permet d'ajouter une classe. fx:id sert à l’injection FXML et id au ciblage CSS, même si FXMLLoader peut synchroniser l’id d’un Node dans certains cas."
  },
  {
    "id": "r309-089",
    "chapter": "Transformations et animations",
    "question": "Quel appel déplace visuellement un Node de 40 selon X ?",
    "options": [
      "setTranslateX(40)",
      "setScaleX(40)",
      "setRotate(40)",
      "setHgap(40)"
    ],
    "correct": 0,
    "explanation": "translate déplace le rendu.",
    "courseSection": "ch9",
    "detail": "Un Node a des propriétés de translation (setTranslateX/Y), rotation (setRotate) et échelle (setScaleX/Y)."
  },
  {
    "id": "r309-090",
    "chapter": "Transformations et animations",
    "question": "Quelle méthode modifie l’angle de rotation ?",
    "options": [
      "setRotate()",
      "setTranslateY()",
      "setScaleY()",
      "setTitle()"
    ],
    "correct": 0,
    "explanation": "setRotate est une propriété angulaire.",
    "courseSection": "ch9",
    "detail": "Un Node a des propriétés de translation (setTranslateX/Y), rotation (setRotate) et échelle (setScaleX/Y)."
  },
  {
    "id": "r309-091",
    "chapter": "Transformations et animations",
    "question": "Que fait setScaleX(2) ?",
    "options": [
      "Multiplie l’échelle horizontale par rapport à l’origine du nœud",
      "Déplace de 2 pixels",
      "Tourne de 2 degrés",
      "Fixe la largeur à 2 pixels"
    ],
    "correct": 0,
    "explanation": "scale change l’échelle.",
    "courseSection": "ch9",
    "detail": "Un Node a des propriétés de translation (setTranslateX/Y), rotation (setRotate) et échelle (setScaleX/Y)."
  },
  {
    "id": "r309-092",
    "chapter": "Transformations et animations",
    "question": "Quelle méthode donne accès aux transformations supplémentaires ?",
    "options": [
      "getTransforms()",
      "getStylesheets()",
      "getItems()",
      "getSelectionModel()"
    ],
    "correct": 0,
    "explanation": "La liste de transformations permet d’ajouter Rotate, Scale, etc.",
    "courseSection": "ch9",
    "detail": "Les transformations plus personnalisées peuvent être ajoutées à getTransforms() : Translate, Rotate, Scale, Shear, Affine, etc."
  },
  {
    "id": "r309-093",
    "chapter": "Transformations et animations",
    "question": "Qu’est-ce qu’une Timeline ?",
    "options": [
      "Une animation basée sur des KeyFrame",
      "Un gestionnaire de connexion SQL",
      "Une boîte de dialogue",
      "Un conteneur de nœuds"
    ],
    "correct": 0,
    "explanation": "Timeline coordonne des animations dans le temps.",
    "courseSection": "ch9",
    "detail": "Timeline et Transition sont conçues pour faire progresser l'animation avec le runtime."
  },
  {
    "id": "r309-094",
    "chapter": "Transformations et animations",
    "question": "Qu’est-ce qu’un KeyFrame ?",
    "options": [
      "Un instant clé avec des valeurs ou une action",
      "Une touche du clavier uniquement",
      "Une Scene secondaire",
      "Un fichier image"
    ],
    "correct": 0,
    "explanation": "Le keyframe définit un point temporel.",
    "courseSection": "ch9",
    "detail": "Une Timeline organise des KeyFrame à des instants donnés, et KeyValue associe une propriété animable à une valeur. play() démarre, pause() suspend, stop() arrête. setCycleCount(Animation.INDEFINITE) peut répéter sans fin, setAutoReverse(true) alterne le sens."
  },
  {
    "id": "r309-095",
    "chapter": "Transformations et animations",
    "question": "Que définit une KeyValue ?",
    "options": [
      "Une valeur cible pour une propriété animable",
      "Un id de contrôleur",
      "Un nombre de cellules",
      "Un port réseau"
    ],
    "correct": 0,
    "explanation": "Elle associe propriété et valeur finale.",
    "courseSection": "ch9",
    "detail": "Une Timeline organise des KeyFrame à des instants donnés, et KeyValue associe une propriété animable à une valeur. play() démarre, pause() suspend, stop() arrête. setCycleCount(Animation.INDEFINITE) peut répéter sans fin, setAutoReverse(true) alterne le sens."
  },
  {
    "id": "r309-096",
    "chapter": "Transformations et animations",
    "question": "Quel appel lance une animation ?",
    "options": [
      "play()",
      "showAndWait()",
      "load()",
      "runTask()"
    ],
    "correct": 0,
    "explanation": "play démarre l’animation.",
    "courseSection": "ch9",
    "detail": "play() lance ou reprend l'animation selon son état. Une Timeline définit les instants et valeurs des propriétés, mais sa création ne démarre pas seule son exécution."
  },
  {
    "id": "r309-097",
    "chapter": "Transformations et animations",
    "question": "Quel réglage répète l’animation indéfiniment ?",
    "options": [
      "setCycleCount(Animation.INDEFINITE)",
      "setCycleCount(0) nécessairement",
      "setAutoReverse(false)",
      "setOpacity(1)"
    ],
    "correct": 0,
    "explanation": "INDEFINITE indique une répétition sans fin.",
    "courseSection": "ch9",
    "detail": "setCycleCount(Animation.INDEFINITE) fait répéter les cycles jusqu'à ce que le programme arrête l'animation. Un nombre entier fixe limite le nombre de cycles."
  },
  {
    "id": "r309-098",
    "chapter": "Transformations et animations",
    "question": "Quel effet de setAutoReverse(true) ?",
    "options": [
      "Alterner entre sens aller et retour lors des cycles",
      "Arrêter au premier cycle",
      "Modifier la couleur",
      "Inverser le thread"
    ],
    "correct": 0,
    "explanation": "Les cycles successifs alternent le sens.",
    "courseSection": "ch9",
    "detail": "Avec autoReverse, le deuxième cycle parcourt les valeurs dans le sens inverse du premier. Pour observer cet aller-retour, prévoir plusieurs cycles, le cas échéant indéfiniment."
  },
  {
    "id": "r309-099",
    "chapter": "Transformations et animations",
    "question": "Quelle transition convient pour une opacité qui varie ?",
    "options": [
      "FadeTransition",
      "RotateTransition",
      "TranslateTransition",
      "TextInputDialog"
    ],
    "correct": 0,
    "explanation": "FadeTransition anime l’opacité.",
    "courseSection": "ch9",
    "detail": "JavaFX fournit aussi des transitions spécialisées (TranslateTransition, RotateTransition, FadeTransition)."
  },
  {
    "id": "r309-100",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quel thread traite l’interface JavaFX ?",
    "options": [
      "JavaFX Application Thread",
      "Tout thread simultanément",
      "Thread de compilation",
      "Un executor JDBC obligatoire"
    ],
    "correct": 0,
    "explanation": "Le thread graphique gère événements et scène.",
    "courseSection": "ch10",
    "detail": "Le JavaFX Application Thread traite les interactions et modifications de la scène."
  },
  {
    "id": "r309-101",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Pourquoi un calcul très long dans setOnAction gèle l’écran ?",
    "options": [
      "Le thread UI ne peut plus traiter les événements",
      "La scène est supprimée",
      "Le calcul crée automatiquement une autre fenêtre",
      "Les CSS sont tous réinitialisés"
    ],
    "correct": 0,
    "explanation": "Le gestionnaire monopolise le thread graphique.",
    "courseSection": "ch10",
    "detail": "Si un gestionnaire exécute un long téléchargement ou Thread.sleep, le thread ne peut plus traiter les événements et l'interface se fige."
  },
  {
    "id": "r309-102",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quel type décrit un calcul de fond avec un résultat ?",
    "options": [
      "Task<V>",
      "Stage<V>",
      "Scene<V>",
      "ListCell<V> uniquement"
    ],
    "correct": 0,
    "explanation": "Task encapsule un traitement asynchrone.",
    "courseSection": "ch10",
    "detail": "Task<V> représente un calcul asynchrone. call() s’exécute dans le thread de fond et retourne V."
  },
  {
    "id": "r309-103",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quelle méthode redéfinir dans Task ?",
    "options": [
      "call()",
      "start(Stage)",
      "initialize()",
      "showAndWait()"
    ],
    "correct": 0,
    "explanation": "call exécute la computation.",
    "courseSection": "ch10",
    "detail": "Task<V> représente un calcul asynchrone. call() s’exécute dans le thread de fond et retourne V."
  },
  {
    "id": "r309-104",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Sur quel thread call() s’exécute-t-elle lorsqu’on lance la Task en arrière-plan ?",
    "options": [
      "Le thread de fond",
      "Le thread JavaFX forcément",
      "Le thread de compilation",
      "Aucun"
    ],
    "correct": 0,
    "explanation": "La Task effectue le travail lourd hors de l’UI.",
    "courseSection": "ch10",
    "detail": "Task<V> représente un calcul asynchrone. call() s’exécute dans le thread de fond et retourne V."
  },
  {
    "id": "r309-105",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quel gestionnaire récupérer pour une réussite de Task ?",
    "options": [
      "setOnSucceeded",
      "setOnAction",
      "setOnMouseClicked",
      "setCellFactory"
    ],
    "correct": 0,
    "explanation": "onSucceeded indique l’état SUCCEEDED.",
    "courseSection": "ch10",
    "detail": "setOnSucceeded enregistre le traitement exécuté lorsque la Task termine normalement. Le résultat est alors disponible via getValue() ; setOnFailed traite au contraire l'échec."
  },
  {
    "id": "r309-106",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quelle méthode récupérer pour lire le résultat d'une Task réussie ?",
    "options": [
      "getValue()",
      "getClickCount()",
      "getItem()",
      "getHeaderText()"
    ],
    "correct": 0,
    "explanation": "La valeur contient le résultat de call.",
    "courseSection": "ch10",
    "detail": "Task<V> représente un calcul asynchrone. call() s’exécute dans le thread de fond et retourne V. On peut utiliser updateProgress et updateMessage pour informer l’interface ; succeeded(), failed(), cancelled() et les gestionnaires onSucceeded/onFailed sont appelés sur le thread JavaFX. getValue() fournit le résultat en cas de réussite, getException() l'erreur."
  },
  {
    "id": "r309-107",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quel appel permet de signaler la progression depuis call ?",
    "options": [
      "updateProgress(...)",
      "setScene(...)",
      "setText(...) d’un Label visible directement",
      "getStylesheets()"
    ],
    "correct": 0,
    "explanation": "updateProgress publie les mises à jour de progression.",
    "courseSection": "ch10",
    "detail": "updateProgress(travailEffectue, travailTotal) communique la progression de la Task de manière adaptée à JavaFX. Une ProgressBar peut être liée à progressProperty() sans modifier directement le contrôle depuis call()."
  },
  {
    "id": "r309-108",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Comment programmer une mise à jour UI depuis un thread de fond ?",
    "options": [
      "Platform.runLater(...)",
      "Thread.sleep(...)",
      "Task.call directement",
      "new Scene sans synchronisation systématiquement"
    ],
    "correct": 0,
    "explanation": "runLater enfile le traitement sur le thread JavaFX.",
    "courseSection": "ch10",
    "detail": "Exécuter le travail lourd hors du thread graphique, puis remettre les changements de vue sur ce thread (Platform.runLater ou mécanismes de Task)."
  },
  {
    "id": "r309-109",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quelle méthode permet de vérifier une demande d'annulation dans call ?",
    "options": [
      "isCancelled()",
      "isSelected()",
      "getSource()",
      "isVisible()"
    ],
    "correct": 0,
    "explanation": "L’annulation est coopérative.",
    "courseSection": "ch10",
    "detail": "L’annulation est coopérative : vérifier isCancelled()."
  },
  {
    "id": "r309-110",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Peut-on réexécuter la même Task terminée comme une tâche neuve ?",
    "options": [
      "Non",
      "Oui toujours",
      "Oui si le Stage est différent",
      "Oui uniquement après getValue()"
    ],
    "correct": 0,
    "explanation": "Une Task est à usage unique ; créer une nouvelle Task.",
    "courseSection": "ch10",
    "detail": "L’annulation est coopérative : vérifier isCancelled(). Une Task n’est pas réutilisable après exécution."
  },
  {
    "id": "r309-111",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Quelle formule convertit des Celsius c en Fahrenheit ?",
    "options": [
      "c*9.0/5+32",
      "(c-32)*5.0/9",
      "c+32 uniquement",
      "c*5.0/9+32"
    ],
    "correct": 0,
    "explanation": "La pente est 9/5 et le décalage 32.",
    "courseSection": "ch11",
    "detail": "Le convertisseur Celsius/Fahrenheit illustre App, FXML, injection des champs, événements, validation et ImageView. La formule C → F est C×9/5+32 ; F → C est (F−32)×5/9."
  },
  {
    "id": "r309-112",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Quelle formule convertit des Fahrenheit f en Celsius ?",
    "options": [
      "(f-32)*5.0/9",
      "f*9.0/5+32",
      "f-32 uniquement",
      "f*5.0/9+32"
    ],
    "correct": 0,
    "explanation": "On inverse la transformation.",
    "courseSection": "ch11",
    "detail": "Le convertisseur Celsius/Fahrenheit illustre App, FXML, injection des champs, événements, validation et ImageView. La formule C → F est C×9/5+32 ; F → C est (F−32)×5/9."
  },
  {
    "id": "r309-113",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Combien vaut 0 °C en Fahrenheit ?",
    "options": [
      "32 °F",
      "0 °F",
      "100 °F",
      "-32 °F"
    ],
    "correct": 0,
    "explanation": "0×9/5+32=32.",
    "courseSection": "ch11",
    "detail": "La formule est F = C × 9/5 + 32. Pour 0 °C, le premier terme vaut 0 ; on obtient donc 32 °F, le point de congélation de l'eau à pression normale."
  },
  {
    "id": "r309-114",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Combien vaut 212 °F en Celsius ?",
    "options": [
      "100 °C",
      "212 °C",
      "32 °C",
      "180 °C"
    ],
    "correct": 0,
    "explanation": "(212−32)×5/9=100.",
    "courseSection": "ch11",
    "detail": "La conversion inverse est C = (F − 32) × 5/9. Pour 212 °F : (212 − 32) × 5/9 = 180 × 5/9 = 100 °C."
  },
  {
    "id": "r309-115",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Quelle exception traiter pour Double.parseDouble(\"\") ?",
    "options": [
      "NumberFormatException",
      "IOException",
      "SQLException",
      "InterruptedException"
    ],
    "correct": 0,
    "explanation": "Une chaîne vide ne représente pas un nombre.",
    "courseSection": "ch11",
    "detail": "Double.parseDouble attend une chaîne représentant un nombre. La chaîne vide n'en est pas un ; il faut valider la saisie et intercepter NumberFormatException pour afficher un message compréhensible."
  },
  {
    "id": "r309-116",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Pourquoi utiliser une seule méthode convertir pour deux boutons ?",
    "options": [
      "La source indique la direction de conversion",
      "Les deux calculs sont identiques",
      "JavaFX interdit deux handlers",
      "Le FXML ne permet qu'un seul onAction"
    ],
    "correct": 0,
    "explanation": "getSource permet de distinguer leur action.",
    "courseSection": "ch11",
    "detail": "L’action unique du contrôleur peut distinguer les boutons avec ActionEvent.getSource()."
  },
  {
    "id": "r309-117",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Dans le TD films, où placer titre et avis d’un film ?",
    "options": [
      "Dans un objet Film",
      "Dans un Stage distinct par caractère",
      "Dans un champ static unique partagé",
      "Uniquement dans une CSS"
    ],
    "correct": 0,
    "explanation": "Le modèle conserve les données.",
    "courseSection": "ch11",
    "detail": "Le gestionnaire de films illustre le modèle (Film avec titre et avis), la vue (TextField, TextArea, ListView), et le contrôleur."
  },
  {
    "id": "r309-118",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Où installer un handler qui utilise un champ ListView injecté ?",
    "options": [
      "Dans initialize après injection",
      "Avant FXMLLoader.load",
      "Dans le constructeur avant injection",
      "Dans la CSS"
    ],
    "correct": 0,
    "explanation": "initialize dispose des composants construits.",
    "courseSection": "ch11",
    "detail": "Installer les gestionnaires utilisant des champs injectés dans initialize()."
  },
  {
    "id": "r309-119",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Quel test précède l'affichage de l’avis depuis une sélection ?",
    "options": [
      "Vérifier que le Film sélectionné n’est pas null",
      "Vérifier que la ListView est toujours vide",
      "Supprimer tous les films",
      "Tester seulement la largeur"
    ],
    "correct": 0,
    "explanation": "Sans sélection, aucun Film n’est disponible.",
    "courseSection": "ch11",
    "detail": "À l’ajout, valider titre et avis, instancier Film puis l'ajouter à getItems(). Lors du double clic, vérifier getSelectedItem() avant de créer une alerte."
  },
  {
    "id": "r309-120",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Comment déterminer un indicateur d’avis positif selon le TD ?",
    "options": [
      "avis.startsWith(\"+\")",
      "avis == \"+\" toujours",
      "avis.length()==0",
      "titre.startsWith(\"-\")"
    ],
    "correct": 0,
    "explanation": "Le signe initial de l’avis détermine le rendu.",
    "courseSection": "ch11",
    "detail": "Le TD représente un avis positif par un signe + au début de la chaîne. startsWith(\"+\") vérifie précisément ce préfixe et évite de considérer un + présent au milieu du commentaire."
  },
  {
    "id": "r309-121",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Quel comportement est une bonne validation lors de l’ajout d’un film ?",
    "options": [
      "Refuser un titre vide ou composé d’espaces",
      "Ajouter systématiquement un film vide",
      "Écraser tous les films précédents",
      "Ignorer le champ de titre"
    ],
    "correct": 0,
    "explanation": "La validation protège la cohérence du modèle.",
    "courseSection": "ch11",
    "detail": "À l’ajout, valider titre et avis, instancier Film puis l'ajouter à getItems(). Lors du double clic, vérifier getSelectedItem() avant de créer une alerte."
  },
  {
    "id": "r309-vis-scene-tree",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Le bouton du schéma est enfant direct de quel conteneur ?",
    "options": [
      "HBox",
      "VBox",
      "Stage",
      "Scene"
    ],
    "correct": 0,
    "explanation": "HBox est le parent immédiat du bouton, lui-même descendant de VBox ; Stage et Scene ne sont pas des parents Node directs.",
    "courseSection": "ch2",
    "detail": "Une scène porte un nœud racine ; les conteneurs structurent les nœuds enfants.",
    "image": "assets/visuals/r309/scene-tree.png",
    "imageAlt": "Graphe de scène JavaFX. Stage ; Scene ; VBox (root) ; Label ; HBox ; Button ; TextField",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r309-vis-layouts",
    "chapter": "Layouts et contrôles",
    "question": "Quel conteneur du schéma C convient pour aligner deux libellés et deux champs en deux colonnes ?",
    "options": [
      "GridPane",
      "HBox seul",
      "VBox seul",
      "Stage"
    ],
    "correct": 0,
    "explanation": "GridPane dispose les nœuds dans des cellules définies par colonne et ligne ; il convient à un formulaire aligné.",
    "courseSection": "ch3",
    "detail": "HBox range horizontalement, VBox verticalement, GridPane par lignes et colonnes.",
    "image": "assets/visuals/r309/layouts.png",
    "imageAlt": "Trois dispositions JavaFX. A : composants sur une ligne horizontale ; B : composants sur une colonne verticale ; C : deux lignes et deux colonnes.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r309-vis-fxml",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "À quel endroit du flux les champs annotés @FXML sont-ils injectés ?",
    "options": [
      "Pendant le chargement par FXMLLoader",
      "Au premier clic seulement",
      "Dans Stage.show() exclusivement",
      "Dans le CSS"
    ],
    "correct": 0,
    "explanation": "FXMLLoader associe les fx:id aux champs du contrôleur et appelle initialize après l'injection.",
    "courseSection": "ch4",
    "detail": "Le chargeur construit le graphe et injecte les champs du contrôleur avant l'initialisation.",
    "image": "assets/visuals/r309/fxml.png",
    "imageAlt": "Ressources FXML et contrôleur. FXML ; fx:id + onAction ; FXMLLoader ; Charge et injecte ; Controller ; @FXML + initialize() ; Scene ; Nœuds affichés",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r309-vis-events",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Si un filtre sur la racine consomme l'événement pendant la descente, que se passe-t-il ?",
    "options": [
      "Le bouton peut ne pas recevoir l'événement",
      "Le bouton reçoit toujours l'événement deux fois",
      "Le thread JavaFX est arrêté",
      "La scène est supprimée"
    ],
    "correct": 0,
    "explanation": "La consommation arrête la propagation normale. L'événement ne continue pas nécessairement vers le nœud cible.",
    "courseSection": "ch5",
    "detail": "Le dispatch événementiel descend vers la cible (filtres), puis remonte (handlers), sauf consommation.",
    "image": "assets/visuals/r309/events.png",
    "imageAlt": "Trajet d'un événement JavaFX. Le trajet descend de la racine vers le bouton par les filtres, puis remonte par les gestionnaires.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r309-vis-fx-thread",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "À quel stade mettre à jour les contrôles avec le résultat de Task ?",
    "options": [
      "onSucceeded sur le FX Thread",
      "Directement depuis le worker sans précaution",
      "Dans le constructeur de Thread avant le calcul",
      "Uniquement à la fermeture de Stage"
    ],
    "correct": 0,
    "explanation": "Les callbacks du Task pour l'état et le résultat sont adaptés au thread JavaFX ; le calcul long ne doit pas bloquer l'interface.",
    "courseSection": "ch10",
    "detail": "Le thread JavaFX doit rester disponible pour le rendu et les interactions.",
    "image": "assets/visuals/r309/fx-thread.png",
    "imageAlt": "Travail de fond et interface JavaFX. FX Thread ; Clic / interface ; Executor ; Soumet Task ; Worker ; Calcul long ; FX Thread ; onSucceeded / résultat",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r309-vis-pdf-swing",
    "chapter": "Programmation événementielle et IHM",
    "question": "Dans l’extrait, quelle classe Swing représente la fenêtre principale ?",
    "options": [
      "JFrame",
      "Stage",
      "Scene",
      "GridPane"
    ],
    "correct": 0,
    "explanation": "JFrame est une fenêtre Swing, tandis que JavaFX utilise Stage.",
    "courseSection": "ch1",
    "detail": "Pour retrouver ce visuel et son contexte, consulter cours.pdf, page 9, ou le chapitre lié.",
    "image": "assets/visuals/r309/pdf-swing.jpg",
    "imageAlt": "Exemple d’une interface Swing. Le code et sa fenêtre illustrative permettent de comparer Swing avec JavaFX.",
    "imageCaption": "Extrait du support (page 9) — cliquer pour agrandir."
  },
  {
    "id": "r309-vis-pdf-graphe-scene",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Dans cet arbre, quel type de nœud ne possède pas d’enfant ?",
    "options": [
      "LeafNode",
      "Stage",
      "BranchNode",
      "Scene"
    ],
    "correct": 0,
    "explanation": "Un nœud feuille n’a pas d’enfant, contrairement aux branches qui structurent une interface.",
    "courseSection": "ch2",
    "detail": "Pour retrouver ce visuel et son contexte, consulter cours.pdf, page 14, ou le chapitre lié.",
    "image": "assets/visuals/r309/pdf-graphe-scene.jpg",
    "imageAlt": "Architecture d’une interface JavaFX. La figure présente Stage, Scene et le graphe arborescent des nœuds.",
    "imageCaption": "Extrait du support (page 14) — cliquer pour agrandir."
  },
  {
    "id": "r309-vis-pdf-scene-builder",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quel outil représenté permet de concevoir graphiquement une interface et produire du FXML ?",
    "options": [
      "Scene Builder",
      "JDBC",
      "Wireshark",
      "Docker Compose"
    ],
    "correct": 0,
    "explanation": "Scene Builder facilite la conception visuelle d’une interface et la création du document FXML associé.",
    "courseSection": "ch4",
    "detail": "Pour retrouver ce visuel et son contexte, consulter cours.pdf, page 11, ou le chapitre lié.",
    "image": "assets/visuals/r309/pdf-scene-builder.jpg",
    "imageAlt": "Scene Builder. Capture de l’outil graphique de conception des interfaces JavaFX.",
    "imageCaption": "Extrait du support (page 11) — cliquer pour agrandir."
  }
];
