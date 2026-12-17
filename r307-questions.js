window.QUESTIONS = [
  {
    "id": "r307-001",
    "chapter": "Rappels R302 : opérateurs et Internet",
    "question": "Quel service un ISP vend-il principalement ?",
    "options": [
      "La connectivité réseau",
      "Des adresses MAC universelles",
      "Des circuits locaux uniquement",
      "Des applications client"
    ],
    "correct": 0,
    "explanation": "Un opérateur fournit l'accès et le transport IP, éventuellement du transit.",
    "detail": "Le réseau d'accès raccorde l'abonné au réseau opérateur ; le cœur transporte les flux ; le WAN d'entreprise interconnecte ses LAN distants. Le transit est un service d'accès à d'autres réseaux acheté à un fournisseur ; le peering permet à deux réseaux d'échanger leurs propres trafics et ceux de leurs clients selon leur accord, sans fournir gratuitement le transit universel.",
    "courseSection": "ch1"
  },
  {
    "id": "r307-002",
    "chapter": "Rappels R302 : opérateurs et Internet",
    "question": "Quelle infrastructure raccorde directement l'abonné ?",
    "options": [
      "La VRF distante",
      "Le réseau d'accès",
      "Le cœur BGP mondial",
      "Le CDN"
    ],
    "correct": 1,
    "explanation": "L'accès relie l'équipement abonné à l'infrastructure de l'opérateur.",
    "detail": "Le réseau d'accès raccorde l'abonné au réseau opérateur ; le cœur transporte les flux ; le WAN d'entreprise interconnecte ses LAN distants. Le transit est un service d'accès à d'autres réseaux acheté à un fournisseur ; le peering permet à deux réseaux d'échanger leurs propres trafics et ceux de leurs clients selon leur accord, sans fournir gratuitement le transit universel.",
    "courseSection": "ch1"
  },
  {
    "id": "r307-003",
    "chapter": "Rappels R302 : opérateurs et Internet",
    "question": "Qu'est-ce qu'un AS ?",
    "options": [
      "Un tunnel IP",
      "Une adresse de broadcast",
      "Un ensemble de réseaux sous une politique de routage commune",
      "Un seul lien Ethernet"
    ],
    "correct": 2,
    "explanation": "Un système autonome regroupe des réseaux administrés avec une politique de routage.",
    "detail": "Un ISP vend de la connectivité et exploite des routeurs au sein d'un système autonome (AS). Le transit est un service d'accès à d'autres réseaux acheté à un fournisseur ; le peering permet à deux réseaux d'échanger leurs propres trafics et ceux de leurs clients selon leur accord, sans fournir gratuitement le transit universel.",
    "courseSection": "ch1"
  },
  {
    "id": "r307-004",
    "chapter": "Rappels R302 : opérateurs et Internet",
    "question": "Quel protocole échange des routes entre AS ?",
    "options": [
      "LDP",
      "ARP",
      "STP",
      "BGP"
    ],
    "correct": 3,
    "explanation": "BGP véhicule les préfixes et politiques inter-AS, pas les labels MPLS locaux.",
    "detail": "L'IGP (OSPF, par exemple) converge vers des chemins internes à l'AS ; BGP échange des informations de joignabilité entre AS avec des politiques, sans révéler toute la topologie interne. Exemple : un flux entrant par un lien de peering et sortant vers un abonné peut traverser un cœur MPLS ; BGP décide de la joignabilité, MPLS transporte selon les LSP.",
    "courseSection": "ch1"
  },
  {
    "id": "r307-005",
    "chapter": "Rappels R302 : opérateurs et Internet",
    "question": "Quel protocole peut calculer les routes internes d'un AS ?",
    "options": [
      "OSPF",
      "BGP exclusivement",
      "Ethernet",
      "IP-in-IP"
    ],
    "correct": 0,
    "explanation": "OSPF est un IGP à état de liens ; MPLS peut utiliser ses prochains sauts.",
    "detail": "Exemple : un flux entrant par un lien de peering et sortant vers un abonné peut traverser un cœur MPLS ; BGP décide de la joignabilité, MPLS transporte selon les LSP. L'IGP (OSPF, par exemple) converge vers des chemins internes à l'AS ; BGP échange des informations de joignabilité entre AS avec des politiques, sans révéler toute la topologie interne.",
    "courseSection": "ch1"
  },
  {
    "id": "r307-006",
    "chapter": "Rappels R302 : opérateurs et Internet",
    "question": "Le transit acheté à un fournisseur sert principalement à quoi ?",
    "options": [
      "Remplacer les adresses IP",
      "Atteindre d'autres réseaux via le fournisseur",
      "Réserver un label local",
      "Fusionner les AS"
    ],
    "correct": 1,
    "explanation": "Le transit fournit une joignabilité selon les routes du fournisseur et le contrat.",
    "detail": "Le transit est un service d'accès à d'autres réseaux acheté à un fournisseur ; le peering permet à deux réseaux d'échanger leurs propres trafics et ceux de leurs clients selon leur accord, sans fournir gratuitement le transit universel. Exemple : un flux entrant par un lien de peering et sortant vers un abonné peut traverser un cœur MPLS ; BGP décide de la joignabilité, MPLS transporte selon les LSP.",
    "courseSection": "ch1"
  },
  {
    "id": "r307-007",
    "chapter": "Rappels R302 : opérateurs et Internet",
    "question": "Le peering A–B et B–C garantit-il un transit gratuit A–C ?",
    "options": [
      "Oui, si A utilise MPLS",
      "Oui, si B attribue un RD",
      "Non, le peering n'est pas transitif par défaut",
      "Oui, toujours"
    ],
    "correct": 2,
    "explanation": "Les accords et politiques d'annonces limitent les routes échangées.",
    "detail": "Le transit est un service d'accès à d'autres réseaux acheté à un fournisseur ; le peering permet à deux réseaux d'échanger leurs propres trafics et ceux de leurs clients selon leur accord, sans fournir gratuitement le transit universel. L'IGP (OSPF, par exemple) converge vers des chemins internes à l'AS ; BGP échange des informations de joignabilité entre AS avec des politiques, sans révéler toute la topologie interne.",
    "courseSection": "ch1"
  },
  {
    "id": "r307-008",
    "chapter": "Rappels R302 : opérateurs et Internet",
    "question": "Quel est l'intérêt du multihoming ?",
    "options": [
      "Utiliser un seul fournisseur",
      "Supprimer BGP",
      "Réunir les VRF des clients",
      "Diversifier les accès et améliorer la résilience"
    ],
    "correct": 3,
    "explanation": "Plusieurs abonnements limitent la dépendance à un seul accès.",
    "detail": "Le multihoming diversifie les accès. Le réseau d'accès raccorde l'abonné au réseau opérateur ; le cœur transporte les flux ; le WAN d'entreprise interconnecte ses LAN distants.",
    "courseSection": "ch1"
  },
  {
    "id": "r307-009",
    "chapter": "Rappels R302 : opérateurs et Internet",
    "question": "Quel rôle joue un IXP ?",
    "options": [
      "Faciliter l'interconnexion et le peering",
      "Attribuer les labels VPN",
      "Chiffrer tous les flux",
      "Réserver les créneaux TDM"
    ],
    "correct": 0,
    "explanation": "L'IXP fournit une infrastructure commune d'échanges entre réseaux.",
    "detail": "L'IGP (OSPF, par exemple) converge vers des chemins internes à l'AS ; BGP échange des informations de joignabilité entre AS avec des politiques, sans révéler toute la topologie interne. Le transit est un service d'accès à d'autres réseaux acheté à un fournisseur ; le peering permet à deux réseaux d'échanger leurs propres trafics et ceux de leurs clients selon leur accord, sans fournir gratuitement le transit universel.",
    "courseSection": "ch1"
  },
  {
    "id": "r307-010",
    "chapter": "Rappels R302 : opérateurs et Internet",
    "question": "Quel enchaînement correspond à R302 puis R307 ?",
    "options": [
      "VPN chiffré puis DHCP",
      "Joignabilité inter-AS puis transport et optimisation interne",
      "MAC puis code Java",
      "LDP inter-AS puis ARP global"
    ],
    "correct": 1,
    "explanation": "R302 expose l'organisation et le routage, R307 la commutation et les services WAN.",
    "detail": "L'IGP (OSPF, par exemple) converge vers des chemins internes à l'AS ; BGP échange des informations de joignabilité entre AS avec des politiques, sans révéler toute la topologie interne. Ces choix expliquent pourquoi la répartition des ressources internes est un objectif économique : c'est le passage de R302 à R307.",
    "courseSection": "ch1"
  },
  {
    "id": "r307-011",
    "chapter": "Commutation, QoS et objectifs ISP",
    "question": "Quel couple d'objectifs cherche un ISP ?",
    "options": [
      "Réserver tous les liens à un seul client",
      "Éviter tous les routeurs",
      "Rentabiliser les ressources et satisfaire la QoS",
      "Minimiser tout trafic et maximiser les pertes"
    ],
    "correct": 2,
    "explanation": "L'opérateur veut accueillir un maximum de trafic tout en respectant les engagements clients.",
    "detail": "Un opérateur cherche à rentabiliser son infrastructure tout en respectant les engagements de qualité de service (QoS). La commutation de circuit réserve des ressources de bout en bout avant l'échange, par exemple des créneaux temporels ; même silencieux, un flux conserve sa capacité.",
    "courseSection": "ch2"
  },
  {
    "id": "r307-012",
    "chapter": "Commutation, QoS et objectifs ISP",
    "question": "Quel paramètre correspond à la gigue ?",
    "options": [
      "Débit maximal d'un lien",
      "Nombre de préfixes",
      "Taille de la FLIB",
      "Variation du délai des paquets"
    ],
    "correct": 3,
    "explanation": "Une application temps réel peut souffrir de variations de délai même si le débit moyen suffit.",
    "detail": "Le débit, le délai, la gigue (variation du délai) et les pertes sont distincts. La commutation de paquets partage statistiquement les liens : les paquets sont mis en file lorsque la demande dépasse momentanément la capacité.",
    "courseSection": "ch2"
  },
  {
    "id": "r307-013",
    "chapter": "Commutation, QoS et objectifs ISP",
    "question": "En commutation de circuit, que se passe-t-il pendant un silence ?",
    "options": [
      "Les ressources réservées restent affectées",
      "Le circuit devient automatiquement un VPN",
      "La réservation est toujours libérée",
      "Le flux change de FEC"
    ],
    "correct": 0,
    "explanation": "Le circuit consomme une capacité dédiée même sans données utiles.",
    "detail": "La commutation de circuit réserve des ressources de bout en bout avant l'échange, par exemple des créneaux temporels ; même silencieux, un flux conserve sa capacité. La commutation de paquets partage statistiquement les liens : les paquets sont mis en file lorsque la demande dépasse momentanément la capacité.",
    "courseSection": "ch2"
  },
  {
    "id": "r307-014",
    "chapter": "Commutation, QoS et objectifs ISP",
    "question": "Pourquoi le partage statistique est-il utile ?",
    "options": [
      "Chaque paquet a une réservation permanente",
      "Des flux sporadiques mutualisent le lien",
      "Tous les flux ont un circuit physique",
      "Il impose un délai fixe"
    ],
    "correct": 1,
    "explanation": "Les périodes creuses d'un trafic laissent de la capacité aux autres.",
    "detail": "Deux flux de 700 Mbit/s sur une liaison de 1 Gbit/s dépassent de 400 Mbit/s sa capacité ; la file grossit tant que la surcharge continue, puis des paquets peuvent être perdus. La commutation de circuit réserve des ressources de bout en bout avant l'échange, par exemple des créneaux temporels ; même silencieux, un flux conserve sa capacité.",
    "courseSection": "ch2"
  },
  {
    "id": "r307-015",
    "chapter": "Commutation, QoS et objectifs ISP",
    "question": "Deux flux de 700 Mbit/s traversent un lien de 1 Gbit/s. Surcharge ?",
    "options": [
      "700 Mbit/s",
      "1,4 Gbit/s",
      "400 Mbit/s",
      "100 Mbit/s"
    ],
    "correct": 2,
    "explanation": "1400 − 1000 = 400 Mbit/s, la file grandit si la surcharge persiste.",
    "detail": "Deux flux de 700 Mbit/s sur une liaison de 1 Gbit/s dépassent de 400 Mbit/s sa capacité ; la file grossit tant que la surcharge continue, puis des paquets peuvent être perdus. La commutation de circuit réserve des ressources de bout en bout avant l'échange, par exemple des créneaux temporels ; même silencieux, un flux conserve sa capacité.",
    "courseSection": "ch2"
  },
  {
    "id": "r307-016",
    "chapter": "Commutation, QoS et objectifs ISP",
    "question": "Que garantit le transfert IP best effort à lui seul ?",
    "options": [
      "Un débit constant",
      "Une gigue nulle",
      "Aucune perte",
      "Aucun débit ni délai contractuel"
    ],
    "correct": 3,
    "explanation": "Sans mécanismes supplémentaires, les files et la congestion influencent les performances.",
    "detail": "Aucun débit ou délai n'est garanti par le seul routage best effort. Le débit, le délai, la gigue (variation du délai) et les pertes sont distincts.",
    "courseSection": "ch2"
  },
  {
    "id": "r307-017",
    "chapter": "Commutation, QoS et objectifs ISP",
    "question": "Un flux audio régulier est particulièrement sensible à quoi ?",
    "options": [
      "Au délai et à sa variation",
      "Au nombre de RD",
      "Au label choisi par le PE distant",
      "À la taille de l'AS seul"
    ],
    "correct": 0,
    "explanation": "Le temps réel doit recevoir les paquets assez régulièrement pour restituer le signal.",
    "detail": "Le débit, le délai, la gigue (variation du délai) et les pertes sont distincts. La commutation de paquets partage statistiquement les liens : les paquets sont mis en file lorsque la demande dépasse momentanément la capacité.",
    "courseSection": "ch2"
  },
  {
    "id": "r307-018",
    "chapter": "Commutation, QoS et objectifs ISP",
    "question": "Pourquoi le plus court chemin peut-il être mauvais ?",
    "options": [
      "Il interdit les routes IP",
      "Il peut être congestionné",
      "Il est toujours le plus lent",
      "Il n'a pas d'interface de sortie"
    ],
    "correct": 1,
    "explanation": "Le coût de routage ne reflète pas nécessairement les ressources disponibles.",
    "detail": "Une autre liaison disponible peut être préférable même si son coût IGP est supérieur. La commutation de circuit réserve des ressources de bout en bout avant l'échange, par exemple des créneaux temporels ; même silencieux, un flux conserve sa capacité.",
    "courseSection": "ch2"
  },
  {
    "id": "r307-019",
    "chapter": "Commutation, QoS et objectifs ISP",
    "question": "Un lien a 200 Mbit/s libres, un autre 600 ; une demande vaut 350. Quel lien est admissible ?",
    "options": [
      "Le premier",
      "Aucun",
      "Le second",
      "Les deux"
    ],
    "correct": 2,
    "explanation": "350 dépasse 200 mais reste sous 600 ; le coût seul ne suffit pas.",
    "detail": "La commutation de paquets partage statistiquement les liens : les paquets sont mis en file lorsque la demande dépasse momentanément la capacité. Deux flux de 700 Mbit/s sur une liaison de 1 Gbit/s dépassent de 400 Mbit/s sa capacité ; la file grossit tant que la surcharge continue, puis des paquets peuvent être perdus.",
    "courseSection": "ch2"
  },
  {
    "id": "r307-020",
    "chapter": "Commutation, QoS et objectifs ISP",
    "question": "Quel mécanisme aide à différencier le traitement en file ?",
    "options": [
      "Le RD uniquement",
      "Le nombre de sites VPLS",
      "L'adresse de loopback seule",
      "La classification de service"
    ],
    "correct": 3,
    "explanation": "Des classes peuvent recevoir différentes priorités de traitement ou politiques de rejet.",
    "detail": "Deux flux de 700 Mbit/s sur une liaison de 1 Gbit/s dépassent de 400 Mbit/s sa capacité ; la file grossit tant que la surcharge continue, puis des paquets peuvent être perdus. Un opérateur cherche à rentabiliser son infrastructure tout en respectant les engagements de qualité de service (QoS).",
    "courseSection": "ch2"
  },
  {
    "id": "r307-021",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Un circuit virtuel impose-t-il toujours une réservation ?",
    "options": [
      "Non, il fixe le chemin mais la réservation est distincte",
      "Oui, une paire de fils est obligatoire",
      "Oui, une réservation de 1 Gbit/s",
      "Non, car il ne fixe aucun chemin"
    ],
    "correct": 0,
    "explanation": "Le VC combine chemin établi et transfert de paquets ; il peut fonctionner avec partage statistique.",
    "detail": "Le circuit virtuel (VC) combine transfert de paquets et chemin défini à l'avance. Un circuit virtuel fixé peut être recalculé après une panne.",
    "courseSection": "ch3"
  },
  {
    "id": "r307-022",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Quel avantage du VC pour la QoS ?",
    "options": [
      "Imposer le même chemin à tous les flux",
      "Choisir un chemin adapté au flux",
      "Supprimer toute congestion par définition",
      "Ne jamais stocker de paquet"
    ],
    "correct": 1,
    "explanation": "Fixer un trajet permet d'éviter certaines zones chargées et d'agir sur le traitement.",
    "detail": "Des flux entre les mêmes extrémités peuvent être classés différemment et suivre des chemins distincts, afin d'éviter une congestion ou d'appliquer une politique de QoS. Le circuit virtuel (VC) combine transfert de paquets et chemin défini à l'avance.",
    "courseSection": "ch3"
  },
  {
    "id": "r307-023",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Deux flux ayant même source et destination peuvent-ils emprunter des VC différents ?",
    "options": [
      "Seulement si les adresses changent",
      "Seulement en Ethernet sans labels",
      "Oui, selon leur classification",
      "Non, les adresses imposent une route unique"
    ],
    "correct": 2,
    "explanation": "Une classification peut associer les flux à des chemins distincts.",
    "detail": "Des flux entre les mêmes extrémités peuvent être classés différemment et suivre des chemins distincts, afin d'éviter une congestion ou d'appliquer une politique de QoS. Un autre VC peut réutiliser 14 dans un autre espace de labels sans ambiguïté.",
    "courseSection": "ch3"
  },
  {
    "id": "r307-024",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Le label d'un circuit virtuel a quelle portée ?",
    "options": [
      "Mondiale comme un préfixe public",
      "Identique sur tous les sauts",
      "Toujours égale au port TCP",
      "Locale dans son espace de labels"
    ],
    "correct": 3,
    "explanation": "Le label est interprété selon la table du nœud qui le reçoit.",
    "detail": "Le label n'est pas une adresse globale : il a un sens local sur un équipement (ou espace de labels). Un autre VC peut réutiliser 14 dans un autre espace de labels sans ambiguïté.",
    "courseSection": "ch3"
  },
  {
    "id": "r307-025",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Un routeur reçoit 14 et sa ligne indique sortie 27 vers R3. Que transmet-il ?",
    "options": [
      "27 vers R3",
      "14 vers R3",
      "Les deux labels obligatoirement",
      "27 vers la source"
    ],
    "correct": 0,
    "explanation": "Le circuit est représenté par une succession de labels localement significatifs.",
    "detail": "Le circuit virtuel (VC) combine transfert de paquets et chemin défini à l'avance. Le label n'est pas une adresse globale : il a un sens local sur un équipement (ou espace de labels).",
    "courseSection": "ch3"
  },
  {
    "id": "r307-026",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Deux équipements distincts peuvent-ils attribuer chacun le label 14 ?",
    "options": [
      "Uniquement avec le même RD",
      "Oui",
      "Non, conflit mondial",
      "Uniquement s'ils sont CE"
    ],
    "correct": 1,
    "explanation": "Chaque espace de labels est distinct, donc le même nombre n'est pas ambigu.",
    "detail": "Le label n'est pas une adresse globale : il a un sens local sur un équipement (ou espace de labels). Le nœud d'entrée classe le paquet, un nœud intermédiaire associe un label entrant à un label sortant et une interface, et le nœud de sortie termine le circuit.",
    "courseSection": "ch3"
  },
  {
    "id": "r307-027",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Quelle information une table VC associe-t-elle au label entrant ?",
    "options": [
      "Uniquement une adresse DNS",
      "Le nom du client exclusivement",
      "Un traitement, une sortie et éventuellement un label sortant",
      "Le salaire de l'opérateur"
    ],
    "correct": 2,
    "explanation": "La table permet le transfert de paquet sur le segment suivant.",
    "detail": "Le nœud d'entrée classe le paquet, un nœud intermédiaire associe un label entrant à un label sortant et une interface, et le nœud de sortie termine le circuit. Le circuit virtuel (VC) combine transfert de paquets et chemin défini à l'avance.",
    "courseSection": "ch3"
  },
  {
    "id": "r307-028",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Un circuit virtuel est-il obligatoirement bidirectionnel ?",
    "options": [
      "Oui, mêmes labels dans les deux sens",
      "Oui, sans table retour",
      "Non, il n'a jamais de retour possible",
      "Non, les deux directions peuvent avoir des chemins différents"
    ],
    "correct": 3,
    "explanation": "Le chemin de transfert d'une direction ne définit pas automatiquement celui du retour.",
    "detail": "Le circuit virtuel (VC) combine transfert de paquets et chemin défini à l'avance. Des flux entre les mêmes extrémités peuvent être classés différemment et suivre des chemins distincts, afin d'éviter une congestion ou d'appliquer une politique de QoS.",
    "courseSection": "ch3"
  },
  {
    "id": "r307-029",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Que se passe-t-il si un chemin virtuel subit une panne ?",
    "options": [
      "Il faut une réparation ou un nouveau chemin",
      "Le label répare physiquement le lien",
      "Les paquets traversent le lien coupé",
      "Le circuit devient Ethernet natif"
    ],
    "correct": 0,
    "explanation": "Le plan de contrôle peut adapter le trajet, mais les labels ne créent pas de capacité physique.",
    "detail": "Le circuit virtuel (VC) combine transfert de paquets et chemin défini à l'avance. Un autre VC peut réutiliser 14 dans un autre espace de labels sans ambiguïté.",
    "courseSection": "ch3"
  },
  {
    "id": "r307-030",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Quel compromis représente le VC ?",
    "options": [
      "Réservation permanente sans chemin",
      "Chemin fixé et partage possible des ressources",
      "Circuit physique obligatoire et aucune commutation",
      "Routage aléatoire paquet par paquet"
    ],
    "correct": 1,
    "explanation": "L'intérêt est de garder le contrôle du chemin sans nécessairement gaspiller une capacité dédiée.",
    "detail": "Les ressources ne sont pas forcément réservées : le partage statistique est possible. Le circuit virtuel (VC) combine transfert de paquets et chemin défini à l'avance.",
    "courseSection": "ch3"
  },
  {
    "id": "r307-031",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "Que signifie MPLS ?",
    "options": [
      "Multiple Packet Link Security",
      "Maximum Prefix Lookup System",
      "Multi-Protocol Label Switching",
      "Multi-Port LAN Service"
    ],
    "correct": 2,
    "explanation": "MPLS commute au moyen d'étiquettes ajoutées au paquet.",
    "detail": "MPLS (Multi-Protocol Label Switching) est couramment décrit comme la couche 2,5 : l'en-tête MPLS est placé après l'en-tête de liaison et avant le paquet transporté. Chaque entrée de pile MPLS fait 32 bits : label 20, TC 3, S (bottom of stack) 1 et TTL 8.",
    "courseSection": "ch4"
  },
  {
    "id": "r307-032",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "Où est placé le label MPLS sur un paquet IPv4 sur Ethernet ?",
    "options": [
      "Après les données applicatives",
      "Dans l'adresse MAC source",
      "À la place du TTL IP uniquement",
      "Entre en-tête Ethernet et en-tête IP"
    ],
    "correct": 3,
    "explanation": "L'étiquette s'insère sous IP et au-dessus de la couche liaison.",
    "detail": "MPLS (Multi-Protocol Label Switching) est couramment décrit comme la couche 2,5 : l'en-tête MPLS est placé après l'en-tête de liaison et avant le paquet transporté. Chaque entrée de pile MPLS fait 32 bits : label 20, TC 3, S (bottom of stack) 1 et TTL 8.",
    "courseSection": "ch4"
  },
  {
    "id": "r307-033",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "Quel équipement ajoute le premier label à l'entrée d'un domaine ?",
    "options": [
      "LER ingress",
      "CE nécessairement",
      "Serveur DNS",
      "LSR egress uniquement"
    ],
    "correct": 0,
    "explanation": "Le routeur de bordure classe le paquet et le place sur le LSP.",
    "detail": "MPLS (Multi-Protocol Label Switching) est couramment décrit comme la couche 2,5 : l'en-tête MPLS est placé après l'en-tête de liaison et avant le paquet transporté. Un LSR commute par labels, un LER ingress les ajoute et un LER egress termine le LSP.",
    "courseSection": "ch4"
  },
  {
    "id": "r307-034",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "Que désigne le LSP ?",
    "options": [
      "Un numéro de VRF",
      "Un chemin commuté par labels",
      "Un préfixe BGP universel",
      "Un type de connecteur"
    ],
    "correct": 1,
    "explanation": "Il représente le trajet établi de l'ingress à l'egress.",
    "detail": "Un LSR commute par labels, un LER ingress les ajoute et un LER egress termine le LSP. Le LSP est un chemin orienté ; le retour peut suivre un autre chemin.",
    "courseSection": "ch4"
  },
  {
    "id": "r307-035",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "Que signifie FEC ?",
    "options": [
      "Une interface physique exclusive",
      "Une clé de chiffrement",
      "Classe de paquets traités de manière équivalente",
      "Un label identique partout"
    ],
    "correct": 2,
    "explanation": "Une même FEC peut regrouper plusieurs paquets avec le même préfixe et traitement.",
    "detail": "Une FEC regroupe des paquets traités de manière identique (préfixe, classe de QoS selon la configuration). Le LSP est un chemin orienté ; le retour peut suivre un autre chemin.",
    "courseSection": "ch4"
  },
  {
    "id": "r307-036",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "Combien d'octets occupe une entrée de pile MPLS ?",
    "options": [
      "2",
      "8",
      "20",
      "4"
    ],
    "correct": 3,
    "explanation": "20+3+1+8 = 32 bits, soit 4 octets.",
    "detail": "Chaque entrée de pile MPLS fait 32 bits : label 20, TC 3, S (bottom of stack) 1 et TTL 8. MPLS (Multi-Protocol Label Switching) est couramment décrit comme la couche 2,5 : l'en-tête MPLS est placé après l'en-tête de liaison et avant le paquet transporté.",
    "courseSection": "ch4"
  },
  {
    "id": "r307-037",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "Quel champ indique le fond de pile ?",
    "options": [
      "S",
      "TC",
      "TTL",
      "RD"
    ],
    "correct": 0,
    "explanation": "S à 1 désigne l'entrée du fond ; les entrées supérieures ont S à 0.",
    "detail": "Chaque entrée de pile MPLS fait 32 bits : label 20, TC 3, S (bottom of stack) 1 et TTL 8. Le label de sommet commande le traitement ; S vaut 1 sur le label du fond, 0 sur les autres.",
    "courseSection": "ch4"
  },
  {
    "id": "r307-038",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "Quel champ MPLS peut servir à la classe de trafic ?",
    "options": [
      "RT",
      "TC",
      "S",
      "RD"
    ],
    "correct": 1,
    "explanation": "Les 3 bits TC portent une indication de traitement du trafic.",
    "detail": "MPLS (Multi-Protocol Label Switching) est couramment décrit comme la couche 2,5 : l'en-tête MPLS est placé après l'en-tête de liaison et avant le paquet transporté. Chaque entrée de pile MPLS fait 32 bits : label 20, TC 3, S (bottom of stack) 1 et TTL 8.",
    "courseSection": "ch4"
  },
  {
    "id": "r307-039",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "[21,410], swap 21→31. Nouvelle pile ?",
    "options": [
      "[410,31]",
      "[31]",
      "[31,410]",
      "[21,31]"
    ],
    "correct": 2,
    "explanation": "Le swap ne modifie que le sommet de la pile.",
    "detail": "Chaque entrée de pile MPLS fait 32 bits : label 20, TC 3, S (bottom of stack) 1 et TTL 8. Le label de sommet commande le traitement ; S vaut 1 sur le label du fond, 0 sur les autres.",
    "courseSection": "ch4"
  },
  {
    "id": "r307-040",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "Combien d'octets supplémentaires pour trois labels ?",
    "options": [
      "3",
      "9",
      "32",
      "12"
    ],
    "correct": 3,
    "explanation": "Chaque label occupe une entrée de quatre octets ; trois entrées font douze.",
    "detail": "Chaque entrée de pile MPLS fait 32 bits : label 20, TC 3, S (bottom of stack) 1 et TTL 8. Le label de sommet commande le traitement ; S vaut 1 sur le label du fond, 0 sur les autres.",
    "courseSection": "ch4"
  },
  {
    "id": "r307-041",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "TD ex. 2 : 132.12.17.129, règle 132.12.17.0/25→561 et défaut→1111. Quel label ?",
    "options": [
      "1111",
      "561",
      "90",
      "77"
    ],
    "correct": 0,
    "explanation": "Le /25 couvre .0 à .127 ; .129 ne correspond pas, donc règle par défaut.",
    "detail": "Dans le TD, vérifier d'abord si le paquet porte un label. Sans étiquette, comparer le préfixe et le TOS éventuel ; avec une étiquette, appliquer l'opération à son sommet. Pour un swap suivi d'un push, le nouveau label poussé devient le sommet. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch5"
  },
  {
    "id": "r307-042",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "TD ex. 2 : 132.12.17.126, règle 132.12.17.0/25→561. Quel label ?",
    "options": [
      "77",
      "561",
      "1111",
      "234"
    ],
    "correct": 1,
    "explanation": ".126 appartient à la première moitié du /24, donc au /25 donné.",
    "detail": "Dans le TD, vérifier d'abord si le paquet porte un label. Sans étiquette, comparer le préfixe et le TOS éventuel ; avec une étiquette, appliquer l'opération à son sommet. Pour un swap suivi d'un push, le nouveau label poussé devient le sommet. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch5"
  },
  {
    "id": "r307-043",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "TD ex. 2 : 129.175.23.72 TOS=184 ; règle TOS 184→90 et générale→77. Quel label ?",
    "options": [
      "1111",
      "89",
      "90",
      "77"
    ],
    "correct": 2,
    "explanation": "Le paquet satisfait le /25 et le TOS spécifique, qui prime sur la règle générale.",
    "detail": "Dans le TD, vérifier d'abord si le paquet porte un label. Sans étiquette, comparer le préfixe et le TOS éventuel ; avec une étiquette, appliquer l'opération à son sommet. Pour un swap suivi d'un push, le nouveau label poussé devient le sommet. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch5"
  },
  {
    "id": "r307-044",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "TD ex. 2 : 129.175.23.11 TOS=189 ; règle TOS 184→90 et générale→77. Quel label ?",
    "options": [
      "90",
      "561",
      "1111",
      "77"
    ],
    "correct": 3,
    "explanation": "Le TOS ne correspond pas à 184 ; la ligne générale du /25 reste applicable.",
    "detail": "Dans le TD, vérifier d'abord si le paquet porte un label. Sans étiquette, comparer le préfixe et le TOS éventuel ; avec une étiquette, appliquer l'opération à son sommet. Pour un swap suivi d'un push, le nouveau label poussé devient le sommet. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch5"
  },
  {
    "id": "r307-045",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "TD ex. 2 : entrée 456 ; action swap 561. Sortie ?",
    "options": [
      "[561]",
      "[456,561]",
      "[456]",
      "IP sans label"
    ],
    "correct": 0,
    "explanation": "Le swap remplace exactement le label de sommet.",
    "detail": "Dans le TD, vérifier d'abord si le paquet porte un label. Sans étiquette, comparer le préfixe et le TOS éventuel ; avec une étiquette, appliquer l'opération à son sommet. Pour un swap suivi d'un push, le nouveau label poussé devient le sommet. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch5"
  },
  {
    "id": "r307-046",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "TD ex. 2 : entrée 1087 ; swap 786 puis push 555. Sortie (sommet à gauche) ?",
    "options": [
      "[555]",
      "[555,786]",
      "[786,555]",
      "[1087,555]"
    ],
    "correct": 1,
    "explanation": "Le sommet 1087 devient 786, puis 555 est ajouté devant lui.",
    "detail": "Dans le TD, vérifier d'abord si le paquet porte un label. Sans étiquette, comparer le préfixe et le TOS éventuel ; avec une étiquette, appliquer l'opération à son sommet. Pour un swap suivi d'un push, le nouveau label poussé devient le sommet. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch5"
  },
  {
    "id": "r307-047",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "TD ex. 2 : entrée 989 ; swap 234 puis push 555. Sortie ?",
    "options": [
      "[989,234]",
      "[234]",
      "[555,234]",
      "[234,555]"
    ],
    "correct": 2,
    "explanation": "Le push conserve le label issu du swap en dessous du nouveau sommet.",
    "detail": "Dans le TD, vérifier d'abord si le paquet porte un label. Sans étiquette, comparer le préfixe et le TOS éventuel ; avec une étiquette, appliquer l'opération à son sommet. Pour un swap suivi d'un push, le nouveau label poussé devient le sommet. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch5"
  },
  {
    "id": "r307-048",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "Dans la FLIB du cours, 30.0.5.0/24→pop et 30.0.0.0/16→37. IP 30.0.5.9 sans label ?",
    "options": [
      "Push 37 par /16",
      "Push les deux labels",
      "Rejet car deux règles",
      "Sortie sans ajout de label par /24"
    ],
    "correct": 3,
    "explanation": "Le /24 est plus spécifique que le /16, donc il est sélectionné.",
    "detail": "Table exemple R2 : label 24 / 30.0.0.0/16 / sortie 37 / e1 vers R3 ; label 25 / 30.0.5.0/24 / sortie pop / e2 vers R5 ; label 26 / 50.0.0.0/16 / sortie 39 / e1 vers R3. Pour un paquet MPLS, sélectionner la ligne correspondant au label entrant et traiter le sommet sans rechercher à nouveau l'adresse IP dans le cœur.",
    "courseSection": "ch5"
  },
  {
    "id": "r307-049",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "Avec la même FLIB, paquet étiqueté 24→37 et destination 30.0.5.9. Que faire ?",
    "options": [
      "Swap 24 en 37",
      "Choisir /24 et pop",
      "Changer l'IP de destination",
      "Push 25"
    ],
    "correct": 0,
    "explanation": "La recherche porte sur le label entrant, pas sur le préfixe IP quand MPLS est présent.",
    "detail": "Pour un paquet MPLS, sélectionner la ligne correspondant au label entrant et traiter le sommet sans rechercher à nouveau l'adresse IP dans le cœur. Un paquet déjà étiqueté 24 sort en 37, même si sa destination IP appartient à une autre ligne.",
    "courseSection": "ch5"
  },
  {
    "id": "r307-050",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "Que retire PHP dans [21,410] ?",
    "options": [
      "L'en-tête IP",
      "21 uniquement",
      "410 uniquement",
      "Les deux"
    ],
    "correct": 1,
    "explanation": "Le pop avant-dernier saut termine seulement le tunnel de transport.",
    "detail": "Pour un paquet MPLS, sélectionner la ligne correspondant au label entrant et traiter le sommet sans rechercher à nouveau l'adresse IP dans le cœur. PHP (Penultimate Hop Popping) : l'avant-dernier routeur enlève le label de transport lorsque l'egress annonce implicit-null ; celui-ci n'a plus à consulter une table MPLS pour ce label.",
    "courseSection": "ch5"
  },
  {
    "id": "r307-051",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "Quel est le rôle de LDP ?",
    "options": [
      "Importer les RT",
      "Apprendre les MAC",
      "Distribuer les associations FEC–labels",
      "Calculer les coûts OSPF"
    ],
    "correct": 2,
    "explanation": "LDP échange les labels attendus par les voisins pour les FEC.",
    "detail": "LDP distribue les associations FEC–label local. Le routeur choisit son label entrant (celui qu'il annonce en amont), puis retient comme label sortant celui annoncé par le prochain saut IGP pour cette FEC, pas le plus petit numéro ni le premier reçu.",
    "courseSection": "ch6"
  },
  {
    "id": "r307-052",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "D'où vient le next hop utilisé pour sélectionner un mapping LDP ?",
    "options": [
      "Du plus petit label reçu",
      "Du RT de la VRF",
      "De l'ordre d'arrivée des mappings",
      "De la table de routage IP"
    ],
    "correct": 3,
    "explanation": "La route IP indique le voisin et l'interface à utiliser pour une FEC.",
    "detail": "Méthode TD : recopier chaque préfixe et son next hop de la RIB ; attribuer un label local libre ; chercher le mapping LDP venant précisément de ce voisin ; recopier le label sortant et l'interface. Le routeur choisit son label entrant (celui qu'il annonce en amont), puis retient comme label sortant celui annoncé par le prochain saut IGP pour cette FEC, pas le plus petit numéro ni le premier reçu.",
    "courseSection": "ch6"
  },
  {
    "id": "r307-053",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "TD ex. 6 : préfixe 132.4.5.0/23 via 15.1.3.194, mappings 56 (.227) et 144 (.194). Label sortant ?",
    "options": [
      "144",
      "56",
      "Les deux empilés",
      "Aucun"
    ],
    "correct": 0,
    "explanation": "Le mapping 144 provient du next hop IGP indiqué, contrairement à 56.",
    "detail": "Dans le TD, recopier le next hop et l'interface de la RIB, puis sélectionner le mapping LDP de ce voisin pour la FEC exacte. Le label local est choisi par ce routeur ; le label sortant est choisi par son voisin. Un mapping reçu sans route correspondante ne suffit pas à construire la ligne. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch6"
  },
  {
    "id": "r307-054",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "TD ex. 6 : 129.175.0.0/16 via .194 ; 321 de .2, 675 de .194. Label sortant ?",
    "options": [
      "0",
      "675",
      "321",
      "996"
    ],
    "correct": 1,
    "explanation": "Le prochain saut est .194 ; seule son annonce décrit le label qu'il attend.",
    "detail": "Dans le TD, recopier le next hop et l'interface de la RIB, puis sélectionner le mapping LDP de ce voisin pour la FEC exacte. Le label local est choisi par ce routeur ; le label sortant est choisi par son voisin. Un mapping reçu sans route correspondante ne suffit pas à construire la ligne. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch6"
  },
  {
    "id": "r307-055",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "TD ex. 6 : 134.1.3.0/24 via 15.1.3.2 eth2, mapping 20 de .2. Sortie ?",
    "options": [
      "144, eth1",
      "pop, eth2",
      "20, eth2",
      "20, eth0"
    ],
    "correct": 2,
    "explanation": "La route fournit l'interface eth2 et le mapping du voisin fournit 20.",
    "detail": "Dans le TD, recopier le next hop et l'interface de la RIB, puis sélectionner le mapping LDP de ce voisin pour la FEC exacte. Le label local est choisi par ce routeur ; le label sortant est choisi par son voisin. Un mapping reçu sans route correspondante ne suffit pas à construire la ligne. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch6"
  },
  {
    "id": "r307-056",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "TD ex. 6 : 131.3.4.128/25 via .2 eth2, mapping 22 de .2. Sortie ?",
    "options": [
      "20, eth2",
      "22, eth1",
      "56, eth0",
      "22, eth2"
    ],
    "correct": 3,
    "explanation": "Il faut faire correspondre à la fois le préfixe et le voisin de la route.",
    "detail": "Dans le TD, recopier le next hop et l'interface de la RIB, puis sélectionner le mapping LDP de ce voisin pour la FEC exacte. Le label local est choisi par ce routeur ; le label sortant est choisi par son voisin. Un mapping reçu sans route correspondante ne suffit pas à construire la ligne. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch6"
  },
  {
    "id": "r307-057",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "TD ex. 6 : un mapping 1234 annonce 111.1.1.192/26 absent de la RIB. Peut-on créer automatiquement une ligne spécifique de transfert ?",
    "options": [
      "Non, une route par défaut n'est pas cette FEC spécifique",
      "Oui, toute annonce LDP crée une route IP",
      "Oui, utiliser le plus grand label",
      "Oui, traiter comme réseau connecté"
    ],
    "correct": 0,
    "explanation": "Le mapping ne remplace pas l'information de routage pour ce préfixe.",
    "detail": "Dans le TD, recopier le next hop et l'interface de la RIB, puis sélectionner le mapping LDP de ce voisin pour la FEC exacte. Le label local est choisi par ce routeur ; le label sortant est choisi par son voisin. Un mapping reçu sans route correspondante ne suffit pas à construire la ligne. Voir le tableau corrigé du chapitre.",
    "courseSection": "ch6"
  },
  {
    "id": "r307-058",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "Qui choisit le label local entrant d'un LSR ?",
    "options": [
      "Le serveur DNS",
      "Le LSR lui-même",
      "Le routeur amont",
      "Le CE obligatoirement"
    ],
    "correct": 1,
    "explanation": "Le récepteur annonce à ses voisins le numéro qu'il accepte pour la FEC.",
    "detail": "Le routeur choisit son label entrant (celui qu'il annonce en amont), puis retient comme label sortant celui annoncé par le prochain saut IGP pour cette FEC, pas le plus petit numéro ni le premier reçu. Méthode TD : recopier chaque préfixe et son next hop de la RIB ; attribuer un label local libre ; chercher le mapping LDP venant précisément de ce voisin ; recopier le label sortant et l'interface.",
    "courseSection": "ch6"
  },
  {
    "id": "r307-059",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "R3 annonce pop à R2 ; R2 annonce 56 à R1. Quel label R1 pousse-t-il ?",
    "options": [
      "3",
      "Le numéro IP de R3",
      "56",
      "pop"
    ],
    "correct": 2,
    "explanation": "R1 suit le label que R2 a annoncé, pas celui de l'egress plus éloigné.",
    "detail": "Le routeur choisit son label entrant (celui qu'il annonce en amont), puis retient comme label sortant celui annoncé par le prochain saut IGP pour cette FEC, pas le plus petit numéro ni le premier reçu. Méthode TD : recopier chaque préfixe et son next hop de la RIB ; attribuer un label local libre ; chercher le mapping LDP venant précisément de ce voisin ; recopier le label sortant et l'interface.",
    "courseSection": "ch6"
  },
  {
    "id": "r307-060",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "Quel événement peut changer le label sortant d'une FEC ?",
    "options": [
      "La seule modification du RD d'un autre client",
      "Le changement de MAC d'un serveur non lié",
      "L'arrivée d'un mapping ignoré sans changement de route",
      "Un changement du next hop IGP"
    ],
    "correct": 3,
    "explanation": "Si le voisin réellement utilisé change, la sélection du binding sortant change aussi.",
    "detail": "Méthode TD : recopier chaque préfixe et son next hop de la RIB ; attribuer un label local libre ; chercher le mapping LDP venant précisément de ce voisin ; recopier le label sortant et l'interface. Le routeur choisit son label entrant (celui qu'il annonce en amont), puis retient comme label sortant celui annoncé par le prochain saut IGP pour cette FEC, pas le plus petit numéro ni le premier reçu.",
    "courseSection": "ch6"
  },
  {
    "id": "r307-061",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Que signifie TE ?",
    "options": [
      "Ingénierie de trafic : répartir les flux selon ressources et performances",
      "Transformation Ethernet",
      "Transmission exclusive",
      "Transit encrypté"
    ],
    "correct": 0,
    "explanation": "Le TE adapte le cheminement afin d'utiliser le réseau efficacement sous contraintes.",
    "detail": "Le TE consiste à répartir les flux en fonction de la congestion, de la topologie et des objectifs opérateur. SPF minimise la somme des coûts IGP ; il ne tient pas automatiquement compte de la capacité réservable instantanée.",
    "courseSection": "ch7"
  },
  {
    "id": "r307-062",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Que minimise SPF classique ?",
    "options": [
      "La réservation totale de tous les VPN",
      "La somme des coûts des liens",
      "Le nombre de RD",
      "La somme des labels"
    ],
    "correct": 1,
    "explanation": "Le coût est la métrique utilisée dans le graphe ; il ne signifie pas automatiquement débit disponible.",
    "detail": "SPF minimise la somme des coûts IGP ; il ne tient pas automatiquement compte de la capacité réservable instantanée. CSPF (Constrained SPF) élague le graphe TED (Traffic Engineering Database) en éliminant les liens ne satisfaisant pas les contraintes, puis choisit le chemin de coût minimal sur le graphe restant.",
    "courseSection": "ch7"
  },
  {
    "id": "r307-063",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Que fait CSPF avant de lancer SPF ?",
    "options": [
      "Supprime les préfixes des CE",
      "Choisit le plus grand label",
      "Élimine les liens qui violent les contraintes",
      "Additionne toutes les capacités du réseau"
    ],
    "correct": 2,
    "explanation": "Le plus court trajet doit être recherché dans un graphe admissible.",
    "detail": "CSPF (Constrained SPF) élague le graphe TED (Traffic Engineering Database) en éliminant les liens ne satisfaisant pas les contraintes, puis choisit le chemin de coût minimal sur le graphe restant. Le débit maximal admissible d'un chemin est borné par le lien le plus contraignant, et non par la somme des capacités.",
    "courseSection": "ch7"
  },
  {
    "id": "r307-064",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Chemin A–B–D, résiduels 0,4 et 1 Gbit/s. Débit admissible maximal ?",
    "options": [
      "1,4 Gbit/s",
      "1 Gbit/s",
      "0,6 Gbit/s",
      "0,4 Gbit/s"
    ],
    "correct": 3,
    "explanation": "Tous les liens du chemin doivent transporter la demande ; le goulot fixe la limite.",
    "detail": "Le débit maximal admissible d'un chemin est borné par le lien le plus contraignant, et non par la somme des capacités. CSPF (Constrained SPF) élague le graphe TED (Traffic Engineering Database) en éliminant les liens ne satisfaisant pas les contraintes, puis choisit le chemin de coût minimal sur le graphe restant.",
    "courseSection": "ch7"
  },
  {
    "id": "r307-065",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Une demande 0,6 Gbit/s utilise deux liens à 1 et 0,8 Gbit/s. Résiduels ?",
    "options": [
      "0,4 et 0,2",
      "0,2 et 0,4",
      "1 et 0,8",
      "0 et 0"
    ],
    "correct": 0,
    "explanation": "Soustraire 0,6 à chaque compteur, pas seulement au premier lien.",
    "detail": "Après chaque placement, soustraire la demande sur chaque lien orienté utilisé. CSPF (Constrained SPF) élague le graphe TED (Traffic Engineering Database) en éliminant les liens ne satisfaisant pas les contraintes, puis choisit le chemin de coût minimal sur le graphe restant.",
    "courseSection": "ch7"
  },
  {
    "id": "r307-066",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Quel contenu caractérise la TED ?",
    "options": [
      "Mots de passe des opérateurs",
      "Topologie, coûts et ressources réservables",
      "MAC des CE uniquement",
      "RD des VRF uniquement"
    ],
    "correct": 1,
    "explanation": "La base TE décrit les liens utiles au calcul contraint.",
    "detail": "Exemple : A→B→D coûts 1+1, capacités 0,4 puis 1 Gbit/s ; A→C→D coûts 2+2, capacités 1 puis 0,8. Le TE consiste à répartir les flux en fonction de la congestion, de la topologie et des objectifs opérateur.",
    "courseSection": "ch7"
  },
  {
    "id": "r307-067",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Chemin A coût 2 résiduel 100 ; B coût 4 résiduel 500 ; besoin 300 Mbit/s. Choix CSPF ?",
    "options": [
      "A et B forcément",
      "Aucun",
      "B",
      "A"
    ],
    "correct": 2,
    "explanation": "A est élagué ; B reste admissible malgré coût supérieur.",
    "detail": "CSPF (Constrained SPF) élague le graphe TED (Traffic Engineering Database) en éliminant les liens ne satisfaisant pas les contraintes, puis choisit le chemin de coût minimal sur le graphe restant. Le débit maximal admissible d'un chemin est borné par le lien le plus contraignant, et non par la somme des capacités.",
    "courseSection": "ch7"
  },
  {
    "id": "r307-068",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Deux demandes 0,7 puis 0,4 doivent utiliser un lien de 1 Gbit/s. Résultat ?",
    "options": [
      "Les deux tiennent",
      "La deuxième prend 0,7",
      "Le résiduel devient 0,6 après les deux",
      "La deuxième ne tient pas sur ce lien"
    ],
    "correct": 3,
    "explanation": "Après première demande il reste 0,3 ; 0,4 excède cette valeur.",
    "detail": "Après chaque placement, soustraire la demande sur chaque lien orienté utilisé. Exemple : A→B→D coûts 1+1, capacités 0,4 puis 1 Gbit/s ; A→C→D coûts 2+2, capacités 1 puis 0,8.",
    "courseSection": "ch7"
  },
  {
    "id": "r307-069",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Que faire si aucun chemin ne subsiste après l'élagage ?",
    "options": [
      "Déclarer la demande non plaçable dans ces conditions",
      "Choisir quand même le chemin le plus court",
      "Augmenter automatiquement la capacité physique",
      "Ignorer le débit de la demande"
    ],
    "correct": 0,
    "explanation": "CSPF ne doit pas créer un chemin qui viole la contrainte.",
    "detail": "Si aucun chemin ne subsiste, la demande n'est pas réalisable sans changement. CSPF (Constrained SPF) élague le graphe TED (Traffic Engineering Database) en éliminant les liens ne satisfaisant pas les contraintes, puis choisit le chemin de coût minimal sur le graphe restant.",
    "courseSection": "ch7"
  },
  {
    "id": "r307-070",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Pourquoi traiter les LSP successivement ?",
    "options": [
      "Les RT disparaissent après le premier",
      "Chaque réservation change le résiduel pour les suivants",
      "Les coûts deviennent des labels",
      "Chaque LSP doit avoir le même débit"
    ],
    "correct": 1,
    "explanation": "Le graphe disponible évolue quand les réservations sont attribuées.",
    "detail": "CSPF (Constrained SPF) élague le graphe TED (Traffic Engineering Database) en éliminant les liens ne satisfaisant pas les contraintes, puis choisit le chemin de coût minimal sur le graphe restant. Pour construire plusieurs LSP, traiter les priorités dans l'ordre de l'énoncé.",
    "courseSection": "ch7"
  },
  {
    "id": "r307-071",
    "chapter": "Priorités, préemption et auto-bw",
    "question": "À quoi sert la priorité d'établissement ?",
    "options": [
      "Choisir la MAC source",
      "Fixer le TTL",
      "Déterminer si un nouveau LSP peut préempter un existant",
      "Identifier un RD"
    ],
    "correct": 2,
    "explanation": "Elle gouverne l'accès aux ressources quand une nouvelle demande concurrence des réservations.",
    "detail": "La priorité d'établissement détermine si un LSP candidat peut déloger un LSP déjà établi. La priorité de maintien détermine sa résistance à cette préemption.",
    "courseSection": "ch8"
  },
  {
    "id": "r307-072",
    "chapter": "Priorités, préemption et auto-bw",
    "question": "À quoi sert la priorité de maintien ?",
    "options": [
      "Classer les routes BGP par RD",
      "Définir l'adresse de loopback",
      "Changer la taille du label",
      "Protéger la réservation d'un LSP existant"
    ],
    "correct": 3,
    "explanation": "Elle indique dans quelle mesure un LSP installé peut résister à une préemption.",
    "detail": "La priorité de maintien détermine sa résistance à cette préemption. La priorité d'établissement détermine si un LSP candidat peut déloger un LSP déjà établi.",
    "courseSection": "ch8"
  },
  {
    "id": "r307-073",
    "chapter": "Priorités, préemption et auto-bw",
    "question": "Qu'est-ce qu'une préemption ?",
    "options": [
      "Libérer une réservation existante au bénéfice d'un LSP prioritaire",
      "Supprimer un VPN sans rapport",
      "Modifier le masque d'un CE",
      "Ajouter un quatrième octet MPLS"
    ],
    "correct": 0,
    "explanation": "La réservation moins prioritaire peut être retirée et son trafic déplacé.",
    "detail": "Une préemption libère une réservation mais peut déplacer ou interrompre le trafic préempté. La priorité d'établissement détermine si un LSP candidat peut déloger un LSP déjà établi.",
    "courseSection": "ch8"
  },
  {
    "id": "r307-074",
    "chapter": "Priorités, préemption et auto-bw",
    "question": "Avec 0 priorité max et 7 min, quelle priorité est supérieure ?",
    "options": [
      "Elles sont identiques",
      "2 plutôt que 5",
      "5 plutôt que 2",
      "7 plutôt que 0"
    ],
    "correct": 1,
    "explanation": "Dans cette convention, un numéro plus petit indique une priorité plus élevée.",
    "detail": "Dans les conventions usuelles MPLS-TE, 0 représente la priorité maximale et 7 la minimale ; toujours suivre la convention de l'exercice. La priorité de maintien détermine sa résistance à cette préemption.",
    "courseSection": "ch8"
  },
  {
    "id": "r307-075",
    "chapter": "Priorités, préemption et auto-bw",
    "question": "Reservation 0,8 sur lien 1 ; mesure réelle 0,3. Avant mise à jour, résiduel réservable ?",
    "options": [
      "0,3 Gbit/s",
      "1 Gbit/s",
      "0,2 Gbit/s",
      "0,7 Gbit/s"
    ],
    "correct": 2,
    "explanation": "Le compteur réservable dépend de la réservation, pas seulement de la mesure instantanée.",
    "detail": "L'animation permet de suivre le résiduel lien par lien. Une préemption libère une réservation mais peut déplacer ou interrompre le trafic préempté.",
    "courseSection": "ch8"
  },
  {
    "id": "r307-076",
    "chapter": "Priorités, préemption et auto-bw",
    "question": "Après révision de 0,8 à 0,3 sur lien 1, résiduel ?",
    "options": [
      "0,2 Gbit/s",
      "0,5 Gbit/s",
      "0,3 Gbit/s",
      "0,7 Gbit/s"
    ],
    "correct": 3,
    "explanation": "1 − 0,3 = 0,7 ; 0,5 est la capacité nouvellement libérée.",
    "detail": "L'animation permet de suivre le résiduel lien par lien. Dans l'exemple du CM, les allocations initiales 1/0,2/0,8 Gbit/s sont révisées selon les demandes mesurées 0,5/0,3/0,7 puis 0,9/0,2/0,7.",
    "courseSection": "ch8"
  },
  {
    "id": "r307-077",
    "chapter": "Priorités, préemption et auto-bw",
    "question": "Qu'adapte l'auto-bw ?",
    "options": [
      "La bande passante réservée selon le trafic observé",
      "Le RD d'un utilisateur",
      "Le numéro d'AS à chaque paquet",
      "La taille du préfixe local"
    ],
    "correct": 0,
    "explanation": "Le mécanisme rapproche les allocations de la demande mesurée suivant une politique.",
    "detail": "La bande passante mesurée et la bande passante réservée ne sont pas la même grandeur. L'auto-bw adapte la bande passante réservée aux observations, à intervalles définis, et la réoptimisation CSPF peut déplacer des LSP.",
    "courseSection": "ch8"
  },
  {
    "id": "r307-078",
    "chapter": "Priorités, préemption et auto-bw",
    "question": "Pourquoi relancer CSPF périodiquement ?",
    "options": [
      "Changer les bits S en RD",
      "Réoptimiser les trajets selon les nouvelles contraintes",
      "Faire tourner les adresses MAC",
      "Effacer toutes les VRF"
    ],
    "correct": 1,
    "explanation": "Les ressources et demandes évoluent ; un nouvel itinéraire peut améliorer l'utilisation.",
    "detail": "L'auto-bw adapte la bande passante réservée aux observations, à intervalles définis, et la réoptimisation CSPF peut déplacer des LSP. Dans l'exemple du CM, les allocations initiales 1/0,2/0,8 Gbit/s sont révisées selon les demandes mesurées 0,5/0,3/0,7 puis 0,9/0,2/0,7.",
    "courseSection": "ch8"
  },
  {
    "id": "r307-079",
    "chapter": "Priorités, préemption et auto-bw",
    "question": "Dans le CM, allocation LSP14 1 puis 0,5. Variation de réservation ?",
    "options": [
      "−1,5 Gbit/s",
      "0 Gbit/s",
      "−0,5 Gbit/s",
      "+0,5 Gbit/s"
    ],
    "correct": 2,
    "explanation": "La réduction de moitié libère 0,5 sur ses liens, si le trajet est inchangé.",
    "detail": "Dans l'exemple du CM, les allocations initiales 1/0,2/0,8 Gbit/s sont révisées selon les demandes mesurées 0,5/0,3/0,7 puis 0,9/0,2/0,7. Une préemption libère une réservation mais peut déplacer ou interrompre le trafic préempté.",
    "courseSection": "ch8"
  },
  {
    "id": "r307-080",
    "chapter": "Priorités, préemption et auto-bw",
    "question": "Une réservation TE à elle seule prouve-t-elle un délai fixe ?",
    "options": [
      "Oui, quel que soit le trafic",
      "Oui, si un RD existe",
      "Oui, car MPLS chiffre le trafic",
      "Non, il faut considérer files et traitement QoS"
    ],
    "correct": 3,
    "explanation": "Réserver du débit ne spécifie pas toutes les composantes du délai ni la gigue.",
    "detail": "Une réservation n'est pas, à elle seule, une garantie absolue de délai. Une préemption libère une réservation mais peut déplacer ou interrompre le trafic préempté.",
    "courseSection": "ch8"
  },
  {
    "id": "r307-081",
    "chapter": "WAN, tunneling et VPN multipoints",
    "question": "Quel équipement se trouve au bord du réseau client ?",
    "options": [
      "CE",
      "P",
      "PE obligatoirement",
      "IXP"
    ],
    "correct": 0,
    "explanation": "Le Customer Edge relie le réseau du client à celui de l'opérateur.",
    "detail": "Le CE est l'équipement du client, le PE le routeur de bordure de l'opérateur, le P un routeur de cœur. Un WAN relie des LAN distants.",
    "courseSection": "ch9"
  },
  {
    "id": "r307-082",
    "chapter": "WAN, tunneling et VPN multipoints",
    "question": "Quel équipement opérateur est directement raccordé au CE ?",
    "options": [
      "Route reflector obligatoirement",
      "PE",
      "CDN",
      "CE distant"
    ],
    "correct": 1,
    "explanation": "Le Provider Edge est la frontière opérateur et porte les services VPN.",
    "detail": "Le CE est l'équipement du client, le PE le routeur de bordure de l'opérateur, le P un routeur de cœur. Dans IP-dans-IP, l'en-tête extérieur porte les adresses des extrémités du tunnel, alors que l'en-tête intérieur conserve les adresses des hôtes.",
    "courseSection": "ch9"
  },
  {
    "id": "r307-083",
    "chapter": "WAN, tunneling et VPN multipoints",
    "question": "Un service WAN de niveau 1 ressemble à quoi ?",
    "options": [
      "Un switch VPLS",
      "Une VRF",
      "Un câble ou circuit dédié",
      "Un routeur IP virtuel"
    ],
    "correct": 2,
    "explanation": "Il représente une connectivité physique offerte entre sites.",
    "detail": "Un service de niveau 1 ressemble à un câble dédié, de niveau 2 à un switch, de niveau 3 à un routeur. Un VPN multipoint permet à plusieurs sites d'une entreprise de communiquer dans un même service logique sur une infrastructure partagée.",
    "courseSection": "ch9"
  },
  {
    "id": "r307-084",
    "chapter": "WAN, tunneling et VPN multipoints",
    "question": "Un VPN multipoint sert principalement à quoi ?",
    "options": [
      "Réunir tous les clients dans un même LAN",
      "Attribuer des IP publiques à tous les hôtes",
      "Éliminer les équipements PE",
      "Interconnecter plusieurs LAN privés d'une entreprise"
    ],
    "correct": 3,
    "explanation": "Le service logique relie les sites d'un même client sur une infrastructure commune.",
    "detail": "Un VPN multipoint permet à plusieurs sites d'une entreprise de communiquer dans un même service logique sur une infrastructure partagée. Un WAN relie des LAN distants.",
    "courseSection": "ch9"
  },
  {
    "id": "r307-085",
    "chapter": "WAN, tunneling et VPN multipoints",
    "question": "Dans IP-dans-IP, quel en-tête route le paquet dans le tunnel ?",
    "options": [
      "L'en-tête IP extérieur",
      "L'en-tête IP intérieur uniquement",
      "Le RD",
      "Le label VPN obligatoirement"
    ],
    "correct": 0,
    "explanation": "Les routeurs intermédiaires acheminent vers l'extrémité du tunnel externe.",
    "detail": "Dans IP-dans-IP, l'en-tête extérieur porte les adresses des extrémités du tunnel, alors que l'en-tête intérieur conserve les adresses des hôtes. Le tunneling encapsule un paquet dans un autre protocole comme une charge utile.",
    "courseSection": "ch9"
  },
  {
    "id": "r307-086",
    "chapter": "WAN, tunneling et VPN multipoints",
    "question": "À la sortie d'un tunnel IP-dans-IP, que fait-on ?",
    "options": [
      "Empiler un RD",
      "Retirer l'en-tête extérieur",
      "Supprimer les deux en-têtes IP",
      "Réécrire toutes les IP clientes en publiques"
    ],
    "correct": 1,
    "explanation": "La décapsulation rend à nouveau visible le paquet IP intérieur.",
    "detail": "Dans IP-dans-IP, l'en-tête extérieur porte les adresses des extrémités du tunnel, alors que l'en-tête intérieur conserve les adresses des hôtes. À la sortie, le tunnel est décapsulé.",
    "courseSection": "ch9"
  },
  {
    "id": "r307-087",
    "chapter": "WAN, tunneling et VPN multipoints",
    "question": "Un tunnel garantit-il un chiffrement par définition ?",
    "options": [
      "Oui, si l'adresse est privée",
      "Oui, si le débit est réservé",
      "Non, encapsulation et chiffrement sont distincts",
      "Oui, toute encapsulation chiffre"
    ],
    "correct": 2,
    "explanation": "Le tunnel transporte un paquet dans un autre ; le chiffrement est une fonction distincte.",
    "detail": "Le tunneling encapsule un paquet dans un autre protocole comme une charge utile. Dans IP-dans-IP, l'en-tête extérieur porte les adresses des extrémités du tunnel, alors que l'en-tête intérieur conserve les adresses des hôtes.",
    "courseSection": "ch9"
  },
  {
    "id": "r307-088",
    "chapter": "WAN, tunneling et VPN multipoints",
    "question": "Quel avantage d'adressage apportent les VPN MPLS ?",
    "options": [
      "Chaque client doit avoir une plage publique unique",
      "Tous les clients partagent une table IP",
      "Le NAT est toujours indispensable",
      "Des clients distincts peuvent utiliser les mêmes plages privées"
    ],
    "correct": 3,
    "explanation": "Les contextes VPN séparent les routes et évitent de devoir renuméroter deux entreprises.",
    "detail": "Les VPN MPLS séparent logiquement les clients et autorisent des adresses privées qui se chevauchent sans NAT entre VPN ; cette séparation ne signifie pas un chiffrement cryptographique de bout en bout. MPLS peut transporter des paquets IP ou des trames Ethernet.",
    "courseSection": "ch9"
  },
  {
    "id": "r307-089",
    "chapter": "WAN, tunneling et VPN multipoints",
    "question": "Le réseau opérateur apparaît comment pour un VPN L3 ?",
    "options": [
      "Comme un routeur",
      "Comme un câble dédié uniquement",
      "Comme un switch MAC uniquement",
      "Comme un serveur DHCP"
    ],
    "correct": 0,
    "explanation": "Le CE échange des routes IP avec le PE.",
    "detail": "Le CE est l'équipement du client, le PE le routeur de bordure de l'opérateur, le P un routeur de cœur. Le tunneling encapsule un paquet dans un autre protocole comme une charge utile.",
    "courseSection": "ch9"
  },
  {
    "id": "r307-090",
    "chapter": "WAN, tunneling et VPN multipoints",
    "question": "Quel bénéfice de MPLS pour le cœur de l'opérateur ?",
    "options": [
      "Obligation d'un circuit par hôte",
      "Transport sans stocker toutes les routes privées des clients",
      "Fusion des tables de tous les clients",
      "Suppression de toutes les interfaces"
    ],
    "correct": 1,
    "explanation": "Les PE traitent les services privés et le cœur utilise les labels de transport.",
    "detail": "Les VPN MPLS séparent logiquement les clients et autorisent des adresses privées qui se chevauchent sans NAT entre VPN ; cette séparation ne signifie pas un chiffrement cryptographique de bout en bout. Le CE est l'équipement du client, le PE le routeur de bordure de l'opérateur, le P un routeur de cœur.",
    "courseSection": "ch9"
  },
  {
    "id": "r307-091",
    "chapter": "IP-VPN : VRF, RD, RT, MP-BGP",
    "question": "Quel est le rôle d'une VRF ?",
    "options": [
      "Remplacer le réseau d'accès",
      "Éviter tout routage IP",
      "Séparer les tables de routage de clients ou services",
      "Attribuer le TTL de tous les paquets"
    ],
    "correct": 2,
    "explanation": "Une VRF est un contexte de routage et transfert distinct associé à des interfaces.",
    "detail": "Exemple : A et B utilisent tous deux 172.16.0.0/16 ; les routes entrent dans des tables distinctes. Plusieurs RT peuvent autoriser des services partagés.",
    "courseSection": "ch10"
  },
  {
    "id": "r307-092",
    "chapter": "IP-VPN : VRF, RD, RT, MP-BGP",
    "question": "Deux clients annoncent 172.16.0.0/16. Quelle propriété évite la collision de leurs routes dans MP-BGP ?",
    "options": [
      "Même RT obligatoirement",
      "Même label entrant sur le P",
      "Un seul préfixe par AS",
      "RD distincts"
    ],
    "correct": 3,
    "explanation": "Le RD forme avec IPv4 un identifiant VPNv4 distinct.",
    "detail": "Plan de contrôle en cinq étapes : IGP et LDP construisent les LSP entre loopbacks PE ; configurer VRF, RD, RT, label VPN et interface ; apprendre les routes du CE (statique, RIP, OSPF) ; échanger avec MP-BGP les routes VPNv4, RT, next hop PE et labels VPN ; importer les routes dans les VRF correspondantes, puis les annoncer aux CE. Exemple : A et B utilisent tous deux 172.16.0.0/16 ; les routes entrent dans des tables distinctes.",
    "courseSection": "ch10"
  },
  {
    "id": "r307-093",
    "chapter": "IP-VPN : VRF, RD, RT, MP-BGP",
    "question": "Quelle est la fonction du RT ?",
    "options": [
      "Déterminer les politiques d'import/export de routes VPN",
      "Rendre l'adresse VPNv4 unique à lui seul",
      "Réserver le débit du LSP",
      "Indiquer le fond de pile"
    ],
    "correct": 0,
    "explanation": "Le RT est une communauté étendue contrôlant la distribution de routes dans les VRF.",
    "detail": "Le RT (Route Target), communauté étendue, définit la politique d'export et d'import des routes vers les VRF. Plan de contrôle en cinq étapes : IGP et LDP construisent les LSP entre loopbacks PE ; configurer VRF, RD, RT, label VPN et interface ; apprendre les routes du CE (statique, RIP, OSPF) ; échanger avec MP-BGP les routes VPNv4, RT, next hop PE et labels VPN ; importer les routes dans les VRF correspondantes, puis les annoncer aux CE.",
    "courseSection": "ch10"
  },
  {
    "id": "r307-094",
    "chapter": "IP-VPN : VRF, RD, RT, MP-BGP",
    "question": "Une route possède RD 100:1 et RT 200:2. VRF A importe uniquement 200:1. L'importe-t-elle ?",
    "options": [
      "Oui si le label est pair",
      "Non",
      "Oui grâce au RD",
      "Oui pour toute annonce BGP"
    ],
    "correct": 1,
    "explanation": "Le RT d'import ne correspond pas ; le RD n'est pas une règle d'import.",
    "detail": "Le RD (Route Distinguisher) enrichit le préfixe VPNv4 pour distinguer les routes BGP ; il ne décide pas de l'import. Le RT (Route Target), communauté étendue, définit la politique d'export et d'import des routes vers les VRF.",
    "courseSection": "ch10"
  },
  {
    "id": "r307-095",
    "chapter": "IP-VPN : VRF, RD, RT, MP-BGP",
    "question": "Une route peut-elle porter plusieurs RT ?",
    "options": [
      "Non, seule la VRF a un RT",
      "Oui, mais seulement sans RD",
      "Oui",
      "Non, un RT est forcément un préfixe"
    ],
    "correct": 2,
    "explanation": "Plusieurs communautés peuvent autoriser des imports dans plusieurs VRF.",
    "detail": "Plusieurs RT peuvent autoriser des services partagés. Le RT (Route Target), communauté étendue, définit la politique d'export et d'import des routes vers les VRF.",
    "courseSection": "ch10"
  },
  {
    "id": "r307-096",
    "chapter": "IP-VPN : VRF, RD, RT, MP-BGP",
    "question": "Quel next hop MP-BGP le PE distant annonce-t-il dans le modèle du cours ?",
    "options": [
      "L'adresse MAC du CE",
      "Le RD seul",
      "Le label entrant du premier P",
      "Sa loopback PE"
    ],
    "correct": 3,
    "explanation": "La loopback est résolue via le réseau de transport MPLS.",
    "detail": "Plan de contrôle en cinq étapes : IGP et LDP construisent les LSP entre loopbacks PE ; configurer VRF, RD, RT, label VPN et interface ; apprendre les routes du CE (statique, RIP, OSPF) ; échanger avec MP-BGP les routes VPNv4, RT, next hop PE et labels VPN ; importer les routes dans les VRF correspondantes, puis les annoncer aux CE. Exemple : A et B utilisent tous deux 172.16.0.0/16 ; les routes entrent dans des tables distinctes.",
    "courseSection": "ch10"
  },
  {
    "id": "r307-097",
    "chapter": "IP-VPN : VRF, RD, RT, MP-BGP",
    "question": "Que véhicule MP-BGP VPNv4 ici ?",
    "options": [
      "Préfixe avec RD, RT, next hop et label VPN",
      "Uniquement les coûts CSPF",
      "Les MAC sources de VPLS exclusivement",
      "La mesure de débit de chaque LSP"
    ],
    "correct": 0,
    "explanation": "Ces attributs permettent de distinguer, distribuer et atteindre la route du client.",
    "detail": "Plan de contrôle en cinq étapes : IGP et LDP construisent les LSP entre loopbacks PE ; configurer VRF, RD, RT, label VPN et interface ; apprendre les routes du CE (statique, RIP, OSPF) ; échanger avec MP-BGP les routes VPNv4, RT, next hop PE et labels VPN ; importer les routes dans les VRF correspondantes, puis les annoncer aux CE. Le RD (Route Distinguisher) enrichit le préfixe VPNv4 pour distinguer les routes BGP ; il ne décide pas de l'import.",
    "courseSection": "ch10"
  },
  {
    "id": "r307-098",
    "chapter": "IP-VPN : VRF, RD, RT, MP-BGP",
    "question": "Que faut-il construire d'abord pour atteindre les loopbacks des PE ?",
    "options": [
      "Un unique RD mondial",
      "IGP et LDP de transport",
      "Les routes DHCP des CE",
      "Les pseudowires obligatoirement"
    ],
    "correct": 1,
    "explanation": "Les routes internes et les bindings LDP constituent le transport sur lequel repose l'IP-VPN.",
    "detail": "Plan de contrôle en cinq étapes : IGP et LDP construisent les LSP entre loopbacks PE ; configurer VRF, RD, RT, label VPN et interface ; apprendre les routes du CE (statique, RIP, OSPF) ; échanger avec MP-BGP les routes VPNv4, RT, next hop PE et labels VPN ; importer les routes dans les VRF correspondantes, puis les annoncer aux CE. Les P n'ont besoin que des routes de transport et labels correspondants, pas des routes privées.",
    "courseSection": "ch10"
  },
  {
    "id": "r307-099",
    "chapter": "IP-VPN : VRF, RD, RT, MP-BGP",
    "question": "À l'arrivée d'une annonce CE, comment le PE choisit-il sa VRF ?",
    "options": [
      "Par le TTL",
      "Par le plus petit numéro d'AS",
      "Par l'interface associée à ce CE",
      "Par le plus grand label du P"
    ],
    "correct": 2,
    "explanation": "L'association interface–VRF fournit le contexte de routage client.",
    "detail": "Chaque PE possède une VRF par VPN concerné, associée à l'interface du CE. Plan de contrôle en cinq étapes : IGP et LDP construisent les LSP entre loopbacks PE ; configurer VRF, RD, RT, label VPN et interface ; apprendre les routes du CE (statique, RIP, OSPF) ; échanger avec MP-BGP les routes VPNv4, RT, next hop PE et labels VPN ; importer les routes dans les VRF correspondantes, puis les annoncer aux CE.",
    "courseSection": "ch10"
  },
  {
    "id": "r307-100",
    "chapter": "IP-VPN : VRF, RD, RT, MP-BGP",
    "question": "Les routeurs P doivent-ils importer les routes VPNv4 de chaque client ?",
    "options": [
      "Oui, toutes",
      "Oui, mais seulement les routes privées",
      "Oui, pour choisir le RT",
      "Non, le transport vers les PE leur suffit"
    ],
    "correct": 3,
    "explanation": "Le cœur MPLS ne maintient pas une VRF par entreprise pour ce service.",
    "detail": "Plan de contrôle en cinq étapes : IGP et LDP construisent les LSP entre loopbacks PE ; configurer VRF, RD, RT, label VPN et interface ; apprendre les routes du CE (statique, RIP, OSPF) ; échanger avec MP-BGP les routes VPNv4, RT, next hop PE et labels VPN ; importer les routes dans les VRF correspondantes, puis les annoncer aux CE. Le RD (Route Distinguisher) enrichit le préfixe VPNv4 pour distinguer les routes BGP ; il ne décide pas de l'import.",
    "courseSection": "ch10"
  },
  {
    "id": "r307-101",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "Dans la pile [21,410], lequel est le label VPN ?",
    "options": [
      "410",
      "21",
      "Les deux",
      "Aucun"
    ],
    "correct": 0,
    "explanation": "Le label de transport est extérieur ; le label VPN est intérieur.",
    "detail": "Exemple dérivé du TD 5 : PE1→PE2 label transport 12 ; PE1→PE3 label 13 ; PE2→PE1 21 ; PE2→PE3 23 ; PE3→PE1 31 ; PE3→PE2 32. Route du site A de PE3 dans VRF A de PE1 : next hop 3.3.3.3, label VPN 410 ; résoudre next hop dans la FLIB pour obtenir 13.",
    "courseSection": "ch11"
  },
  {
    "id": "r307-102",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "Dans quel ordre le PE ingress pousse-t-il les deux labels ?",
    "options": [
      "VPN uniquement",
      "VPN puis transport",
      "Transport puis VPN",
      "Deux fois transport"
    ],
    "correct": 1,
    "explanation": "Le second push place le transport au sommet pour que le cœur puisse le lire.",
    "detail": "Le CE effectue un routage IP normal ; le PE ingress identifie la VRF par son interface entrante, choisit la route distante et son label VPN annoncé par le PE egress, puis résout la loopback du PE distant dans la FLIB de transport. Route du site A de PE3 dans VRF A de PE1 : next hop 3.3.3.3, label VPN 410 ; résoudre next hop dans la FLIB pour obtenir 13.",
    "courseSection": "ch11"
  },
  {
    "id": "r307-103",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "R2 reçoit [21,410] et swap 21→31. Sortie ?",
    "options": [
      "[410,31]",
      "[31]",
      "[31,410]",
      "[21,31]"
    ],
    "correct": 2,
    "explanation": "Le P ne modifie que le label de transport, laissant le service VPN intact.",
    "detail": "Exemple dérivé du TD 5 : PE1→PE2 label transport 12 ; PE1→PE3 label 13 ; PE2→PE1 21 ; PE2→PE3 23 ; PE3→PE1 31 ; PE3→PE2 32. Après PHP, le PE egress reçoit le label VPN, l'utilise pour identifier la VRF (modèle du cours), puis achemine par IP vers le CE.",
    "courseSection": "ch11"
  },
  {
    "id": "r307-104",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "Après PHP sur [31,410], que reçoit le PE egress ?",
    "options": [
      "[31]",
      "[31,410]",
      "IP sans aucun label",
      "[410]"
    ],
    "correct": 3,
    "explanation": "Le pop retire seulement le sommet ; le PE utilise ensuite le label VPN.",
    "detail": "Après PHP, le PE egress reçoit le label VPN, l'utilise pour identifier la VRF (modèle du cours), puis achemine par IP vers le CE. Le CE effectue un routage IP normal ; le PE ingress identifie la VRF par son interface entrante, choisit la route distante et son label VPN annoncé par le PE egress, puis résout la loopback du PE distant dans la FLIB de transport.",
    "courseSection": "ch11"
  },
  {
    "id": "r307-105",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "PE1→PE3 transport 13, PE3 VRF A 410. Site A distant : pile ?",
    "options": [
      "[13,410]",
      "[410,13]",
      "[13,128]",
      "[31,410]"
    ],
    "correct": 0,
    "explanation": "Le transport mène à PE3 ; le label VPN est celui annoncé par PE3 pour A.",
    "detail": "Le CE effectue un routage IP normal ; le PE ingress identifie la VRF par son interface entrante, choisit la route distante et son label VPN annoncé par le PE egress, puis résout la loopback du PE distant dans la FLIB de transport. Exemple dérivé du TD 5 : PE1→PE2 label transport 12 ; PE1→PE3 label 13 ; PE2→PE1 21 ; PE2→PE3 23 ; PE3→PE1 31 ; PE3→PE2 32.",
    "courseSection": "ch11"
  },
  {
    "id": "r307-106",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "Retour PE3→PE1 transport 31, PE1 VRF A 128. Pile ?",
    "options": [
      "[31,410]",
      "[31,128]",
      "[13,410]",
      "[128,31]"
    ],
    "correct": 1,
    "explanation": "Le sens du transport et le PE qui attribue le label VPN ont changé.",
    "detail": "Exemple dérivé du TD 5 : PE1→PE2 label transport 12 ; PE1→PE3 label 13 ; PE2→PE1 21 ; PE2→PE3 23 ; PE3→PE1 31 ; PE3→PE2 32. Pour remplir un exercice, commencer par les routes de transport, ensuite VRF locales puis distantes, et vérifier chaque sens en traçant la pile.",
    "courseSection": "ch11"
  },
  {
    "id": "r307-107",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "PE1→PE3 transport 13, PE3 B=420. Site B distant : pile ?",
    "options": [
      "[420,13]",
      "[31,64]",
      "[13,420]",
      "[13,410]"
    ],
    "correct": 2,
    "explanation": "Les VPN partagent le tunnel extérieur mais utilisent des labels intérieurs distincts.",
    "detail": "Le CE effectue un routage IP normal ; le PE ingress identifie la VRF par son interface entrante, choisit la route distante et son label VPN annoncé par le PE egress, puis résout la loopback du PE distant dans la FLIB de transport. Push intérieur VPN puis extérieur transport.",
    "courseSection": "ch11"
  },
  {
    "id": "r307-108",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "Dans l'IP-VPN du cours, quel élément indique au PE egress la VRF à consulter ?",
    "options": [
      "Le TOS seul",
      "Le RT du paquet IP",
      "Le RD dans l'en-tête MPLS",
      "Le label VPN à l'arrivée"
    ],
    "correct": 3,
    "explanation": "Le label intérieur désigne le contexte de service ; RD et RT servent au contrôle.",
    "detail": "Le CE effectue un routage IP normal ; le PE ingress identifie la VRF par son interface entrante, choisit la route distante et son label VPN annoncé par le PE egress, puis résout la loopback du PE distant dans la FLIB de transport. Après PHP, le PE egress reçoit le label VPN, l'utilise pour identifier la VRF (modèle du cours), puis achemine par IP vers le CE.",
    "courseSection": "ch11"
  },
  {
    "id": "r307-109",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "Quel équipement route le paquet IP final vers le CE distant ?",
    "options": [
      "Le PE egress",
      "Le premier P du cœur",
      "Le route reflector nécessairement",
      "L'IXP"
    ],
    "correct": 0,
    "explanation": "Après traitement du label VPN, le PE utilise la VRF et son interface cliente.",
    "detail": "Le CE effectue un routage IP normal ; le PE ingress identifie la VRF par son interface entrante, choisit la route distante et son label VPN annoncé par le PE egress, puis résout la loopback du PE distant dans la FLIB de transport. Après PHP, le PE egress reçoit le label VPN, l'utilise pour identifier la VRF (modèle du cours), puis achemine par IP vers le CE.",
    "courseSection": "ch11"
  },
  {
    "id": "r307-110",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "Quelle première action pour remplir les tables du TD IP-VPN ?",
    "options": [
      "Ajouter un NAT global",
      "Établir les chemins de transport et next hops vers les loopbacks PE",
      "Attribuer au hasard tous les labels sortants sans vérification",
      "Supprimer les VRF locales"
    ],
    "correct": 1,
    "explanation": "Une fois le transport établi, les VRF et labels VPN peuvent résoudre les destinations distantes.",
    "detail": "Route du site A de PE3 dans VRF A de PE1 : next hop 3.3.3.3, label VPN 410 ; résoudre next hop dans la FLIB pour obtenir 13. Pour remplir un exercice, commencer par les routes de transport, ensuite VRF locales puis distantes, et vérifier chaque sens en traçant la pile.",
    "courseSection": "ch11"
  },
  {
    "id": "r307-111",
    "chapter": "Ethernet WAN, VPLS et synthèse",
    "question": "Que fournit VPLS ?",
    "options": [
      "Un circuit physique dédié par hôte",
      "Un protocole IGP",
      "Un service multipoint Ethernet de niveau 2",
      "Un service de routage IP de niveau 3 uniquement"
    ],
    "correct": 2,
    "explanation": "Les sites du client ont l'impression d'être dans un même LAN.",
    "detail": "VPLS fournit un service multipoint de niveau 2 : tous les sites apparaissent comme un LAN. Le WAN Ethernet peut prolonger Ethernet natif dans un réseau métropolitain (Provider Bridged Networks) ou utiliser MPLS.",
    "courseSection": "ch12"
  },
  {
    "id": "r307-112",
    "chapter": "Ethernet WAN, VPLS et synthèse",
    "question": "Dans VPLS, quel équipement apprend les MAC des clients par instance ?",
    "options": [
      "P",
      "Serveur DNS",
      "IGP",
      "PE"
    ],
    "correct": 3,
    "explanation": "Le bord opérateur effectue l'apprentissage Ethernet, le cœur commute les labels.",
    "detail": "Le PE apprend les MAC source par instance VPLS, commute sur MAC destination et diffuse les destinations inconnues ou broadcasts aux ports appropriés. Le WAN Ethernet peut prolonger Ethernet natif dans un réseau métropolitain (Provider Bridged Networks) ou utiliser MPLS.",
    "courseSection": "ch12"
  },
  {
    "id": "r307-113",
    "chapter": "Ethernet WAN, VPLS et synthèse",
    "question": "Quel champ sert à apprendre une entrée MAC ?",
    "options": [
      "MAC source de la trame reçue",
      "MAC destination seule",
      "RD BGP",
      "TTL MPLS"
    ],
    "correct": 0,
    "explanation": "Comme un switch, le PE associe la MAC source au port ou pseudowire d'arrivée.",
    "detail": "Le split horizon évite de retransmettre une trame reçue d'un pseudowire vers les autres pseudowires du même maillage. VPLS fournit un service multipoint de niveau 2 : tous les sites apparaissent comme un LAN.",
    "courseSection": "ch12"
  },
  {
    "id": "r307-114",
    "chapter": "Ethernet WAN, VPLS et synthèse",
    "question": "Que fait VPLS pour une destination MAC inconnue ?",
    "options": [
      "Abandonne toujours",
      "Diffuse vers les sorties appropriées de l'instance",
      "Toutes les VRF reçoivent la trame",
      "Calcule un RD"
    ],
    "correct": 1,
    "explanation": "L'inconnu unicast est diffusé dans le domaine Ethernet selon les règles de commutation.",
    "detail": "Le PE apprend les MAC source par instance VPLS, commute sur MAC destination et diffuse les destinations inconnues ou broadcasts aux ports appropriés. Choix : L3 pour déléguer le routage, L2 pour maintenir un domaine Ethernet sous contrôle client ; les deux peuvent coexister.",
    "courseSection": "ch12"
  },
  {
    "id": "r307-115",
    "chapter": "Ethernet WAN, VPLS et synthèse",
    "question": "Un IP-VPN L3 sans route applicable fait quoi ?",
    "options": [
      "Apprend une MAC de destination inconnue à la place",
      "Crée un pseudowire",
      "Rejette le paquet",
      "Diffuse le paquet IP sur tous les VPN"
    ],
    "correct": 2,
    "explanation": "Le transfert L3 exige une route applicable, contrairement au flooding Ethernet.",
    "detail": "IP-VPN, à l'inverse, a des VRF de routes IP et rejette un paquet sans route applicable. Le cœur P transporte par labels, sans apprendre les MAC clientes.",
    "courseSection": "ch12"
  },
  {
    "id": "r307-116",
    "chapter": "Ethernet WAN, VPLS et synthèse",
    "question": "Trois PE en maillage complet : combien de paires de pseudowires ?",
    "options": [
      "6",
      "2",
      "9",
      "3"
    ],
    "correct": 3,
    "explanation": "3×2/2=3 paires, correspondant à 6 directions.",
    "detail": "Dans le modèle VPLS du CM, les PE d'une instance sont connectés en maillage complet de pseudowires bidirectionnels. Pour n PE, n(n−1)/2 paires de pseudowires (n(n−1) sens).",
    "courseSection": "ch12"
  },
  {
    "id": "r307-117",
    "chapter": "Ethernet WAN, VPLS et synthèse",
    "question": "Cinq PE dans une instance VPLS : combien de paires de pseudowires ?",
    "options": [
      "10",
      "20",
      "5",
      "25"
    ],
    "correct": 0,
    "explanation": "5×4/2=10 paires ; chaque paire relie deux PE distincts.",
    "detail": "Dans le modèle VPLS du CM, les PE d'une instance sont connectés en maillage complet de pseudowires bidirectionnels. Le PE apprend les MAC source par instance VPLS, commute sur MAC destination et diffuse les destinations inconnues ou broadcasts aux ports appropriés.",
    "courseSection": "ch12"
  },
  {
    "id": "r307-118",
    "chapter": "Ethernet WAN, VPLS et synthèse",
    "question": "Pourquoi le split horizon est-il utile avec un maillage VPLS ?",
    "options": [
      "Chiffrer les trames",
      "Éviter les boucles entre pseudowires",
      "Créer un RD distinct",
      "Changer le coût OSPF"
    ],
    "correct": 1,
    "explanation": "En interdisant le renvoi PW vers PW du même maillage, on évite la rediffusion cyclique.",
    "detail": "Le split horizon évite de retransmettre une trame reçue d'un pseudowire vers les autres pseudowires du même maillage. Dans le modèle VPLS du CM, les PE d'une instance sont connectés en maillage complet de pseudowires bidirectionnels.",
    "courseSection": "ch12"
  },
  {
    "id": "r307-119",
    "chapter": "Ethernet WAN, VPLS et synthèse",
    "question": "En VPLS, qui conserve le contrôle du routage IP ?",
    "options": [
      "Le CDN",
      "Le route reflector uniquement",
      "L'entreprise cliente",
      "Le cœur P uniquement"
    ],
    "correct": 2,
    "explanation": "L'opérateur fournit une connectivité de couche 2 ; le client décide de sa couche 3.",
    "detail": "Le client garde le contrôle de son routage IP. Choix : L3 pour déléguer le routage, L2 pour maintenir un domaine Ethernet sous contrôle client ; les deux peuvent coexister.",
    "courseSection": "ch12"
  },
  {
    "id": "r307-120",
    "chapter": "Ethernet WAN, VPLS et synthèse",
    "question": "Quel service choisir pour déléguer le routage IP entre nombreux sites ?",
    "options": [
      "VPLS obligatoirement",
      "Une liaison Ethernet sans routeur obligatoirement",
      "Un IXP personnel",
      "IP-VPN L3"
    ],
    "correct": 3,
    "explanation": "L'IP-VPN permet au PE de gérer les routes des sites client dans une VRF.",
    "detail": "Choix : L3 pour déléguer le routage, L2 pour maintenir un domaine Ethernet sous contrôle client ; les deux peuvent coexister. VPLS fournit un service multipoint de niveau 2 : tous les sites apparaissent comme un LAN.",
    "courseSection": "ch12"
  },
  {
    "id": "r307-vis-flib",
    "chapter": "Lecture de FLIB et recherche de préfixe",
    "question": "Un paquet déjà étiqueté 24 a pour IP destination 30.0.5.9. Quel label sortant ?",
    "options": [
      "37",
      "pop",
      "25",
      "39"
    ],
    "correct": 0,
    "explanation": "Avec un label entrant, la FLIB sélectionne la ligne 24 : swap vers 37. Le /24 ne remplace pas cette recherche MPLS.",
    "courseSection": "ch5",
    "detail": "Un paquet IP non étiqueté est classé par FEC ; un paquet MPLS est traité selon le label de sommet.",
    "image": "assets/visuals/r307/flib.png",
    "imageAlt": "Table de commutation MPLS (exemple). Label entrant ; FEC ; Label sortant ; Interface ; 24 ; 30.0.0.0/16 ; 37 (swap) ; e1 ; 25 ; 30.0.5.0/24 ; pop ; e2 ; 26 ; 50.0.0.0/16 ; 39 (swap) ; e1",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r307-vis-ldp",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "Quel label sortant R1 utilise pour cette FEC ?",
    "options": [
      "37",
      "52",
      "24",
      "0"
    ],
    "correct": 0,
    "explanation": "Le label sortant est celui annoncé par R2, next hop IGP ; le label local de R1 n'est pas le label attendu par son voisin.",
    "courseSection": "ch6",
    "detail": "Le prochain saut IGP de R1 est R2. Les deux voisins annoncent un label pour la même FEC.",
    "image": "assets/visuals/r307/ldp.png",
    "imageAlt": "LDP : choisir le mapping du prochain saut. R1 label local 24, prochain saut IGP R2 mapping 37, R3 mapping 52, FEC 30.0.0.0/16.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r307-vis-cspf",
    "chapter": "Traffic engineering : SPF, CSPF et TED",
    "question": "Un LSP de 0,6 Gbit/s est demandé. Quel chemin CSPF est admissible ?",
    "options": [
      "A → C → D",
      "A → B → D",
      "Les deux",
      "Aucun"
    ],
    "correct": 0,
    "explanation": "Le chemin par B est moins coûteux mais sa capacité réservable est inférieure à 0,6 Gbit/s. CSPF garde le chemin par C.",
    "courseSection": "ch7",
    "detail": "Les valeurs indiquent coût total et capacité réservable minimale de chaque chemin.",
    "image": "assets/visuals/r307/cspf.png",
    "imageAlt": "Deux chemins pour un LSP. A ; Entrée ; B ; Coût total 2 • 0 ; 4 Gbit/s ; C ; Coût total 4 • 0 ; 8 Gbit/s ; D ; Sortie",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r307-vis-vpn-stack",
    "chapter": "IP-VPN : pile de labels et tables du TD",
    "question": "Quel numéro est le label VPN conservé dans le cœur et lu par PE3 ?",
    "options": [
      "410",
      "13",
      "31",
      "Aucun"
    ],
    "correct": 0,
    "explanation": "13 et 31 sont des labels de transport successifs. Le label interne 410 identifie le contexte VPN à PE3.",
    "courseSection": "ch11",
    "detail": "Les labels sont indiqués sommet extérieur / intérieur, vers le site distant.",
    "image": "assets/visuals/r307/vpn-stack.png",
    "imageAlt": "Pile MPLS d'un IP-VPN. CE-A ; IP ; PE1 ; 13 / 410 ; P ; 31 / 410 ; PE3 ; 410 ; CE-A2 ; IP",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "r307-vis-pdf-vc",
    "chapter": "Circuit virtuel et labels locaux",
    "question": "Sur la figure, deux flux de couleurs différentes peuvent partager un lien. Comment le commutateur les distingue-t-il ?",
    "options": [
      "Par leurs labels associés aux interfaces",
      "Uniquement par la couleur réelle du câble",
      "Par leur adresse MAC source exclusivement",
      "Par le TTL seul"
    ],
    "correct": 0,
    "explanation": "Les associations interface/label permettent de commuter chaque circuit virtuel indépendamment.",
    "courseSection": "ch3",
    "detail": "Pour retrouver ce visuel et son contexte, consulter coursR307_2026-2027_anime.pdf, page 64, ou le chapitre lié.",
    "image": "assets/visuals/r307/pdf-vc.jpg",
    "imageAlt": "Commutation par circuits virtuels. Les couleurs distinguent plusieurs flux et les tables associent labels d’entrée et de sortie.",
    "imageCaption": "Extrait du support (page 64) — cliquer pour agrandir."
  },
  {
    "id": "r307-vis-pdf-mpls-domaine",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "À quelle frontière du domaine de la figure ajoute-t-on normalement le premier label ?",
    "options": [
      "Au LSR ingress",
      "Au LSR egress",
      "Au dernier PC destinataire",
      "Au serveur DNS"
    ],
    "correct": 0,
    "explanation": "Le LSR ingress classe le paquet dans une FEC et pousse le label du LSP.",
    "courseSection": "ch4",
    "detail": "Pour retrouver ce visuel et son contexte, consulter coursR307_2026-2027_anime.pdf, page 71, ou le chapitre lié.",
    "image": "assets/visuals/r307/pdf-mpls-domaine.jpg",
    "imageAlt": "Domaine MPLS et LSP. Le schéma distingue le routeur d’entrée, les LSR internes et le routeur de sortie.",
    "imageCaption": "Extrait du support (page 71) — cliquer pour agrandir."
  },
  {
    "id": "r307-vis-pdf-label-operations",
    "chapter": "MPLS : architecture, FEC et en-tête",
    "question": "Dans la ligne SWAP de la figure, quel changement observe-t-on ?",
    "options": [
      "Le label du sommet est remplacé",
      "Une seconde adresse IP est supprimée",
      "Toute la pile est obligatoirement supprimée",
      "Le label courant est conservé sans changement"
    ],
    "correct": 0,
    "explanation": "Le swap remplace le label de sommet par le label sortant indiqué dans la FLIB.",
    "courseSection": "ch4",
    "detail": "Pour retrouver ce visuel et son contexte, consulter coursR307_2026-2027_anime.pdf, page 75, ou le chapitre lié.",
    "image": "assets/visuals/r307/pdf-label-operations.jpg",
    "imageAlt": "PUSH, SWAP et POP. La figure compare les trois opérations et la pile de labels.",
    "imageCaption": "Extrait du support (page 75) — cliquer pour agrandir."
  },
  {
    "id": "r307-vis-pdf-ldp",
    "chapter": "Contrôle MPLS : IGP, LDP et construction FLIB",
    "question": "Dans la figure, que distribue LDP aux voisins pour une FEC ?",
    "options": [
      "Une association entre FEC et label",
      "Une adresse MAC commune à tous les routeurs",
      "Un mot de passe BGP",
      "Un câble virtuel dédié"
    ],
    "correct": 0,
    "explanation": "Un LSR annonce son label local pour une FEC ; ses voisins l’utilisent comme label sortant si ce LSR est le prochain saut.",
    "courseSection": "ch6",
    "detail": "Pour retrouver ce visuel et son contexte, consulter coursR307_2026-2027_anime.pdf, page 78, ou le chapitre lié.",
    "image": "assets/visuals/r307/pdf-ldp.jpg",
    "imageAlt": "Distribution des labels LDP. Exemple de labels annoncés entre LSR voisins pour une même FEC.",
    "imageCaption": "Extrait du support (page 78) — cliquer pour agrandir."
  }
];
