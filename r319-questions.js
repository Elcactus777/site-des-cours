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
    "explanation": "Il fait correspondre efficacement ressources virtuelles et physiques.",
    "courseSection": "ch1",
    "detail": "Une machine virtuelle (VM) est un environnement matériel simulé ou virtualisé, dans lequel un système d’exploitation invité s’exécute. L’hyperviseur traduit la vue du matériel virtuel vers les ressources physiques (CPU, mémoire, périphériques), tout en isolant les VM."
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
    "explanation": "L’invité utilise une machine virtuelle.",
    "courseSection": "ch1",
    "detail": "Une machine virtuelle (VM) est un environnement matériel simulé ou virtualisé, dans lequel un système d’exploitation invité s’exécute."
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
    "explanation": "L’environnement virtuel imite le matériel attendu par l’OS.",
    "courseSection": "ch1",
    "detail": "Une machine virtuelle (VM) est un environnement matériel simulé ou virtualisé, dans lequel un système d’exploitation invité s’exécute. L’hyperviseur traduit la vue du matériel virtuel vers les ressources physiques (CPU, mémoire, périphériques), tout en isolant les VM."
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
    "explanation": "L’ISA décrit les instructions et les registres de l’architecture.",
    "courseSection": "ch1",
    "detail": "ISA : le jeu d’instructions et l’architecture des registres, par exemple x86."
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
    "explanation": "Ils implémentent la famille d’architectures x86.",
    "courseSection": "ch1",
    "detail": "ISA : le jeu d’instructions et l’architecture des registres, par exemple x86. Les instructions utilisateur exécutent les opérations ordinaires ; les opérations privilégiées sont contrôlées par le noyau ou l’hyperviseur. Intel VT-x et AMD-V assistent matériellement la virtualisation CPU."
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
    "explanation": "Le noyau réalise les opérations protégées sur les ressources.",
    "courseSection": "ch1",
    "detail": "Ne pas confondre mode noyau/utilisateur à l’intérieur de l’invité et le niveau de contrôle de la virtualisation."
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
    "explanation": "Les calculs ordinaires sont des opérations non privilégiées.",
    "courseSection": "ch1",
    "detail": "Une addition ordinaire ne nécessite aucun accès privilégié au matériel. Le programme peut l'effectuer en mode utilisateur ; les instructions privilégiées relèvent du noyau ou sont interceptées selon la virtualisation."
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
    "explanation": "Ces extensions facilitent la gestion des VM par l’hyperviseur.",
    "courseSection": "ch1",
    "detail": "Les instructions utilisateur exécutent les opérations ordinaires ; les opérations privilégiées sont contrôlées par le noyau ou l’hyperviseur. Intel VT-x et AMD-V assistent matériellement la virtualisation CPU."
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
    "explanation": "Sur un cœur, les tâches alternent selon l’ordonnancement.",
    "courseSection": "ch1",
    "detail": "Si six tâches sont prêtes en même temps, certains vCPU attendent leur tour."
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
    "explanation": "L’OS invité ordonnance ses processus, l’hyperviseur ordonnance les VM.",
    "courseSection": "ch1",
    "detail": "L’OS invité et l’hyperviseur doivent chacun pouvoir reprendre la main, d’où les mécanismes de temporisation virtualisée."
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
    "explanation": "VMXON entre en mode d’opération VMX.",
    "courseSection": "ch1",
    "detail": "Chez Intel, VMXON active le mode VMX, VMLAUNCH démarre une VM préparée et VMRESUME reprend une VM précédemment lancée."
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
    "explanation": "VMLAUNCH démarre l’exécution du contexte invité préparé.",
    "courseSection": "ch1",
    "detail": "Chez Intel, VMXON active le mode VMX, VMLAUNCH démarre une VM préparée et VMRESUME reprend une VM précédemment lancée."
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
    "explanation": "VMRESUME reprend une VM après une sortie.",
    "courseSection": "ch1",
    "detail": "Chez Intel, VMXON active le mode VMX, VMLAUNCH démarre une VM préparée et VMRESUME reprend une VM précédemment lancée."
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
    "explanation": "Chaque espace virtuel est traduit en pages physiques.",
    "courseSection": "ch2",
    "detail": "Chaque processus voit un espace d’adressage virtuel. Une table de pages en RAM associe ses adresses à des pages physiques."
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
    "explanation": "Les tables décrivent les mappings entre espaces mémoire.",
    "courseSection": "ch2",
    "detail": "Chaque processus voit un espace d’adressage virtuel. Une table de pages en RAM associe ses adresses à des pages physiques."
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
    "explanation": "Les tables de correspondance résident en mémoire.",
    "courseSection": "ch2",
    "detail": "Une table de pages en RAM associe ses adresses à des pages physiques."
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
    "explanation": "Le TLB met en cache des traductions d’adresses.",
    "courseSection": "ch2",
    "detail": "Le TLB conserve en cache des traductions récentes pour accélérer ces accès."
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
    "explanation": "Il réduit le coût des traductions fréquemment utilisées.",
    "courseSection": "ch2",
    "detail": "Une table de pages en RAM associe ses adresses à des pages physiques. Le TLB conserve en cache des traductions récentes pour accélérer ces accès."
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
    "explanation": "On traduit virtuel invité vers physique invité puis vers physique machine.",
    "courseSection": "ch2",
    "detail": "Dans une VM, deux niveaux de traduction sont nécessaires."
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
    "explanation": "La table de pages de l’OS invité fournit cette traduction.",
    "courseSection": "ch2",
    "detail": "Exemple : une adresse virtuelle 0x1234 appartient à la page virtuelle 1 avec un déplacement de 0x234. Si la page 1 correspond à la page physique 9, l’adresse physique vaut 0x9234. Dans une VM, cette adresse est encore une adresse physique invitée ; une seconde table peut faire correspondre cette page 9 à la page machine 0x20, donnant 0x20234."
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
    "explanation": "L’hyperviseur et la MMU réalisent la traduction de second niveau.",
    "courseSection": "ch2",
    "detail": "EPT (Intel) et NPT (AMD) sont des mécanismes de traduction de second niveau assistés matériellement. Une adresse physique invitée ne désigne donc pas nécessairement la même page physique de la machine."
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
    "explanation": "EPT assiste matériellement la traduction mémoire de second niveau.",
    "courseSection": "ch2",
    "detail": "EPT (Intel) et NPT (AMD) sont des mécanismes de traduction de second niveau assistés matériellement. Une adresse physique invitée ne désigne donc pas nécessairement la même page physique de la machine."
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
    "explanation": "Il s’agit de la traduction d’adresses de second niveau.",
    "courseSection": "ch2",
    "detail": "SLAT signifie traduction d'adresses de second niveau. Le processeur traduit une adresse physique invitée vers sa correspondance machine, en complément de la traduction virtuelle invitée ; EPT et NPT en sont des implémentations."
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
    "explanation": "L’adresse vue par une VM n’est pas nécessairement l’adresse machine.",
    "courseSection": "ch2",
    "detail": "Dans une VM, deux niveaux de traduction sont nécessaires. EPT (Intel) et NPT (AMD) sont des mécanismes de traduction de second niveau assistés matériellement. Une adresse physique invitée ne désigne donc pas nécessairement la même page physique de la machine."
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
    "explanation": "L’hyperviseur contrôle l’affectation des pages machine.",
    "courseSection": "ch2",
    "detail": "VM A et VM B peuvent chacune avoir une page physique invitée 1. L’hyperviseur assigne à A la page machine 15 et à B la page machine 42."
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
    "explanation": "Un défaut de cache nécessite une recherche de traduction.",
    "courseSection": "ch2",
    "detail": "Une table de pages en RAM associe ses adresses à des pages physiques. Le TLB conserve en cache des traductions récentes pour accélérer ces accès."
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
    "explanation": "La diversité matérielle rend l’émulation et le partage complexes.",
    "courseSection": "ch3",
    "detail": "Les périphériques sont très variés. L’hyperviseur doit présenter une interface virtuelle, intercepter les opérations d’entrées-sorties et en assurer l’isolation."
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
    "explanation": "La carte peut réaliser le calcul de checksum à la place du CPU.",
    "courseSection": "ch3",
    "detail": "Offload : la carte réseau peut prendre en charge le calcul de certaines sommes de contrôle."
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
    "explanation": "Le contrôleur effectue directement des transferts mémoire autorisés.",
    "courseSection": "ch3",
    "detail": "DMA (Direct Memory Access) : un périphérique transfère directement des données vers des zones mémoire autorisées, sans que le CPU doive copier chaque octet."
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
    "explanation": "Un disque peut être divisé en espaces logiques affectés séparément.",
    "courseSection": "ch3",
    "detail": "Un disque peut être divisé en partitions ou régions attribuées à des environnements distincts. À l'inverse, un périphérique comme une imprimante peut être partagé par mise en file des travaux."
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
    "explanation": "Une carte réseau peut servir plusieurs VM.",
    "courseSection": "ch3",
    "detail": "Partagés : carte réseau utilisée par plusieurs VM."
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
    "explanation": "Le spool regroupe des tâches complètes en attente.",
    "courseSection": "ch3",
    "detail": "Le spool accumule des travaux d'impression dans une file d'attente et les transmet à l'imprimante lorsque celle-ci est disponible. Cela permet à plusieurs processus de soumettre leurs travaux sans utiliser simultanément le périphérique."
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
    "explanation": "Il peut relier des VM sans correspondre à un commutateur matériel dédié.",
    "courseSection": "ch3",
    "detail": "Une carte physique peut être partagée via un switch virtuel ; chaque VM dispose d’une interface virtuelle et envoie ses paquets."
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
    "explanation": "Les pilotes spécialement adaptés établissent un dialogue avec l’hyperviseur.",
    "courseSection": "ch3",
    "detail": "Paravirtualisation → Pilote conscient de la virtualisation → Performance, pilote adapté requis"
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
    "explanation": "Le front-end expose le périphérique virtuel à l’invité.",
    "courseSection": "ch3",
    "detail": "Le front-end se trouve dans la VM ; le back-end, dans Dom0, communique avec le matériel."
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
    "explanation": "Dom0 peut communiquer avec les périphériques réels.",
    "courseSection": "ch3",
    "detail": "Le front-end se trouve dans la VM ; le back-end, dans Dom0, communique avec le matériel."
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
    "explanation": "La séparation limite l’impact des bugs des drivers.",
    "courseSection": "ch3",
    "detail": "L’isolation de Dom0 réduit l’exposition de l’hyperviseur aux défauts des pilotes."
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
    "explanation": "L’IOMMU vérifie les accès mémoire des périphériques.",
    "courseSection": "ch3",
    "detail": "Dans une VM, les adresses physiques invitées ne correspondent pas forcément à la machine. Une IOMMU traduit et contrôle les accès mémoire des périphériques."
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
    "explanation": "VT-d permet notamment l’isolation et la traduction des accès DMA.",
    "courseSection": "ch3",
    "detail": "Une IOMMU traduit et contrôle les accès mémoire des périphériques. VT-d, VMDQ et SR-IOV sont des techniques citées pour améliorer la virtualisation E/S."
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
    "explanation": "Les conteneurs sont des processus isolés utilisant le noyau hôte.",
    "courseSection": "ch4",
    "detail": "Dans un conteneur, elles utilisent des fichiers et dépendances isolés par l’environnement, mais les appels système sont traités par le même noyau hôte."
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
    "explanation": "Une VM exécute son propre noyau et OS invité.",
    "courseSection": "ch4",
    "detail": "Une VM comporte un matériel virtuel et un système d'exploitation invité, avec son propre noyau. Les conteneurs partagent le noyau de l'hôte, même si leurs systèmes de fichiers et processus sont isolés."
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
    "explanation": "Le partage du noyau réduit la duplication.",
    "courseSection": "ch4",
    "detail": "Chaque VM démarre généralement son propre noyau et utilise des ressources pour son OS. Les conteneurs isolent des processus partageant le noyau hôte, ce qui réduit habituellement les surcoûts."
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
    "explanation": "Une VM ajoute une frontière hyperviseur et noyau invité, sans garantir une sécurité absolue.",
    "courseSection": "ch4",
    "detail": "Si un service exige un autre noyau, une VM est généralement plus adaptée. Si la charge contient des applications non fiables, il faut évaluer la frontière de sécurité, les droits et la configuration en plus de la technologie choisie."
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
    "explanation": "La compatibilité de l’architecture et du noyau reste nécessaire.",
    "courseSection": "ch4",
    "detail": "Dans un conteneur, elles utilisent des fichiers et dépendances isolés par l’environnement, mais les appels système sont traités par le même noyau hôte. C’est pourquoi une image conteneur n’est pas une VM compressée."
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
    "explanation": "Chaque image décrit son environnement logiciel.",
    "courseSection": "ch4",
    "detail": "Un conteneur isole une application et ses dépendances pour réduire les conflits de configuration et faciliter le déploiement reproductible."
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
    "explanation": "Un conteneur ne fournit pas son propre noyau.",
    "courseSection": "ch4",
    "detail": "Un serveur doit exécuter deux services dépendant de bibliothèques différentes, tous deux compatibles Linux : deux conteneurs isolent leurs dépendances. Si un service exige un autre noyau, une VM est généralement plus adaptée. Si la charge contient des applications non fiables, il faut évaluer la frontière de sécurité, les droits et la configuration en plus de la technologie choisie."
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
    "explanation": "Docker construit, distribue et exécute des images et conteneurs.",
    "courseSection": "ch4",
    "detail": "Les deux technologies comportent des risques : l’isolation d’une VM n’est pas absolue et les conteneurs partagent une composante critique (le noyau). Docker utilise les mécanismes Linux de namespaces et cgroups pour construire et gérer des conteneurs."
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
    "explanation": "Les namespaces isolent les vues, les cgroups contrôlent les ressources.",
    "courseSection": "ch4",
    "detail": "Docker utilise les mécanismes Linux de namespaces et cgroups pour construire et gérer des conteneurs."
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
    "explanation": "Le noyau partagé est une composante commune critique.",
    "courseSection": "ch4",
    "detail": "Les deux technologies comportent des risques : l’isolation d’une VM n’est pas absolue et les conteneurs partagent une composante critique (le noyau)."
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
    "explanation": "Une VM peut fournir un environnement noyau distinct.",
    "courseSection": "ch4",
    "detail": "Les VM sont pratiques pour exécuter des noyaux différents et pour une frontière d’isolation supplémentaire."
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
    "explanation": "L’isolation et la gestion des ressources encadrent des processus ordinaires.",
    "courseSection": "ch4",
    "detail": "Les deux technologies comportent des risques : l’isolation d’une VM n’est pas absolue et les conteneurs partagent une composante critique (le noyau). Docker utilise les mécanismes Linux de namespaces et cgroups pour construire et gérer des conteneurs."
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
    "explanation": "Ils donnent des vues isolées de certains éléments du système.",
    "courseSection": "ch5",
    "detail": "Un namespace de montage peut isoler les montages et fournir une racine visible différente ; son seul usage ne garantit toutefois pas une racine indépendante ni une protection si des montages hôte sensibles sont partagés. UTS modifie le hostname vu par les processus, pas leur réseau. IPC isole les ressources IPC du noyau, mais ne bloque pas toutes les communications possibles (par exemple des connexions réseau autorisées)."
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
    "explanation": "PID fournit un espace de numérotation des processus.",
    "courseSection": "ch5",
    "detail": "Un namespace PID peut avoir son propre PID 1 ; sa fin termine les processus restants."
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
    "explanation": "NET isole interfaces, routes, sockets et règles réseau.",
    "courseSection": "ch5",
    "detail": "NET → Interfaces, routes, sockets et règles de réseau"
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
    "explanation": "MNT isole la hiérarchie des montages.",
    "courseSection": "ch5",
    "detail": "MNT → Points de montage et vue du système de fichiers"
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
    "explanation": "UTS isole notamment le hostname.",
    "courseSection": "ch5",
    "detail": "Dans deux namespaces UTS distincts, le même nom d’hôte peut également être choisi."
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
    "explanation": "IPC fournit des ressources de communication interprocessus distinctes.",
    "courseSection": "ch5",
    "detail": "IPC → Sémaphores, files de messages, mémoire partagée"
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
    "explanation": "USER peut faire correspondre les identités internes à des identités hôte.",
    "courseSection": "ch5",
    "detail": "USER → Identités UID et GID, remappables vers l’hôte"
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
    "explanation": "Chaque espace de numérotation peut avoir son propre PID 1.",
    "courseSection": "ch5",
    "detail": "Ce n’est pas une contradiction : dans leurs namespaces PID distincts, chacun a son propre PID 1."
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
    "explanation": "Le parent voit les processus des espaces PID descendants.",
    "courseSection": "ch5",
    "detail": "Un namespace PID peut avoir son propre PID 1 ; sa fin termine les processus restants. Le namespace PID parent voit aussi ses descendants, avec des numéros potentiellement différents."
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
    "explanation": "Le noyau termine les processus restants quand l’init du namespace disparaît.",
    "courseSection": "ch5",
    "detail": "Un processus Linux a des namespaces même hors Docker. Un namespace PID peut avoir son propre PID 1 ; sa fin termine les processus restants."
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
    "explanation": "Les entrées symboliques de procfs exposent les namespaces.",
    "courseSection": "ch5",
    "detail": "On observe les namespaces dans /proc/PID/ns. Les fonctions système clone() et unshare() peuvent créer ou dissocier des namespaces."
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
    "explanation": "unshare permet de dissocier des parties du contexte d’exécution.",
    "courseSection": "ch5",
    "detail": "Les fonctions système clone() et unshare() peuvent créer ou dissocier des namespaces."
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
    "explanation": "Les namespaces sont natifs du noyau.",
    "courseSection": "ch5",
    "detail": "Un processus Linux a des namespaces même hors Docker."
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
    "explanation": "Ils regroupent les processus pour gérer leur consommation.",
    "courseSection": "ch6",
    "detail": "Les control groups permettent de regrouper des processus, mesurer et contrôler leurs ressources : CPU, mémoire, entrées-sorties, etc."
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
    "explanation": "Les contrôleurs mémoire peuvent imposer des limites.",
    "courseSection": "ch6",
    "detail": "Un cgroup CPU peut fixer un quota de temps CPU ou une part relative ; un contrôleur mémoire peut imposer une limite."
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
    "explanation": "Les cgroups gèrent la répartition des ressources CPU.",
    "courseSection": "ch6",
    "detail": "Pour éviter une saturation CPU, configurer un cgroup CPU. Les mécanismes se complètent mais ne résolvent pas le même problème."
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
    "explanation": "Ce sont des mécanismes complémentaires.",
    "courseSection": "ch6",
    "detail": "Différence essentielle : les namespaces limitent la visibilité ; les cgroups contrôlent la consommation."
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
    "explanation": "Le pseudo-système de fichiers cgroupfs expose les groupes et paramètres.",
    "courseSection": "ch6",
    "detail": "Le pseudo-système de fichiers se trouve généralement sous /sys/fs/cgroup. Le cours décrit le modèle cgroups v1 avec des hiérarchies par ressource ; les systèmes modernes peuvent utiliser la hiérarchie unifiée cgroups v2."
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
    "explanation": "Les groupes sont organisés en arbre.",
    "courseSection": "ch6",
    "detail": "Les groupes sont organisés en hiérarchie. Les processus enfants héritent généralement du groupe parent."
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
    "explanation": "Les enfants héritent du groupe du parent sauf reconfiguration.",
    "courseSection": "ch6",
    "detail": "Un processus enfant est normalement rattaché au même cgroup que son parent à sa création. Il peut ensuite être déplacé par un mécanisme autorisé ; le rattachement ne signifie pas qu'il partage tous les namespaces."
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
    "explanation": "PID restreint la vue; le cgroup mémoire contrôle la consommation.",
    "courseSection": "ch6",
    "detail": "Différence essentielle : les namespaces limitent la visibilité ; les cgroups contrôlent la consommation. Un namespace NET ne limite pas la mémoire, et un cgroup mémoire ne masque pas les processus hôte."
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
    "explanation": "La mémoire est contrôlée par le contrôleur cgroup approprié.",
    "courseSection": "ch6",
    "detail": "Un namespace NET ne limite pas la mémoire, et un cgroup mémoire ne masque pas les processus hôte."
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
    "explanation": "Les quotas ou poids CPU gèrent la concurrence pour le calcul.",
    "courseSection": "ch6",
    "detail": "Pour éviter une saturation CPU, configurer un cgroup CPU. Les mécanismes se complètent mais ne résolvent pas le même problème."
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
    "explanation": "Le pseudo-système de fichiers expose les contrôles de rattachement.",
    "courseSection": "ch6",
    "detail": "Le pseudo-système de fichiers se trouve généralement sous /sys/fs/cgroup. Le cours décrit le modèle cgroups v1 avec des hiérarchies par ressource ; les systèmes modernes peuvent utiliser la hiérarchie unifiée cgroups v2."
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
    "explanation": "Les limites de ressources ne remplacent pas les namespaces.",
    "courseSection": "ch6",
    "detail": "Une limite de mémoire est un réglage cgroup. Pour isoler les interfaces, les adresses et la vue réseau, il faut un namespace réseau : limitation et visibilité sont indépendantes."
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
    "explanation": "run crée un nouveau conteneur et lance son processus.",
    "courseSection": "ch7",
    "detail": "Une image n’est pas supprimée quand un conteneur s’arrête. Tant qu’un conteneur arrêté existe, son état de système de fichiers modifiable reste disponible. docker run crée une instance nouvelle, alors que docker start conserve l’instance existante."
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
    "explanation": "Le processus echo affiche Salut et se termine.",
    "courseSection": "ch7",
    "detail": "docker run crée puis démarre un nouveau conteneur et utilise echo comme processus principal. Une fois le message affiché, echo se termine ; le conteneur passe à l'état arrêté."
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
    "explanation": "Les options -i et -t facilitent un shell interactif.",
    "courseSection": "ch7",
    "detail": "-i conserve l'entrée standard ouverte, tandis que -t alloue un pseudo-terminal. Ensemble, ces options permettent notamment une session interactive dans un shell."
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
    "explanation": "exec démarre un processus supplémentaire dans le conteneur.",
    "courseSection": "ch7",
    "detail": "Le conteneur nginx fonctionne en arrière-plan. Pour inspecter ses fichiers sans rattacher le terminal au serveur principal, utiliser docker exec -it mon-nginx /bin/sh. Pour consulter sa sortie capturée, préférer docker logs mon-nginx. attach connecte aux flux du processus déjà exécuté, ce n’est pas une commande permettant d’ouvrir un nouveau shell."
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
    "explanation": "attach connecte les flux standard du processus principal.",
    "courseSection": "ch7",
    "detail": "Pour inspecter ses fichiers sans rattacher le terminal au serveur principal, utiliser docker exec -it mon-nginx /bin/sh. Pour consulter sa sortie capturée, préférer docker logs mon-nginx. attach connecte aux flux du processus déjà exécuté, ce n’est pas une commande permettant d’ouvrir un nouveau shell."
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
    "explanation": "Le détachement conserve le processus principal actif.",
    "courseSection": "ch7",
    "detail": "Ctrl-P puis Ctrl-Q : se détacher sans arrêter le conteneur."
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
    "explanation": "ps liste les conteneurs actifs par défaut.",
    "courseSection": "ch7",
    "detail": "docker ps affiche par défaut les conteneurs en cours d'exécution. Ajouter -a inclut aussi ceux qui sont arrêtés ; docker image ls, lui, liste les images et non les instances."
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
    "explanation": "L’option -a inclut tous les états de conteneurs.",
    "courseSection": "ch7",
    "detail": "docker ps -a affiche toutes les instances connues, y compris les conteneurs arrêtés. Un conteneur arrêté peut encore conserver sa couche modifiable tant qu'il n'a pas été supprimé."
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
    "explanation": "top affiche les processus qui s’exécutent dans le conteneur.",
    "courseSection": "ch7",
    "detail": "docker top NOM affiche les processus qui s'exécutent dans le conteneur choisi depuis l'hôte. Contrairement à docker exec, cette commande ne lance pas un nouveau processus dans le conteneur."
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
    "explanation": "logs restitue les flux journalisés par le moteur.",
    "courseSection": "ch7",
    "detail": "Pour consulter sa sortie capturée, préférer docker logs mon-nginx. attach connecte aux flux du processus déjà exécuté, ce n’est pas une commande permettant d’ouvrir un nouveau shell."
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
    "explanation": "start réutilise le conteneur existant.",
    "courseSection": "ch7",
    "detail": "run crée et démarre ; start redémarre un conteneur existant."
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
    "explanation": "Le cycle de vie du conteneur suit son processus principal.",
    "courseSection": "ch7",
    "detail": "Son processus principal gouverne son cycle de vie. Un conteneur arrêté peut être redémarré sans être recréé."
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
    "explanation": "L’image fournit les fichiers et métadonnées utilisés pour créer des conteneurs.",
    "courseSection": "ch8",
    "detail": "Une image est un modèle en couches réutilisables, téléchargé depuis un registre public ou privé."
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
    "explanation": "Des images peuvent réutiliser des couches communes.",
    "courseSection": "ch8",
    "detail": "Une image est un modèle en couches réutilisables, téléchargé depuis un registre public ou privé."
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
    "explanation": "pull récupère des couches et métadonnées.",
    "courseSection": "ch8",
    "detail": "Une image est un modèle en couches réutilisables, téléchargé depuis un registre public ou privé."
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
    "explanation": "Elle affiche les images disponibles sur l’hôte.",
    "courseSection": "ch8",
    "detail": "docker image ls liste les images présentes localement avec leur dépôt, tag, identifiant et taille. docker ps liste les conteneurs, qui sont des instances créées à partir des images."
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
    "explanation": "Le tag identifie une variante ou version de l’image, sans être nécessairement immuable.",
    "courseSection": "ch8",
    "detail": "Une image est un modèle en couches réutilisables, téléchargé depuis un registre public ou privé. Un tag est une référence nommée ; latest est le tag par défaut et ne garantit pas la version la plus récente."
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
    "explanation": "Docker utilise par défaut le tag latest; celui-ci ne garantit pas la version la plus récente.",
    "courseSection": "ch8",
    "detail": "Un tag est une référence nommée ; latest est le tag par défaut et ne garantit pas la version la plus récente."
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
    "explanation": "FROM définit la base de la construction.",
    "courseSection": "ch8",
    "detail": "FROM choisit la base. RUN exécute une instruction pendant la construction. CMD détermine l’exécution par défaut lors du lancement. Avec docker build -t, le tag identifie le résultat, et le point définit le contexte."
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
    "explanation": "RUN ajoute le résultat de la commande au processus de construction.",
    "courseSection": "ch8",
    "detail": "RUN exécute une instruction pendant la construction."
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
    "explanation": "CMD indique la commande par défaut, éventuellement remplacée au lancement.",
    "courseSection": "ch8",
    "detail": "CMD détermine l’exécution par défaut lors du lancement."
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
    "explanation": "Le point désigne le contexte et -t le nom et le tag.",
    "courseSection": "ch8",
    "detail": "Le contexte de build détermine les fichiers accessibles à COPY."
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
    "explanation": "Cela rend la construction plus cohérente au regard du cache.",
    "courseSection": "ch8",
    "detail": "Docker réutilise éventuellement une couche RUN déjà construite. Réunir la mise à jour des index et l'installation dans une même instruction évite qu'un changement de l'installation réutilise un index de paquets ancien."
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
    "explanation": "tag crée une nouvelle référence sans reconstruire les couches.",
    "courseSection": "ch8",
    "detail": "Un tag est une référence nommée ; latest est le tag par défaut et ne garantit pas la version la plus récente."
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
    "explanation": "Le format de publication est port-hôte:port-conteneur.",
    "courseSection": "ch9",
    "detail": "Une publication -p 8080:80 fait parvenir les connexions au port 8080 de l’hôte vers le port 80 du conteneur."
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
    "explanation": "Le conteneur tourne en arrière-plan.",
    "courseSection": "ch9",
    "detail": "Le mode détaché démarre le conteneur en arrière-plan et rend rapidement le terminal disponible. On peut ensuite consulter les journaux avec docker logs et lister le conteneur avec docker ps."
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
    "explanation": "Le port à gauche est celui de l’hôte.",
    "courseSection": "ch9",
    "detail": "La publication des ports rend une application du conteneur accessible via un port hôte. Dans -p 8080:80, la gauche est le port hôte et la droite le port conteneur."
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
    "explanation": "La publication rend explicitement le service accessible via l’hôte.",
    "courseSection": "ch9",
    "detail": "La publication des ports rend une application du conteneur accessible via un port hôte. Dans -p 8080:80, la gauche est le port hôte et la droite le port conteneur."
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
    "explanation": "Un bind mount relie un chemin hôte à un chemin conteneur.",
    "courseSection": "ch9",
    "detail": "-d lance en mode détaché. -P publie sur des ports hôte attribués automatiquement les ports déclarés exposés. Un bind mount (-v /data:/app/data) partage un chemin hôte. Un volume nommé conserve les données indépendamment du cycle de vie du conteneur."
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
    "explanation": "À droite se trouve la destination dans le conteneur.",
    "courseSection": "ch9",
    "detail": "Un bind mount (-v /data:/app/data) partage un chemin hôte."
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
    "explanation": "Le volume nommé est géré par Docker.",
    "courseSection": "ch9",
    "detail": "Volume nommé → Données gérées par Docker, persistantes → -v logs:/var/log/nginx"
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
    "explanation": "L’option -v associe la source nommée à un chemin du conteneur.",
    "courseSection": "ch9",
    "detail": "Volume nommé → Données gérées par Docker, persistantes → -v logs:/var/log/nginx"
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
    "explanation": "Un volume peut survivre à la suppression du conteneur.",
    "courseSection": "ch9",
    "detail": "Un volume nommé conserve les données indépendamment du cycle de vie du conteneur."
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
    "explanation": "Le sous-ensemble volume gère les espaces de stockage.",
    "courseSection": "ch9",
    "detail": "Volume nommé → Données gérées par Docker, persistantes → -v logs:/var/log/nginx"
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
    "explanation": "L’option -P publie automatiquement les ports exposés.",
    "courseSection": "ch9",
    "detail": "-d lance en mode détaché. -P publie sur des ports hôte attribués automatiquement les ports déclarés exposés."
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
    "explanation": "Le volume dissocie les données du conteneur remplaçable.",
    "courseSection": "ch9",
    "detail": "On arrête puis supprime le conteneur, sans supprimer le volume, et on crée un autre conteneur avec le même montage. Il retrouve les données du volume ; les fichiers situés dans l’ancienne couche modifiable ne sont pas automatiquement conservés."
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
    "explanation": "Swarm permet de gérer un cluster d’hôtes Docker.",
    "courseSection": "ch10",
    "detail": "Docker Swarm orchestre des applications réparties sur plusieurs hôtes."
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
    "explanation": "Les nœuds sont les instances Docker du cluster.",
    "courseSection": "ch10",
    "detail": "Un nœud est une machine participant au cluster Swarm. Un nœud manager organise les tâches selon l'état souhaité ; un worker exécute les tâches qui lui sont assignées."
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
    "explanation": "Les managers maintiennent l’état souhaité et orchestrent les tâches.",
    "courseSection": "ch10",
    "detail": "Docker Swarm orchestre des applications réparties sur plusieurs hôtes. Un manager gère l’état souhaité et la planification ; un worker exécute des tâches. Un service définit une application et son état souhaité."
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
    "explanation": "Les workers exécutent les tâches planifiées.",
    "courseSection": "ch10",
    "detail": "Lorsqu’une tâche échoue, l’orchestrateur tente de restaurer l’état souhaité. Les managers participent à la gestion de l’état du cluster, les workers exécutent les tâches."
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
    "explanation": "init crée le cluster et donne le rôle manager au nœud initial.",
    "courseSection": "ch10",
    "detail": "Dans un Swarm, docker service create décrit un état souhaité : l’image, la commande, le nombre de tâches et leurs contraintes. Le manager planifie les tâches sur les nœuds disponibles."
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
    "explanation": "L’adresse annoncée est utilisée par les nœuds pour joindre le manager.",
    "courseSection": "ch10",
    "detail": "Dans un Swarm, docker service create décrit un état souhaité : l’image, la commande, le nombre de tâches et leurs contraintes. Le manager planifie les tâches sur les nœuds disponibles."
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
    "explanation": "join rattache une instance Docker au cluster existant.",
    "courseSection": "ch10",
    "detail": "Docker Swarm orchestre des applications réparties sur plusieurs hôtes. Un manager gère l’état souhaité et la planification ; un worker exécute des tâches."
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
    "explanation": "Elle fournit l’état et le rôle des nœuds.",
    "courseSection": "ch10",
    "detail": "Dans un Swarm, docker service create décrit un état souhaité : l’image, la commande, le nombre de tâches et leurs contraintes. Le manager planifie les tâches sur les nœuds disponibles."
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
    "explanation": "service create déclare le nombre de tâches souhaité.",
    "courseSection": "ch10",
    "detail": "Dans un Swarm, docker service create décrit un état souhaité : l’image, la commande, le nombre de tâches et leurs contraintes."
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
    "explanation": "Le manager tente de maintenir le nombre demandé de répliques.",
    "courseSection": "ch10",
    "detail": "Répliqué : nombre de répliques demandé, réparti sur les nœuds éligibles."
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
    "explanation": "Le mode global s’ajuste au nombre de nœuds éligibles.",
    "courseSection": "ch10",
    "detail": "Avec un service global, le nombre de tâches dépend des nœuds disponibles et éligibles."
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
    "explanation": "Elle affiche les services et les répliques en cours par rapport à l’objectif.",
    "courseSection": "ch10",
    "detail": "Dans un Swarm, docker service create décrit un état souhaité : l’image, la commande, le nombre de tâches et leurs contraintes."
  },
  {
    "id": "r319-vis-hypervisor",
    "chapter": "Hyperviseur et CPU",
    "question": "Quel empilement est celui de l'hyperviseur hébergé ?",
    "options": [
      "À droite",
      "À gauche",
      "Les deux",
      "Aucun"
    ],
    "correct": 0,
    "explanation": "Le type 2 s'appuie sur un OS hôte avant le niveau hyperviseur ; c'est l'empilement de droite.",
    "courseSection": "ch1",
    "detail": "Un hyperviseur de type 1 s'exécute au-dessus du matériel ; un type 2 s'appuie sur un OS hôte.",
    "image": "assets/visuals/r319/hypervisor.png",
    "imageAlt": "Hyperviseur de type 1 et type 2. VM A ; VM B ; Hyperviseur type 1 ; Matériel ; VM A ; VM B ; Hyperviseur type 2 ; OS hôte ; Matériel",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r319-vis-vm-container",
    "chapter": "VM et conteneurs",
    "question": "Dans quel cas les applications partagent-elles directement le même noyau hôte ?",
    "options": [
      "Conteneurs à droite",
      "VM à gauche",
      "Les deux architectures",
      "Ni l'une ni l'autre"
    ],
    "correct": 0,
    "explanation": "Les conteneurs isolent des processus mais partagent le noyau de leur hôte. Les VM virtualisent des machines avec leurs propres noyaux.",
    "courseSection": "ch4",
    "detail": "Les VM ont des OS invités distincts ; les conteneurs partagent le noyau hôte.",
    "image": "assets/visuals/r319/vm-container.png",
    "imageAlt": "Machines virtuelles et conteneurs. App A ; App B ; OS invité A ; OS invité B ; Hyperviseur ; Matériel ; App A ; App B ; Conteneur A ; Conteneur B ; Noyau OS hôte ; Matériel",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r319-vis-namespaces",
    "chapter": "Namespaces",
    "question": "Les deux PID 1 de ce schéma désignent-ils nécessairement le même processus noyau ?",
    "options": [
      "Non, chaque namespace présente sa propre vue",
      "Oui, les PID sont universels",
      "Oui, le noyau est commun",
      "Non, car chaque conteneur a son propre noyau"
    ],
    "correct": 0,
    "explanation": "Le namespace PID virtualise les identifiants visibles ; le noyau commun peut identifier les processus différemment dans son espace global.",
    "courseSection": "ch5",
    "detail": "Des namespaces PID distincts peuvent présenter des numéros identiques à des processus différents.",
    "image": "assets/visuals/r319/namespaces.png",
    "imageAlt": "Espaces de noms de processus. PID 1 : app A ; PID 2 : worker ; Namespace PID A ; Noyau commun ; PID 1 : app B ; PID 2 : worker ; Namespace PID B ; Noyau commun",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r319-vis-docker-layers",
    "chapter": "Images et Dockerfile",
    "question": "Si A écrit un fichier dans sa couche propre, que voit B sans volume partagé ?",
    "options": [
      "B ne voit pas automatiquement le fichier",
      "B voit immédiatement le fichier",
      "L'image de base change",
      "Tous les conteneurs sont recréés"
    ],
    "correct": 0,
    "explanation": "La couche d'écriture est propre au conteneur. L'image partagée reste en lecture seule.",
    "courseSection": "ch8",
    "detail": "Les couches d'image en lecture seule peuvent être partagées ; chaque conteneur a sa couche d'écriture.",
    "image": "assets/visuals/r319/docker-layers.png",
    "imageAlt": "Couches d'image et conteneur. Écriture conteneur A ; Image : application ; Image : dépendances ; Image : base ; Écriture conteneur B ; Image : application ; Image : dépendances ; Image : base",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r319-vis-volume",
    "chapter": "Réseaux et volumes",
    "question": "Le conteneur A est supprimé puis recréé en montant le même volume. Que deviennent les données du volume ?",
    "options": [
      "Elles restent accessibles si le volume n'a pas été supprimé",
      "Elles disparaissent nécessairement",
      "Elles sont intégrées à l'image",
      "Elles sont copiées vers B automatiquement sans montage"
    ],
    "correct": 0,
    "explanation": "La suppression du conteneur n'efface pas en principe un volume nommé conservé ; le remonter rend les fichiers accessibles.",
    "courseSection": "ch9",
    "detail": "Un volume nommé est indépendant de la couche d'écriture d'un conteneur.",
    "image": "assets/visuals/r319/volume.png",
    "imageAlt": "Persistance Docker. Deux conteneurs A et B montent le même volume nommé sur /data.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r319-vis-pdf-vmx",
    "chapter": "Hyperviseur et CPU",
    "question": "Dans la figure, quelle commande active le mode VMX ?",
    "options": [
      "VMXON",
      "VMXOFF",
      "readObject",
      "docker pull"
    ],
    "correct": 0,
    "explanation": "VMXON active le fonctionnement VMX ; VMLAUNCH/VMRESUME transfèrent ensuite l’exécution à un invité.",
    "courseSection": "ch1",
    "detail": "Pour retrouver ce visuel et son contexte, consulter R319.pdf, page 5, ou le chapitre lié.",
    "image": "assets/visuals/r319/pdf-vmx.jpg",
    "imageAlt": "Transitions du mode VMX. Les flèches représentent le passage entre l’hyperviseur VMM et les systèmes invités.",
    "imageCaption": "Extrait du support (page 5) — cliquer pour agrandir."
  },
  {
    "id": "r319-vis-pdf-xen",
    "chapter": "Entrées-sorties",
    "question": "Dans cette architecture Xen, quel domaine héberge les pilotes back-end pour les accès matériels ?",
    "options": [
      "Dom0",
      "Chaque application seule",
      "Le BIOS uniquement",
      "Un namespace UTS"
    ],
    "correct": 0,
    "explanation": "Dom0 est le domaine privilégié qui fournit notamment des services d’E/S aux domaines invités.",
    "courseSection": "ch3",
    "detail": "Pour retrouver ce visuel et son contexte, consulter R319.pdf, page 13, ou le chapitre lié.",
    "image": "assets/visuals/r319/pdf-xen.jpg",
    "imageAlt": "Architecture Xen. La figure montre l’hyperviseur, le domaine privilégié et les machines invitées.",
    "imageCaption": "Extrait du support (page 13) — cliquer pour agrandir."
  },
  {
    "id": "r319-vis-pdf-vm-container",
    "chapter": "VM et conteneurs",
    "question": "Dans la partie conteneurs de la figure, quelle couche est partagée ?",
    "options": [
      "Le système d’exploitation de l’hôte",
      "Un OS invité différent pour chaque conteneur",
      "Un hyperviseur obligatoire par application",
      "Le code applicatif de tous les conteneurs"
    ],
    "correct": 0,
    "explanation": "Les conteneurs partagent le noyau hôte, alors que chaque VM dispose normalement de son propre OS invité.",
    "courseSection": "ch4",
    "detail": "Pour retrouver ce visuel et son contexte, consulter R319.pdf, page 21, ou le chapitre lié.",
    "image": "assets/visuals/r319/pdf-vm-container.jpg",
    "imageAlt": "Comparatif VM et conteneurs. Les deux architectures présentent les couches partagées et les couches propres à chaque environnement.",
    "imageCaption": "Extrait du support (page 21) — cliquer pour agrandir."
  }
];
