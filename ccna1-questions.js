window.QUESTIONS = [
  {
    "id": "ccna1-001",
    "chapter": "Réseaux et équipements",
    "question": "Quel équipement relie deux réseaux IP distincts ?",
    "options": [
      "Routeur",
      "Hub",
      "Point d'accès seul",
      "PC sans routage"
    ],
    "correct": 0,
    "explanation": "Le routeur consulte la destination IP pour choisir un prochain saut.",
    "detail": "Les équipements intermédiaires dirigent les échanges : le switch connecte des interfaces dans un LAN et commute les trames Ethernet ; le routeur relie des réseaux IP et choisit le prochain saut ; le point d'accès relie les stations Wi-Fi au réseau de distribution ; un pare-feu applique des règles de filtrage. Si les salles sont des réseaux IP distincts, ajouter un routeur ou un équipement L3 pour les relier.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna1-002",
    "chapter": "Réseaux et équipements",
    "question": "Quel équipement L2 apprend les MAC des machines ?",
    "options": [
      "Répéteur",
      "Switch",
      "Routeur purement L3",
      "Modem seul"
    ],
    "correct": 1,
    "explanation": "Le switch associe les adresses MAC sources à ses ports.",
    "detail": "Une panne d'un câble isole un PC, mais une panne du switch central peut interrompre tous ses ports. Les équipements intermédiaires dirigent les échanges : le switch connecte des interfaces dans un LAN et commute les trames Ethernet ; le routeur relie des réseaux IP et choisit le prochain saut ; le point d'accès relie les stations Wi-Fi au réseau de distribution ; un pare-feu applique des règles de filtrage.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna1-003",
    "chapter": "Réseaux et équipements",
    "question": "Un point d'accès Wi-Fi sert principalement à quoi ?",
    "options": [
      "Convertir tous les paquets en TCP",
      "Remplacer le DNS",
      "Relier les stations sans fil au réseau",
      "Attribuer chaque route Internet"
    ],
    "correct": 2,
    "explanation": "Le point d'accès fournit une connectivité radio et relie les stations au réseau.",
    "detail": "Les équipements intermédiaires dirigent les échanges : le switch connecte des interfaces dans un LAN et commute les trames Ethernet ; le routeur relie des réseaux IP et choisit le prochain saut ; le point d'accès relie les stations Wi-Fi au réseau de distribution ; un pare-feu applique des règles de filtrage. Un réseau relie des systèmes pour échanger des données.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna1-004",
    "chapter": "Réseaux et équipements",
    "question": "Un WAN est destiné à quoi ?",
    "options": [
      "Connecter uniquement deux ports d'un switch",
      "Fournir uniquement des adresses MAC",
      "Remplacer les protocoles IP",
      "Relier des réseaux éloignés"
    ],
    "correct": 3,
    "explanation": "Le WAN interconnecte des sites sur une zone étendue.",
    "detail": "Un LAN couvre un périmètre local, un WAN relie des sites éloignés ; Internet est un ensemble de réseaux interconnectés. Les équipements intermédiaires dirigent les échanges : le switch connecte des interfaces dans un LAN et commute les trames Ethernet ; le routeur relie des réseaux IP et choisit le prochain saut ; le point d'accès relie les stations Wi-Fi au réseau de distribution ; un pare-feu applique des règles de filtrage.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna1-005",
    "chapter": "Réseaux et équipements",
    "question": "Dans une étoile simple, si le câble de PC-A est coupé ?",
    "options": [
      "PC-A est isolé, les autres peuvent continuer",
      "Tous les PC sont forcément coupés",
      "Le switch change de MAC",
      "Le routeur perd toutes ses routes"
    ],
    "correct": 0,
    "explanation": "Les liens indépendants évitent qu'une panne de câble unique ne touche tous les hôtes.",
    "detail": "Une panne d'un câble isole un PC, mais une panne du switch central peut interrompre tous ses ports. Quatre propriétés fondamentales : la tolérance aux pannes (continuer malgré une panne), l'évolutivité (ajouter des utilisateurs), la QoS (différencier les traitements, par exemple la voix), la sécurité (confidentialité, intégrité, disponibilité).",
    "courseSection": "ch1"
  },
  {
    "id": "ccna1-006",
    "chapter": "Réseaux et équipements",
    "question": "La tolérance aux pannes implique quoi ?",
    "options": [
      "Un seul chemin physique",
      "Une continuité de service malgré certaines défaillances",
      "Une bande passante infinie",
      "Une adresse IP unique pour tous"
    ],
    "correct": 1,
    "explanation": "La redondance contrôlée réduit l'effet d'une panne.",
    "detail": "Quatre propriétés fondamentales : la tolérance aux pannes (continuer malgré une panne), l'évolutivité (ajouter des utilisateurs), la QoS (différencier les traitements, par exemple la voix), la sécurité (confidentialité, intégrité, disponibilité). Une redondance contrôlée améliore la disponibilité.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna1-007",
    "chapter": "Réseaux et équipements",
    "question": "Quel critère concerne la possibilité d'ajouter des utilisateurs ?",
    "options": [
      "CRC",
      "Confidentialité",
      "Évolutivité",
      "Gigue"
    ],
    "correct": 2,
    "explanation": "Un réseau évolutif accepte la croissance sans refonte disproportionnée.",
    "detail": "Quatre propriétés fondamentales : la tolérance aux pannes (continuer malgré une panne), l'évolutivité (ajouter des utilisateurs), la QoS (différencier les traitements, par exemple la voix), la sécurité (confidentialité, intégrité, disponibilité). Un réseau relie des systèmes pour échanger des données.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna1-008",
    "chapter": "Réseaux et équipements",
    "question": "La QoS sert notamment à quoi ?",
    "options": [
      "Chiffrer toutes les trames",
      "Attribuer les MAC",
      "Remplacer le routage",
      "Différencier le traitement des flux selon leurs besoins"
    ],
    "correct": 3,
    "explanation": "La voix peut nécessiter un traitement sensible aux délais, distinct d'un transfert de fichier.",
    "detail": "Quatre propriétés fondamentales : la tolérance aux pannes (continuer malgré une panne), l'évolutivité (ajouter des utilisateurs), la QoS (différencier les traitements, par exemple la voix), la sécurité (confidentialité, intégrité, disponibilité). Un modem ou ONT termine un accès opérateur selon sa technologie.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna1-009",
    "chapter": "IOS : prise en main d'un switch et d'un PC",
    "question": "Dans S1>, quelle commande ouvre S1# ?",
    "options": [
      "enable",
      "configure terminal",
      "interface vlan 1",
      "exit"
    ],
    "correct": 0,
    "explanation": "enable passe de l'EXEC utilisateur à l'EXEC privilégié.",
    "detail": "En mode user EXEC (S1>), on dispose de commandes de consultation limitées. enable ouvre le mode privilégié (S1#), configure terminal ouvre le mode configuration globale (S1(config)#). interface, line console et line vty ouvrent des sous-modes. exit remonte d'un niveau, end revient au privilégié, ? donne les options possibles ; Tab complète une commande non ambiguë. La startup-config est la configuration mémorisée pour le prochain démarrage ; copy running-config startup-config enregistre les changements. show running-config et show startup-config servent à comparer. hostname nomme l'équipement ; enable secret protège le mode privilégié.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna1-010",
    "chapter": "IOS : prise en main d'un switch et d'un PC",
    "question": "Depuis S1#, quelle commande ouvre le mode global ?",
    "options": [
      "copy startup-config running-config",
      "configure terminal",
      "show running-config",
      "login"
    ],
    "correct": 1,
    "explanation": "La configuration globale permet de modifier les paramètres généraux.",
    "detail": "En mode user EXEC (S1>), on dispose de commandes de consultation limitées. enable ouvre le mode privilégié (S1#), configure terminal ouvre le mode configuration globale (S1(config)#). interface, line console et line vty ouvrent des sous-modes. exit remonte d'un niveau, end revient au privilégié, ? donne les options possibles ; Tab complète une commande non ambiguë. La startup-config est la configuration mémorisée pour le prochain démarrage ; copy running-config startup-config enregistre les changements. show running-config et show startup-config servent à comparer. hostname nomme l'équipement ; enable secret protège le mode privilégié.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna1-011",
    "chapter": "IOS : prise en main d'un switch et d'un PC",
    "question": "Depuis S1(config-if)#, quelle commande retourne directement à S1# ?",
    "options": [
      "hostname",
      "show version",
      "end",
      "exit"
    ],
    "correct": 2,
    "explanation": "end revient au mode privilégié depuis un sous-mode de configuration.",
    "detail": "En mode user EXEC (S1>), on dispose de commandes de consultation limitées. enable ouvre le mode privilégié (S1#), configure terminal ouvre le mode configuration globale (S1(config)#). interface, line console et line vty ouvrent des sous-modes. exit remonte d'un niveau, end revient au privilégié, ? donne les options possibles ; Tab complète une commande non ambiguë. La startup-config est la configuration mémorisée pour le prochain démarrage ; copy running-config startup-config enregistre les changements. show running-config et show startup-config servent à comparer. hostname nomme l'équipement ; enable secret protège le mode privilégié.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna1-012",
    "chapter": "IOS : prise en main d'un switch et d'un PC",
    "question": "Quelle commande sauvegarde la configuration active pour le prochain démarrage ?",
    "options": [
      "copy startup-config running-config",
      "show startup-config",
      "reload",
      "copy running-config startup-config"
    ],
    "correct": 3,
    "explanation": "La running-config est copiée vers la configuration persistante.",
    "detail": "La startup-config est la configuration mémorisée pour le prochain démarrage ; copy running-config startup-config enregistre les changements. show running-config et show startup-config servent à comparer. hostname nomme l'équipement ; enable secret protège le mode privilégié. En mode user EXEC (S1>), on dispose de commandes de consultation limitées. enable ouvre le mode privilégié (S1#), configure terminal ouvre le mode configuration globale (S1(config)#). interface, line console et line vty ouvrent des sous-modes. exit remonte d'un niveau, end revient au privilégié, ? donne les options possibles ; Tab complète une commande non ambiguë.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna1-013",
    "chapter": "IOS : prise en main d'un switch et d'un PC",
    "question": "Un switch L2 doit-il avoir une IP pour commuter des trames locales ?",
    "options": [
      "Non",
      "Oui, une IP sur chaque port",
      "Oui, une IP publique",
      "Oui, un serveur DNS obligatoire"
    ],
    "correct": 0,
    "explanation": "L'IP de gestion est distincte de la commutation L2.",
    "detail": "Sur un switch L2, ip default-gateway indique le routeur pour les connexions de gestion vers d'autres réseaux. En mode user EXEC (S1>), on dispose de commandes de consultation limitées. enable ouvre le mode privilégié (S1#), configure terminal ouvre le mode configuration globale (S1(config)#). interface, line console et line vty ouvrent des sous-modes. exit remonte d'un niveau, end revient au privilégié, ? donne les options possibles ; Tab complète une commande non ambiguë.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna1-014",
    "chapter": "IOS : prise en main d'un switch et d'un PC",
    "question": "Quelle interface logique peut porter l'IP de gestion d'un switch L2 ?",
    "options": [
      "router ospf 1",
      "interface vlan 1 dans un labo simple",
      "line console 0",
      "interface f0/1 toujours routée"
    ],
    "correct": 1,
    "explanation": "La SVI représente un VLAN et peut recevoir une adresse IP.",
    "detail": "Pour l'administrer à distance, configurer une SVI (interface vlan 1 dans un labo simple ; en production utiliser un VLAN de gestion prévu) dans le réseau de gestion. Un switch L2 commute sans adresse IP.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna1-015",
    "chapter": "IOS : prise en main d'un switch et d'un PC",
    "question": "Sur un switch L2 non routant, quelle commande règle sa passerelle de gestion IPv4 ?",
    "options": [
      "default-router 192.168.10.1",
      "gateway interface f0/1",
      "ip default-gateway 192.168.10.1",
      "ip route 192.168.10.1"
    ],
    "correct": 2,
    "explanation": "ip default-gateway dirige le trafic IP propre au switch hors du réseau local.",
    "detail": "Sur un switch L2, ip default-gateway indique le routeur pour les connexions de gestion vers d'autres réseaux. En mode user EXEC (S1>), on dispose de commandes de consultation limitées. enable ouvre le mode privilégié (S1#), configure terminal ouvre le mode configuration globale (S1(config)#). interface, line console et line vty ouvrent des sous-modes. exit remonte d'un niveau, end revient au privilégié, ? donne les options possibles ; Tab complète une commande non ambiguë.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna1-016",
    "chapter": "IOS : prise en main d'un switch et d'un PC",
    "question": "Une SVI est administrativement active mais down. Que vérifier en premier ?",
    "options": [
      "La résolution DNS publique",
      "La route BGP d'Internet",
      "Le port TCP 443",
      "L'existence du VLAN et un port actif dans ce VLAN"
    ],
    "correct": 3,
    "explanation": "L'état opérationnel de la SVI dépend notamment de l'état du VLAN et de ses ports.",
    "detail": "La SVI peut rester down malgré no shutdown si aucun port actif n'appartient au VLAN concerné. Si la SVI est down, vérifier VLAN et port physique.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna1-017",
    "chapter": "Modèles OSI et TCP/IP",
    "question": "Quelle couche OSI transporte les paquets IP ?",
    "options": [
      "3 réseau",
      "2 liaison",
      "4 transport",
      "7 application"
    ],
    "correct": 0,
    "explanation": "La couche réseau utilise l'adressage logique et le routage.",
    "detail": "TCP/IP regroupe principalement application (OSI 5–7), transport, Internet et accès réseau (OSI 1–2). OSI : 7 application, 6 présentation, 5 session, 4 transport, 3 réseau, 2 liaison, 1 physique.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna1-018",
    "chapter": "Modèles OSI et TCP/IP",
    "question": "Quelle couche utilise les ports TCP/UDP ?",
    "options": [
      "3 réseau",
      "4 transport",
      "1 physique",
      "2 liaison"
    ],
    "correct": 1,
    "explanation": "Les ports identifient les communications applicatives au niveau transport.",
    "detail": "La MAC désigne les interfaces du lien local ; l'IP désigne les extrémités du réseau routé ; le port TCP/UDP identifie un service ou une session de transport. OSI : 7 application, 6 présentation, 5 session, 4 transport, 3 réseau, 2 liaison, 1 physique.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna1-019",
    "chapter": "Modèles OSI et TCP/IP",
    "question": "Dans quel ordre vont les données lors de l'encapsulation ?",
    "options": [
      "Bits, segment, données, trame, paquet",
      "Paquet, segment, données, bits, trame",
      "Données, segment/datagramme, paquet, trame, bits",
      "Trame, paquet, bits, segment, données"
    ],
    "correct": 2,
    "explanation": "Chaque couche ajoute ses informations avant transmission.",
    "detail": "L'encapsulation ajoute des informations de contrôle : données d'application → segment TCP ou datagramme UDP → paquet IP → trame Ethernet → bits. Le transport peut ajouter un port destination 80 (HTTP non chiffré) ou 443 (HTTPS), IP ajoute l'adresse du serveur, Ethernet ajoute la MAC du prochain saut.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna1-020",
    "chapter": "Modèles OSI et TCP/IP",
    "question": "Le PDU de la couche liaison est généralement appelé ?",
    "options": [
      "Segment",
      "Bit",
      "Message DNS",
      "Trame"
    ],
    "correct": 3,
    "explanation": "La trame encapsule le paquet pour le lien local.",
    "detail": "Un switch L2 exploite le champ MAC de destination ; un routeur retire la trame entrante, traite IP, puis crée une trame adaptée au lien suivant. L'encapsulation ajoute des informations de contrôle : données d'application → segment TCP ou datagramme UDP → paquet IP → trame Ethernet → bits.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna1-021",
    "chapter": "Modèles OSI et TCP/IP",
    "question": "Sur Ethernet, quelle adresse est utilisée pour la commutation L2 ?",
    "options": [
      "MAC destination",
      "IP source",
      "Port TCP source",
      "Préfixe BGP"
    ],
    "correct": 0,
    "explanation": "Le switch cherche la MAC destination dans sa table.",
    "detail": "Le transport peut ajouter un port destination 80 (HTTP non chiffré) ou 443 (HTTPS), IP ajoute l'adresse du serveur, Ethernet ajoute la MAC du prochain saut. Un switch L2 exploite le champ MAC de destination ; un routeur retire la trame entrante, traite IP, puis crée une trame adaptée au lien suivant.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna1-022",
    "chapter": "Modèles OSI et TCP/IP",
    "question": "Vers un serveur distant, quelle MAC destination sur le premier LAN ?",
    "options": [
      "La MAC source du PC",
      "Celle de la passerelle locale",
      "Celle du serveur distant",
      "Celle du DNS"
    ],
    "correct": 1,
    "explanation": "Le premier saut est le routeur, qui reçoit la trame contenant l'IP distante.",
    "detail": "Un switch L2 exploite le champ MAC de destination ; un routeur retire la trame entrante, traite IP, puis crée une trame adaptée au lien suivant. La MAC de l'interface locale du routeur, mais l'IP destination reste 192.168.2.20.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna1-023",
    "chapter": "Modèles OSI et TCP/IP",
    "question": "Quelle information reste normalement la même à travers un routeur sans NAT ?",
    "options": [
      "TTL IPv4",
      "FCS Ethernet",
      "IP destination finale",
      "MAC destination de chaque trame"
    ],
    "correct": 2,
    "explanation": "Le paquet reste adressé à sa destination ; le routeur réduit TTL et renouvelle la trame.",
    "detail": "La MAC de l'interface locale du routeur, mais l'IP destination reste 192.168.2.20. Le transport peut ajouter un port destination 80 (HTTP non chiffré) ou 443 (HTTPS), IP ajoute l'adresse du serveur, Ethernet ajoute la MAC du prochain saut.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna1-024",
    "chapter": "Modèles OSI et TCP/IP",
    "question": "Quelles couches OSI le modèle TCP/IP regroupe principalement dans l'application ?",
    "options": [
      "1, 2 et 3",
      "2 et 4",
      "3 et 4",
      "5, 6 et 7"
    ],
    "correct": 3,
    "explanation": "Le modèle TCP/IP ne sépare généralement pas session, présentation et application.",
    "detail": "TCP/IP regroupe principalement application (OSI 5–7), transport, Internet et accès réseau (OSI 1–2). OSI : 7 application, 6 présentation, 5 session, 4 transport, 3 réseau, 2 liaison, 1 physique.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna1-025",
    "chapter": "Couche physique et supports",
    "question": "100 Mbit/s correspondent idéalement à combien de Mo/s décimaux ?",
    "options": [
      "12,5",
      "100",
      "800",
      "1,25"
    ],
    "correct": 0,
    "explanation": "Diviser le nombre de bits par 8 pour trouver les octets.",
    "detail": "Les liaisons Ethernet cuivre usuelles à 100/1000 Mbit/s sur canal approprié sont typiquement limitées à 100 m. 100 × 8 = 800 Mbit ; 800 / 100 = 8 secondes.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna1-026",
    "chapter": "Couche physique et supports",
    "question": "Un transfert de 200 Mo à 100 Mbit/s dure idéalement ?",
    "options": [
      "160 s",
      "16 s",
      "2 s",
      "8 s"
    ],
    "correct": 1,
    "explanation": "200×8=1600 Mbit, puis 1600/100=16 s.",
    "detail": "100 × 8 = 800 Mbit ; 800 / 100 = 8 secondes. Les liaisons Ethernet cuivre usuelles à 100/1000 Mbit/s sur canal approprié sont typiquement limitées à 100 m.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna1-027",
    "chapter": "Couche physique et supports",
    "question": "Quel support est insensible aux interférences électromagnétiques le long du trajet optique ?",
    "options": [
      "Wi-Fi",
      "Câble coaxial",
      "Fibre optique",
      "Cuivre UTP"
    ],
    "correct": 2,
    "explanation": "La fibre transporte la lumière, pas un signal électrique.",
    "detail": "La fibre transporte la lumière, résiste aux interférences électromagnétiques et existe en multimode (distance généralement plus courte) et monomode (liaisons plus longues selon optiques). Le Wi-Fi est un support partagé, sensible à la distance, aux obstacles et aux interférences.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna1-028",
    "chapter": "Couche physique et supports",
    "question": "Quelle fibre convient généralement aux longues distances ?",
    "options": [
      "Multimode uniquement",
      "Câble UTP",
      "Toute fibre quelle que soit l'optique",
      "Monomode"
    ],
    "correct": 3,
    "explanation": "La monomode est adaptée aux longues portées avec les modules optiques correspondants.",
    "detail": "La fibre transporte la lumière, résiste aux interférences électromagnétiques et existe en multimode (distance généralement plus courte) et monomode (liaisons plus longues selon optiques). Le Wi-Fi est un support partagé, sensible à la distance, aux obstacles et aux interférences.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna1-029",
    "chapter": "Couche physique et supports",
    "question": "Full duplex signifie ?",
    "options": [
      "Émission et réception simultanées",
      "Émission uniquement",
      "Alternance des émissions",
      "Deux adresses IP sur un port"
    ],
    "correct": 0,
    "explanation": "Les deux sens fonctionnent simultanément sur un lien full duplex.",
    "detail": "Full duplex : émission et réception simultanées ; half duplex : alternance sur un médium partagé. Sur IOS, show interfaces permet d'observer vitesse, duplex, erreurs CRC, pertes et état physique.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna1-030",
    "chapter": "Couche physique et supports",
    "question": "Quelle limite de canal cuivre trouve-t-on typiquement en Ethernet 100/1000 Mbit/s ?",
    "options": [
      "100 km",
      "100 m",
      "1 m",
      "10 km"
    ],
    "correct": 1,
    "explanation": "Les normes usuelles sur paire torsadée prévoient un canal de 100 m adapté.",
    "detail": "Les liaisons Ethernet cuivre usuelles à 100/1000 Mbit/s sur canal approprié sont typiquement limitées à 100 m. Le cuivre à paires torsadées (UTP ou blindé) limite les interférences.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna1-031",
    "chapter": "Couche physique et supports",
    "question": "Des erreurs CRC augmentent sur un port. Quelle piste initiale ?",
    "options": [
      "Préfixe BGP",
      "Port HTTP du serveur",
      "Support physique, transceiver ou paramètres du lien",
      "Nom DNS"
    ],
    "correct": 2,
    "explanation": "Les CRC indiquent des trames endommagées, donc examiner d'abord le lien.",
    "detail": "Des CRC croissantes peuvent signaler un câble, un transceiver ou un autre problème physique ; un mauvais duplex peut provoquer des performances anormales. Sur IOS, show interfaces permet d'observer vitesse, duplex, erreurs CRC, pertes et état physique.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna1-032",
    "chapter": "Couche physique et supports",
    "question": "La latence mesure quoi ?",
    "options": [
      "La quantité maximale de bits par seconde",
      "La puissance optique seule",
      "Le nombre de MAC",
      "Le temps de transit"
    ],
    "correct": 3,
    "explanation": "Un lien peut avoir un débit élevé et un délai important.",
    "detail": "La latence est le délai de transit, distinct du débit. La bande passante nominale décrit la capacité théorique en bit/s ; le débit effectif tient compte des surcharges, erreurs, délais et autres flux ; le débit utile ne compte que les données utiles.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna1-033",
    "chapter": "Numération binaire et hexadécimale",
    "question": "10101100 en décimal vaut ?",
    "options": [
      "172",
      "170",
      "192",
      "168"
    ],
    "correct": 0,
    "explanation": "128+32+8+4=172.",
    "detail": "Pour convertir 172, décomposer 128 + 32 + 8 + 4 = 10101100. Un octet contient huit bits de poids 128, 64, 32, 16, 8, 4, 2, 1.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna1-034",
    "chapter": "Numération binaire et hexadécimale",
    "question": "Quel binaire correspond à 192 ?",
    "options": [
      "11001100",
      "11000000",
      "10100000",
      "11100000"
    ],
    "correct": 1,
    "explanation": "192=128+64.",
    "detail": "Pour convertir 11000000, additionner 128 + 64 = 192. Un octet contient huit bits de poids 128, 64, 32, 16, 8, 4, 2, 1.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna1-035",
    "chapter": "Numération binaire et hexadécimale",
    "question": "Quelle valeur décimale correspond à 11100000 ?",
    "options": [
      "240",
      "128",
      "224",
      "192"
    ],
    "correct": 2,
    "explanation": "128+64+32=224.",
    "detail": "La valeur décimale est la somme des poids associés aux 1. Il permet de trouver l'adresse réseau IPv4 en effaçant les bits hôtes : 170 (10101010) AND 224 (11100000) = 160 (10100000).",
    "courseSection": "ch5"
  },
  {
    "id": "ccna1-036",
    "chapter": "Numération binaire et hexadécimale",
    "question": "Que vaut 0xAF en décimal ?",
    "options": [
      "160",
      "190",
      "154",
      "175"
    ],
    "correct": 3,
    "explanation": "A=10, F=15, donc 10×16+15=175.",
    "detail": "Le ET logique (AND) vaut 1 uniquement si les deux bits valent 1. B = 1011 et 6 = 0110, donc 10110110.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna1-037",
    "chapter": "Numération binaire et hexadécimale",
    "question": "Quel binaire correspond à 0xB6 ?",
    "options": [
      "10110110",
      "11010110",
      "10100110",
      "10111010"
    ],
    "correct": 0,
    "explanation": "B=1011 et 6=0110.",
    "detail": "B = 1011 et 6 = 0110, donc 10110110. Un octet contient huit bits de poids 128, 64, 32, 16, 8, 4, 2, 1.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna1-038",
    "chapter": "Numération binaire et hexadécimale",
    "question": "Combien de chiffres hexadécimaux représentent une MAC de 48 bits ?",
    "options": [
      "48",
      "12",
      "6",
      "16"
    ],
    "correct": 1,
    "explanation": "Chaque chiffre hexadécimal représente quatre bits.",
    "detail": "Un chiffre hexadécimal représente quatre bits : 0–9 puis A=10 à F=15. Une MAC Ethernet de 48 bits utilise 12 chiffres hexadécimaux.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna1-039",
    "chapter": "Numération binaire et hexadécimale",
    "question": "Quel est le résultat de 10101010 AND 11100000 ?",
    "options": [
      "10101010",
      "00000000",
      "10100000",
      "11101010"
    ],
    "correct": 2,
    "explanation": "Le AND conserve uniquement les bits à 1 simultanément.",
    "detail": "Il permet de trouver l'adresse réseau IPv4 en effaçant les bits hôtes : 170 (10101010) AND 224 (11100000) = 160 (10100000). Le ET logique (AND) vaut 1 uniquement si les deux bits valent 1.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna1-040",
    "chapter": "Numération binaire et hexadécimale",
    "question": "Combien de bits contient 2001:0db8:0000:0000:0000:0000:0000:0001 ?",
    "options": [
      "64",
      "32",
      "256",
      "128"
    ],
    "correct": 3,
    "explanation": "Huit groupes de quatre chiffres hexadécimaux, soit huit groupes de 16 bits.",
    "detail": "Une IPv6 de 128 bits utilise jusqu'à 32 chiffres répartis en huit groupes de quatre. Un octet contient huit bits de poids 128, 64, 32, 16, 8, 4, 2, 1.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna1-041",
    "chapter": "Liaison de données : trames et accès au média",
    "question": "À quoi sert le FCS Ethernet ?",
    "options": [
      "Détecter des altérations de trame",
      "Corriger toutes les erreurs",
      "Identifier le port TCP",
      "Régler le TTL"
    ],
    "correct": 0,
    "explanation": "Le récepteur compare le CRC calculé à la valeur de FCS.",
    "detail": "Le FCS est calculé avec un CRC et sert à détecter des altérations. Une trame Ethernet contient des champs d'adresse, type/longueur selon format, charge utile et FCS.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna1-042",
    "chapter": "Liaison de données : trames et accès au média",
    "question": "Quelle taille fait une MAC Ethernet ?",
    "options": [
      "16 bits",
      "48 bits",
      "32 bits",
      "128 bits"
    ],
    "correct": 1,
    "explanation": "Six octets ou douze chiffres hexadécimaux.",
    "detail": "Une trame Ethernet classique sans tag porte 6 octets destination, 6 source, 2 EtherType, une charge utile de 46 à 1500 octets (bourrage si nécessaire) et 4 FCS. Ajouter 6 octets de bourrage pour atteindre une charge utile de 46 octets et une trame de 64 octets avec en-tête et FCS.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna1-043",
    "chapter": "Liaison de données : trames et accès au média",
    "question": "Quelle MAC correspond au broadcast Ethernet ?",
    "options": [
      "127.0.0.1",
      "01:00:00:00:00:00",
      "FF:FF:FF:FF:FF:FF",
      "00:00:00:00:00:01"
    ],
    "correct": 2,
    "explanation": "Les 48 bits à 1 désignent la diffusion sur le domaine Ethernet.",
    "detail": "Le domaine de collision désigne où des émissions peuvent entrer en conflit ; les ports d'un switch isolent ces domaines, mais le domaine de broadcast s'étend sur le VLAN. FF:FF:FF:FF:FF:FF représente la diffusion Ethernet.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna1-044",
    "chapter": "Liaison de données : trames et accès au média",
    "question": "Quel EtherType correspond à IPv4 ?",
    "options": [
      "0x86DD",
      "0x0806",
      "0x0010",
      "0x0800"
    ],
    "correct": 3,
    "explanation": "EtherType indique le protocole de couche supérieure transporté.",
    "detail": "Le préambule synchronise le récepteur ; EtherType 0x0800 identifie IPv4, 0x86DD IPv6, 0x0806 ARP. La liaison de données transmet une unité appelée trame sur un lien ou domaine de couche 2.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna1-045",
    "chapter": "Liaison de données : trames et accès au média",
    "question": "Quelle charge utile minimale Ethernet classique sans tag ?",
    "options": [
      "46 octets",
      "64 octets",
      "4 octets",
      "1500 octets"
    ],
    "correct": 0,
    "explanation": "Le bourrage permet d'atteindre 64 octets de trame avec en-tête et FCS.",
    "detail": "Une trame Ethernet classique sans tag porte 6 octets destination, 6 source, 2 EtherType, une charge utile de 46 à 1500 octets (bourrage si nécessaire) et 4 FCS. Ajouter 6 octets de bourrage pour atteindre une charge utile de 46 octets et une trame de 64 octets avec en-tête et FCS.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna1-046",
    "chapter": "Liaison de données : trames et accès au média",
    "question": "Quelle taille maximale de trame Ethernet classique sans tag avec FCS ?",
    "options": [
      "64 octets",
      "1518 octets",
      "1500 octets",
      "1514 bits"
    ],
    "correct": 1,
    "explanation": "14 octets d'en-tête + 1500 de charge + 4 de FCS.",
    "detail": "Une trame Ethernet classique sans tag porte 6 octets destination, 6 source, 2 EtherType, une charge utile de 46 à 1500 octets (bourrage si nécessaire) et 4 FCS. Ajouter 6 octets de bourrage pour atteindre une charge utile de 46 octets et une trame de 64 octets avec en-tête et FCS.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna1-047",
    "chapter": "Liaison de données : trames et accès au média",
    "question": "CSMA/CD s'applique principalement à quoi ?",
    "options": [
      "IPv6 NDP",
      "Wi-Fi CSMA/CA",
      "Ethernet half duplex historique",
      "Ethernet full duplex moderne"
    ],
    "correct": 2,
    "explanation": "La détection de collision concerne le médium partagé half duplex.",
    "detail": "Sur Ethernet half duplex historique, CSMA/CD détecte les collisions ; en Ethernet commuté full duplex, les collisions ne font pas partie du fonctionnement normal. Une trame Ethernet contient des champs d'adresse, type/longueur selon format, charge utile et FCS.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna1-048",
    "chapter": "Liaison de données : trames et accès au média",
    "question": "Quel équipement sépare les domaines broadcast Ethernet entre réseaux IP ?",
    "options": [
      "Hub",
      "Répéteur",
      "Câble direct",
      "Routeur"
    ],
    "correct": 3,
    "explanation": "Un routeur ne retransmet pas les broadcasts L2 comme un switch dans un VLAN.",
    "detail": "Le domaine de collision désigne où des émissions peuvent entrer en conflit ; les ports d'un switch isolent ces domaines, mais le domaine de broadcast s'étend sur le VLAN. Un routeur sépare les domaines de diffusion L2.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna1-049",
    "chapter": "Commutation Ethernet et table MAC",
    "question": "Le switch apprend la MAC à partir de quel champ ?",
    "options": [
      "MAC source",
      "MAC destination",
      "IP destination",
      "FCS"
    ],
    "correct": 0,
    "explanation": "L'adresse source et le port d'arrivée indiquent où joindre l'émetteur.",
    "detail": "Un switch construit dynamiquement sa table MAC/CAM en apprenant l'adresse MAC source d'une trame et son port entrant (dans le VLAN concerné). Si elle est connue sur un autre port actif, transfert uniquement vers ce port ; si elle est connue sur le port entrant, filtrage ; si elle est inconnue ou broadcast, diffusion sur les autres ports admissibles du même VLAN.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna1-050",
    "chapter": "Commutation Ethernet et table MAC",
    "question": "Table vide, A→B reçoit sur F0/1. Quel traitement ?",
    "options": [
      "Apprendre A et B au même port",
      "Apprendre A et diffuser sauf F0/1",
      "Apprendre B et envoyer sur F0/1",
      "Rejeter systématiquement"
    ],
    "correct": 1,
    "explanation": "La destination inconnue provoque un flooding dans le VLAN.",
    "detail": "Si elle est connue sur un autre port actif, transfert uniquement vers ce port ; si elle est connue sur le port entrant, filtrage ; si elle est inconnue ou broadcast, diffusion sur les autres ports admissibles du même VLAN. A envoie à B : apprentissage A→F0/1 et flooding vers F0/2/F0/3.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna1-051",
    "chapter": "Commutation Ethernet et table MAC",
    "question": "B répond à A déjà connu F0/1. Que fait le switch ?",
    "options": [
      "Apprend A sur le port de B",
      "Envoie vers le routeur obligatoirement",
      "Apprend B et envoie uniquement F0/1",
      "Diffuse partout"
    ],
    "correct": 2,
    "explanation": "Une destination connue est transmise sur le port associé.",
    "detail": "Si elle est connue sur un autre port actif, transfert uniquement vers ce port ; si elle est connue sur le port entrant, filtrage ; si elle est inconnue ou broadcast, diffusion sur les autres ports admissibles du même VLAN. B répond : apprentissage B→F0/2 ; A étant connu, envoi seulement vers F0/1.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna1-052",
    "chapter": "Commutation Ethernet et table MAC",
    "question": "Si la MAC destination est apprise sur le port entrant ?",
    "options": [
      "Diffuser toujours",
      "Changer la MAC source",
      "Faire un ARP",
      "Filtrer sans renvoyer sur ce port"
    ],
    "correct": 3,
    "explanation": "Le switch n'a pas besoin de renvoyer la trame vers le segment d'où elle arrive.",
    "detail": "Si elle est connue sur un autre port actif, transfert uniquement vers ce port ; si elle est connue sur le port entrant, filtrage ; si elle est inconnue ou broadcast, diffusion sur les autres ports admissibles du même VLAN. Un switch construit dynamiquement sa table MAC/CAM en apprenant l'adresse MAC source d'une trame et son port entrant (dans le VLAN concerné).",
    "courseSection": "ch7"
  },
  {
    "id": "ccna1-053",
    "chapter": "Commutation Ethernet et table MAC",
    "question": "Quel affichage IOS montre les MAC apprises ?",
    "options": [
      "show mac address-table",
      "show ip route",
      "show ip ssh",
      "show startup-config"
    ],
    "correct": 0,
    "explanation": "La table MAC contient notamment MAC, VLAN et port.",
    "detail": "Sur IOS, show mac address-table, show interfaces status et show interfaces permettent de vérifier apprentissage et état. Un switch construit dynamiquement sa table MAC/CAM en apprenant l'adresse MAC source d'une trame et son port entrant (dans le VLAN concerné).",
    "courseSection": "ch7"
  },
  {
    "id": "ccna1-054",
    "chapter": "Commutation Ethernet et table MAC",
    "question": "Pourquoi une entrée MAC dynamique expire-t-elle ?",
    "options": [
      "Pour effacer les VLAN",
      "Pour éviter les informations devenues obsolètes",
      "Pour empêcher tout trafic unicast",
      "Pour changer les IP des PC"
    ],
    "correct": 1,
    "explanation": "L'aging permet de réapprendre une station qui s'est déplacée.",
    "detail": "Un switch construit dynamiquement sa table MAC/CAM en apprenant l'adresse MAC source d'une trame et son port entrant (dans le VLAN concerné). Il recherche ensuite la MAC destination.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna1-055",
    "chapter": "Commutation Ethernet et table MAC",
    "question": "Le store-and-forward vérifie en général quoi avant transfert ?",
    "options": [
      "Le port TCP destination",
      "Le TTL du paquet seulement",
      "Le FCS après réception de la trame complète",
      "Le nom DNS"
    ],
    "correct": 2,
    "explanation": "Recevoir toute la trame permet de contrôler le CRC.",
    "detail": "Store-and-forward reçoit toute la trame avant transfert et contrôle le FCS ; cut-through peut commencer plus tôt, au prix d'une validation complète plus limitée. Un switch construit dynamiquement sa table MAC/CAM en apprenant l'adresse MAC source d'une trame et son port entrant (dans le VLAN concerné).",
    "courseSection": "ch7"
  },
  {
    "id": "ccna1-056",
    "chapter": "Commutation Ethernet et table MAC",
    "question": "Qu'arrive-t-il à un broadcast reçu dans un VLAN ?",
    "options": [
      "Diffusion dans tous les VLAN",
      "Envoi uniquement au port DNS",
      "Rejet systématique",
      "Diffusion sur les autres ports admissibles du même VLAN"
    ],
    "correct": 3,
    "explanation": "Le VLAN limite le domaine de diffusion Ethernet.",
    "detail": "Si elle est connue sur un autre port actif, transfert uniquement vers ce port ; si elle est connue sur le port entrant, filtrage ; si elle est inconnue ou broadcast, diffusion sur les autres ports admissibles du même VLAN. Un VLAN est un domaine logique L2 : les broadcasts ne traversent pas les VLAN sans routage.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna1-057",
    "chapter": "Couche réseau et tables de routage",
    "question": "Que signifie best effort pour IP ?",
    "options": [
      "Pas de garantie de livraison ni d'ordre",
      "Chaque paquet est retransmis par IP",
      "Le débit est réservé",
      "Toutes les trames sont chiffrées"
    ],
    "correct": 0,
    "explanation": "IP transporte au mieux ; les mécanismes de fiabilité sont distincts.",
    "detail": "Il permet de transporter les paquets entre réseaux sans garantir livraison, ordre ni absence de duplication. IP est un protocole sans connexion et best effort.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna1-058",
    "chapter": "Couche réseau et tables de routage",
    "question": "Quel champ IPv4 diminue à chaque routeur ?",
    "options": [
      "Longueur du masque",
      "TTL",
      "MAC source",
      "Port TCP"
    ],
    "correct": 1,
    "explanation": "Le TTL évite qu'un paquet boucle indéfiniment.",
    "detail": "Le TTL est réduit par chaque routeur, ce qui empêche les boucles infinies. IPv4 comprend notamment adresses source/destination, TTL, protocole, longueur et checksum d'en-tête.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna1-059",
    "chapter": "Couche réseau et tables de routage",
    "question": "IP 10.1.2.3 correspond à 10.0.0.0/8 et 10.1.0.0/16. Quelle route ?",
    "options": [
      "Les deux obligatoirement",
      "Aucune",
      "10.1.0.0/16",
      "10.0.0.0/8"
    ],
    "correct": 2,
    "explanation": "Le préfixe correspondant le plus long est /16.",
    "detail": "Un routeur examine l'IP destination, choisit la route au préfixe correspondant le plus long, résout le prochain saut et construit une nouvelle trame sur l'interface de sortie. Une route par défaut IPv4 est 0.0.0.0/0. show ip route affiche notamment C (réseau connecté), L (adresse locale /32), S (statique), S* (statique candidate par défaut).",
    "courseSection": "ch8"
  },
  {
    "id": "ccna1-060",
    "chapter": "Couche réseau et tables de routage",
    "question": "Quelle route IPv4 représente le défaut ?",
    "options": [
      "255.255.255.255/32",
      "127.0.0.1/32",
      "192.168.0.0/16",
      "0.0.0.0/0"
    ],
    "correct": 3,
    "explanation": "Le /0 correspond à toute destination en dernier recours.",
    "detail": "Une route par défaut IPv4 est 0.0.0.0/0. show ip route affiche notamment C (réseau connecté), L (adresse locale /32), S (statique), S* (statique candidate par défaut). Un routeur examine l'IP destination, choisit la route au préfixe correspondant le plus long, résout le prochain saut et construit une nouvelle trame sur l'interface de sortie.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna1-061",
    "chapter": "Couche réseau et tables de routage",
    "question": "Que signifie C dans show ip route ?",
    "options": [
      "Connected",
      "Cisco secret",
      "Cache ARP",
      "Congestion"
    ],
    "correct": 0,
    "explanation": "Le préfixe est directement connecté à une interface opérationnelle.",
    "detail": "Une route par défaut IPv4 est 0.0.0.0/0. show ip route affiche notamment C (réseau connecté), L (adresse locale /32), S (statique), S* (statique candidate par défaut). Un routeur examine l'IP destination, choisit la route au préfixe correspondant le plus long, résout le prochain saut et construit une nouvelle trame sur l'interface de sortie.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna1-062",
    "chapter": "Couche réseau et tables de routage",
    "question": "Que signifie L dans une table IPv4 IOS moderne ?",
    "options": [
      "Route distante appris BGP",
      "Adresse locale du routeur",
      "Label de couche 2",
      "Lien DHCP"
    ],
    "correct": 1,
    "explanation": "IOS installe une route locale /32 pour sa propre adresse.",
    "detail": "Une route par défaut IPv4 est 0.0.0.0/0. show ip route affiche notamment C (réseau connecté), L (adresse locale /32), S (statique), S* (statique candidate par défaut). Un routeur examine l'IP destination, choisit la route au préfixe correspondant le plus long, résout le prochain saut et construit une nouvelle trame sur l'interface de sortie.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna1-063",
    "chapter": "Couche réseau et tables de routage",
    "question": "Un hôte envoie vers un autre réseau. Qui reçoit la première trame ?",
    "options": [
      "Le DNS nécessairement",
      "Tous les routeurs à la fois",
      "La passerelle locale",
      "Le serveur distant directement"
    ],
    "correct": 2,
    "explanation": "Le masque permet de déterminer si le prochain saut local est nécessaire.",
    "detail": "Un routeur examine l'IP destination, choisit la route au préfixe correspondant le plus long, résout le prochain saut et construit une nouvelle trame sur l'interface de sortie. Si locale, envoyer au destinataire sur le LAN ; sinon, envoyer à la passerelle (next hop) sans changer l'IP destination du paquet.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna1-064",
    "chapter": "Couche réseau et tables de routage",
    "question": "La distance administrative compare quoi ?",
    "options": [
      "La longueur des câbles",
      "Le nombre de MAC d'un VLAN",
      "Les TTL reçus",
      "Les sources de routes d'un même préfixe"
    ],
    "correct": 3,
    "explanation": "Elle sert à préférer une source de route lors du choix d'une route pour le même préfixe.",
    "detail": "La distance administrative compare les sources de routes d'un même préfixe ; la métrique compare les chemins selon un protocole. Un routeur examine l'IP destination, choisit la route au préfixe correspondant le plus long, résout le prochain saut et construit une nouvelle trame sur l'interface de sortie.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna1-065",
    "chapter": "Résolution d'adresses ARP et NDP",
    "question": "ARP associe quoi ?",
    "options": [
      "IPv4 à MAC sur le lien",
      "IPv6 à DNS",
      "Port TCP à adresse IP",
      "VLAN à préfixe BGP"
    ],
    "correct": 0,
    "explanation": "ARP résout l'adresse de liaison nécessaire à l'encapsulation Ethernet IPv4.",
    "detail": "ARP associe une IPv4 du lien à une MAC. Dans une communication distante, ARP résout la MAC de la passerelle, pas celle du serveur distant.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna1-066",
    "chapter": "Résolution d'adresses ARP et NDP",
    "question": "Une requête ARP ordinaire est généralement envoyée à quelle MAC ?",
    "options": [
      "MAC du DNS public",
      "FF:FF:FF:FF:FF:FF",
      "MAC du serveur distant",
      "00:00:00:00:00:00"
    ],
    "correct": 1,
    "explanation": "L'émetteur ignore la MAC cible, il diffuse la question sur son LAN.",
    "detail": "Si la cache ARP ne contient pas l'association, l'hôte envoie généralement une requête Ethernet broadcast demandant qui possède l'IP cible. Sur IOS show ip arp ou show arp, show ipv6 neighbors ; sur PC Windows arp -a et ipconfig /all.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna1-067",
    "chapter": "Résolution d'adresses ARP et NDP",
    "question": "Quelle réponse ARP est généralement envoyée en unicast ?",
    "options": [
      "L'annonce OSPF",
      "Le ping distant",
      "La réponse avec la MAC de la cible",
      "La requête initiale"
    ],
    "correct": 2,
    "explanation": "La cible connaît l'adresse de l'émetteur de la requête.",
    "detail": "Sur IOS show ip arp ou show arp, show ipv6 neighbors ; sur PC Windows arp -a et ipconfig /all. Si la cache ARP ne contient pas l'association, l'hôte envoie généralement une requête Ethernet broadcast demandant qui possède l'IP cible.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna1-068",
    "chapter": "Résolution d'adresses ARP et NDP",
    "question": "PC 192.168.1.10/24 vers 192.168.2.10. Quelle IP résout-il par ARP avec passerelle .1 ?",
    "options": [
      "192.168.2.10",
      "192.168.1.10",
      "255.255.255.0",
      "192.168.1.1"
    ],
    "correct": 3,
    "explanation": "Le serveur distant n'est pas sur le LAN ; la MAC nécessaire est celle de la passerelle.",
    "detail": "Dans une communication distante, ARP résout la MAC de la passerelle, pas celle du serveur distant. Exemple : A 192.168.1.10/24 vers B 192.168.1.20 : A demande la MAC de B.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna1-069",
    "chapter": "Résolution d'adresses ARP et NDP",
    "question": "Quel mécanisme remplace ARP en IPv6 ?",
    "options": [
      "Neighbor Discovery via ICMPv6",
      "DHCPv4",
      "TCP",
      "DNS exclusivement"
    ],
    "correct": 0,
    "explanation": "NDP réalise notamment la résolution et la découverte des voisins.",
    "detail": "En IPv6, Neighbor Discovery (NDP) utilise ICMPv6 plutôt qu'ARP. Neighbor Solicitation et Neighbor Advertisement résolvent notamment les adresses de liaison et participent à la vérification des voisins.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna1-070",
    "chapter": "Résolution d'adresses ARP et NDP",
    "question": "Quels messages NDP servent notamment à la résolution de voisins ?",
    "options": [
      "RS et DNS",
      "NS et NA",
      "SYN et ACK",
      "Discover et Offer"
    ],
    "correct": 1,
    "explanation": "Neighbor Solicitation et Neighbor Advertisement sont utilisés pour résoudre les adresses de liaison.",
    "detail": "Neighbor Solicitation et Neighbor Advertisement résolvent notamment les adresses de liaison et participent à la vérification des voisins. En IPv6, Neighbor Discovery (NDP) utilise ICMPv6 plutôt qu'ARP.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna1-071",
    "chapter": "Résolution d'adresses ARP et NDP",
    "question": "Quels messages permettent de découvrir un routeur et des paramètres de préfixe IPv6 ?",
    "options": [
      "TCP FIN et ACK",
      "DHCPv4 Discover et Offer",
      "RS et RA",
      "ARP Request et Reply"
    ],
    "correct": 2,
    "explanation": "Router Solicitation et Router Advertisement participent à la découverte des routeurs.",
    "detail": "Router Solicitation et Router Advertisement permettent de découvrir les routeurs et informations de préfixe. Neighbor Solicitation et Neighbor Advertisement résolvent notamment les adresses de liaison et participent à la vérification des voisins.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna1-072",
    "chapter": "Résolution d'adresses ARP et NDP",
    "question": "Quelle commande IOS affiche les voisins IPv6 ?",
    "options": [
      "show ip arp",
      "show mac address-table",
      "show ip ssh",
      "show ipv6 neighbors"
    ],
    "correct": 3,
    "explanation": "La table des voisins IPv6 contient des associations et états de voisinage.",
    "detail": "Sur IOS show ip arp ou show arp, show ipv6 neighbors ; sur PC Windows arp -a et ipconfig /all. Si la cache ARP ne contient pas l'association, l'hôte envoie généralement une requête Ethernet broadcast demandant qui possède l'IP cible.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna1-073",
    "chapter": "Configuration de base d'un routeur Cisco",
    "question": "Quelle commande active administrativement une interface IOS ?",
    "options": [
      "no shutdown",
      "shutdown",
      "enable secret",
      "ip default-gateway"
    ],
    "correct": 0,
    "explanation": "no shutdown enlève la désactivation administrative.",
    "detail": "Sur Cisco IOS, passer en mode interface, saisir ip address et no shutdown, puis vérifier par show ip interface brief. Un routeur distant nécessite des routes aller et retour ; une route statique peut pointer sur le prochain saut. show ip interface brief affiche IP, Status et Protocol. administratively down indique une désactivation par configuration ; down/down peut indiquer absence de lien ; up/down demande d'examiner le protocole de ligne. up/up n'est pas une garantie que l'adressage ou le routage soit correct. show ip route, show running-config et ping aident à isoler le problème.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna1-074",
    "chapter": "Configuration de base d'un routeur Cisco",
    "question": "Quelle commande configure une IP et un masque sur une interface IPv4 routée ?",
    "options": [
      "hostname 192.168.10.1",
      "ip address 192.168.10.1 255.255.255.0",
      "ip default-gateway 192.168.10.1",
      "ipv6 address 192.168.10.1/24"
    ],
    "correct": 1,
    "explanation": "ip address configure l'adresse IPv4 du port ou de l'interface L3.",
    "detail": "Une interface routée IPv4 reçoit une IP et un masque distincts des autres réseaux connectés. Sur Cisco IOS, passer en mode interface, saisir ip address et no shutdown, puis vérifier par show ip interface brief.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna1-075",
    "chapter": "Configuration de base d'un routeur Cisco",
    "question": "Quelle commande donne un résumé IP et état des interfaces ?",
    "options": [
      "show vlan brief uniquement",
      "show clock",
      "show ip interface brief",
      "show ip ssh"
    ],
    "correct": 2,
    "explanation": "Elle montre IP, Status et Protocol, utiles au diagnostic de base.",
    "detail": "Un routeur distant nécessite des routes aller et retour ; une route statique peut pointer sur le prochain saut. show ip interface brief affiche IP, Status et Protocol. administratively down indique une désactivation par configuration ; down/down peut indiquer absence de lien ; up/down demande d'examiner le protocole de ligne. up/up n'est pas une garantie que l'adressage ou le routage soit correct. show ip route, show running-config et ping aident à isoler le problème. Sur Cisco IOS, passer en mode interface, saisir ip address et no shutdown, puis vérifier par show ip interface brief.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna1-076",
    "chapter": "Configuration de base d'un routeur Cisco",
    "question": "Une interface affiche administratively down. Cause probable ?",
    "options": [
      "Le DNS est absent",
      "Le serveur TCP est arrêté",
      "La MAC du PC est inconnue",
      "Elle est désactivée par configuration"
    ],
    "correct": 3,
    "explanation": "Vérifier shutdown et activer si prévu.",
    "detail": "Sur Cisco IOS, passer en mode interface, saisir ip address et no shutdown, puis vérifier par show ip interface brief. Un routeur distant nécessite des routes aller et retour ; une route statique peut pointer sur le prochain saut. show ip interface brief affiche IP, Status et Protocol. administratively down indique une désactivation par configuration ; down/down peut indiquer absence de lien ; up/down demande d'examiner le protocole de ligne. up/up n'est pas une garantie que l'adressage ou le routage soit correct. show ip route, show running-config et ping aident à isoler le problème.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna1-077",
    "chapter": "Configuration de base d'un routeur Cisco",
    "question": "R1 relie deux réseaux directement connectés et up/up. Faut-il OSPF pour qu'ils communiquent ?",
    "options": [
      "Non, les routes connectées suffisent",
      "Oui, OSPF est obligatoire",
      "Oui, BGP uniquement",
      "Il faut un VPN"
    ],
    "correct": 0,
    "explanation": "Le routeur connaît déjà les deux préfixes locaux si les hôtes sont bien configurés.",
    "detail": "Si les deux LAN sont directement connectés et les passerelles correctes, le transfert peut fonctionner sans routes statiques supplémentaires. Le routeur installe automatiquement les routes connectées et locales lorsque les interfaces sont opérationnelles.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna1-078",
    "chapter": "Configuration de base d'un routeur Cisco",
    "question": "PC-B 192.168.20.10/24 ; R1 LAN B .1. Passerelle correcte ?",
    "options": [
      "255.255.255.0",
      "192.168.20.1",
      "192.168.10.1",
      "192.168.20.255"
    ],
    "correct": 1,
    "explanation": "La passerelle doit être l'interface du routeur dans le réseau local de PC-B.",
    "detail": "Sur Cisco IOS, passer en mode interface, saisir ip address et no shutdown, puis vérifier par show ip interface brief. Dans un labo, R1 relie LAN A 192.168.10.0/24 et LAN B 192.168.20.0/24.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna1-079",
    "chapter": "Configuration de base d'un routeur Cisco",
    "question": "Quelle commande affiche la configuration active ?",
    "options": [
      "show ip route",
      "show version",
      "show running-config",
      "show startup-config seulement"
    ],
    "correct": 2,
    "explanation": "La running-config montre les paramètres actuels, pas uniquement ceux sauvegardés.",
    "detail": "Un routeur distant nécessite des routes aller et retour ; une route statique peut pointer sur le prochain saut. show ip interface brief affiche IP, Status et Protocol. administratively down indique une désactivation par configuration ; down/down peut indiquer absence de lien ; up/down demande d'examiner le protocole de ligne. up/up n'est pas une garantie que l'adressage ou le routage soit correct. show ip route, show running-config et ping aident à isoler le problème. Sur Cisco IOS, passer en mode interface, saisir ip address et no shutdown, puis vérifier par show ip interface brief.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna1-080",
    "chapter": "Configuration de base d'un routeur Cisco",
    "question": "Deux interfaces routées de R1 doivent-elles normalement utiliser le même réseau IP ?",
    "options": [
      "Oui, sinon pas de communication",
      "Oui, même IP sur chaque port",
      "Seulement si le DNS est identique",
      "Non, les réseaux doivent être distincts"
    ],
    "correct": 3,
    "explanation": "Le routeur a besoin de préfixes non chevauchants pour distinguer les liens.",
    "detail": "Deux interfaces doivent être dans des réseaux qui ne se chevauchent pas. Une interface routée IPv4 reçoit une IP et un masque distincts des autres réseaux connectés.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna1-081",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Combien d'adresses dans un /27 ?",
    "options": [
      "32",
      "30",
      "64",
      "27"
    ],
    "correct": 0,
    "explanation": "32−27=5 bits hôtes, donc 2^5=32 adresses.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Le préfixe /n compte les bits réseau ; le masque correspondant possède n bits à 1 suivis de 32−n bits à 0.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-082",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Combien d'hôtes utilisables dans un /26 ordinaire ?",
    "options": [
      "126",
      "62",
      "64",
      "30"
    ],
    "correct": 1,
    "explanation": "Une adresse réseau et une broadcast sont retirées des 64 adresses.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Trouver un réseau par AND IP/masque ; broadcast par bits hôtes à 1.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-083",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Quel masque correspond à /28 ?",
    "options": [
      "255.255.255.248",
      "255.255.240.0",
      "255.255.255.240",
      "255.255.255.224"
    ],
    "correct": 2,
    "explanation": "28 bits à 1 donnent 4 bits à 1 dans le dernier octet, soit 240.",
    "detail": "Le préfixe /n compte les bits réseau ; le masque correspondant possède n bits à 1 suivis de 32−n bits à 0. Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-084",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Réseau de 192.168.1.77/27 ?",
    "options": [
      "192.168.1.77",
      "192.168.1.32",
      "192.168.1.96",
      "192.168.1.64"
    ],
    "correct": 3,
    "explanation": "Pas 32 ; .77 appartient au bloc .64 à .95.",
    "detail": "Exemple 192.168.1.77/27 : masque 255.255.255.224, pas 32, blocs 0–31, 32–63, 64–95, 96–127… réseau .64, broadcast .95, hôtes .65 à .94, 30 hôtes. Le préfixe /n compte les bits réseau ; le masque correspondant possède n bits à 1 suivis de 32−n bits à 0.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-085",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Broadcast de 172.16.5.10/23 ?",
    "options": [
      "172.16.5.255",
      "172.16.4.255",
      "172.16.6.255",
      "172.16.5.0"
    ],
    "correct": 0,
    "explanation": "Le bloc au troisième octet est 4–5 ; tous les bits hôtes à 1 donnent .5.255.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Le préfixe /n compte les bits réseau ; le masque correspondant possède n bits à 1 suivis de 32−n bits à 0.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-086",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Besoin de 50 hôtes : préfixe le plus long adapté ?",
    "options": [
      "/25",
      "/26",
      "/27",
      "/28"
    ],
    "correct": 1,
    "explanation": "/26 fournit 62 hôtes ; /27 seulement 30, /25 gaspille davantage.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. 100 → /25 .0–.127 (hôtes .1–.126).",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-087",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Quelle adresse fait partie d'une plage privée RFC 1918 ?",
    "options": [
      "169.254.5.10",
      "100.64.5.10",
      "172.31.5.10",
      "172.32.5.10"
    ],
    "correct": 2,
    "explanation": "172.16/12 couvre les deuxièmes octets 16 à 31.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Les plages privées RFC 1918 sont 10.0.0.0/8, 172.16.0.0/12 et 192.168.0.0/16.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-088",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "En VLSM, quel ordre facilite un plan sans gaspillage ?",
    "options": [
      "Aléatoire",
      "Les /30 avant tous les gros blocs",
      "Selon le dernier octet du PC",
      "Du besoin le plus grand au plus petit"
    ],
    "correct": 3,
    "explanation": "Les gros blocs demandent plus d'alignement ; les placer en premier simplifie le découpage.",
    "detail": "VLSM utilise des masques différents pour adapter la capacité ; classer les besoins du plus grand au plus petit puis allouer des blocs alignés. Exemple 192.168.1.77/27 : masque 255.255.255.224, pas 32, blocs 0–31, 32–63, 64–95, 96–127… réseau .64, broadcast .95, hôtes .65 à .94, 30 hôtes.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-089",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Quel est le réseau de 10.25.14.197/26 ?",
    "options": [
      "10.25.14.192",
      "10.25.14.128",
      "10.25.14.197",
      "10.25.14.255"
    ],
    "correct": 0,
    "explanation": "Pas 64 : .197 appartient au bloc commençant à .192.",
    "detail": "Le préfixe /n compte les bits réseau ; le masque correspondant possède n bits à 1 suivis de 32−n bits à 0. Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-090",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Quel est le broadcast de 192.168.3.100/28 ?",
    "options": [
      "192.168.3.103",
      "192.168.3.111",
      "192.168.3.96",
      "192.168.3.127"
    ],
    "correct": 1,
    "explanation": "Pas 16 : .100 est dans .96 à .111, le dernier est le broadcast.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Trouver un réseau par AND IP/masque ; broadcast par bits hôtes à 1.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-091",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Quel est le premier hôte de 192.168.5.160/27 ?",
    "options": [
      "192.168.5.159",
      "192.168.5.191",
      "192.168.5.161",
      "192.168.5.160"
    ],
    "correct": 2,
    "explanation": "Le réseau .160 est réservé ; premier hôte .161.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Le préfixe /n compte les bits réseau ; le masque correspondant possède n bits à 1 suivis de 32−n bits à 0.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-092",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Quel est le dernier hôte de 192.168.5.160/27 ?",
    "options": [
      "192.168.5.191",
      "192.168.5.192",
      "192.168.5.189",
      "192.168.5.190"
    ],
    "correct": 3,
    "explanation": "Le broadcast est .191, donc dernier hôte .190.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Trouver un réseau par AND IP/masque ; broadcast par bits hôtes à 1.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-093",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Quel préfixe pour exactement 14 hôtes utilisables ordinaires ?",
    "options": [
      "/28",
      "/27",
      "/29",
      "/30"
    ],
    "correct": 0,
    "explanation": "4 bits hôtes donnent 16 adresses, 14 utilisables.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Le préfixe /n compte les bits réseau ; le masque correspondant possède n bits à 1 suivis de 32−n bits à 0.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-094",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Quel préfixe minimum en taille de bloc pour 15 hôtes ordinaires ?",
    "options": [
      "/30",
      "/27",
      "/28",
      "/29"
    ],
    "correct": 1,
    "explanation": "/28 ne donne que 14 hôtes, /27 donne 30.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Le masque /26 (192) donne pas 64 ; /23 (255.255.254.0) donne pas 2 sur le troisième octet.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-095",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Combien de sous-réseaux /27 dans un /24 ?",
    "options": [
      "16",
      "32",
      "8",
      "4"
    ],
    "correct": 2,
    "explanation": "3 bits supplémentaires de préfixe donnent 2^3=8 blocs.",
    "detail": "Le préfixe /n compte les bits réseau ; le masque correspondant possède n bits à 1 suivis de 32−n bits à 0. Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-096",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "192.168.50.0/25 alloué. Prochain bloc /26 aligné libre ?",
    "options": [
      "192.168.50.64/26",
      "192.168.50.129/26",
      "192.168.50.192/26 uniquement",
      "192.168.50.128/26"
    ],
    "correct": 3,
    "explanation": "Le /25 occupe .0–.127 ; le premier bloc /26 disponible commence à .128.",
    "detail": "100 → /25 .0–.127 (hôtes .1–.126). Le masque /26 (192) donne pas 64 ; /23 (255.255.254.0) donne pas 2 sur le troisième octet.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-097",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "10.0.5.200/23 et 10.0.4.10/23 appartiennent-ils au même réseau ?",
    "options": [
      "Oui, 10.0.4.0/23",
      "Non, le troisième octet diffère",
      "Non, les derniers octets diffèrent",
      "Oui, 10.0.5.0/23"
    ],
    "correct": 0,
    "explanation": "Le /23 regroupe deux valeurs consécutives du troisième octet, ici 4 et 5.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Le masque /26 (192) donne pas 64 ; /23 (255.255.254.0) donne pas 2 sur le troisième octet.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-098",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Quel masque correspond à /23 ?",
    "options": [
      "255.255.255.128",
      "255.255.254.0",
      "255.255.255.0",
      "255.255.252.0"
    ],
    "correct": 1,
    "explanation": "Les deux premiers octets ont 16 bits réseau ; le troisième en a 7, soit 254.",
    "detail": "Le préfixe /n compte les bits réseau ; le masque correspondant possède n bits à 1 suivis de 32−n bits à 0. Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-099",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Quel réseau contient 172.16.67.9/20 ?",
    "options": [
      "172.16.48.0",
      "172.16.80.0",
      "172.16.64.0",
      "172.16.67.0"
    ],
    "correct": 2,
    "explanation": "Le masque du troisième octet est 240, pas 16 ; 67 est entre 64 et 79.",
    "detail": "Le préfixe /n compte les bits réseau ; le masque correspondant possède n bits à 1 suivis de 32−n bits à 0. Méthode rapide : identifier l'octet significatif du masque et prendre le pas 256−valeur de cet octet.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-100",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Sur un /30 10.0.0.4/30, quelles IP hôtes sont utilisables ?",
    "options": [
      "10.0.0.4 et 10.0.0.5",
      "10.0.0.6 et 10.0.0.7",
      "10.0.0.4 et 10.0.0.7",
      "10.0.0.5 et 10.0.0.6"
    ],
    "correct": 3,
    "explanation": "Le bloc .4–.7 réserve .4 au réseau et .7 au broadcast.",
    "detail": "Pour un sous-réseau ordinaire avec au moins deux bits hôtes, on dispose de 2^(32−n) adresses dont réseau (tous bits hôtes 0) et broadcast (tous 1) réservées ; les hôtes utilisables sont 2^(32−n)−2. /31 (lien point à point selon RFC 3021) et /32 (adresse unique/route hôte) sont des exceptions. Trouver un réseau par AND IP/masque ; broadcast par bits hôtes à 1.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna1-101",
    "chapter": "IPv6 et configuration dual-stack",
    "question": "Combien de bits contient une IPv6 ?",
    "options": [
      "128",
      "32",
      "48",
      "64"
    ],
    "correct": 0,
    "explanation": "Chaque adresse comporte huit groupes de seize bits.",
    "detail": "IPv6 utilise 128 bits, huit groupes hexadécimaux ; supprimer les zéros initiaux de chaque groupe et compresser une seule séquence de groupes entièrement nuls par ::. IOS : ipv6 unicast-routing active le transfert IPv6 ; en mode interface, ipv6 address 2001:db8:10::1/64 et no shutdown. ipv6 address fe80::1 link-local configure explicitement la link-local. show ipv6 interface brief, show ipv6 route et show ipv6 neighbors vérifient.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna1-102",
    "chapter": "IPv6 et configuration dual-stack",
    "question": "Compression valide de 2001:0db8:0000:0000:0000:0000:0000:0001 ?",
    "options": [
      "2001:db8::0::1",
      "2001:db8::1",
      "2001::db8::1",
      "2001:db8:1"
    ],
    "correct": 1,
    "explanation": ":: ne peut être utilisé qu'une fois ; les zéros initiaux sont supprimables.",
    "detail": "2001:0db8:0000:0000:0000:0000:0001:0005 devient 2001:db8::1:5. IPv6 utilise 128 bits, huit groupes hexadécimaux ; supprimer les zéros initiaux de chaque groupe et compresser une seule séquence de groupes entièrement nuls par ::.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna1-103",
    "chapter": "IPv6 et configuration dual-stack",
    "question": "Quelle plage correspond aux link-local IPv6 ?",
    "options": [
      "2001:db8::/32",
      "::1/128",
      "fe80::/10",
      "ff00::/8"
    ],
    "correct": 2,
    "explanation": "Les link-local ont une portée limitée au lien.",
    "detail": "IOS : ipv6 unicast-routing active le transfert IPv6 ; en mode interface, ipv6 address 2001:db8:10::1/64 et no shutdown. ipv6 address fe80::1 link-local configure explicitement la link-local. show ipv6 interface brief, show ipv6 route et show ipv6 neighbors vérifient. Types : global unicast (couramment 2000::/3), link-local fe80::/10 (portée du lien), unique local fc00::/7 (en pratique fd00::/8 pour attribution locale), multicast ff00::/8, loopback ::1 et non spécifiée ::.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna1-104",
    "chapter": "IPv6 et configuration dual-stack",
    "question": "Quelle adresse est la boucle locale IPv6 ?",
    "options": [
      "::",
      "ff02::1",
      "fe80::1",
      "::1"
    ],
    "correct": 3,
    "explanation": "::1 est réservée à l'interface de loopback.",
    "detail": "IOS : ipv6 unicast-routing active le transfert IPv6 ; en mode interface, ipv6 address 2001:db8:10::1/64 et no shutdown. ipv6 address fe80::1 link-local configure explicitement la link-local. show ipv6 interface brief, show ipv6 route et show ipv6 neighbors vérifient. Une IPv6 est composée d'un préfixe et d'un identifiant d'interface ; /64 est courant pour les LAN utilisant SLAAC.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna1-105",
    "chapter": "IPv6 et configuration dual-stack",
    "question": "Quelle alternative IPv6 emploie notamment à la place du broadcast ?",
    "options": [
      "Multicast",
      "NAT obligatoire",
      "ARP broadcast",
      "Un seul domaine mondial"
    ],
    "correct": 0,
    "explanation": "IPv6 n'a pas d'adresse broadcast ; utilise des groupes multicast selon le besoin.",
    "detail": "IOS : ipv6 unicast-routing active le transfert IPv6 ; en mode interface, ipv6 address 2001:db8:10::1/64 et no shutdown. ipv6 address fe80::1 link-local configure explicitement la link-local. show ipv6 interface brief, show ipv6 route et show ipv6 neighbors vérifient. IPv6 utilise 128 bits, huit groupes hexadécimaux ; supprimer les zéros initiaux de chaque groupe et compresser une seule séquence de groupes entièrement nuls par ::.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna1-106",
    "chapter": "IPv6 et configuration dual-stack",
    "question": "Quel préfixe est courant pour un LAN SLAAC ?",
    "options": [
      "/16",
      "/64",
      "/32",
      "/128"
    ],
    "correct": 1,
    "explanation": "SLAAC sur Ethernet utilise généralement un préfixe de 64 bits.",
    "detail": "Une IPv6 est composée d'un préfixe et d'un identifiant d'interface ; /64 est courant pour les LAN utilisant SLAAC. SLAAC utilise les informations de RA ; DHCPv6 sans état fournit des informations complémentaires, DHCPv6 avec état peut attribuer une adresse.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna1-107",
    "chapter": "IPv6 et configuration dual-stack",
    "question": "Combien de /64 dans un /48 IPv6 ?",
    "options": [
      "16",
      "64",
      "65 536",
      "256"
    ],
    "correct": 2,
    "explanation": "16 bits sont utilisables pour numéroter les sous-réseaux, soit 2^16.",
    "detail": "IOS : ipv6 unicast-routing active le transfert IPv6 ; en mode interface, ipv6 address 2001:db8:10::1/64 et no shutdown. ipv6 address fe80::1 link-local configure explicitement la link-local. show ipv6 interface brief, show ipv6 route et show ipv6 neighbors vérifient. Pour diviser 2001:db8:abcd::/48 en /64, utiliser les 16 bits du quatrième hextet : 65 536 réseaux possibles.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna1-108",
    "chapter": "IPv6 et configuration dual-stack",
    "question": "Quelle commande active le transfert IPv6 sur un routeur IOS ?",
    "options": [
      "ip default-gateway",
      "no ipv6 route",
      "show ipv6 route",
      "ipv6 unicast-routing"
    ],
    "correct": 3,
    "explanation": "La commande globale active le routage IPv6 entre interfaces.",
    "detail": "IOS : ipv6 unicast-routing active le transfert IPv6 ; en mode interface, ipv6 address 2001:db8:10::1/64 et no shutdown. ipv6 address fe80::1 link-local configure explicitement la link-local. show ipv6 interface brief, show ipv6 route et show ipv6 neighbors vérifient. Activer ipv6 unicast-routing, configurer les deux interfaces en ::1/64 dans leurs préfixes, les activer ; les PC reçoivent leurs IPv6 et une passerelle via RA ou configuration adaptée.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna1-109",
    "chapter": "ICMP, ping et traceroute",
    "question": "Quel protocole utilise ping ?",
    "options": [
      "ICMP",
      "TCP",
      "ARP exclusivement",
      "HTTP"
    ],
    "correct": 0,
    "explanation": "Ping envoie des requêtes écho ICMP et attend des réponses.",
    "detail": "Ping utilise echo request/reply pour tester la joignabilité et mesurer le temps aller-retour (RTT). Un ping réussi confirme un échange ICMP, pas l'ouverture d'un service TCP/UDP.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna1-110",
    "chapter": "ICMP, ping et traceroute",
    "question": "Quel champ traceroute fait croître pour révéler les sauts ?",
    "options": [
      "FCS",
      "TTL ou Hop Limit",
      "Port Ethernet",
      "Masque du PC"
    ],
    "correct": 1,
    "explanation": "Des limites successives provoquent des messages Time Exceeded à différents routeurs.",
    "detail": "Les routeurs dont la limite expire répondent souvent par ICMP Time Exceeded ; cela révèle des sauts intermédiaires. Traceroute (tracert sous Windows) emploie des sondes avec TTL/Hop Limit successifs.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna1-111",
    "chapter": "ICMP, ping et traceroute",
    "question": "Une étoile à un saut traceroute signifie nécessairement une panne du routeur ?",
    "options": [
      "Oui, son port Ethernet est cassé",
      "Oui, le DNS est éteint",
      "Non, il peut filtrer ou limiter ses réponses",
      "Oui toujours"
    ],
    "correct": 2,
    "explanation": "L'absence de réponse d'une sonde ne prouve pas l'absence de transfert.",
    "detail": "Une étoile peut signifier réponse filtrée ou limitée sans prouver que le routeur cesse de transmettre. Un échec ne prouve pas qu'un hôte est déconnecté : ICMP peut être filtré, le chemin retour absent, une mauvaise route ou un problème de résolution présent.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna1-112",
    "chapter": "ICMP, ping et traceroute",
    "question": "Un ping réussi garantit-il l'ouverture de TCP 443 ?",
    "options": [
      "Oui",
      "Oui si IPv6",
      "Oui si la MAC est connue",
      "Non"
    ],
    "correct": 3,
    "explanation": "ICMP et TCP sont des protocoles distincts, filtrables séparément.",
    "detail": "Un ping réussi confirme un échange ICMP, pas l'ouverture d'un service TCP/UDP. Sur IOS, ping peut choisir une adresse/une interface source via un ping étendu ; cela aide à vérifier les routes retour pour un LAN précis.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna1-113",
    "chapter": "ICMP, ping et traceroute",
    "question": "Ping vers une IP fonctionne mais le nom échoue. Quelle piste prioritaire ?",
    "options": [
      "DNS",
      "Taille de la trame minimale",
      "Duplex du port obligatoirement",
      "FCS de la passerelle"
    ],
    "correct": 0,
    "explanation": "Le test par nom nécessite une résolution DNS en plus de la connectivité.",
    "detail": "Une résolution DNS défectueuse ou non configurée ; vérifier le DNS et utiliser nslookup. Le routage vers l'IP testée fonctionne, mais cela ne garantit pas la joignabilité de tous les serveurs.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna1-114",
    "chapter": "ICMP, ping et traceroute",
    "question": "Dans ping IOS, que signifie généralement ! ?",
    "options": [
      "Masque non valide",
      "Réponse reçue",
      "Délai dépassé",
      "Destination toujours inaccessible"
    ],
    "correct": 1,
    "explanation": "Le point d'exclamation représente une réponse écho réussie.",
    "detail": "Sur IOS, ping peut choisir une adresse/une interface source via un ping étendu ; cela aide à vérifier les routes retour pour un LAN précis. Lire les symboles IOS : ! réponse réussie, . délai dépassé, U destination inaccessible (selon réponse).",
    "courseSection": "ch13"
  },
  {
    "id": "ccna1-115",
    "chapter": "ICMP, ping et traceroute",
    "question": "Pourquoi tester ping depuis les deux extrémités ?",
    "options": [
      "Pour effacer les MAC",
      "Pour démarrer DHCP",
      "Pour vérifier notamment le chemin retour",
      "Pour attribuer un préfixe"
    ],
    "correct": 2,
    "explanation": "Un chemin peut être asymétrique ou une route manquer dans une direction.",
    "detail": "Un échec ne prouve pas qu'un hôte est déconnecté : ICMP peut être filtré, le chemin retour absent, une mauvaise route ou un problème de résolution présent. Sur IOS, ping peut choisir une adresse/une interface source via un ping étendu ; cela aide à vérifier les routes retour pour un LAN précis.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna1-116",
    "chapter": "ICMP, ping et traceroute",
    "question": "ICMPv6 est-il seulement un outil facultatif de ping ?",
    "options": [
      "Oui, toujours bloquable sans conséquence",
      "Oui, il remplace seulement TCP",
      "Oui, il ne sert jamais aux routeurs",
      "Non, il supporte notamment NDP"
    ],
    "correct": 3,
    "explanation": "ICMPv6 assure des fonctions essentielles de voisinage et signalement d'erreurs.",
    "detail": "ICMPv6 a aussi des fonctions essentielles à NDP et à la découverte de MTU. Sur IOS, ping peut choisir une adresse/une interface source via un ping étendu ; cela aide à vérifier les routes retour pour un LAN précis.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna1-117",
    "chapter": "Transport TCP et UDP",
    "question": "Quel transport garantit un flux d'octets ordonné via séquences et retransmissions ?",
    "options": [
      "TCP",
      "UDP",
      "ARP",
      "ICMP"
    ],
    "correct": 0,
    "explanation": "TCP gère la fiabilité et l'ordre du flux, indépendamment de l'application.",
    "detail": "TCP est orienté connexion, utilise numéros de séquence, accusés de réception, retransmissions, contrôle du flux (fenêtre) et mécanismes de congestion. Les données sont livrées comme un flux ordonné ; TCP ne préserve pas les frontières de messages applicatifs.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna1-118",
    "chapter": "Transport TCP et UDP",
    "question": "Quel est l'ordre de la poignée de main TCP standard ?",
    "options": [
      "Discover, Offer, ACK",
      "SYN, SYN-ACK, ACK",
      "ACK, FIN, SYN",
      "SYN, ACK, SYN-ACK"
    ],
    "correct": 1,
    "explanation": "Les deux côtés synchronisent les séquences puis confirment l'établissement.",
    "detail": "L'établissement standard passe par SYN, SYN-ACK, ACK. DNS utilise UDP et TCP 53 selon le cas ; HTTPS utilise notamment TCP 443 (HTTP/3 utilise QUIC sur UDP).",
    "courseSection": "ch14"
  },
  {
    "id": "ccna1-119",
    "chapter": "Transport TCP et UDP",
    "question": "Quelle taille minimale d'en-tête UDP ?",
    "options": [
      "4 octets",
      "64 octets",
      "8 octets",
      "20 octets"
    ],
    "correct": 2,
    "explanation": "Quatre champs de 16 bits : ports, longueur, checksum.",
    "detail": "UDP est sans connexion au niveau transport, possède un en-tête de 8 octets (ports source/destination, longueur, checksum), ne garantit ni retransmission ni ordre. Les ports ne désignent pas des ports physiques du switch.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna1-120",
    "chapter": "Transport TCP et UDP",
    "question": "Quelle propriété UDP n'est pas garantie par le protocole ?",
    "options": [
      "La présence de ports",
      "La longueur du datagramme",
      "La possibilité d'utiliser IPv4",
      "La livraison ordonnée et la retransmission"
    ],
    "correct": 3,
    "explanation": "UDP ne met pas en œuvre un mécanisme fiable de livraison comme TCP.",
    "detail": "UDP est sans connexion au niveau transport, possède un en-tête de 8 octets (ports source/destination, longueur, checksum), ne garantit ni retransmission ni ordre. DNS utilise UDP et TCP 53 selon le cas ; HTTPS utilise notamment TCP 443 (HTTP/3 utilise QUIC sur UDP).",
    "courseSection": "ch14"
  },
  {
    "id": "ccna1-121",
    "chapter": "Transport TCP et UDP",
    "question": "Client 192.168.1.10:52000 vers serveur :443 TCP. Port destination de la réponse ?",
    "options": [
      "52000",
      "443",
      "80",
      "53"
    ],
    "correct": 0,
    "explanation": "Les ports source et destination sont inversés dans la direction de réponse.",
    "detail": "Exemple : client 192.168.1.10:52000 → serveur 192.168.1.20:443 sur TCP. Retour serveur source 443, destination 52000.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna1-122",
    "chapter": "Transport TCP et UDP",
    "question": "Deux clients différents utilisent simultanément le port source 52000 vers le même serveur. Est-ce possible ?",
    "options": [
      "Oui uniquement si aucune IP",
      "Oui, leurs IP distinguent les flux",
      "Non, le port est unique mondialement",
      "Non, le serveur doit utiliser UDP"
    ],
    "correct": 1,
    "explanation": "L'identification inclut les adresses, ports et protocole.",
    "detail": "Deux clients peuvent utiliser 52000 car leurs IP diffèrent. Un socket ou flux est identifié en contexte par protocole, IP et ports des deux extrémités.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna1-123",
    "chapter": "Transport TCP et UDP",
    "question": "Quel protocole utilise des mécanismes de fenêtre pour contrôler le flux ?",
    "options": [
      "ICMP uniquement",
      "Ethernet FCS",
      "TCP",
      "ARP"
    ],
    "correct": 2,
    "explanation": "TCP ajuste la quantité de données pouvant rester en transit non acquittées.",
    "detail": "TCP est orienté connexion, utilise numéros de séquence, accusés de réception, retransmissions, contrôle du flux (fenêtre) et mécanismes de congestion. DNS utilise UDP et TCP 53 selon le cas ; HTTPS utilise notamment TCP 443 (HTTP/3 utilise QUIC sur UDP).",
    "courseSection": "ch14"
  },
  {
    "id": "ccna1-124",
    "chapter": "Transport TCP et UDP",
    "question": "Quel port TCP est typiquement utilisé par HTTPS classique ?",
    "options": [
      "80",
      "22",
      "67",
      "443"
    ],
    "correct": 3,
    "explanation": "HTTPS utilise généralement TCP 443, bien que HTTP/3 utilise QUIC sur UDP.",
    "detail": "DNS utilise UDP et TCP 53 selon le cas ; HTTPS utilise notamment TCP 443 (HTTP/3 utilise QUIC sur UDP). TCP est orienté connexion, utilise numéros de séquence, accusés de réception, retransmissions, contrôle du flux (fenêtre) et mécanismes de congestion.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna1-125",
    "chapter": "Application : DNS, DHCP, HTTP et services",
    "question": "Quel enregistrement DNS associe un nom à une adresse IPv4 ?",
    "options": [
      "A",
      "AAAA",
      "MX",
      "CNAME exclusivement"
    ],
    "correct": 0,
    "explanation": "A contient une IPv4 ; AAAA contient une IPv6.",
    "detail": "DNS résout notamment un nom en adresse IPv4 (A) ou IPv6 (AAAA). En dépannage, séparer DHCP (a-t-on reçu une configuration cohérente ?), DNS (le nom se résout-il ?), réseau (l'IP est-elle joignable ?) et application (le service répond-il ?). ipconfig /all affiche notamment IP, masque, passerelle, DNS et paramètres DHCP ; ipconfig /renew renouvelle une configuration DHCP sur une interface adaptée.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna1-126",
    "chapter": "Application : DNS, DHCP, HTTP et services",
    "question": "Quel est l'ordre de l'échange initial DHCPv4 DORA ?",
    "options": [
      "Request, Discover, Offer, Ack",
      "Discover, Offer, Request, Acknowledge",
      "Offer, Discover, Ack, Request",
      "Discover, Ack, Offer, Request"
    ],
    "correct": 1,
    "explanation": "Le client découvre, reçoit une offre, la demande puis reçoit confirmation.",
    "detail": "L'échange initial classique DORA signifie Discover, Offer, Request, Acknowledge. Le client utilise UDP 68, le serveur 67 ; une première requête peut être broadcast car le client n'a pas encore d'adresse.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna1-127",
    "chapter": "Application : DNS, DHCP, HTTP et services",
    "question": "Quels ports UDP utilisent normalement serveur et client DHCPv4 ?",
    "options": [
      "80 et 443",
      "20 et 21",
      "67 et 68",
      "53 et 54"
    ],
    "correct": 2,
    "explanation": "Le serveur écoute 67, le client utilise 68.",
    "detail": "Le client utilise UDP 68, le serveur 67 ; une première requête peut être broadcast car le client n'a pas encore d'adresse. Un client Windows sans serveur DHCP peut s'auto-attribuer une adresse link-local 169.254.x.x, ce qui ne permet pas normalement le routage hors du lien.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna1-128",
    "chapter": "Application : DNS, DHCP, HTTP et services",
    "question": "Quelle fonction permet d'atteindre un serveur DHCPv4 hors du LAN ?",
    "options": [
      "Switch non configuré seul",
      "DNS A",
      "ARP du serveur distant",
      "Relais DHCP"
    ],
    "correct": 3,
    "explanation": "Le relais transporte les requêtes vers un réseau distinct.",
    "detail": "Un relais DHCP est nécessaire si le serveur est dans un autre réseau et les requêtes ne sont pas directement joignables. En dépannage, séparer DHCP (a-t-on reçu une configuration cohérente ?), DNS (le nom se résout-il ?), réseau (l'IP est-elle joignable ?) et application (le service répond-il ?). ipconfig /all affiche notamment IP, masque, passerelle, DNS et paramètres DHCP ; ipconfig /renew renouvelle une configuration DHCP sur une interface adaptée.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna1-129",
    "chapter": "Application : DNS, DHCP, HTTP et services",
    "question": "Quel protocole fournit habituellement une administration distante chiffrée ?",
    "options": [
      "SSH",
      "Telnet",
      "FTP",
      "HTTP sans TLS"
    ],
    "correct": 0,
    "explanation": "SSH protège la session d'administration par rapport à Telnet en clair.",
    "detail": "SSH (TCP 22 par défaut) sert à l'administration distante chiffrée, Telnet (TCP 23) transmet classiquement sans chiffrement. HTTP est un protocole de communication web ; HTTPS ajoute TLS pour protéger les échanges et authentifier le serveur selon le certificat et la validation.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna1-130",
    "chapter": "Application : DNS, DHCP, HTTP et services",
    "question": "Quelle commande Windows montre la configuration IP complète ?",
    "options": [
      "arp /renew",
      "ipconfig /all",
      "show ip route",
      "ping /all"
    ],
    "correct": 1,
    "explanation": "Elle affiche IP, masque, passerelle, DNS et paramètres DHCP.",
    "detail": "En dépannage, séparer DHCP (a-t-on reçu une configuration cohérente ?), DNS (le nom se résout-il ?), réseau (l'IP est-elle joignable ?) et application (le service répond-il ?). ipconfig /all affiche notamment IP, masque, passerelle, DNS et paramètres DHCP ; ipconfig /renew renouvelle une configuration DHCP sur une interface adaptée. DHCPv4 automatise IP, masque, passerelle et DNS.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna1-131",
    "chapter": "Application : DNS, DHCP, HTTP et services",
    "question": "Un PC reçoit 169.254.12.5 alors que le LAN attendu est 192.168.20.0/24. Hypothèse ?",
    "options": [
      "Le PC possède une IP publique normale",
      "Le TTL est expiré",
      "Échec d'obtention DHCP et auto-attribution link-local",
      "Le DNS a fourni une IPv6"
    ],
    "correct": 2,
    "explanation": "La plage 169.254/16 est link-local ; vérifier DHCP et connectivité L2.",
    "detail": "En dépannage, séparer DHCP (a-t-on reçu une configuration cohérente ?), DNS (le nom se résout-il ?), réseau (l'IP est-elle joignable ?) et application (le service répond-il ?). ipconfig /all affiche notamment IP, masque, passerelle, DNS et paramètres DHCP ; ipconfig /renew renouvelle une configuration DHCP sur une interface adaptée. Un client Windows sans serveur DHCP peut s'auto-attribuer une adresse link-local 169.254.x.x, ce qui ne permet pas normalement le routage hors du lien.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna1-132",
    "chapter": "Application : DNS, DHCP, HTTP et services",
    "question": "Quelle différence entre DNS et DHCP ?",
    "options": [
      "DNS attribue toujours la passerelle, DHCP traduit les noms",
      "Les deux chiffrent les paquets",
      "Les deux routent le trafic",
      "DNS résout les noms, DHCP fournit la configuration IP"
    ],
    "correct": 3,
    "explanation": "Les services ont des fonctions distinctes, même s'ils peuvent être hébergés sur la même machine.",
    "detail": "En dépannage, séparer DHCP (a-t-on reçu une configuration cohérente ?), DNS (le nom se résout-il ?), réseau (l'IP est-elle joignable ?) et application (le service répond-il ?). ipconfig /all affiche notamment IP, masque, passerelle, DNS et paramètres DHCP ; ipconfig /renew renouvelle une configuration DHCP sur une interface adaptée. DNS résout notamment un nom en adresse IPv4 (A) ou IPv6 (AAAA).",
    "courseSection": "ch15"
  },
  {
    "id": "ccna1-133",
    "chapter": "Sécurité de base des équipements",
    "question": "Quel objectif de sécurité consiste à empêcher la modification non autorisée ?",
    "options": [
      "Intégrité",
      "Disponibilité",
      "Confidentialité uniquement",
      "Évolutivité"
    ],
    "correct": 0,
    "explanation": "L'intégrité vise la préservation des données et configurations.",
    "detail": "La confidentialité limite la lecture non autorisée ; l'intégrité protège contre modification non autorisée ; la disponibilité maintient l'accès au service. Protéger l'accès console, fermer les services et interfaces non nécessaires selon politique, conserver une sauvegarde de la configuration et préférer un réseau de gestion dédié.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna1-134",
    "chapter": "Sécurité de base des équipements",
    "question": "Quel objectif assure que le service reste accessible aux utilisateurs autorisés ?",
    "options": [
      "Multiplexage",
      "Disponibilité",
      "Intégrité",
      "Adresse MAC"
    ],
    "correct": 1,
    "explanation": "La disponibilité concerne la continuité d'accès aux ressources.",
    "detail": "Réduire la surface d'exposition : comptes uniques, secrets solides, accès de gestion limité aux réseaux autorisés, SSH plutôt que Telnet, mises à jour selon politique, sauvegardes et journalisation. La confidentialité limite la lecture non autorisée ; l'intégrité protège contre modification non autorisée ; la disponibilité maintient l'accès au service.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna1-135",
    "chapter": "Sécurité de base des équipements",
    "question": "Quelle commande IOS protège le mode privilégié avec un secret ?",
    "options": [
      "ip address",
      "transport input telnet",
      "enable secret",
      "show secret"
    ],
    "correct": 2,
    "explanation": "enable secret configure le secret utilisé pour le mode privilégié.",
    "detail": "IOS classique : hostname, ip domain-name, username ... secret, enable secret, crypto key generate rsa (choisir une taille adaptée au matériel), ip ssh version 2, line vty 0 4, login local, transport input ssh. La confidentialité limite la lecture non autorisée ; l'intégrité protège contre modification non autorisée ; la disponibilité maintient l'accès au service.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna1-136",
    "chapter": "Sécurité de base des équipements",
    "question": "Quel mode distant privilégier pour un switch administré sur IP ?",
    "options": [
      "Telnet",
      "HTTP non chiffré",
      "ARP",
      "SSH"
    ],
    "correct": 3,
    "explanation": "SSH fournit un canal d'administration chiffré et authentifié.",
    "detail": "Réduire la surface d'exposition : comptes uniques, secrets solides, accès de gestion limité aux réseaux autorisés, SSH plutôt que Telnet, mises à jour selon politique, sauvegardes et journalisation. IOS classique : hostname, ip domain-name, username ... secret, enable secret, crypto key generate rsa (choisir une taille adaptée au matériel), ip ssh version 2, line vty 0 4, login local, transport input ssh.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna1-137",
    "chapter": "Sécurité de base des équipements",
    "question": "Quelle commande dans line vty n'autorise que SSH sur ces lignes ?",
    "options": [
      "transport input ssh",
      "login console",
      "show ip ssh",
      "ip domain-name lab.example"
    ],
    "correct": 0,
    "explanation": "transport input ssh limite le protocole entrant aux sessions SSH.",
    "detail": "IOS classique : hostname, ip domain-name, username ... secret, enable secret, crypto key generate rsa (choisir une taille adaptée au matériel), ip ssh version 2, line vty 0 4, login local, transport input ssh. Réduire la surface d'exposition : comptes uniques, secrets solides, accès de gestion limité aux réseaux autorisés, SSH plutôt que Telnet, mises à jour selon politique, sauvegardes et journalisation.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna1-138",
    "chapter": "Sécurité de base des équipements",
    "question": "Quelle commande VTY utilise la base d'utilisateurs locale ?",
    "options": [
      "show version",
      "login local",
      "enable",
      "ip route"
    ],
    "correct": 1,
    "explanation": "login local demande une authentification par les comptes définis localement.",
    "detail": "IOS classique : hostname, ip domain-name, username ... secret, enable secret, crypto key generate rsa (choisir une taille adaptée au matériel), ip ssh version 2, line vty 0 4, login local, transport input ssh. Réduire la surface d'exposition : comptes uniques, secrets solides, accès de gestion limité aux réseaux autorisés, SSH plutôt que Telnet, mises à jour selon politique, sauvegardes et journalisation.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna1-139",
    "chapter": "Sécurité de base des équipements",
    "question": "service password-encryption suffit-il comme seul durcissement ?",
    "options": [
      "Oui, il bloque toutes les connexions",
      "Oui, il protège le réseau contre chaque attaque",
      "Non, il ne remplace pas secrets solides et accès sécurisé",
      "Oui, il chiffre tout le trafic"
    ],
    "correct": 2,
    "explanation": "Le masquage de mots de passe dans la configuration ne protège pas la session réseau ni ne garantit des secrets robustes.",
    "detail": "Il masque certains mots de passe de configuration mais ne remplace ni les secrets robustes, ni SSH, ni des restrictions d'accès. La confidentialité limite la lecture non autorisée ; l'intégrité protège contre modification non autorisée ; la disponibilité maintient l'accès au service.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna1-140",
    "chapter": "Sécurité de base des équipements",
    "question": "À quoi correspond l'autorisation dans AAA ?",
    "options": [
      "Vérifier uniquement son identité",
      "Remplacer le routage IP",
      "Attribuer automatiquement sa MAC",
      "Déterminer les actions permis à un utilisateur authentifié"
    ],
    "correct": 3,
    "explanation": "L'authentification établit l'identité ; l'autorisation définit les droits.",
    "detail": "L'authentification vérifie l'identité, l'autorisation détermine les actions permises, la traçabilité enregistre les actions (AAA). La confidentialité limite la lecture non autorisée ; l'intégrité protège contre modification non autorisée ; la disponibilité maintient l'accès au service.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna1-141",
    "chapter": "TP de synthèse : construire et dépanner un petit réseau",
    "question": "PC-A et R1 sont sur 192.168.10.0/24 ; PC-B sur 192.168.20.0/24. Quelle passerelle A ?",
    "options": [
      "192.168.10.1 si c'est l'interface R1 du LAN A",
      "192.168.20.1",
      "192.168.10.0",
      "192.168.10.255"
    ],
    "correct": 0,
    "explanation": "Une passerelle doit être une adresse hôte joignable sur le réseau local.",
    "detail": "LAN A 192.168.10.0/24 ; LAN B 192.168.20.0/24. Schéma de labo : PC-A — S1 — R1 — S2 — PC-B ; R1 relie deux LAN, sans VLAN supplémentaire.",
    "courseSection": "ch17"
  },
  {
    "id": "ccna1-142",
    "chapter": "TP de synthèse : construire et dépanner un petit réseau",
    "question": "PC-A ne ping pas son switch de gestion ni sa passerelle. Première vérification ?",
    "options": [
      "Route par défaut de tous les AS",
      "Câble, port, VLAN et configuration IP locale",
      "Route BGP d'Internet",
      "Serveur HTTP distant"
    ],
    "correct": 1,
    "explanation": "Commencer par les éléments communs aux deux échecs locaux.",
    "detail": "Schéma de labo : PC-A — S1 — R1 — S2 — PC-B ; R1 relie deux LAN, sans VLAN supplémentaire. Un ping depuis PC-A vers PC-B nécessite les deux directions.",
    "courseSection": "ch17"
  },
  {
    "id": "ccna1-143",
    "chapter": "TP de synthèse : construire et dépanner un petit réseau",
    "question": "Les deux PC atteignent leur passerelle, mais pas l'autre LAN sur deux routeurs. Que vérifier ?",
    "options": [
      "Numéro de console uniquement",
      "Noms DNS uniquement",
      "Routes aller et retour et filtres éventuels",
      "Taille des adresses MAC"
    ],
    "correct": 2,
    "explanation": "La connectivité locale ne prouve pas l'existence des chemins entre réseaux.",
    "detail": "Schéma de labo : PC-A — S1 — R1 — S2 — PC-B ; R1 relie deux LAN, sans VLAN supplémentaire. LAN A 192.168.10.0/24 ; LAN B 192.168.20.0/24.",
    "courseSection": "ch17"
  },
  {
    "id": "ccna1-144",
    "chapter": "TP de synthèse : construire et dépanner un petit réseau",
    "question": "R1 10.0.0.1/30, R2 .2 ; LAN B 192.168.20.0/24 derrière R2. Route sur R1 ?",
    "options": [
      "ip route 192.168.20.0 255.255.255.0 10.0.0.1",
      "ip default-gateway 192.168.20.0",
      "ip address 10.0.0.2 255.255.255.0",
      "ip route 192.168.20.0 255.255.255.0 10.0.0.2"
    ],
    "correct": 3,
    "explanation": "La route pointe sur le prochain saut R2 pour le LAN distant.",
    "detail": "R1 doit avoir une route vers LAN B via 10.0.0.2 ; R2 une route vers LAN A via 10.0.0.1. LAN A 192.168.10.0/24 ; LAN B 192.168.20.0/24.",
    "courseSection": "ch17"
  },
  {
    "id": "ccna1-145",
    "chapter": "TP de synthèse : construire et dépanner un petit réseau",
    "question": "R2 doit joindre LAN A 192.168.10.0/24 derrière R1 .1. Route sur R2 ?",
    "options": [
      "ip route 192.168.10.0 255.255.255.0 10.0.0.1",
      "ip route 192.168.10.0 255.255.255.0 10.0.0.2",
      "ip route 192.168.20.0 255.255.255.0 10.0.0.1",
      "ip default-gateway 192.168.10.255"
    ],
    "correct": 0,
    "explanation": "Le chemin retour doit pointer sur le voisin R1 plutôt que sur R2 lui-même.",
    "detail": "R1 doit avoir une route vers LAN B via 10.0.0.2 ; R2 une route vers LAN A via 10.0.0.1. LAN A 192.168.10.0/24 ; LAN B 192.168.20.0/24.",
    "courseSection": "ch17"
  },
  {
    "id": "ccna1-146",
    "chapter": "TP de synthèse : construire et dépanner un petit réseau",
    "question": "Une interface down/down : quel niveau vérifier d'abord ?",
    "options": [
      "Tables VPNv4",
      "Physique : câble, transceiver et port opposé",
      "Application HTTP",
      "DNS"
    ],
    "correct": 1,
    "explanation": "L'absence de lien doit être résolue avant de tester les couches supérieures.",
    "detail": "Une modification réussie doit être sauvegardée si elle doit persister au redémarrage. Configurer les équipements depuis la console, puis vérifier les interfaces, attribuer les IP et tester les communications.",
    "courseSection": "ch17"
  },
  {
    "id": "ccna1-147",
    "chapter": "TP de synthèse : construire et dépanner un petit réseau",
    "question": "Quelle méthode de dépannage limite les effets secondaires ?",
    "options": [
      "Redémarrer tous les équipements sans diagnostic",
      "Effacer toutes les routes",
      "Tester une hypothèse, corriger une cause, puis retester",
      "Modifier toutes les IP à la fois"
    ],
    "correct": 2,
    "explanation": "Les tests discriminants permettent d'attribuer l'amélioration à une correction précise.",
    "detail": "Formuler une hypothèse, effectuer un test discriminant, corriger une seule cause à la fois, retester et documenter. Configurer les équipements depuis la console, puis vérifier les interfaces, attribuer les IP et tester les communications.",
    "courseSection": "ch17"
  },
  {
    "id": "ccna1-148",
    "chapter": "TP de synthèse : construire et dépanner un petit réseau",
    "question": "Lorsque les tests sont réussis, quelle action termine le TP IOS ?",
    "options": [
      "Effacer la startup-config",
      "Supprimer les adresses des ports",
      "Désactiver tous les liens",
      "Documenter et sauvegarder la configuration"
    ],
    "correct": 3,
    "explanation": "Persister la configuration validée permet de retrouver le réseau après un redémarrage.",
    "detail": "Une modification réussie doit être sauvegardée si elle doit persister au redémarrage. Documenter et sauvegarder ; les réponses doivent pouvoir revenir.",
    "courseSection": "ch17"
  },
  {
    "id": "ccna1-vis-encap",
    "chapter": "Modèles OSI et TCP/IP",
    "question": "À quel niveau du schéma apparaissent les adresses IP source et destination ?",
    "options": [
      "Réseau",
      "Application",
      "Transport",
      "Liaison seulement"
    ],
    "correct": 0,
    "explanation": "IP identifie les réseaux et extrémités en couche 3 ; les ports TCP relèvent du transport et les MAC de la liaison.",
    "courseSection": "ch3",
    "detail": "Chaque niveau ajoute son en-tête ; la couche liaison ajoute aussi un contrôle de trame.",
    "image": "assets/visuals/ccna1/encap.png",
    "imageAlt": "Encapsulation d'un paquet. Application ; Données ; Transport ; TCP + données ; Réseau ; IP + TCP + données ; Liaison ; Ethernet + IP + TCP + données",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "ccna1-vis-switch",
    "chapter": "Commutation Ethernet et table MAC",
    "question": "Une trame de VLAN 10 arrive sur F0/1 vers AA:AA:AA:AA:AA:03. Vers quel port est-elle transmise ?",
    "options": [
      "F0/3",
      "F0/2",
      "F0/4",
      "Tous les ports"
    ],
    "correct": 0,
    "explanation": "La destination connue dans VLAN 10 pointe vers F0/3. Le switch ne diffuse pas une destination unicast connue.",
    "courseSection": "ch7",
    "detail": "Exemple de table MAC simplifiée ; chaque entrée associe VLAN, adresse et port.",
    "image": "assets/visuals/ccna1/switch.png",
    "imageAlt": "Commutation : table MAC et ports. VLAN ; MAC ; Port ; 10 ; AA:AA:AA:AA:AA:01 ; F0/1 ; 10 ; AA:AA:AA:AA:AA:02 ; F0/2 ; 10 ; AA:AA:AA:AA:AA:03 ; F0/3 ; 20 ; AA:AA:AA:AA:AA:04 ; F0/4",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "ccna1-vis-arp",
    "chapter": "Résolution d'adresses ARP et NDP",
    "question": "PC-A veut joindre PC-B. Quelle adresse IPv4 doit-il résoudre par ARP sur son LAN ?",
    "options": [
      "192.168.10.1",
      "192.168.20.10",
      "192.168.20.1",
      "192.168.10.10"
    ],
    "correct": 0,
    "explanation": "PC-B est distant : le prochain saut local est l'interface R1 192.168.10.1. La destination IP finale reste PC-B.",
    "courseSection": "ch9",
    "detail": "R1 sépare les réseaux 192.168.10.0/24 et 192.168.20.0/24.",
    "image": "assets/visuals/ccna1/arp.png",
    "imageAlt": "Acheminement entre deux LAN. PC-A ; 192.168.10.10/24 ; S1 ; LAN 10 ; R1 ; .10.1 | .20.1 ; S2 ; LAN 20 ; PC-B ; 192.168.20.10/24",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "ccna1-vis-subnet",
    "chapter": "IPv4, subnetting et VLSM",
    "question": "Dans quel bloc A/B/C/D se situe 192.168.1.135 ?",
    "options": [
      "C",
      "A",
      "B",
      "D"
    ],
    "correct": 0,
    "explanation": "Les blocs /26 commencent à .0, .64, .128 et .192 ; .135 appartient au bloc C (.128–.191).",
    "courseSection": "ch11",
    "detail": "Un /24 peut être découpé en quatre blocs /26 de 64 adresses ; les bornes sont affichées.",
    "image": "assets/visuals/ccna1/subnet.png",
    "imageAlt": "Découpage CIDR d'un /24. Quatre intervalles d'adresses /26 : A de .0 à .63, B de .64 à .127, C de .128 à .191, D de .192 à .255.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "ccna1-vis-tcp",
    "chapter": "Transport TCP et UDP",
    "question": "Si SYN du client a seq=100, quel ACK le serveur annonce-t-il dans le SYN-ACK ?",
    "options": [
      "101",
      "100",
      "700",
      "701"
    ],
    "correct": 0,
    "explanation": "Le SYN consomme un numéro de séquence, donc le serveur acquitte 100+1=101.",
    "courseSection": "ch14",
    "detail": "Séquence SYN → SYN-ACK → ACK ; les numéros de séquence et d'acquittement évoluent.",
    "image": "assets/visuals/ccna1/tcp.png",
    "imageAlt": "Établissement d'une connexion TCP. Client vers serveur SYN seq 100 ; serveur vers client SYN-ACK ; client vers serveur ACK.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  }
];
