window.QUESTIONS = [
  {
    "id": "r319-001",
    "chapter": "Hyperviseur et CPU",
    "question": "Quel est le rôle principal d’un hyperviseur ?",
    "options": [
      "Présenter du matériel virtuel aux OS invités",
      "Compiler les programmes invités",
      "Remplacer le réseau par un disque",
      "Gérer seulement les fichiers utilisateur"
    ],
    "correct": 0,
    "explanation": "Il fait correspondre efficacement ressources virtuelles et physiques."
  },
  {
    "id": "r319-002",
    "chapter": "Hyperviseur et CPU",
    "question": "Que désigne un OS invité ?",
    "options": [
      "Le système d’exploitation exécuté dans la VM",
      "Le système qui héberge obligatoirement l’hyperviseur",
      "Le firmware d’une carte réseau",
      "Un processus utilisateur de l’hôte"
    ],
    "correct": 0,
    "explanation": "L’invité utilise une machine virtuelle."
  },
  {
    "id": "r319-003",
    "chapter": "Hyperviseur et CPU",
    "question": "Quel objectif vise la virtualisation complète ?",
    "options": [
      "Exécuter l’OS invité sans le modifier",
      "Rendre le noyau invité identique au noyau hôte",
      "Supprimer le système invité",
      "Exécuter chaque instruction à distance"
    ],
    "correct": 0,
    "explanation": "L’environnement virtuel imite le matériel attendu par l’OS."
  },
  {
    "id": "r319-004",
    "chapter": "Hyperviseur et CPU",
    "question": "Que signifie ISA ?",
    "options": [
      "Instruction Set Architecture",
      "Integrated Storage Adapter",
      "Internal System Address",
      "Input Service Application"
    ],
    "correct": 0,
    "explanation": "L’ISA décrit les instructions et les registres de l’architecture."
  },
  {
    "id": "r319-005",
    "chapter": "Hyperviseur et CPU",
    "question": "Que partagent les processeurs x86 Intel et AMD ?",
    "options": [
      "Une ISA compatible",
      "Le même hyperviseur obligatoire",
      "Le même numéro de série",
      "Le même pilote réseau"
    ],
    "correct": 0,
    "explanation": "Ils implémentent la famille d’architectures x86."
  },
  {
    "id": "r319-006",
    "chapter": "Hyperviseur et CPU",
    "question": "Quel mode permet les opérations privilégiées ?",
    "options": [
      "Mode noyau",
      "Mode utilisateur",
      "Mode texte",
      "Mode réseau"
    ],
    "correct": 0,
    "explanation": "Le noyau réalise les opérations protégées sur les ressources."
  },
  {
    "id": "r319-007",
    "chapter": "Hyperviseur et CPU",
    "question": "Une application effectue une addition de deux nombres. Quel mode usuel ?",
    "options": [
      "Utilisateur",
      "Noyau obligatoirement",
      "Firmware",
      "Hyperviseur obligatoirement"
    ],
    "correct": 0,
    "explanation": "Les calculs ordinaires sont des opérations non privilégiées."
  },
  {
    "id": "r319-008",
    "chapter": "Hyperviseur et CPU",
    "question": "À quoi servent Intel VT et AMD-V ?",
    "options": [
      "Assister la virtualisation au niveau du processeur",
      "Augmenter automatiquement le disque",
      "Remplacer TCP/IP",
      "Chiffrer toute la mémoire"
    ],
    "correct": 0,
    "explanation": "Ces extensions facilitent la gestion des VM par l’hyperviseur."
  },
  {
    "id": "r319-009",
    "chapter": "Hyperviseur et CPU",
    "question": "Que signifie multiplexage temporel du processeur ?",
    "options": [
      "Partager le temps de calcul entre tâches",
      "Exécuter toutes les tâches au même instant sur un cœur",
      "Transformer le CPU en mémoire",
      "Réserver un cœur par processus"
    ],
    "correct": 0,
    "explanation": "Sur un cœur, les tâches alternent selon l’ordonnancement."
  },
  {
    "id": "r319-010",
    "chapter": "Hyperviseur et CPU",
    "question": "Pourquoi prévoir un timer distinct pour la VM et l’hyperviseur ?",
    "options": [
      "L’invité et l’hyperviseur doivent chacun pouvoir reprendre la main",
      "Le système invité ne sait pas lire l’heure",
      "Le timer physique ne peut jamais déclencher d’interruption",
      "Il faut synchroniser les disques"
    ],
    "correct": 0,
    "explanation": "L’OS invité ordonnance ses processus, l’hyperviseur ordonnance les VM."
  },
  {
    "id": "r319-011",
    "chapter": "Hyperviseur et CPU",
    "question": "Dans le support, VMXON sert à quoi ?",
    "options": [
      "Activer le fonctionnement VMX sur Intel",
      "Démarrer un serveur Docker",
      "Créer une partition de disque",
      "Créer une table de routage"
    ],
    "correct": 0,
    "explanation": "VMXON entre en mode d’opération VMX."
  },
  {
    "id": "r319-012",
    "chapter": "Hyperviseur et CPU",
    "question": "Quelle instruction Intel permet de lancer une VM la première fois ?",
    "options": [
      "VMLAUNCH",
      "VMXOFF",
      "docker run",
      "MOV"
    ],
    "correct": 0,
    "explanation": "VMLAUNCH démarre l’exécution du contexte invité préparé."
  },
  {
    "id": "r319-013",
    "chapter": "Hyperviseur et CPU",
    "question": "Quelle instruction Intel permet de reprendre une VM déjà lancée ?",
    "options": [
      "VMRESUME",
      "VMXON",
      "RET",
      "HALT"
    ],
    "correct": 0,
    "explanation": "VMRESUME reprend une VM après une sortie."
  },
  {
    "id": "r319-014",
    "chapter": "Mémoire virtuelle",
    "question": "Pourquoi utiliser des pages virtuelles ?",
    "options": [
      "Donner aux processus leur propre espace d’adressage",
      "Donner à tous les processus le même fichier",
      "Éviter toute consommation de RAM",
      "Supprimer les permissions"
    ],
    "correct": 0,
    "explanation": "Chaque espace virtuel est traduit en pages physiques."
  },
  {
    "id": "r319-015",
    "chapter": "Mémoire virtuelle",
    "question": "Que contient une table de pages ?",
    "options": [
      "Des informations de correspondance d’adresses et de droits",
      "Les commandes Docker récentes",
      "Les ports TCP ouverts",
      "Les instructions de tous les programmes"
    ],
    "correct": 0,
    "explanation": "Les tables décrivent les mappings entre espaces mémoire."
  },
  {
    "id": "r319-016",
    "chapter": "Mémoire virtuelle",
    "question": "Où sont stockées les tables de pages ?",
    "options": [
      "En mémoire RAM",
      "Uniquement dans le registre d’heure",
      "Dans le câble réseau",
      "Exclusivement dans les ports I/O"
    ],
    "correct": 0,
    "explanation": "Les tables de correspondance résident en mémoire."
  },
  {
    "id": "r319-017",
    "chapter": "Mémoire virtuelle",
    "question": "Que signifie TLB ?",
    "options": [
      "Translation Lookaside Buffer",
      "Timer Logic Bus",
      "Temporary Local Backup",
      "Transport Link Bridge"
    ],
    "correct": 0,
    "explanation": "Le TLB met en cache des traductions d’adresses."
  },
  {
    "id": "r319-018",
    "chapter": "Mémoire virtuelle",
    "question": "Pourquoi le TLB accélère-t-il l’accès mémoire ?",
    "options": [
      "Il évite de relire systématiquement les tables de pages",
      "Il augmente la capacité du disque",
      "Il copie toutes les images Docker",
      "Il supprime les accès mémoire"
    ],
    "correct": 0,
    "explanation": "Il réduit le coût des traductions fréquemment utilisées."
  },
  {
    "id": "r319-019",
    "chapter": "Mémoire virtuelle",
    "question": "Combien de niveaux logiques de traduction mémoire en VM dans le cours ?",
    "options": [
      "Deux",
      "Zéro",
      "Un seul",
      "Quatre obligatoirement"
    ],
    "correct": 0,
    "explanation": "On traduit virtuel invité vers physique invité puis vers physique machine."
  },
  {
    "id": "r319-020",
    "chapter": "Mémoire virtuelle",
    "question": "Première traduction d’une adresse virtuelle d’un programme invité ?",
    "options": [
      "Vers une adresse physique invitée",
      "Vers une adresse MAC",
      "Vers un port hôte",
      "Vers un UID"
    ],
    "correct": 0,
    "explanation": "La table de pages de l’OS invité fournit cette traduction."
  },
  {
    "id": "r319-021",
    "chapter": "Mémoire virtuelle",
    "question": "Deuxième traduction en virtualisation ?",
    "options": [
      "Physique invité vers physique machine",
      "Virtuel invité vers UID",
      "IP privée vers IP publique",
      "Disque vers CPU"
    ],
    "correct": 0,
    "explanation": "L’hyperviseur et la MMU réalisent la traduction de second niveau."
  },
  {
    "id": "r319-022",
    "chapter": "Mémoire virtuelle",
    "question": "Que signifie EPT chez Intel ?",
    "options": [
      "Extended Page Tables",
      "External Process Timer",
      "Ethernet Port Translation",
      "Extended Physical Thread"
    ],
    "correct": 0,
    "explanation": "EPT assiste matériellement la traduction mémoire de second niveau."
  },
  {
    "id": "r319-023",
    "chapter": "Mémoire virtuelle",
    "question": "Que signifie SLAT ?",
    "options": [
      "Second-Level Address Translation",
      "System Local Access Timer",
      "Shared Linux Address Table",
      "Secure Layer Application Transport"
    ],
    "correct": 0,
    "explanation": "Il s’agit de la traduction d’adresses de second niveau."
  },
  {
    "id": "r319-024",
    "chapter": "Mémoire virtuelle",
    "question": "Pourquoi deux VM peuvent-elles utiliser la même adresse physique invitée ?",
    "options": [
      "La traduction de l’hyperviseur peut les faire correspondre à des pages machine différentes",
      "Toutes les VM partagent obligatoirement la même RAM",
      "Les adresses invitées ne sont jamais traduites",
      "Le TLB ignore les espaces d’adresses"
    ],
    "correct": 0,
    "explanation": "L’adresse vue par une VM n’est pas nécessairement l’adresse machine."
  },
  {
    "id": "r319-025",
    "chapter": "Mémoire virtuelle",
    "question": "Une VM prétend avoir toute la RAM physique. Quel composant contrôle sa véritable correspondance ?",
    "options": [
      "L’hyperviseur",
      "Le gestionnaire de mots de passe",
      "Le serveur DNS",
      "L’application invitée seule"
    ],
    "correct": 0,
    "explanation": "L’hyperviseur contrôle l’affectation des pages machine."
  },
  {
    "id": "r319-026",
    "chapter": "Mémoire virtuelle",
    "question": "Que se passe-t-il si une traduction n’est pas dans le TLB ?",
    "options": [
      "Les tables de pages peuvent être consultées",
      "Le disque est formaté",
      "Le réseau s’arrête",
      "La VM est toujours détruite"
    ],
    "correct": 0,
    "explanation": "Un défaut de cache nécessite une recherche de traduction."
  },
  {
    "id": "r319-027",
    "chapter": "Entrées-sorties",
    "question": "Pourquoi les entrées-sorties sont-elles difficiles à virtualiser ?",
    "options": [
      "Il existe de nombreux périphériques et interfaces",
      "Le CPU ne sait pas exécuter de programme",
      "La RAM est toujours inexistante",
      "Tous les périphériques ont le même pilote"
    ],
    "correct": 0,
    "explanation": "La diversité matérielle rend l’émulation et le partage complexes."
  },
  {
    "id": "r319-028",
    "chapter": "Entrées-sorties",
    "question": "Que signifie offload dans l’exemple réseau ?",
    "options": [
      "Déléguer un calcul à la carte réseau",
      "Copier le noyau sur un disque externe",
      "Éteindre le réseau après chaque paquet",
      "Désactiver les pilotes"
    ],
    "correct": 0,
    "explanation": "La carte peut réaliser le calcul de checksum à la place du CPU."
  },
  {
    "id": "r319-029",
    "chapter": "Entrées-sorties",
    "question": "Que permet le DMA ?",
    "options": [
      "Transférer des données entre périphérique et mémoire avec peu d’intervention CPU",
      "Allouer un PID à chaque paquet",
      "Afficher les logs du conteneur",
      "Convertir un fichier en image Docker"
    ],
    "correct": 0,
    "explanation": "Le contrôleur effectue directement des transferts mémoire autorisés."
  },
  {
    "id": "r319-030",
    "chapter": "Entrées-sorties",
    "question": "Quel exemple illustre un périphérique partitionné ?",
    "options": [
      "Disque",
      "Clavier exclusivement dédié",
      "Imprimante spoolée",
      "Switch virtuel"
    ],
    "correct": 0,
    "explanation": "Un disque peut être divisé en espaces logiques affectés séparément."
  },
  {
    "id": "r319-031",
    "chapter": "Entrées-sorties",
    "question": "Quel périphérique est typiquement partagé ?",
    "options": [
      "Carte réseau",
      "Clavier dédié à une seule VM",
      "Registre privé d’un processus",
      "Fichier de configuration immuable"
    ],
    "correct": 0,
    "explanation": "Une carte réseau peut servir plusieurs VM."
  },
  {
    "id": "r319-032",
    "chapter": "Entrées-sorties",
    "question": "Quel exemple correspond au spool ?",
    "options": [
      "Imprimante avec file de travaux",
      "Processeur avec registre",
      "Mémoire avec TLB",
      "Carte réseau avec adresse MAC"
    ],
    "correct": 0,
    "explanation": "Le spool regroupe des tâches complètes en attente."
  },
  {
    "id": "r319-033",
    "chapter": "Entrées-sorties",
    "question": "Quel exemple désigne un périphérique purement virtuel ?",
    "options": [
      "Switch virtuel",
      "Écran physique",
      "Disque SATA réel",
      "Clavier USB physique"
    ],
    "correct": 0,
    "explanation": "Il peut relier des VM sans correspondre à un commutateur matériel dédié."
  },
  {
    "id": "r319-034",
    "chapter": "Entrées-sorties",
    "question": "À quel niveau le support décrit-il une interception E/S fréquemment utilisée ?",
    "options": [
      "Pilotes",
      "Clavier uniquement",
      "DNS exclusivement",
      "Le shell toujours"
    ],
    "correct": 0,
    "explanation": "Les pilotes spécialement adaptés établissent un dialogue avec l’hyperviseur."
  },
  {
    "id": "r319-035",
    "chapter": "Entrées-sorties",
    "question": "Dans Xen, où se situe le front-end du pilote ?",
    "options": [
      "Dans la VM invitée",
      "Dans le câble réseau",
      "Dans le disque physique uniquement",
      "Dans Dom0 uniquement"
    ],
    "correct": 0,
    "explanation": "Le front-end expose le périphérique virtuel à l’invité."
  },
  {
    "id": "r319-036",
    "chapter": "Entrées-sorties",
    "question": "Dans Xen, où se situe le back-end ?",
    "options": [
      "Dans Dom0",
      "Dans le processus utilisateur invité",
      "Dans le TLB",
      "Dans un namespace UTS"
    ],
    "correct": 0,
    "explanation": "Dom0 peut communiquer avec les périphériques réels."
  },
  {
    "id": "r319-037",
    "chapter": "Entrées-sorties",
    "question": "Pourquoi isoler Dom0 de l’hyperviseur Xen ?",
    "options": [
      "Réduire l’exposition de l’hyperviseur aux défauts des pilotes",
      "Empêcher toutes les VM de communiquer",
      "Éviter d’utiliser la RAM",
      "Remplacer les instructions du CPU"
    ],
    "correct": 0,
    "explanation": "La séparation limite l’impact des bugs des drivers."
  },
  {
    "id": "r319-038",
    "chapter": "Entrées-sorties",
    "question": "Que permet l’IOMMU ?",
    "options": [
      "Traduire et contrôler les adresses utilisées par les périphériques lors du DMA",
      "Traduire les noms DNS",
      "Créer des couches d’images",
      "Réguler uniquement la fréquence CPU"
    ],
    "correct": 0,
    "explanation": "L’IOMMU vérifie les accès mémoire des périphériques."
  },
  {
    "id": "r319-039",
    "chapter": "Entrées-sorties",
    "question": "À quoi sert Intel VT-d ?",
    "options": [
      "Assister la virtualisation des entrées-sorties dirigées",
      "Créer un réseau de conteneurs",
      "Modifier le hostname invité",
      "Mettre les logs en cache"
    ],
    "correct": 0,
    "explanation": "VT-d permet notamment l’isolation et la traduction des accès DMA."
  },
  {
    "id": "r319-040",
    "chapter": "VM et conteneurs",
    "question": "Quel composant est partagé entre des conteneurs Linux sur le même hôte ?",
    "options": [
      "Le noyau hôte",
      "Tous les fichiers modifiables obligatoirement",
      "Le PID 1 de chaque application",
      "Les tables de routage nécessairement"
    ],
    "correct": 0,
    "explanation": "Les conteneurs sont des processus isolés utilisant le noyau hôte."
  },
  {
    "id": "r319-041",
    "chapter": "VM et conteneurs",
    "question": "Quelle architecture embarque généralement un OS complet par environnement ?",
    "options": [
      "Machine virtuelle",
      "Conteneur Docker Linux natif",
      "Namespace NET",
      "Cgroup CPU"
    ],
    "correct": 0,
    "explanation": "Une VM exécute son propre noyau et OS invité."
  },
  {
    "id": "r319-042",
    "chapter": "VM et conteneurs",
    "question": "Pourquoi les conteneurs sont-ils souvent plus légers que les VM ?",
    "options": [
      "Ils évitent de répliquer un noyau complet par instance",
      "Ils ne peuvent pas accéder au disque",
      "Ils n’exécutent aucun processus",
      "Ils ne disposent jamais de réseau"
    ],
    "correct": 0,
    "explanation": "Le partage du noyau réduit la duplication."
  },
  {
    "id": "r319-043",
    "chapter": "VM et conteneurs",
    "question": "Quel bénéficie généralement d’une isolation matérielle plus forte ?",
    "options": [
      "Une VM correctement configurée",
      "Un simple processus non isolé",
      "Un conteneur privilégié",
      "Un namespace UTS seul"
    ],
    "correct": 0,
    "explanation": "Une VM ajoute une frontière hyperviseur et noyau invité, sans garantir une sécurité absolue."
  },
  {
    "id": "r319-044",
    "chapter": "VM et conteneurs",
    "question": "Que garantit réellement la portabilité d’une image conteneur ?",
    "options": [
      "Un environnement applicatif reproductible sur des plates-formes compatibles",
      "Une exécution identique sur toute ISA sans adaptation",
      "L’absence de toute vulnérabilité",
      "L’indépendance complète du noyau"
    ],
    "correct": 0,
    "explanation": "La compatibilité de l’architecture et du noyau reste nécessaire."
  },
  {
    "id": "r319-045",
    "chapter": "VM et conteneurs",
    "question": "Quel problème les conteneurs peuvent-ils réduire ?",
    "options": [
      "Les conflits de dépendances entre applications",
      "Les pannes physiques du serveur",
      "Les défauts de toute application",
      "La nécessité de stocker des données"
    ],
    "correct": 0,
    "explanation": "Chaque image décrit son environnement logiciel."
  },
  {
    "id": "r319-046",
    "chapter": "VM et conteneurs",
    "question": "Un conteneur Linux peut-il faire tourner directement un noyau Windows indépendant ?",
    "options": [
      "Non, il utilise le noyau Linux hôte",
      "Oui, grâce au namespace PID",
      "Oui, grâce au cgroup RAM",
      "Oui, grâce au tag latest"
    ],
    "correct": 0,
    "explanation": "Un conteneur ne fournit pas son propre noyau."
  },
  {
    "id": "r319-047",
    "chapter": "VM et conteneurs",
    "question": "Que représente Docker ?",
    "options": [
      "Un moteur et des outils de gestion des conteneurs",
      "Un nouveau processeur",
      "Un format de partition disque uniquement",
      "Un hyperviseur de type 1 exclusivement"
    ],
    "correct": 0,
    "explanation": "Docker construit, distribue et exécute des images et conteneurs."
  },
  {
    "id": "r319-048",
    "chapter": "VM et conteneurs",
    "question": "Sur Linux, quels mécanismes sont la base des conteneurs décrits ?",
    "options": [
      "Namespaces et cgroups",
      "DNS et HTTP seuls",
      "TLS et SSH seuls",
      "EPT et VMX seuls"
    ],
    "correct": 0,
    "explanation": "Les namespaces isolent les vues, les cgroups contrôlent les ressources."
  },
  {
    "id": "r319-049",
    "chapter": "VM et conteneurs",
    "question": "Pourquoi l’évaluation de la sécurité des conteneurs doit-elle tenir compte du noyau ?",
    "options": [
      "Une faille du noyau partagé peut toucher plusieurs conteneurs",
      "Chaque conteneur a nécessairement un BIOS distinct",
      "Les images ne peuvent jamais être vulnérables",
      "Les namespaces remplacent entièrement les permissions"
    ],
    "correct": 0,
    "explanation": "Le noyau partagé est une composante commune critique."
  },
  {
    "id": "r319-050",
    "chapter": "VM et conteneurs",
    "question": "Quelle solution choisir si deux OS nécessitent des noyaux totalement différents ?",
    "options": [
      "Des VM adaptées",
      "Deux cgroups uniquement",
      "Deux namespaces UTS",
      "Deux tags d’images"
    ],
    "correct": 0,
    "explanation": "Une VM peut fournir un environnement noyau distinct."
  },
  {
    "id": "r319-051",
    "chapter": "VM et conteneurs",
    "question": "Qu’est-ce qu’un conteneur Linux au sens du cours ?",
    "options": [
      "Un ou plusieurs processus isolés par des mécanismes noyau",
      "Une copie d’un serveur physique intégral",
      "Un paquet réseau chiffré",
      "Un fichier ZIP non exécutable"
    ],
    "correct": 0,
    "explanation": "L’isolation et la gestion des ressources encadrent des processus ordinaires."
  },
  {
    "id": "r319-052",
    "chapter": "Namespaces",
    "question": "Quel est le rôle principal des namespaces ?",
    "options": [
      "Déterminer les ressources système visibles par les processus",
      "Limiter directement la quantité de CPU",
      "Créer les images Docker",
      "Augmenter la fréquence CPU"
    ],
    "correct": 0,
    "explanation": "Ils donnent des vues isolées de certains éléments du système."
  },
  {
    "id": "r319-053",
    "chapter": "Namespaces",
    "question": "Quel namespace isole la visibilité des processus ?",
    "options": [
      "PID",
      "NET",
      "UTS",
      "IPC"
    ],
    "correct": 0,
    "explanation": "PID fournit un espace de numérotation des processus."
  },
  {
    "id": "r319-054",
    "chapter": "Namespaces",
    "question": "Quel namespace isole la pile réseau ?",
    "options": [
      "NET",
      "MNT",
      "USER",
      "PID"
    ],
    "correct": 0,
    "explanation": "NET isole interfaces, routes, sockets et règles réseau."
  },
  {
    "id": "r319-055",
    "chapter": "Namespaces",
    "question": "Quel namespace contrôle la vue des points de montage ?",
    "options": [
      "MNT",
      "IPC",
      "UTS",
      "PID"
    ],
    "correct": 0,
    "explanation": "MNT isole la hiérarchie des montages."
  },
  {
    "id": "r319-056",
    "chapter": "Namespaces",
    "question": "Quel namespace isole le nom d’hôte ?",
    "options": [
      "UTS",
      "NET",
      "USER",
      "IPC"
    ],
    "correct": 0,
    "explanation": "UTS isole notamment le hostname."
  },
  {
    "id": "r319-057",
    "chapter": "Namespaces",
    "question": "Quel namespace isole sémaphores, files de messages et mémoire partagée System V ?",
    "options": [
      "IPC",
      "USER",
      "MNT",
      "PID"
    ],
    "correct": 0,
    "explanation": "IPC fournit des ressources de communication interprocessus distinctes."
  },
  {
    "id": "r319-058",
    "chapter": "Namespaces",
    "question": "Quel namespace remappe les UID et GID ?",
    "options": [
      "USER",
      "UTS",
      "NET",
      "IPC"
    ],
    "correct": 0,
    "explanation": "USER peut faire correspondre les identités internes à des identités hôte."
  },
  {
    "id": "r319-059",
    "chapter": "Namespaces",
    "question": "Deux conteneurs peuvent-ils chacun posséder un PID 1 ?",
    "options": [
      "Oui, dans des namespaces PID distincts",
      "Non, le PID 1 est globalement unique dans toutes les vues",
      "Oui, uniquement si les deux conteneurs sont arrêtés",
      "Non, sauf s’ils partagent le même namespace"
    ],
    "correct": 0,
    "explanation": "Chaque espace de numérotation peut avoir son propre PID 1."
  },
  {
    "id": "r319-060",
    "chapter": "Namespaces",
    "question": "Le processus d’un conteneur est-il visible dans le namespace PID parent ?",
    "options": [
      "Oui, avec un PID potentiellement différent",
      "Non, jamais",
      "Oui, uniquement via l’hyperviseur",
      "Non, sauf si Docker est désinstallé"
    ],
    "correct": 0,
    "explanation": "Le parent voit les processus des espaces PID descendants."
  },
  {
    "id": "r319-061",
    "chapter": "Namespaces",
    "question": "Quel événement termine les autres processus d’un espace PID Linux ?",
    "options": [
      "La fin de son processus init PID 1",
      "Un changement de hostname",
      "Le montage d’un volume",
      "Le téléchargement d’une image"
    ],
    "correct": 0,
    "explanation": "Le noyau termine les processus restants quand l’init du namespace disparaît."
  },
  {
    "id": "r319-062",
    "chapter": "Namespaces",
    "question": "Où observer les namespaces d’un processus Linux ?",
    "options": [
      "/proc/PID/ns",
      "/etc/hosts uniquement",
      "/var/log/docker exclusivement",
      "/usr/bin/PID"
    ],
    "correct": 0,
    "explanation": "Les entrées symboliques de procfs exposent les namespaces."
  },
  {
    "id": "r319-063",
    "chapter": "Namespaces",
    "question": "Quel appel système peut créer un namespace pour le processus appelant ?",
    "options": [
      "unshare()",
      "printf()",
      "gettimeofday()",
      "malloc()"
    ],
    "correct": 0,
    "explanation": "unshare permet de dissocier des parties du contexte d’exécution."
  },
  {
    "id": "r319-064",
    "chapter": "Namespaces",
    "question": "Un processus hors Docker possède-t-il des namespaces ?",
    "options": [
      "Oui, Linux lui associe des namespaces par défaut",
      "Non, Docker installe tous les namespaces",
      "Uniquement avec une VM",
      "Seulement avec une carte réseau dédiée"
    ],
    "correct": 0,
    "explanation": "Les namespaces sont natifs du noyau."
  },
  {
    "id": "r319-065",
    "chapter": "Cgroups",
    "question": "À quoi servent les cgroups ?",
    "options": [
      "À contrôler et mesurer les ressources consommées",
      "À isoler le hostname",
      "À numéroter les PIDs",
      "À configurer les images Docker uniquement"
    ],
    "correct": 0,
    "explanation": "Ils regroupent les processus pour gérer leur consommation."
  },
  {
    "id": "r319-066",
    "chapter": "Cgroups",
    "question": "Quelle ressource peut être limitée par un cgroup ?",
    "options": [
      "Mémoire RAM",
      "Nom du conteneur",
      "Adresse du dépôt GitHub",
      "ISA du processeur"
    ],
    "correct": 0,
    "explanation": "Les contrôleurs mémoire peuvent imposer des limites."
  },
  {
    "id": "r319-067",
    "chapter": "Cgroups",
    "question": "Quel mécanisme permet le mieux de limiter le CPU d’un ensemble de processus ?",
    "options": [
      "Un cgroup CPU",
      "Le namespace UTS",
      "Le tag latest",
      "Le TLB"
    ],
    "correct": 0,
    "explanation": "Les cgroups gèrent la répartition des ressources CPU."
  },
  {
    "id": "r319-068",
    "chapter": "Cgroups",
    "question": "Quelle différence fondamentale entre namespace et cgroup ?",
    "options": [
      "Visibilité des ressources contre consommation des ressources",
      "Deux noms de la même API Docker",
      "Réseau contre stockage exclusivement",
      "Mode utilisateur contre mode noyau"
    ],
    "correct": 0,
    "explanation": "Ce sont des mécanismes complémentaires."
  },
  {
    "id": "r319-069",
    "chapter": "Cgroups",
    "question": "Sous quel chemin les cgroups sont-ils généralement exposés ?",
    "options": [
      "/sys/fs/cgroup",
      "/proc/PID/ns",
      "/etc/hostname",
      "/dev/tty"
    ],
    "correct": 0,
    "explanation": "Le pseudo-système de fichiers cgroupfs expose les groupes et paramètres."
  },
  {
    "id": "r319-070",
    "chapter": "Cgroups",
    "question": "Dans quel type de structure sont organisés les cgroups ?",
    "options": [
      "Hiérarchie de groupes",
      "Une liste d’adresses IP publiques",
      "Une table de traduction mémoire",
      "Un historique d’images uniquement"
    ],
    "correct": 0,
    "explanation": "Les groupes sont organisés en arbre."
  },
  {
    "id": "r319-071",
    "chapter": "Cgroups",
    "question": "Que devient en règle générale le rattachement cgroup d’un nouveau processus ?",
    "options": [
      "Il hérite de celui de son parent",
      "Il rejoint toujours la racine",
      "Il crée toujours un nouveau cgroup",
      "Il devient un conteneur indépendant"
    ],
    "correct": 0,
    "explanation": "Les enfants héritent du groupe du parent sauf reconfiguration."
  },
  {
    "id": "r319-072",
    "chapter": "Cgroups",
    "question": "Une application voit les processus hôte et consomme trop de mémoire. Quel couple traite ces deux problèmes ?",
    "options": [
      "Namespace PID et cgroup mémoire",
      "Namespace UTS et tag",
      "Namespace NET et TLB",
      "Docker logs et Docker images"
    ],
    "correct": 0,
    "explanation": "PID restreint la vue; le cgroup mémoire contrôle la consommation."
  },
  {
    "id": "r319-073",
    "chapter": "Cgroups",
    "question": "Un namespace NET seul suffit-il à imposer une limite mémoire ?",
    "options": [
      "Non",
      "Oui, par définition",
      "Uniquement via hostname",
      "Oui, si l’image est officielle"
    ],
    "correct": 0,
    "explanation": "La mémoire est contrôlée par le contrôleur cgroup approprié."
  },
  {
    "id": "r319-074",
    "chapter": "Cgroups",
    "question": "Quel mécanisme sert avant tout à éviter qu’un conteneur monopolise le CPU ?",
    "options": [
      "Cgroups",
      "Namespace PID seul",
      "Un Dockerfile CMD",
      "Un port publié"
    ],
    "correct": 0,
    "explanation": "Les quotas ou poids CPU gèrent la concurrence pour le calcul."
  },
  {
    "id": "r319-075",
    "chapter": "Cgroups",
    "question": "Dans le modèle Linux historique du cours, comment affecte-t-on un processus à un cgroup ?",
    "options": [
      "En écrivant son PID dans le fichier de rattachement approprié",
      "En changeant son hostname",
      "En renommant son image",
      "En lançant docker logs"
    ],
    "correct": 0,
    "explanation": "Le pseudo-système de fichiers expose les contrôles de rattachement."
  },
  {
    "id": "r319-076",
    "chapter": "Cgroups",
    "question": "Imposer une limite RAM rend-il automatiquement invisible le namespace réseau de l’hôte ?",
    "options": [
      "Non, il faut une isolation réseau distincte",
      "Oui, c’est implicite",
      "Oui, si le cgroup est nommé RAM",
      "Oui, à condition d’avoir un volume"
    ],
    "correct": 0,
    "explanation": "Les limites de ressources ne remplacent pas les namespaces."
  },
  {
    "id": "r319-077",
    "chapter": "Docker : cycle de vie",
    "question": "Quelle commande crée et lance un conteneur à partir d’une image ?",
    "options": [
      "docker run",
      "docker start",
      "docker top",
      "docker logs"
    ],
    "correct": 0,
    "explanation": "run crée un nouveau conteneur et lance son processus."
  },
  {
    "id": "r319-078",
    "chapter": "Docker : cycle de vie",
    "question": "Que fait docker run debian /bin/echo Salut ?",
    "options": [
      "Lance un conteneur Debian exécutant echo puis s’arrête",
      "Installe Debian sur le disque hôte",
      "Ouvre un terminal permanent",
      "Modifie l’image Debian officielle"
    ],
    "correct": 0,
    "explanation": "Le processus echo affiche Salut et se termine."
  },
  {
    "id": "r319-079",
    "chapter": "Docker : cycle de vie",
    "question": "Que combinent les options -it ?",
    "options": [
      "Entrée interactive et pseudo-terminal",
      "Image et tag",
      "IP et transport",
      "Installation et temporisation"
    ],
    "correct": 0,
    "explanation": "Les options -i et -t facilitent un shell interactif."
  },
  {
    "id": "r319-080",
    "chapter": "Docker : cycle de vie",
    "question": "Quelle commande exécute un nouveau processus dans un conteneur actif ?",
    "options": [
      "docker exec",
      "docker attach",
      "docker pull",
      "docker tag"
    ],
    "correct": 0,
    "explanation": "exec démarre un processus supplémentaire dans le conteneur."
  },
  {
    "id": "r319-081",
    "chapter": "Docker : cycle de vie",
    "question": "Quelle commande rattache le terminal au processus principal existant ?",
    "options": [
      "docker attach",
      "docker exec",
      "docker build",
      "docker volume create"
    ],
    "correct": 0,
    "explanation": "attach connecte les flux standard du processus principal."
  },
  {
    "id": "r319-082",
    "chapter": "Docker : cycle de vie",
    "question": "Quelle combinaison de touches permet couramment de se détacher sans arrêter le conteneur ?",
    "options": [
      "Ctrl-P puis Ctrl-Q",
      "Ctrl-C puis Ctrl-D",
      "Alt-F4",
      "Ctrl-Z puis Entrée"
    ],
    "correct": 0,
    "explanation": "Le détachement conserve le processus principal actif."
  },
  {
    "id": "r319-083",
    "chapter": "Docker : cycle de vie",
    "question": "Quelle commande affiche les conteneurs en cours d’exécution ?",
    "options": [
      "docker ps",
      "docker image ls",
      "docker volume ls",
      "docker build"
    ],
    "correct": 0,
    "explanation": "ps liste les conteneurs actifs par défaut."
  },
  {
    "id": "r319-084",
    "chapter": "Docker : cycle de vie",
    "question": "Quelle commande inclut aussi les conteneurs arrêtés ?",
    "options": [
      "docker ps -a",
      "docker top -a",
      "docker run -a",
      "docker images -a"
    ],
    "correct": 0,
    "explanation": "L’option -a inclut tous les états de conteneurs."
  },
  {
    "id": "r319-085",
    "chapter": "Docker : cycle de vie",
    "question": "Quelle commande liste les processus d’un conteneur depuis l’hôte ?",
    "options": [
      "docker top",
      "docker logs",
      "docker pull",
      "docker tag"
    ],
    "correct": 0,
    "explanation": "top affiche les processus qui s’exécutent dans le conteneur."
  },
  {
    "id": "r319-086",
    "chapter": "Docker : cycle de vie",
    "question": "Quelle commande affiche la sortie capturée d’un conteneur ?",
    "options": [
      "docker logs",
      "docker image ls",
      "docker volume ls",
      "docker cp"
    ],
    "correct": 0,
    "explanation": "logs restitue les flux journalisés par le moteur."
  },
  {
    "id": "r319-087",
    "chapter": "Docker : cycle de vie",
    "question": "Quelle commande redémarre un conteneur arrêté sans en créer un nouveau ?",
    "options": [
      "docker start",
      "docker run",
      "docker pull",
      "docker build"
    ],
    "correct": 0,
    "explanation": "start réutilise le conteneur existant."
  },
  {
    "id": "r319-088",
    "chapter": "Docker : cycle de vie",
    "question": "Que se passe-t-il normalement lorsque le processus principal se termine ?",
    "options": [
      "Le conteneur s’arrête",
      "L’image est automatiquement supprimée",
      "Le conteneur crée une VM",
      "Le port hôte est toujours supprimé de la configuration"
    ],
    "correct": 0,
    "explanation": "Le cycle de vie du conteneur suit son processus principal."
  },
  {
    "id": "r319-089",
    "chapter": "Images et Dockerfile",
    "question": "Qu’est-ce qu’une image Docker ?",
    "options": [
      "Un ensemble de couches et une configuration servant de modèle",
      "Un conteneur toujours actif",
      "Un volume de logs exclusivement",
      "Une interface réseau"
    ],
    "correct": 0,
    "explanation": "L’image fournit les fichiers et métadonnées utilisés pour créer des conteneurs."
  },
  {
    "id": "r319-090",
    "chapter": "Images et Dockerfile",
    "question": "Pourquoi les images utilisent-elles des couches ?",
    "options": [
      "Pour partager des données et éviter certaines duplications",
      "Pour imposer un noyau unique à chaque image",
      "Pour augmenter le nombre de ports",
      "Pour rendre chaque processus privilégié"
    ],
    "correct": 0,
    "explanation": "Des images peuvent réutiliser des couches communes."
  },
  {
    "id": "r319-091",
    "chapter": "Images et Dockerfile",
    "question": "Que fait docker pull nginx ?",
    "options": [
      "Télécharge l’image nginx depuis un registre",
      "Lance immédiatement le serveur nginx",
      "Supprime nginx localement",
      "Crée un volume nginx"
    ],
    "correct": 0,
    "explanation": "pull récupère des couches et métadonnées."
  },
  {
    "id": "r319-092",
    "chapter": "Images et Dockerfile",
    "question": "Quelle commande liste les images locales ?",
    "options": [
      "docker image ls",
      "docker ps",
      "docker node ls",
      "docker network ls"
    ],
    "correct": 0,
    "explanation": "Elle affiche les images disponibles sur l’hôte."
  },
  {
    "id": "r319-093",
    "chapter": "Images et Dockerfile",
    "question": "Que représente un tag comme debian:8.6 ?",
    "options": [
      "Une référence nommée vers une image",
      "Un numéro de PID",
      "Une limite de mémoire",
      "Le port exposé par Debian"
    ],
    "correct": 0,
    "explanation": "Le tag identifie une variante ou version de l’image, sans être nécessairement immuable."
  },
  {
    "id": "r319-094",
    "chapter": "Images et Dockerfile",
    "question": "Quel tag est implicitement utilisé si aucun tag n’est précisé ?",
    "options": [
      "latest",
      "stable",
      "main",
      "default"
    ],
    "correct": 0,
    "explanation": "Docker utilise par défaut le tag latest; celui-ci ne garantit pas la version la plus récente."
  },
  {
    "id": "r319-095",
    "chapter": "Images et Dockerfile",
    "question": "Quelle instruction Dockerfile sélectionne l’image de base ?",
    "options": [
      "FROM",
      "RUN",
      "CMD",
      "EXPOSE"
    ],
    "correct": 0,
    "explanation": "FROM définit la base de la construction."
  },
  {
    "id": "r319-096",
    "chapter": "Images et Dockerfile",
    "question": "Quelle instruction Dockerfile exécute une commande pendant la construction ?",
    "options": [
      "RUN",
      "FROM",
      "CMD",
      "VOLUME"
    ],
    "correct": 0,
    "explanation": "RUN ajoute le résultat de la commande au processus de construction."
  },
  {
    "id": "r319-097",
    "chapter": "Images et Dockerfile",
    "question": "Quel est le rôle de CMD ?",
    "options": [
      "Définir la commande ou les arguments par défaut au lancement",
      "Télécharger toujours l’image de base",
      "Créer une machine virtuelle",
      "Limiter le CPU"
    ],
    "correct": 0,
    "explanation": "CMD indique la commande par défaut, éventuellement remplacée au lancement."
  },
  {
    "id": "r319-098",
    "chapter": "Images et Dockerfile",
    "question": "Que fait docker build -t monimage:1 . ?",
    "options": [
      "Construit et nomme l’image depuis le contexte courant",
      "Démarre un conteneur éphémère",
      "Publie le port 1",
      "Crée un service Swarm"
    ],
    "correct": 0,
    "explanation": "Le point désigne le contexte et -t le nom et le tag."
  },
  {
    "id": "r319-099",
    "chapter": "Images et Dockerfile",
    "question": "Pourquoi regrouper apt-get update et installation dans une même instruction RUN ?",
    "options": [
      "Éviter de réutiliser une liste de paquets périmée mise en cache",
      "Donner accès au noyau hôte",
      "Créer un réseau overlay",
      "Arrêter le processus principal"
    ],
    "correct": 0,
    "explanation": "Cela rend la construction plus cohérente au regard du cache."
  },
  {
    "id": "r319-100",
    "chapter": "Images et Dockerfile",
    "question": "Quelle commande ajoute une référence nommée à une image existante ?",
    "options": [
      "docker tag",
      "docker pull",
      "docker start",
      "docker top"
    ],
    "correct": 0,
    "explanation": "tag crée une nouvelle référence sans reconstruire les couches."
  },
  {
    "id": "r319-101",
    "chapter": "Réseaux et volumes",
    "question": "Que signifie docker run -d -p 8080:80 nginx ?",
    "options": [
      "Serveur en arrière-plan avec port hôte 8080 redirigé vers le port 80 du conteneur",
      "Port hôte 80 redirigé vers 8080",
      "Port interne 8080 uniquement",
      "Exécution interactive sans réseau"
    ],
    "correct": 0,
    "explanation": "Le format de publication est port-hôte:port-conteneur."
  },
  {
    "id": "r319-102",
    "chapter": "Réseaux et volumes",
    "question": "À quoi correspond l’option -d ?",
    "options": [
      "Mode détaché",
      "Suppression de l’image",
      "Attribution d’un PID",
      "Mode debug obligatoire"
    ],
    "correct": 0,
    "explanation": "Le conteneur tourne en arrière-plan."
  },
  {
    "id": "r319-103",
    "chapter": "Réseaux et volumes",
    "question": "La publication -p 8080:80 associe quel port au navigateur sur l’hôte ?",
    "options": [
      "8080",
      "80",
      "2377",
      "3306"
    ],
    "correct": 0,
    "explanation": "Le port à gauche est celui de l’hôte."
  },
  {
    "id": "r319-104",
    "chapter": "Réseaux et volumes",
    "question": "Sans publication explicite, un port d’un conteneur est-il automatiquement exposé à l’extérieur de l’hôte ?",
    "options": [
      "Non",
      "Oui, tous les ports le sont",
      "Seulement le port 80 automatiquement",
      "Oui, dès qu’un volume existe"
    ],
    "correct": 0,
    "explanation": "La publication rend explicitement le service accessible via l’hôte."
  },
  {
    "id": "r319-105",
    "chapter": "Réseaux et volumes",
    "question": "Quel mécanisme rend accessibles des données d’un répertoire hôte dans un conteneur ?",
    "options": [
      "Montage bind",
      "Namespace UTS",
      "docker tag",
      "VMXON"
    ],
    "correct": 0,
    "explanation": "Un bind mount relie un chemin hôte à un chemin conteneur."
  },
  {
    "id": "r319-106",
    "chapter": "Réseaux et volumes",
    "question": "Dans -v /data:/app/data, quel chemin est vu à l’intérieur ?",
    "options": [
      "/app/data",
      "/data",
      "/sys/fs/cgroup",
      "/proc/PID/ns"
    ],
    "correct": 0,
    "explanation": "À droite se trouve la destination dans le conteneur."
  },
  {
    "id": "r319-107",
    "chapter": "Réseaux et volumes",
    "question": "Quelle commande crée un volume nommé logs ?",
    "options": [
      "docker volume create logs",
      "docker image create logs",
      "docker logs create",
      "docker net logs"
    ],
    "correct": 0,
    "explanation": "Le volume nommé est géré par Docker."
  },
  {
    "id": "r319-108",
    "chapter": "Réseaux et volumes",
    "question": "Quelle commande monte le volume nommé logs dans /var/log/nginx ?",
    "options": [
      "docker run -v logs:/var/log/nginx nginx",
      "docker run -p logs:/var/log/nginx nginx",
      "docker logs -v nginx",
      "docker tag logs nginx"
    ],
    "correct": 0,
    "explanation": "L’option -v associe la source nommée à un chemin du conteneur."
  },
  {
    "id": "r319-109",
    "chapter": "Réseaux et volumes",
    "question": "Quel intérêt majeur des volumes ?",
    "options": [
      "Conserver des données indépendamment du cycle de vie du conteneur",
      "Dédier un CPU physique",
      "Exposer tous les ports",
      "Supprimer le besoin de fichiers"
    ],
    "correct": 0,
    "explanation": "Un volume peut survivre à la suppression du conteneur."
  },
  {
    "id": "r319-110",
    "chapter": "Réseaux et volumes",
    "question": "Quelle commande liste les volumes Docker ?",
    "options": [
      "docker volume ls",
      "docker ps -a",
      "docker top",
      "docker image ls"
    ],
    "correct": 0,
    "explanation": "Le sous-ensemble volume gère les espaces de stockage."
  },
  {
    "id": "r319-111",
    "chapter": "Réseaux et volumes",
    "question": "Que demande -P en comparaison à -p ?",
    "options": [
      "Publier les ports déclarés exposés sur des ports hôte attribués automatiquement",
      "Interdire les ports",
      "Attribuer un PID spécifique",
      "Montage automatique des volumes"
    ],
    "correct": 0,
    "explanation": "L’option -P publie automatiquement les ports exposés."
  },
  {
    "id": "r319-112",
    "chapter": "Réseaux et volumes",
    "question": "Quel choix convient le mieux pour garder les données d’une base après remplacement du conteneur ?",
    "options": [
      "Un volume persistant",
      "Un tag latest",
      "Un namespace UTS",
      "Un TLB plus grand"
    ],
    "correct": 0,
    "explanation": "Le volume dissocie les données du conteneur remplaçable."
  },
  {
    "id": "r319-113",
    "chapter": "Swarm",
    "question": "Quel problème résout Docker Swarm ?",
    "options": [
      "Orchestrer des conteneurs sur plusieurs hôtes",
      "Compiler une image sans Dockerfile",
      "Virtualiser la RAM d’une VM",
      "Partager le hostname entre deux processus"
    ],
    "correct": 0,
    "explanation": "Swarm permet de gérer un cluster d’hôtes Docker."
  },
  {
    "id": "r319-114",
    "chapter": "Swarm",
    "question": "Comment appelle-t-on une machine participant à un Swarm ?",
    "options": [
      "Nœud",
      "Couche",
      "Tag",
      "Namespace"
    ],
    "correct": 0,
    "explanation": "Les nœuds sont les instances Docker du cluster."
  },
  {
    "id": "r319-115",
    "chapter": "Swarm",
    "question": "Quel rôle orchestre les services dans Swarm ?",
    "options": [
      "Manager",
      "Volume",
      "Image",
      "Client DNS"
    ],
    "correct": 0,
    "explanation": "Les managers maintiennent l’état souhaité et orchestrent les tâches."
  },
  {
    "id": "r319-116",
    "chapter": "Swarm",
    "question": "Quel est le rôle principal d’un worker ?",
    "options": [
      "Exécuter les tâches qui lui sont affectées",
      "Gérer uniquement les tags des images",
      "Contrôler le TLB",
      "Compiler chaque Dockerfile du cluster"
    ],
    "correct": 0,
    "explanation": "Les workers exécutent les tâches planifiées."
  },
  {
    "id": "r319-117",
    "chapter": "Swarm",
    "question": "Quelle commande initialise un Swarm ?",
    "options": [
      "docker swarm init",
      "docker node ls",
      "docker service ls",
      "docker swarm pull"
    ],
    "correct": 0,
    "explanation": "init crée le cluster et donne le rôle manager au nœud initial."
  },
  {
    "id": "r319-118",
    "chapter": "Swarm",
    "question": "À quoi sert --advertise-addr lors de swarm init ?",
    "options": [
      "Indiquer une adresse du manager joignable par les autres nœuds",
      "Publier un port de nginx",
      "Définir un UID du conteneur",
      "Créer un volume réseau"
    ],
    "correct": 0,
    "explanation": "L’adresse annoncée est utilisée par les nœuds pour joindre le manager."
  },
  {
    "id": "r319-119",
    "chapter": "Swarm",
    "question": "Quelle commande permet à un worker de rejoindre un Swarm ?",
    "options": [
      "docker swarm join avec le jeton et l’adresse du manager",
      "docker swarm init sur chaque worker",
      "docker volume create worker",
      "docker run swarm"
    ],
    "correct": 0,
    "explanation": "join rattache une instance Docker au cluster existant."
  },
  {
    "id": "r319-120",
    "chapter": "Swarm",
    "question": "Quelle commande permet au manager de voir les nœuds du cluster ?",
    "options": [
      "docker node ls",
      "docker image ls",
      "docker top",
      "docker volume ls"
    ],
    "correct": 0,
    "explanation": "Elle fournit l’état et le rôle des nœuds."
  },
  {
    "id": "r319-121",
    "chapter": "Swarm",
    "question": "Quelle commande crée un service nommé web avec trois répliques nginx ?",
    "options": [
      "docker service create --name web --replicas 3 nginx",
      "docker run --name web --replicas 3 nginx",
      "docker node create nginx",
      "docker service ls nginx"
    ],
    "correct": 0,
    "explanation": "service create déclare le nombre de tâches souhaité."
  },
  {
    "id": "r319-122",
    "chapter": "Swarm",
    "question": "Qu’est-ce qu’un service en mode répliqué ?",
    "options": [
      "Un nombre souhaité de répliques réparties sur les nœuds éligibles",
      "Une tâche obligatoirement sur chacun des nœuds",
      "Un seul conteneur quel que soit le paramètre replicas",
      "Une image sans processus"
    ],
    "correct": 0,
    "explanation": "Le manager tente de maintenir le nombre demandé de répliques."
  },
  {
    "id": "r319-123",
    "chapter": "Swarm",
    "question": "Qu’est-ce qu’un service en mode global ?",
    "options": [
      "Une tâche par nœud éligible",
      "Un seul nœud sélectionné par hasard",
      "Un nombre fixe de répliques indépendant des nœuds",
      "Un volume global sans conteneur"
    ],
    "correct": 0,
    "explanation": "Le mode global s’ajuste au nombre de nœuds éligibles."
  },
  {
    "id": "r319-124",
    "chapter": "Swarm",
    "question": "Quelle commande affiche les services et leur échelle ?",
    "options": [
      "docker service ls",
      "docker ps -a sur un worker seulement",
      "docker network create",
      "docker image ls"
    ],
    "correct": 0,
    "explanation": "Elle affiche les services et les répliques en cours par rapport à l’objectif."
  }
];
