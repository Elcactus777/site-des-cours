window.QUESTIONS = [
  {
    "id": "r308-001",
    "chapter": "Programmation événementielle et IHM",
    "question": "Quel principe caractérise la programmation événementielle ?",
    "options": [
      "Réagir à des événements reçus",
      "Exécuter uniquement une boucle de calcul fixe",
      "Programmer sans objets",
      "Interdire les interactions utilisateur"
    ],
    "correct": 0,
    "explanation": "Le programme déclenche des traitements en réponse aux événements."
  },
  {
    "id": "r308-002",
    "chapter": "Programmation événementielle et IHM",
    "question": "Qu’est-ce qu’un gestionnaire d’événement ?",
    "options": [
      "Du code exécuté lorsqu’un événement correspondant est distribué",
      "Un fichier CSS",
      "Un type de matériel",
      "Un Thread obligatoire par clic"
    ],
    "correct": 0,
    "explanation": "Le handler définit l’action à effectuer."
  },
  {
    "id": "r308-003",
    "chapter": "Programmation événementielle et IHM",
    "question": "Que signifie AWT ?",
    "options": [
      "Abstract Window Toolkit",
      "Application Widget Task",
      "Advanced Web Thread",
      "Automatic Window Timer"
    ],
    "correct": 0,
    "explanation": "AWT est une bibliothèque graphique historique de Java."
  },
  {
    "id": "r308-004",
    "chapter": "Programmation événementielle et IHM",
    "question": "Quelle bibliothèque graphique a succédé historiquement à AWT pour des composants dessinés essentiellement en Java ?",
    "options": [
      "Swing",
      "JDBC",
      "JSON",
      "SQLite"
    ],
    "correct": 0,
    "explanation": "Swing offre des composants graphiques Java."
  },
  {
    "id": "r308-005",
    "chapter": "Programmation événementielle et IHM",
    "question": "Quelle technologie offre un graphe de scène, CSS et FXML ?",
    "options": [
      "JavaFX",
      "JDBC",
      "AWT uniquement",
      "ObjectOutputStream"
    ],
    "correct": 0,
    "explanation": "JavaFX est la technologie étudiée."
  },
  {
    "id": "r308-006",
    "chapter": "Programmation événementielle et IHM",
    "question": "Quel outil permet de construire visuellement un FXML ?",
    "options": [
      "Scene Builder",
      "javac",
      "GitHub Pages",
      "Docker Swarm"
    ],
    "correct": 0,
    "explanation": "Scene Builder est un éditeur d’interfaces FXML."
  },
  {
    "id": "r308-007",
    "chapter": "Programmation événementielle et IHM",
    "question": "Dans une interface, où placer une opération déclenchée par un bouton ?",
    "options": [
      "Dans le gestionnaire d’action",
      "Dans une boucle d’attente active dans main",
      "Dans la feuille CSS",
      "Dans le constructeur de String"
    ],
    "correct": 0,
    "explanation": "Le moteur d’événements appelle le gestionnaire."
  },
  {
    "id": "r308-008",
    "chapter": "Programmation événementielle et IHM",
    "question": "Pourquoi éviter une attente active dans l’interface ?",
    "options": [
      "Elle gaspille du temps CPU et peut bloquer le traitement des événements",
      "Elle impose des classes abstraites",
      "Elle efface le FXML",
      "Elle crée un Stage supplémentaire"
    ],
    "correct": 0,
    "explanation": "La boucle JavaFX doit rester libre de traiter les événements."
  },
  {
    "id": "r308-009",
    "chapter": "Programmation événementielle et IHM",
    "question": "Qu’est-ce qu’un événement de sélection ?",
    "options": [
      "Une notification qu’un élément sélectionné change",
      "Une réinstallation du runtime",
      "Un nouveau package Java",
      "Une conversion automatique de String en int"
    ],
    "correct": 0,
    "explanation": "L’interface peut réagir au changement de sélection."
  },
  {
    "id": "r308-010",
    "chapter": "Programmation événementielle et IHM",
    "question": "Le gestionnaire doit-il être invoqué lui-même en permanence pour écouter les clics ?",
    "options": [
      "Non, le runtime distribue les événements",
      "Oui, via un while(true)",
      "Oui, via Thread.sleep",
      "Oui, depuis CSS"
    ],
    "correct": 0,
    "explanation": "On enregistre le handler, puis le runtime le déclenche."
  },
  {
    "id": "r308-011",
    "chapter": "Programmation événementielle et IHM",
    "question": "Quel exemple n’est pas à lui seul un événement utilisateur ?",
    "options": [
      "La déclaration private int compteur;",
      "Un clic sur Button",
      "Une touche du clavier",
      "Une modification de sélection"
    ],
    "correct": 0,
    "explanation": "La déclaration ne décrit pas une interaction."
  },
  {
    "id": "r308-012",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quelle classe étendre pour une application JavaFX classique ?",
    "options": [
      "Application",
      "Stage",
      "Scene",
      "Node"
    ],
    "correct": 0,
    "explanation": "Application fournit le cycle de vie."
  },
  {
    "id": "r308-013",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quelle méthode reçoit le Stage principal ?",
    "options": [
      "start(Stage)",
      "main(Stage)",
      "run(Scene)",
      "initialize(Stage)"
    ],
    "correct": 0,
    "explanation": "start est appelée par le runtime."
  },
  {
    "id": "r308-014",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quelle méthode démarre le runtime dans main ?",
    "options": [
      "launch(args)",
      "show(args)",
      "run(args)",
      "start(args) directement"
    ],
    "correct": 0,
    "explanation": "Application.launch lance JavaFX."
  },
  {
    "id": "r308-015",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Que représente un Stage ?",
    "options": [
      "Une fenêtre",
      "Un bouton",
      "Une image",
      "Un fichier FXML"
    ],
    "correct": 0,
    "explanation": "Le Stage est le conteneur de fenêtre."
  },
  {
    "id": "r308-016",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Que représente une Scene ?",
    "options": [
      "Le contenu d’une fenêtre sous forme de graphe",
      "Une fenêtre indépendante obligatoirement",
      "Un thread de fond",
      "Un package"
    ],
    "correct": 0,
    "explanation": "La Scene comporte un nœud racine."
  },
  {
    "id": "r308-017",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quel objet est typiquement la racine d’une scène ?",
    "options": [
      "Un Parent tel que VBox",
      "Un ActionEvent",
      "Un Thread",
      "Un ResultSet"
    ],
    "correct": 0,
    "explanation": "Le Parent peut contenir des enfants."
  },
  {
    "id": "r308-018",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quel appel associe une Scene au Stage ?",
    "options": [
      "stage.setScene(scene)",
      "scene.addStage(stage)",
      "stage.setRoot(scene)",
      "stage.launch(scene)"
    ],
    "correct": 0,
    "explanation": "setScene définit le contenu visible de la fenêtre."
  },
  {
    "id": "r308-019",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Quel appel affiche le Stage ?",
    "options": [
      "show()",
      "start()",
      "getChildren()",
      "setText()"
    ],
    "correct": 0,
    "explanation": "show rend la fenêtre visible."
  },
  {
    "id": "r308-020",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Un Node peut-il appartenir simultanément à deux parents ?",
    "options": [
      "Non",
      "Oui toujours",
      "Seulement s’il est Label",
      "Seulement avec deux CSS"
    ],
    "correct": 0,
    "explanation": "Le graphe de scène impose un parent unique."
  },
  {
    "id": "r308-021",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Comment changer le contenu sans nouvelle fenêtre ?",
    "options": [
      "Remplacer la scène ou sa racine",
      "Créer obligatoirement un Stage",
      "Créer un Thread",
      "Redémarrer la JVM"
    ],
    "correct": 0,
    "explanation": "Une même fenêtre peut changer d’écran."
  },
  {
    "id": "r308-022",
    "chapter": "Application, Stage, Scene et graphe de scène",
    "question": "Sur quel thread modifier les nœuds du graphe visible ?",
    "options": [
      "JavaFX Application Thread",
      "Tout thread sans précaution",
      "Thread de compilation",
      "N’importe quel executor uniquement"
    ],
    "correct": 0,
    "explanation": "Le graphe visible est manipulé sur le thread JavaFX."
  },
  {
    "id": "r308-023",
    "chapter": "Layouts et contrôles",
    "question": "Quel layout place ses enfants verticalement ?",
    "options": [
      "VBox",
      "HBox",
      "Stage",
      "StackTrace"
    ],
    "correct": 0,
    "explanation": "VBox organise une colonne."
  },
  {
    "id": "r308-024",
    "chapter": "Layouts et contrôles",
    "question": "Quel layout place ses enfants horizontalement ?",
    "options": [
      "HBox",
      "VBox",
      "BorderPane uniquement",
      "Scene"
    ],
    "correct": 0,
    "explanation": "HBox organise une ligne."
  },
  {
    "id": "r308-025",
    "chapter": "Layouts et contrôles",
    "question": "Quelle classe convient pour des lignes et colonnes ?",
    "options": [
      "GridPane",
      "ImageView",
      "Label",
      "Alert"
    ],
    "correct": 0,
    "explanation": "GridPane organise une grille."
  },
  {
    "id": "r308-026",
    "chapter": "Layouts et contrôles",
    "question": "Quel layout possède les zones top, bottom, left, right, center ?",
    "options": [
      "BorderPane",
      "VBox",
      "GridPane uniquement",
      "FlowPane"
    ],
    "correct": 0,
    "explanation": "BorderPane organise cinq régions."
  },
  {
    "id": "r308-027",
    "chapter": "Layouts et contrôles",
    "question": "Quel layout superpose ses enfants ?",
    "options": [
      "StackPane",
      "HBox",
      "TextArea",
      "ListView"
    ],
    "correct": 0,
    "explanation": "StackPane place les enfants empilés."
  },
  {
    "id": "r308-028",
    "chapter": "Layouts et contrôles",
    "question": "Quel paramètre règle l’espace entre les enfants d’une VBox ?",
    "options": [
      "spacing",
      "title",
      "fx:id",
      "fitWidth"
    ],
    "correct": 0,
    "explanation": "spacing ajoute un intervalle entre les enfants."
  },
  {
    "id": "r308-029",
    "chapter": "Layouts et contrôles",
    "question": "Que règle padding dans un layout ?",
    "options": [
      "La marge intérieure du conteneur",
      "La taille d’un fichier image",
      "La méthode appelée au clic",
      "Le nombre de threads"
    ],
    "correct": 0,
    "explanation": "Le padding sépare les enfants de la bordure."
  },
  {
    "id": "r308-030",
    "chapter": "Layouts et contrôles",
    "question": "Quel contrôle permet une saisie sur plusieurs lignes ?",
    "options": [
      "TextArea",
      "TextField",
      "Label",
      "MenuItem"
    ],
    "correct": 0,
    "explanation": "TextArea est conçu pour du texte multilignes."
  },
  {
    "id": "r308-031",
    "chapter": "Layouts et contrôles",
    "question": "Quel contrôle affiche un texte non éditable par défaut ?",
    "options": [
      "Label",
      "TextField",
      "PasswordField",
      "TextArea"
    ],
    "correct": 0,
    "explanation": "Label présente du texte."
  },
  {
    "id": "r308-032",
    "chapter": "Layouts et contrôles",
    "question": "Quel objet permet des RadioButton mutuellement exclusifs ?",
    "options": [
      "ToggleGroup",
      "Scene",
      "GridPane",
      "Timeline"
    ],
    "correct": 0,
    "explanation": "Le ToggleGroup gère un choix exclusif."
  },
  {
    "id": "r308-033",
    "chapter": "Layouts et contrôles",
    "question": "Quel appel lit le texte saisi dans TextField ?",
    "options": [
      "getText()",
      "getValue() obligatoirement",
      "getSelectionModel()",
      "isSelected()"
    ],
    "correct": 0,
    "explanation": "getText renvoie le texte du champ."
  },
  {
    "id": "r308-034",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Que représente FXML ?",
    "options": [
      "Une description XML d’une interface JavaFX",
      "Du bytecode Java",
      "Un format de base SQL",
      "Une image binaire"
    ],
    "correct": 0,
    "explanation": "FXML décrit les objets de la scène."
  },
  {
    "id": "r308-035",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quel objet charge un fichier FXML ?",
    "options": [
      "FXMLLoader",
      "BufferedReader uniquement",
      "SceneBuilder en exécution obligatoire",
      "Task"
    ],
    "correct": 0,
    "explanation": "FXMLLoader construit le graphe et le contrôleur."
  },
  {
    "id": "r308-036",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quelle propriété FXML relie le document à sa classe de contrôleur ?",
    "options": [
      "fx:controller",
      "fx:id",
      "onAction",
      "styleClass"
    ],
    "correct": 0,
    "explanation": "fx:controller désigne la classe de contrôleur."
  },
  {
    "id": "r308-037",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quel attribut identifie un nœud pour permettre l’injection d’un champ FXML ?",
    "options": [
      "fx:id",
      "onAction",
      "spacing",
      "font-size"
    ],
    "correct": 0,
    "explanation": "fx:id correspond au nom de champ."
  },
  {
    "id": "r308-038",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quel annotation précède souvent un champ privé injecté ?",
    "options": [
      "@FXML",
      "@Override",
      "@Deprecated",
      "@Serializable"
    ],
    "correct": 0,
    "explanation": "FXMLLoader est autorisé à accéder au membre annoté."
  },
  {
    "id": "r308-039",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Si FXML contient fx:id=\"titre\", quel champ doit correspondre pour un TextField ?",
    "options": [
      "@FXML private TextField titre;",
      "private String id;",
      "static int titre;",
      "private Label autre;"
    ],
    "correct": 0,
    "explanation": "Le nom et le type doivent correspondre."
  },
  {
    "id": "r308-040",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quand initialize() est-elle appelée dans un contrôleur chargé ?",
    "options": [
      "Après chargement et injection des champs FXML",
      "Avant le constructeur",
      "Avant création des composants",
      "À chaque clic sur tout bouton"
    ],
    "correct": 0,
    "explanation": "L’initialisation peut utiliser les nœuds injectés."
  },
  {
    "id": "r308-041",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Pourquoi un champ @FXML peut être null dans le constructeur ?",
    "options": [
      "Il n’a pas encore été injecté",
      "Il est toujours impossible d’injecter un champ",
      "FXML interdit les champs privés",
      "JavaFX utilise uniquement static"
    ],
    "correct": 0,
    "explanation": "L’injection intervient lors du chargement après construction."
  },
  {
    "id": "r308-042",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Quel appel récupère le contrôleur créé par FXMLLoader ?",
    "options": [
      "getController()",
      "getRootNode()",
      "getStage()",
      "getSource()"
    ],
    "correct": 0,
    "explanation": "Après load, getController retourne le contrôleur associé."
  },
  {
    "id": "r308-043",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Pourquoi enlever static de scene et setRoot dans le TD ?",
    "options": [
      "Conserver l’état de l’instance App au lieu d’un état global",
      "Empêcher l’application de démarrer",
      "Changer le JavaFX Application Thread",
      "Interdire les FXML"
    ],
    "correct": 0,
    "explanation": "Les contrôleurs peuvent recevoir une référence App."
  },
  {
    "id": "r308-044",
    "chapter": "FXML, Scene Builder, contrôleurs et ressources",
    "question": "Où placer les fichiers FXML dans un projet Maven standard ?",
    "options": [
      "src/main/resources",
      "src/main/java uniquement",
      "bin/class uniquement",
      ".git"
    ],
    "correct": 0,
    "explanation": "Les ressources sont empaquetées sur le classpath."
  },
  {
    "id": "r308-045",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quel gestionnaire est le mieux adapté à l'activation d'un Button ?",
    "options": [
      "setOnAction",
      "setCellFactory",
      "setOnSucceeded",
      "setOnScroll uniquement"
    ],
    "correct": 0,
    "explanation": "OnAction répond à l’activation logique."
  },
  {
    "id": "r308-046",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle méthode écoute spécifiquement un clic de souris sur un Node ?",
    "options": [
      "setOnMouseClicked",
      "setOnAction uniquement",
      "setOnKeyPressed",
      "setOnSucceeded"
    ],
    "correct": 0,
    "explanation": "Elle reçoit un MouseEvent."
  },
  {
    "id": "r308-047",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle expression est une lambda utilisable comme handler ?",
    "options": [
      "event -> { System.out.println(\"clic\"); }",
      "event :: { clic; }",
      "function(event) { clic; }",
      "handler(event) = clic"
    ],
    "correct": 0,
    "explanation": "La syntaxe Java d’une lambda utilise ->."
  },
  {
    "id": "r308-048",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quel type d’événement reçoit setOnAction ?",
    "options": [
      "ActionEvent",
      "ResultSet",
      "Task",
      "Scene"
    ],
    "correct": 0,
    "explanation": "ActionEvent contient le contexte d’action."
  },
  {
    "id": "r308-049",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quel type reçoit setOnMouseClicked ?",
    "options": [
      "MouseEvent",
      "ActionEvent forcément",
      "IOException",
      "Node uniquement"
    ],
    "correct": 0,
    "explanation": "MouseEvent correspond à une action de souris."
  },
  {
    "id": "r308-050",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle méthode donne le nombre de clics dans un MouseEvent ?",
    "options": [
      "getClickCount()",
      "getClicksCount()",
      "getSelectedIndex()",
      "getCount()"
    ],
    "correct": 0,
    "explanation": "getClickCount permet de distinguer simple et double clic."
  },
  {
    "id": "r308-051",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle méthode permet d’identifier la source d’un événement ?",
    "options": [
      "getSource()",
      "getSceneRoot()",
      "getIdOnly()",
      "getText() obligatoirement"
    ],
    "correct": 0,
    "explanation": "getSource retourne la source de l’événement."
  },
  {
    "id": "r308-052",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle méthode permet de tester un CheckMenuItem ?",
    "options": [
      "isSelected()",
      "isEmpty()",
      "getClickCount()",
      "getItems()"
    ],
    "correct": 0,
    "explanation": "isSelected représente l’état coché."
  },
  {
    "id": "r308-053",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Que se passe-t-il si on rappelle setOnAction avec un nouveau gestionnaire sur le même bouton ?",
    "options": [
      "Le gestionnaire de cette propriété est remplacé",
      "Les deux sont toujours ajoutés",
      "Le bouton disparaît",
      "Le nouveau est ignoré"
    ],
    "correct": 0,
    "explanation": "Une méthode set définit une seule valeur de propriété."
  },
  {
    "id": "r308-054",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Pourquoi préférer setOnAction à setOnMouseClicked pour une action de bouton ordinaire ?",
    "options": [
      "Il prend aussi en charge une activation au clavier",
      "Il exige forcément une souris",
      "Il ne traite jamais les événements clavier",
      "Il est réservé à ListView"
    ],
    "correct": 0,
    "explanation": "L’action logique est accessible par différents moyens."
  },
  {
    "id": "r308-055",
    "chapter": "Événements, lambdas, menus et propagation",
    "question": "Quelle méthode peut interrompre la propagation d’un événement ?",
    "options": [
      "consume()",
      "close()",
      "stop()",
      "remove()"
    ],
    "correct": 0,
    "explanation": "consume marque l’événement comme consommé."
  },
  {
    "id": "r308-056",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Comment ouvrir une seconde fenêtre indépendante ?",
    "options": [
      "Créer un autre Stage",
      "Ajouter une Scene directement dans VBox",
      "Créer un deuxième Label",
      "Appeler FXMLLoader sans Stage"
    ],
    "correct": 0,
    "explanation": "Un Stage correspond à une fenêtre."
  },
  {
    "id": "r308-057",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quel type d’alerte convient pour une erreur ?",
    "options": [
      "AlertType.ERROR",
      "AlertType.CONFIRMATION",
      "AlertType.NONE uniquement",
      "AlertType.OK"
    ],
    "correct": 0,
    "explanation": "ERROR signale un problème."
  },
  {
    "id": "r308-058",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quel type d’alerte demande une confirmation ?",
    "options": [
      "AlertType.CONFIRMATION",
      "AlertType.INFORMATION uniquement",
      "ButtonType.SELECT",
      "AlertType.INPUT"
    ],
    "correct": 0,
    "explanation": "CONFIRMATION demande typiquement OK ou Cancel."
  },
  {
    "id": "r308-059",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quelle méthode définit l’en-tête d’une Alert ?",
    "options": [
      "setHeaderText()",
      "setTitle() uniquement",
      "setTextField()",
      "setOnAction()"
    ],
    "correct": 0,
    "explanation": "HeaderText correspond à la zone d’en-tête."
  },
  {
    "id": "r308-060",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quelle méthode définit le texte principal d’une Alert ?",
    "options": [
      "setContentText()",
      "setItem()",
      "setLabelText()",
      "setGraphicText()"
    ],
    "correct": 0,
    "explanation": "ContentText est le corps du message."
  },
  {
    "id": "r308-061",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quelle différence entre show et showAndWait ?",
    "options": [
      "showAndWait attend la réponse avant de retourner",
      "show bloque toujours",
      "Les deux ferment automatiquement",
      "showAndWait crée un Thread"
    ],
    "correct": 0,
    "explanation": "show affiche sans attendre le résultat."
  },
  {
    "id": "r308-062",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quel type renvoie showAndWait sur une Alert ?",
    "options": [
      "Optional<ButtonType>",
      "String",
      "boolean",
      "Stage"
    ],
    "correct": 0,
    "explanation": "Optional représente un résultat pouvant être absent."
  },
  {
    "id": "r308-063",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quel type renvoie showAndWait sur TextInputDialog ?",
    "options": [
      "Optional<String>",
      "Optional<ButtonType>",
      "TextField",
      "int"
    ],
    "correct": 0,
    "explanation": "La réponse est une chaîne facultative."
  },
  {
    "id": "r308-064",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Que risque Optional.get() quand le résultat est absent ?",
    "options": [
      "NoSuchElementException",
      "Une chaîne vide automatiquement",
      "null systématiquement",
      "SQLException"
    ],
    "correct": 0,
    "explanation": "Il faut contrôler la présence."
  },
  {
    "id": "r308-065",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quelle modalité bloque uniquement les interactions avec la fenêtre propriétaire et sa chaîne de propriétaires ?",
    "options": [
      "WINDOW_MODAL",
      "NONE",
      "APPLICATION_MODAL uniquement",
      "STAGE_MODAL"
    ],
    "correct": 0,
    "explanation": "WINDOW_MODAL concerne la fenêtre propriétaire."
  },
  {
    "id": "r308-066",
    "chapter": "Fenêtres secondaires, alertes et dialogues",
    "question": "Quel code vérifie correctement le bouton OK d'une Alert ?",
    "options": [
      "result.filter(ButtonType.OK::equals).isPresent()",
      "result == ButtonType.OK",
      "result.get() == null",
      "result.isEmpty()"
    ],
    "correct": 0,
    "explanation": "L’Optional est testé sans accès dangereux."
  },
  {
    "id": "r308-067",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quel type générique affiche une liste de Film ?",
    "options": [
      "ListView<Film>",
      "ListView<int>",
      "List<Film> est une vue JavaFX automatiquement",
      "ArrayList<Stage>"
    ],
    "correct": 0,
    "explanation": "ListView est un contrôle générique."
  },
  {
    "id": "r308-068",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quel appel ajoute f à la liste affichée ?",
    "options": [
      "films.getItems().add(f)",
      "films.add(f)",
      "films.setScene(f)",
      "films.getSelectionModel().add(f)"
    ],
    "correct": 0,
    "explanation": "getItems donne l’ObservableList."
  },
  {
    "id": "r308-069",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quelle méthode récupère l'objet sélectionné ?",
    "options": [
      "getSelectionModel().getSelectedItem()",
      "getSelectedText()",
      "getItems() seulement",
      "getClickCount()"
    ],
    "correct": 0,
    "explanation": "Le modèle de sélection fournit la valeur."
  },
  {
    "id": "r308-070",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quel indice signifie aucune sélection ?",
    "options": [
      "-1",
      "0",
      "1",
      "Integer.MAX_VALUE"
    ],
    "correct": 0,
    "explanation": "Le premier indice valide est 0."
  },
  {
    "id": "r308-071",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Que peut renvoyer getSelectedItem() sans sélection ?",
    "options": [
      "null",
      "Le premier élément toujours",
      "Une nouvelle instance",
      "Une exception toujours"
    ],
    "correct": 0,
    "explanation": "Il faut vérifier l’absence de sélection."
  },
  {
    "id": "r308-072",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Comment sélectionner le deuxième élément ?",
    "options": [
      "getSelectionModel().select(1)",
      "getSelectionModel().select(2)",
      "getItems().select(1)",
      "setSelectedItem(2)"
    ],
    "correct": 0,
    "explanation": "Les indices commencent à 0."
  },
  {
    "id": "r308-073",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quelle propriété observe un changement d’élément sélectionné ?",
    "options": [
      "selectedItemProperty()",
      "textProperty() de la ListView",
      "sceneProperty() uniquement",
      "valueOf()"
    ],
    "correct": 0,
    "explanation": "Le modèle de sélection expose la propriété."
  },
  {
    "id": "r308-074",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Que personnalise setCellFactory ?",
    "options": [
      "Le rendu des cellules",
      "Le nombre de threads",
      "Le Stage",
      "Le code du modèle Film"
    ],
    "correct": 0,
    "explanation": "La fabrique crée des ListCell adaptées."
  },
  {
    "id": "r308-075",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Quelle méthode doit être redéfinie dans une ListCell personnalisée ?",
    "options": [
      "updateItem(T item, boolean empty)",
      "setScene(Scene)",
      "start(Stage)",
      "call() uniquement"
    ],
    "correct": 0,
    "explanation": "updateItem met à jour le contenu associé."
  },
  {
    "id": "r308-076",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Que faire dans updateItem quand empty est vrai ?",
    "options": [
      "Vider texte et graphic",
      "Garder l’ancienne image",
      "Ajouter un Film",
      "Appeler showAndWait systématiquement"
    ],
    "correct": 0,
    "explanation": "Les cellules sont réutilisées."
  },
  {
    "id": "r308-077",
    "chapter": "ListView, sélection et cellFactory",
    "question": "Pourquoi appeler super.updateItem(item, empty) ?",
    "options": [
      "Maintenir l’état interne de la ListCell",
      "Créer une fenêtre",
      "Réinitialiser tous les films",
      "Annuler l’événement"
    ],
    "correct": 0,
    "explanation": "L’appel parent met à jour la cellule de base."
  },
  {
    "id": "r308-078",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quelle classe représente les données d’une image ?",
    "options": [
      "Image",
      "ImageView",
      "HBox",
      "FileWriter"
    ],
    "correct": 0,
    "explanation": "Image contient les données."
  },
  {
    "id": "r308-079",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quelle classe affiche une image dans le graphe ?",
    "options": [
      "ImageView",
      "Image uniquement",
      "FXMLLoader",
      "TextArea"
    ],
    "correct": 0,
    "explanation": "ImageView est le Node d’affichage."
  },
  {
    "id": "r308-080",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quel appel conserve les proportions de l’image ?",
    "options": [
      "setPreserveRatio(true)",
      "setRotate(true)",
      "setScaleX(true)",
      "setManaged(true)"
    ],
    "correct": 0,
    "explanation": "La conservation du ratio évite la déformation."
  },
  {
    "id": "r308-081",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Que renvoie getResource si la ressource n’existe pas ?",
    "options": [
      "null",
      "Une URL vide garantie",
      "Une ImageView vide",
      "Une IOException systématiquement"
    ],
    "correct": 0,
    "explanation": "Il faut vérifier avant toExternalForm."
  },
  {
    "id": "r308-082",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Que signifie /icons/soleil.png dans getResource ?",
    "options": [
      "Un chemin depuis la racine du classpath",
      "Un chemin Windows absolu",
      "Une adresse réseau obligatoire",
      "Un package Java nommé icons.png"
    ],
    "correct": 0,
    "explanation": "Le slash initial vise la racine."
  },
  {
    "id": "r308-083",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quelle méthode ajoute une feuille CSS à la scène ?",
    "options": [
      "scene.getStylesheets().add(url)",
      "scene.addStyle(url)",
      "scene.setController(url)",
      "stage.setCSS(url)"
    ],
    "correct": 0,
    "explanation": "getStylesheets fournit la liste des styles."
  },
  {
    "id": "r308-084",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quel sélecteur CSS cible une classe button ?",
    "options": [
      ".button",
      "#button",
      "button.id",
      "@button"
    ],
    "correct": 0,
    "explanation": "Un point indique une classe CSS."
  },
  {
    "id": "r308-085",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quel sélecteur cible le nœud d’identifiant valider ?",
    "options": [
      "#valider",
      ".valider",
      "*valider",
      "@valider"
    ],
    "correct": 0,
    "explanation": "Le dièse indique un identifiant."
  },
  {
    "id": "r308-086",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quelle propriété CSS JavaFX définit le texte en blanc ?",
    "options": [
      "-fx-text-fill: white;",
      "color-text: white;",
      "text-color: white;",
      "textProperty: white;"
    ],
    "correct": 0,
    "explanation": "Les styles JavaFX utilisent notamment -fx-text-fill."
  },
  {
    "id": "r308-087",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Que signifie .sidebar > .button ?",
    "options": [
      "Boutons enfants directs d’un nœud de classe sidebar",
      "Tous les boutons quels que soient leurs parents",
      "Un nœud d’id sidebar",
      "Le texte des boutons uniquement"
    ],
    "correct": 0,
    "explanation": "> est un combinator d’enfant direct."
  },
  {
    "id": "r308-088",
    "chapter": "Images, chemins, CSS et sélecteurs",
    "question": "Quel sélecteur s’applique au survol ?",
    "options": [
      ":hover",
      ":stage",
      ":clicked toujours",
      "@FXML"
    ],
    "correct": 0,
    "explanation": "hover désigne une pseudo-classe."
  },
  {
    "id": "r308-089",
    "chapter": "Transformations et animations",
    "question": "Quel appel déplace visuellement un Node de 40 selon X ?",
    "options": [
      "setTranslateX(40)",
      "setScaleX(40)",
      "setRotate(40)",
      "setHgap(40)"
    ],
    "correct": 0,
    "explanation": "translate déplace le rendu."
  },
  {
    "id": "r308-090",
    "chapter": "Transformations et animations",
    "question": "Quelle méthode modifie l’angle de rotation ?",
    "options": [
      "setRotate()",
      "setTranslateY()",
      "setScaleY()",
      "setTitle()"
    ],
    "correct": 0,
    "explanation": "setRotate est une propriété angulaire."
  },
  {
    "id": "r308-091",
    "chapter": "Transformations et animations",
    "question": "Que fait setScaleX(2) ?",
    "options": [
      "Multiplie l’échelle horizontale par rapport à l’origine du nœud",
      "Déplace de 2 pixels",
      "Tourne de 2 degrés",
      "Fixe la largeur à 2 pixels"
    ],
    "correct": 0,
    "explanation": "scale change l’échelle."
  },
  {
    "id": "r308-092",
    "chapter": "Transformations et animations",
    "question": "Quelle méthode donne accès aux transformations supplémentaires ?",
    "options": [
      "getTransforms()",
      "getStylesheets()",
      "getItems()",
      "getSelectionModel()"
    ],
    "correct": 0,
    "explanation": "La liste de transformations permet d’ajouter Rotate, Scale, etc."
  },
  {
    "id": "r308-093",
    "chapter": "Transformations et animations",
    "question": "Qu’est-ce qu’une Timeline ?",
    "options": [
      "Une animation basée sur des KeyFrame",
      "Un gestionnaire de connexion SQL",
      "Une boîte de dialogue",
      "Un conteneur de nœuds"
    ],
    "correct": 0,
    "explanation": "Timeline coordonne des animations dans le temps."
  },
  {
    "id": "r308-094",
    "chapter": "Transformations et animations",
    "question": "Qu’est-ce qu’un KeyFrame ?",
    "options": [
      "Un instant clé avec des valeurs ou une action",
      "Une touche du clavier uniquement",
      "Une Scene secondaire",
      "Un fichier image"
    ],
    "correct": 0,
    "explanation": "Le keyframe définit un point temporel."
  },
  {
    "id": "r308-095",
    "chapter": "Transformations et animations",
    "question": "Que définit une KeyValue ?",
    "options": [
      "Une valeur cible pour une propriété animable",
      "Un id de contrôleur",
      "Un nombre de cellules",
      "Un port réseau"
    ],
    "correct": 0,
    "explanation": "Elle associe propriété et valeur finale."
  },
  {
    "id": "r308-096",
    "chapter": "Transformations et animations",
    "question": "Quel appel lance une animation ?",
    "options": [
      "play()",
      "showAndWait()",
      "load()",
      "runTask()"
    ],
    "correct": 0,
    "explanation": "play démarre l’animation."
  },
  {
    "id": "r308-097",
    "chapter": "Transformations et animations",
    "question": "Quel réglage répète l’animation indéfiniment ?",
    "options": [
      "setCycleCount(Animation.INDEFINITE)",
      "setCycleCount(0) nécessairement",
      "setAutoReverse(false)",
      "setOpacity(1)"
    ],
    "correct": 0,
    "explanation": "INDEFINITE indique une répétition sans fin."
  },
  {
    "id": "r308-098",
    "chapter": "Transformations et animations",
    "question": "Quel effet de setAutoReverse(true) ?",
    "options": [
      "Alterner entre sens aller et retour lors des cycles",
      "Arrêter au premier cycle",
      "Modifier la couleur",
      "Inverser le thread"
    ],
    "correct": 0,
    "explanation": "Les cycles successifs alternent le sens."
  },
  {
    "id": "r308-099",
    "chapter": "Transformations et animations",
    "question": "Quelle transition convient pour une opacité qui varie ?",
    "options": [
      "FadeTransition",
      "RotateTransition",
      "TranslateTransition",
      "TextInputDialog"
    ],
    "correct": 0,
    "explanation": "FadeTransition anime l’opacité."
  },
  {
    "id": "r308-100",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quel thread traite l’interface JavaFX ?",
    "options": [
      "JavaFX Application Thread",
      "Tout thread simultanément",
      "Thread de compilation",
      "Un executor JDBC obligatoire"
    ],
    "correct": 0,
    "explanation": "Le thread graphique gère événements et scène."
  },
  {
    "id": "r308-101",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Pourquoi un calcul très long dans setOnAction gèle l’écran ?",
    "options": [
      "Le thread UI ne peut plus traiter les événements",
      "La scène est supprimée",
      "Le calcul crée automatiquement une autre fenêtre",
      "Les CSS sont tous réinitialisés"
    ],
    "correct": 0,
    "explanation": "Le gestionnaire monopolise le thread graphique."
  },
  {
    "id": "r308-102",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quel type décrit un calcul de fond avec un résultat ?",
    "options": [
      "Task<V>",
      "Stage<V>",
      "Scene<V>",
      "ListCell<V> uniquement"
    ],
    "correct": 0,
    "explanation": "Task encapsule un traitement asynchrone."
  },
  {
    "id": "r308-103",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quelle méthode redéfinir dans Task ?",
    "options": [
      "call()",
      "start(Stage)",
      "initialize()",
      "showAndWait()"
    ],
    "correct": 0,
    "explanation": "call exécute la computation."
  },
  {
    "id": "r308-104",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Sur quel thread call() s’exécute-t-elle lorsqu’on lance la Task en arrière-plan ?",
    "options": [
      "Le thread de fond",
      "Le thread JavaFX forcément",
      "Le thread de compilation",
      "Aucun"
    ],
    "correct": 0,
    "explanation": "La Task effectue le travail lourd hors de l’UI."
  },
  {
    "id": "r308-105",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quel gestionnaire récupérer pour une réussite de Task ?",
    "options": [
      "setOnSucceeded",
      "setOnAction",
      "setOnMouseClicked",
      "setCellFactory"
    ],
    "correct": 0,
    "explanation": "onSucceeded indique l’état SUCCEEDED."
  },
  {
    "id": "r308-106",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quelle méthode récupérer pour lire le résultat d'une Task réussie ?",
    "options": [
      "getValue()",
      "getClickCount()",
      "getItem()",
      "getHeaderText()"
    ],
    "correct": 0,
    "explanation": "La valeur contient le résultat de call."
  },
  {
    "id": "r308-107",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quel appel permet de signaler la progression depuis call ?",
    "options": [
      "updateProgress(...)",
      "setScene(...)",
      "setText(...) d’un Label visible directement",
      "getStylesheets()"
    ],
    "correct": 0,
    "explanation": "updateProgress publie les mises à jour de progression."
  },
  {
    "id": "r308-108",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Comment programmer une mise à jour UI depuis un thread de fond ?",
    "options": [
      "Platform.runLater(...)",
      "Thread.sleep(...)",
      "Task.call directement",
      "new Scene sans synchronisation systématiquement"
    ],
    "correct": 0,
    "explanation": "runLater enfile le traitement sur le thread JavaFX."
  },
  {
    "id": "r308-109",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Quelle méthode permet de vérifier une demande d'annulation dans call ?",
    "options": [
      "isCancelled()",
      "isSelected()",
      "getSource()",
      "isVisible()"
    ],
    "correct": 0,
    "explanation": "L’annulation est coopérative."
  },
  {
    "id": "r308-110",
    "chapter": "JavaFX Application Thread, Task et ExecutorService",
    "question": "Peut-on réexécuter la même Task terminée comme une tâche neuve ?",
    "options": [
      "Non",
      "Oui toujours",
      "Oui si le Stage est différent",
      "Oui uniquement après getValue()"
    ],
    "correct": 0,
    "explanation": "Une Task est à usage unique ; créer une nouvelle Task."
  },
  {
    "id": "r308-111",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Quelle formule convertit des Celsius c en Fahrenheit ?",
    "options": [
      "c*9.0/5+32",
      "(c-32)*5.0/9",
      "c+32 uniquement",
      "c*5.0/9+32"
    ],
    "correct": 0,
    "explanation": "La pente est 9/5 et le décalage 32."
  },
  {
    "id": "r308-112",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Quelle formule convertit des Fahrenheit f en Celsius ?",
    "options": [
      "(f-32)*5.0/9",
      "f*9.0/5+32",
      "f-32 uniquement",
      "f*5.0/9+32"
    ],
    "correct": 0,
    "explanation": "On inverse la transformation."
  },
  {
    "id": "r308-113",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Combien vaut 0 °C en Fahrenheit ?",
    "options": [
      "32 °F",
      "0 °F",
      "100 °F",
      "-32 °F"
    ],
    "correct": 0,
    "explanation": "0×9/5+32=32."
  },
  {
    "id": "r308-114",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Combien vaut 212 °F en Celsius ?",
    "options": [
      "100 °C",
      "212 °C",
      "32 °C",
      "180 °C"
    ],
    "correct": 0,
    "explanation": "(212−32)×5/9=100."
  },
  {
    "id": "r308-115",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Quelle exception traiter pour Double.parseDouble(\"\") ?",
    "options": [
      "NumberFormatException",
      "IOException",
      "SQLException",
      "InterruptedException"
    ],
    "correct": 0,
    "explanation": "Une chaîne vide ne représente pas un nombre."
  },
  {
    "id": "r308-116",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Pourquoi utiliser une seule méthode convertir pour deux boutons ?",
    "options": [
      "La source indique la direction de conversion",
      "Les deux calculs sont identiques",
      "JavaFX interdit deux handlers",
      "Le FXML ne permet qu'un seul onAction"
    ],
    "correct": 0,
    "explanation": "getSource permet de distinguer leur action."
  },
  {
    "id": "r308-117",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Dans le TD films, où placer titre et avis d’un film ?",
    "options": [
      "Dans un objet Film",
      "Dans un Stage distinct par caractère",
      "Dans un champ static unique partagé",
      "Uniquement dans une CSS"
    ],
    "correct": 0,
    "explanation": "Le modèle conserve les données."
  },
  {
    "id": "r308-118",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Où installer un handler qui utilise un champ ListView injecté ?",
    "options": [
      "Dans initialize après injection",
      "Avant FXMLLoader.load",
      "Dans le constructeur avant injection",
      "Dans la CSS"
    ],
    "correct": 0,
    "explanation": "initialize dispose des composants construits."
  },
  {
    "id": "r308-119",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Quel test précède l'affichage de l’avis depuis une sélection ?",
    "options": [
      "Vérifier que le Film sélectionné n’est pas null",
      "Vérifier que la ListView est toujours vide",
      "Supprimer tous les films",
      "Tester seulement la largeur"
    ],
    "correct": 0,
    "explanation": "Sans sélection, aucun Film n’est disponible."
  },
  {
    "id": "r308-120",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Comment déterminer un indicateur d’avis positif selon le TD ?",
    "options": [
      "avis.startsWith(\"+\")",
      "avis == \"+\" toujours",
      "avis.length()==0",
      "titre.startsWith(\"-\")"
    ],
    "correct": 0,
    "explanation": "Le signe initial de l’avis détermine le rendu."
  },
  {
    "id": "r308-121",
    "chapter": "TD de synthèse : convertisseur et gestionnaire de films",
    "question": "Quel comportement est une bonne validation lors de l’ajout d’un film ?",
    "options": [
      "Refuser un titre vide ou composé d’espaces",
      "Ajouter systématiquement un film vide",
      "Écraser tous les films précédents",
      "Ignorer le champ de titre"
    ],
    "correct": 0,
    "explanation": "La validation protège la cohérence du modèle."
  }
];
