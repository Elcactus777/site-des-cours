window.QUESTIONS = [
  {
    "id": "ccna2-001",
    "chapter": "Configuration initiale des équipements",
    "question": "Quel mode IOS indique S1(config-if)# ?",
    "options": [
      "Configuration d'interface",
      "EXEC utilisateur",
      "Configuration de ligne",
      "EXEC privilégié"
    ],
    "correct": 0,
    "explanation": "Le suffixe config-if est le contexte de réglage d'une interface.",
    "detail": "Les modes IOS sont user EXEC (>), privileged EXEC (#), configuration globale (config)# puis sous-modes (config-if)#, (config-line)#. enable et configure terminal permettent d'avancer ; exit remonte et end retourne au privilégié. IOS peut charger son image de stockage flash ; show version indique version, matériel et informations de démarrage.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna2-002",
    "chapter": "Configuration initiale des équipements",
    "question": "Quelle commande sauvegarde l'état actif pour le prochain démarrage ?",
    "options": [
      "reload",
      "copy running-config startup-config",
      "show startup-config",
      "copy startup-config running-config"
    ],
    "correct": 1,
    "explanation": "La copie enregistre la configuration active dans la configuration de démarrage.",
    "detail": "La running-config est active en RAM, la startup-config est la configuration de démarrage persistante. Les modes IOS sont user EXEC (>), privileged EXEC (#), configuration globale (config)# puis sous-modes (config-if)#, (config-line)#. enable et configure terminal permettent d'avancer ; exit remonte et end retourne au privilégié.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna2-003",
    "chapter": "Configuration initiale des équipements",
    "question": "Le switch L2 doit-il avoir une IP pour commuter ?",
    "options": [
      "Oui, une IP publique",
      "Oui, uniquement IPv6",
      "Non, l'IP de gestion est distincte",
      "Oui, une IP par port"
    ],
    "correct": 2,
    "explanation": "La table MAC suffit au transfert Ethernet local.",
    "detail": "Un switch opère en couche 2 et peut commuter sans IP. Sur un switch L2, configurer une SVI de gestion dans un VLAN existant puis ip default-gateway avec une IP de routeur dans ce sous-réseau.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna2-004",
    "chapter": "Configuration initiale des équipements",
    "question": "Quelle interface permet d'adresser le VLAN de gestion ?",
    "options": [
      "line vty 0 4",
      "interface range f0/1-24 systématiquement",
      "router ospf 99",
      "interface vlan 99"
    ],
    "correct": 3,
    "explanation": "La SVI se comporte comme une interface logique du VLAN.",
    "detail": "Une SVI (interface VLAN) lui donne une IP pour la gestion ; un routeur possède des interfaces L3 adressées. Créer VLAN 99, mettre F0/1 en access VLAN 99, interface vlan 99 avec 192.168.99.2 255.255.255.0 et no shutdown, puis ip default-gateway 192.168.99.1.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna2-005",
    "chapter": "Configuration initiale des équipements",
    "question": "S1 L2 192.168.99.2/24, routeur .1. Quelle commande permet la gestion hors LAN ?",
    "options": [
      "ip default-gateway 192.168.99.1",
      "ip route 192.168.99.1 255.255.255.0",
      "ipv6 unicast-routing",
      "ip address 192.168.99.1 255.255.255.0"
    ],
    "correct": 0,
    "explanation": "Le switch sans routage IP doit connaître sa passerelle de gestion.",
    "detail": "Sur un switch L2, configurer une SVI de gestion dans un VLAN existant puis ip default-gateway avec une IP de routeur dans ce sous-réseau. Sur un routeur ou switch L3 avec routage, la table de routage décide plutôt du chemin.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna2-006",
    "chapter": "Configuration initiale des équipements",
    "question": "Une SVI VLAN 99 ne monte pas malgré no shutdown. Que vérifier ?",
    "options": [
      "La priorité HSRP uniquement",
      "VLAN existant et port L2 opérationnel associé",
      "Le port TCP 443 du serveur distant",
      "Le TTL du navigateur"
    ],
    "correct": 1,
    "explanation": "L'état d'une SVI dépend notamment de l'état opérationnel du VLAN.",
    "detail": "Sur un switch L2, configurer une SVI de gestion dans un VLAN existant puis ip default-gateway avec une IP de routeur dans ce sous-réseau. Une SVI peut rester inactive si le VLAN ne possède aucun lien de couche 2 opérationnel associé.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna2-007",
    "chapter": "Configuration initiale des équipements",
    "question": "Quel protocole choisir pour administrer un routeur à distance ?",
    "options": [
      "ARP",
      "DTP",
      "SSH",
      "Telnet"
    ],
    "correct": 2,
    "explanation": "SSH chiffre la session et permet l'authentification.",
    "detail": "La console permet l'accès local indépendamment du réseau, SSH l'administration distante authentifiée et chiffrée. Configurer une identité, un secret privilégié et des comptes locaux, des clés SSH appropriées, login local et transport input ssh sur toutes les lignes VTY pertinentes.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna2-008",
    "chapter": "Configuration initiale des équipements",
    "question": "Quelle commande VTY s'appuie sur les utilisateurs locaux ?",
    "options": [
      "switchport nonegotiate",
      "ip routing",
      "service password-encryption",
      "login local"
    ],
    "correct": 3,
    "explanation": "login local utilise les comptes locaux définis dans IOS.",
    "detail": "Configurer une identité, un secret privilégié et des comptes locaux, des clés SSH appropriées, login local et transport input ssh sur toutes les lignes VTY pertinentes. La console permet l'accès local indépendamment du réseau, SSH l'administration distante authentifiée et chiffrée.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna2-009",
    "chapter": "Configuration initiale des équipements",
    "question": "Quel affichage donne la version IOS et des informations sur le matériel ?",
    "options": [
      "show version",
      "show vlan brief",
      "show ip route",
      "show spanning-tree"
    ],
    "correct": 0,
    "explanation": "show version décrit la plateforme et des éléments de démarrage.",
    "detail": "IOS peut charger son image de stockage flash ; show version indique version, matériel et informations de démarrage. Vérifier show ip interface brief, show interfaces status, show running-config et show ip ssh.",
    "courseSection": "ch1"
  },
  {
    "id": "ccna2-010",
    "chapter": "Commutation Ethernet et domaines",
    "question": "Quel champ le switch utilise-t-il pour apprendre une MAC ?",
    "options": [
      "FCS",
      "MAC source",
      "MAC destination",
      "IP destination"
    ],
    "correct": 1,
    "explanation": "La source indique où se trouve l'émetteur de la trame.",
    "detail": "Le switch apprend les MAC sources et ports entrants, dans le contexte du VLAN. Les MAC des hôtes ne sont généralement pas modifiées par un switch L2.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna2-011",
    "chapter": "Commutation Ethernet et domaines",
    "question": "Sur un switch, la MAC est apprise dans quel contexte ?",
    "options": [
      "Route BGP",
      "Port TCP uniquement",
      "Port et VLAN",
      "IP globale exclusivement"
    ],
    "correct": 2,
    "explanation": "Un même numéro de port est associé à un VLAN ou trunk, et la table distingue le VLAN.",
    "detail": "Le switch apprend les MAC sources et ports entrants, dans le contexte du VLAN. Quand la destination unicast est connue, il dirige la trame vers le port associé ; une destination sur le même port est filtrée.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna2-012",
    "chapter": "Commutation Ethernet et domaines",
    "question": "Table vide : A envoie vers B inconnu. Que fait S1 ?",
    "options": [
      "Apprend B sur le port de A",
      "Envoie dans tous les VLAN",
      "Rejette toujours",
      "Apprend A et diffuse dans son VLAN sauf entrée"
    ],
    "correct": 3,
    "explanation": "L'inconnu unicast est diffusé seulement dans le domaine L2 concerné.",
    "detail": "Un unicast inconnu ou un broadcast est diffusé sur les autres ports admissibles du VLAN, pas sur tous les VLAN. B vers A : apprendre B, envoyer seulement vers F0/1.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna2-013",
    "chapter": "Commutation Ethernet et domaines",
    "question": "La destination est connue sur le port entrant. Quel traitement ?",
    "options": [
      "Filtrage",
      "Broadcast",
      "Routage IP",
      "Réécriture de MAC"
    ],
    "correct": 0,
    "explanation": "Il est inutile de retransmettre une trame vers son segment d'origine.",
    "detail": "Quand la destination unicast est connue, il dirige la trame vers le port associé ; une destination sur le même port est filtrée. A vers B : apprendre A sur F0/1, diffuser vers F0/2 et F0/3 mais pas D.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna2-014",
    "chapter": "Commutation Ethernet et domaines",
    "question": "Quel équipement sépare les domaines broadcast entre deux VLAN ?",
    "options": [
      "Câble seul",
      "Routeur ou switch L3",
      "Hub",
      "Répéteur"
    ],
    "correct": 1,
    "explanation": "Le franchissement d'un domaine L2 requiert une fonction de routage.",
    "detail": "Le domaine broadcast s'étend sur un VLAN, et un routeur sépare ces domaines. Un hub répète les signaux et partage les collisions ; un switch sépare les domaines de collision par port.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna2-015",
    "chapter": "Commutation Ethernet et domaines",
    "question": "Comment le store-and-forward traite-t-il une trame ?",
    "options": [
      "Vérifie DNS",
      "Modifie son TTL Ethernet",
      "Attend la trame complète et contrôle le FCS",
      "Lit seulement la MAC source puis transmet sans attente"
    ],
    "correct": 2,
    "explanation": "La réception complète permet de détecter les erreurs de FCS.",
    "detail": "Store-and-forward attend toute la trame et contrôle le FCS ; cut-through peut commencer plus tôt, avant la validation complète. Quand la destination unicast est connue, il dirige la trame vers le port associé ; une destination sur le même port est filtrée.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna2-016",
    "chapter": "Commutation Ethernet et domaines",
    "question": "Pourquoi une table MAC dynamique expire-t-elle ?",
    "options": [
      "Pour forcer un nouveau masque IP",
      "Pour effacer les VLAN",
      "Pour renouveler DHCP",
      "Pour éviter les associations obsolètes"
    ],
    "correct": 3,
    "explanation": "Une machine peut changer de port ; le vieillissement facilite le réapprentissage.",
    "detail": "Quand la destination unicast est connue, il dirige la trame vers le port associé ; une destination sur le même port est filtrée. Une boucle L2 peut multiplier les broadcasts et provoquer une instabilité des entrées MAC car Ethernet ne possède pas de TTL de trame comparable à IP ; STP résout ce problème de redondance.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna2-017",
    "chapter": "Commutation Ethernet et domaines",
    "question": "Une saturation de sortie du switch provoque quoi ?",
    "options": [
      "Mise en file et éventuellement abandon",
      "Une réservation automatique de bande passante",
      "Une augmentation automatique du débit physique",
      "La suppression du routage"
    ],
    "correct": 0,
    "explanation": "Les buffers sont limités et peuvent se remplir.",
    "detail": "Les buffers tamponnent momentanément les trames si la sortie devient occupée ; un flux trop élevé provoque des pertes si la file se remplit. Le switch apprend les MAC sources et ports entrants, dans le contexte du VLAN.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna2-018",
    "chapter": "Commutation Ethernet et domaines",
    "question": "Quel problème caractérise une boucle L2 sans mécanisme de protection ?",
    "options": [
      "Conversion IPv4 en IPv6",
      "Réplication des trames et instabilité des MAC",
      "Réduction du TTL Ethernet à zéro",
      "Création automatique de sous-réseaux"
    ],
    "correct": 1,
    "explanation": "Ethernet ne dispose pas d'un TTL de trame qui arrêterait la boucle.",
    "detail": "Une boucle L2 peut multiplier les broadcasts et provoquer une instabilité des entrées MAC car Ethernet ne possède pas de TTL de trame comparable à IP ; STP résout ce problème de redondance. Le switch apprend les MAC sources et ports entrants, dans le contexte du VLAN.",
    "courseSection": "ch2"
  },
  {
    "id": "ccna2-019",
    "chapter": "VLAN, trunks 802.1Q et DTP",
    "question": "Quel est le rôle principal d'un VLAN ?",
    "options": [
      "Attribuer une IP publique",
      "Choisir un port TCP",
      "Définir un domaine broadcast L2 logique",
      "Créer un tunnel chiffré"
    ],
    "correct": 2,
    "explanation": "Le VLAN cloisonne les échanges de couche 2.",
    "detail": "Un VLAN est un domaine logique de couche 2 indépendant. VLAN 1 est souvent le VLAN par défaut ; le numéro de VLAN ne dicte pas son sous-réseau.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna2-020",
    "chapter": "VLAN, trunks 802.1Q et DTP",
    "question": "Quelle commande affecte F0/3 au VLAN 20 en mode access ?",
    "options": [
      "switchport trunk allowed vlan 20",
      "encapsulation dot1Q 20",
      "ip route vlan 20",
      "switchport access vlan 20"
    ],
    "correct": 3,
    "explanation": "Le port access appartient au VLAN de données indiqué.",
    "detail": "Un port access transporte le VLAN de données associé, normalement sans tag vers un poste ; un port voice VLAN peut transporter des trames voix taggées en plus des données non taggées. En TP, préférer des modes explicites access ou trunk ; pour un lien trunk statique, switchport nonegotiate lorsque supporté et compatible. show vlan brief vérifie l'affectation access, show interfaces trunk vérifie le trunk, la liste autorisée et les VLAN forwarding, show interfaces switchport précise le mode.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna2-021",
    "chapter": "VLAN, trunks 802.1Q et DTP",
    "question": "Quel lien transporte plusieurs VLAN ?",
    "options": [
      "Trunk 802.1Q",
      "Port access ordinaire",
      "Port console",
      "Lien ARP"
    ],
    "correct": 0,
    "explanation": "Le trunk peut transporter les trames de plusieurs VLAN grâce aux tags.",
    "detail": "En TP, préférer des modes explicites access ou trunk ; pour un lien trunk statique, switchport nonegotiate lorsque supporté et compatible. show vlan brief vérifie l'affectation access, show interfaces trunk vérifie le trunk, la liste autorisée et les VLAN forwarding, show interfaces switchport précise le mode. Un port access transporte le VLAN de données associé, normalement sans tag vers un poste ; un port voice VLAN peut transporter des trames voix taggées en plus des données non taggées.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna2-022",
    "chapter": "VLAN, trunks 802.1Q et DTP",
    "question": "Combien d'octets ajoute un tag 802.1Q ?",
    "options": [
      "12",
      "4",
      "2",
      "8"
    ],
    "correct": 1,
    "explanation": "Le tag contient TPID (2 octets) et TCI (2 octets).",
    "detail": "Le tag 802.1Q ajoute 4 octets, dont TPID 0x8100 et TCI comprenant PCP (3 bits), DEI (1 bit) et VID (12 bits). Le VLAN natif est normalement transmis sans tag sur un trunk 802.1Q Cisco classique, sauf configuration de tag natif ; une trame non taggée entrante est rattachée au VLAN natif.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna2-023",
    "chapter": "VLAN, trunks 802.1Q et DTP",
    "question": "Combien de bits contient VID ?",
    "options": [
      "1",
      "16",
      "12",
      "3"
    ],
    "correct": 2,
    "explanation": "Le champ VLAN ID du TCI occupe 12 bits.",
    "detail": "Le tag 802.1Q ajoute 4 octets, dont TPID 0x8100 et TCI comprenant PCP (3 bits), DEI (1 bit) et VID (12 bits). VLAN 1 est souvent le VLAN par défaut ; le numéro de VLAN ne dicte pas son sous-réseau.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna2-024",
    "chapter": "VLAN, trunks 802.1Q et DTP",
    "question": "Quelle règle s'applique au VLAN natif par défaut sur un trunk Cisco classique ?",
    "options": [
      "Toujours chiffré",
      "Toujours supprimé",
      "Réservé aux paquets OSPF",
      "Trafic généralement non taggé"
    ],
    "correct": 3,
    "explanation": "Le VLAN natif reçoit les trames non taggées sauf configuration spécifique.",
    "detail": "Le VLAN natif est normalement transmis sans tag sur un trunk 802.1Q Cisco classique, sauf configuration de tag natif ; une trame non taggée entrante est rattachée au VLAN natif. En TP, préférer des modes explicites access ou trunk ; pour un lien trunk statique, switchport nonegotiate lorsque supporté et compatible. show vlan brief vérifie l'affectation access, show interfaces trunk vérifie le trunk, la liste autorisée et les VLAN forwarding, show interfaces switchport précise le mode.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna2-025",
    "chapter": "VLAN, trunks 802.1Q et DTP",
    "question": "DTP dynamic auto des deux côtés : quel résultat attendu ?",
    "options": [
      "Pas de trunk négocié",
      "Trunk forcé",
      "EtherChannel LACP",
      "Port-channel L3"
    ],
    "correct": 0,
    "explanation": "Les deux côtés attendent une négociation active.",
    "detail": "DTP est un mécanisme Cisco de négociation de trunk, différent de 802.1Q qui définit le tag. dynamic desirable peut négocier avec dynamic auto ; auto/auto ne négocie pas de trunk. En TP, préférer des modes explicites access ou trunk ; pour un lien trunk statique, switchport nonegotiate lorsque supporté et compatible. show vlan brief vérifie l'affectation access, show interfaces trunk vérifie le trunk, la liste autorisée et les VLAN forwarding, show interfaces switchport précise le mode.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna2-026",
    "chapter": "VLAN, trunks 802.1Q et DTP",
    "question": "Comment ajouter VLAN 30 sans effacer la liste allowed existante ?",
    "options": [
      "no switchport",
      "switchport trunk allowed vlan add 30",
      "switchport trunk allowed vlan 30",
      "switchport access vlan 30"
    ],
    "correct": 1,
    "explanation": "add complète la liste, tandis que la commande sans add peut la remplacer.",
    "detail": "En TP, préférer des modes explicites access ou trunk ; pour un lien trunk statique, switchport nonegotiate lorsque supporté et compatible. show vlan brief vérifie l'affectation access, show interfaces trunk vérifie le trunk, la liste autorisée et les VLAN forwarding, show interfaces switchport précise le mode. Vérifier show interfaces trunk aux deux extrémités, puis ajouter VLAN 20 à la liste autorisée de S2 avec switchport trunk allowed vlan add 20.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna2-027",
    "chapter": "VLAN, trunks 802.1Q et DTP",
    "question": "Quelle commande vérifie l'état trunk et les VLAN autorisés ?",
    "options": [
      "show standby brief",
      "show ipv6 dhcp binding",
      "show interfaces trunk",
      "show ip ssh"
    ],
    "correct": 2,
    "explanation": "Elle montre notamment le mode trunk, le VLAN natif et la liste autorisée.",
    "detail": "En TP, préférer des modes explicites access ou trunk ; pour un lien trunk statique, switchport nonegotiate lorsque supporté et compatible. show vlan brief vérifie l'affectation access, show interfaces trunk vérifie le trunk, la liste autorisée et les VLAN forwarding, show interfaces switchport précise le mode. Vérifier show interfaces trunk aux deux extrémités, puis ajouter VLAN 20 à la liste autorisée de S2 avec switchport trunk allowed vlan add 20.",
    "courseSection": "ch3"
  },
  {
    "id": "ccna2-028",
    "chapter": "Routage inter-VLAN : sous-interfaces et SVI",
    "question": "Quel équipement permet de communiquer entre VLAN 10 et 20 ?",
    "options": [
      "Switch L2 sans routage",
      "Hub",
      "Répéteur",
      "Routeur ou switch multicouche"
    ],
    "correct": 3,
    "explanation": "La communication inter-VLAN est un transfert de couche 3.",
    "detail": "Trois architectures courantes : ancien routage inter-VLAN avec un port physique par VLAN ; router-on-a-stick (ROAS), lien trunk vers routeur et sous-interface par VLAN ; switch multicouche, une SVI par VLAN avec ip routing. Lors du transfert vers PC-B .20.10, le PC envoie une trame à la MAC du routeur ; le switch transporte VLAN 10 taggé, R1 route, puis renvoie une nouvelle trame avec VLAN 20.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna2-029",
    "chapter": "Routage inter-VLAN : sous-interfaces et SVI",
    "question": "Quel est le principe du router-on-a-stick ?",
    "options": [
      "Un trunk et des sous-interfaces L3 par VLAN",
      "Un câble physique dédié à chaque PC",
      "Un port access pour tous les VLAN simultanément",
      "Un WLC obligatoire"
    ],
    "correct": 0,
    "explanation": "Les tags 802.1Q différencient les VLAN sur un lien commun.",
    "detail": "Trois architectures courantes : ancien routage inter-VLAN avec un port physique par VLAN ; router-on-a-stick (ROAS), lien trunk vers routeur et sous-interface par VLAN ; switch multicouche, une SVI par VLAN avec ip routing. Exemple : VLAN 10 192.168.10.0/24, VLAN 20 192.168.20.0/24.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna2-030",
    "chapter": "Routage inter-VLAN : sous-interfaces et SVI",
    "question": "Quelle commande associe G0/0.20 au VLAN 20 ?",
    "options": [
      "channel-group 20 mode active",
      "encapsulation dot1Q 20",
      "switchport access vlan 20",
      "ip default-gateway 20"
    ],
    "correct": 1,
    "explanation": "L'encapsulation associe la sous-interface routée au VID.",
    "detail": "Une sous-interface routeur associe un VLAN au tag via encapsulation dot1Q VID et reçoit la passerelle IP du sous-réseau correspondant. Trois architectures courantes : ancien routage inter-VLAN avec un port physique par VLAN ; router-on-a-stick (ROAS), lien trunk vers routeur et sous-interface par VLAN ; switch multicouche, une SVI par VLAN avec ip routing.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna2-031",
    "chapter": "Routage inter-VLAN : sous-interfaces et SVI",
    "question": "Le numéro .20 de la sous-interface suffit-il à sélectionner VLAN 20 ?",
    "options": [
      "Oui, si l'IP finit par .20",
      "Oui, si la MAC est connue",
      "Non, encapsulation dot1Q fixe le VID",
      "Oui, toujours"
    ],
    "correct": 2,
    "explanation": "Le suffixe est un identifiant administratif, l'encapsulation détermine le VLAN.",
    "detail": "Une sous-interface routeur associe un VLAN au tag via encapsulation dot1Q VID et reçoit la passerelle IP du sous-réseau correspondant. Trois architectures courantes : ancien routage inter-VLAN avec un port physique par VLAN ; router-on-a-stick (ROAS), lien trunk vers routeur et sous-interface par VLAN ; switch multicouche, une SVI par VLAN avec ip routing.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna2-032",
    "chapter": "Routage inter-VLAN : sous-interfaces et SVI",
    "question": "Pourquoi le port physique G0/0 doit-il être actif en ROAS ?",
    "options": [
      "Il attribue automatiquement les IP aux PC",
      "Il doit être une SVI",
      "Il négocie HSRP",
      "Toutes ses sous-interfaces en dépendent"
    ],
    "correct": 3,
    "explanation": "Un lien physique down rend le trafic des sous-interfaces impossible.",
    "detail": "Trois architectures courantes : ancien routage inter-VLAN avec un port physique par VLAN ; router-on-a-stick (ROAS), lien trunk vers routeur et sous-interface par VLAN ; switch multicouche, une SVI par VLAN avec ip routing. L'interface physique doit être active ; elle n'a pas besoin d'IP pour le trunk de sous-interfaces.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna2-033",
    "chapter": "Routage inter-VLAN : sous-interfaces et SVI",
    "question": "Quelle commande sur un switch L3 active le routage IPv4 ?",
    "options": [
      "ip routing",
      "ip default-gateway",
      "switchport mode access",
      "spanning-tree mode rapid-pvst"
    ],
    "correct": 0,
    "explanation": "La commande active la fonction de transfert L3 entre interfaces routées.",
    "detail": "Sans ip routing, les SVI peuvent servir à la gestion mais le routage IPv4 entre elles n'est pas assuré. Trois architectures courantes : ancien routage inter-VLAN avec un port physique par VLAN ; router-on-a-stick (ROAS), lien trunk vers routeur et sous-interface par VLAN ; switch multicouche, une SVI par VLAN avec ip routing.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna2-034",
    "chapter": "Routage inter-VLAN : sous-interfaces et SVI",
    "question": "Une SVI VLAN 10 est 192.168.10.1/24. Quelle passerelle pour PC 192.168.10.10/24 ?",
    "options": [
      "192.168.10.255",
      "192.168.10.1",
      "192.168.20.1",
      "192.168.10.0"
    ],
    "correct": 1,
    "explanation": "Les hôtes envoient le trafic distant à la passerelle joignable dans leur LAN.",
    "detail": "Trois architectures courantes : ancien routage inter-VLAN avec un port physique par VLAN ; router-on-a-stick (ROAS), lien trunk vers routeur et sous-interface par VLAN ; switch multicouche, une SVI par VLAN avec ip routing. Sur un switch L3, créer les VLAN, leurs SVI (interface vlan 10 et 20), et activer ip routing.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna2-035",
    "chapter": "Routage inter-VLAN : sous-interfaces et SVI",
    "question": "Lors d'un routage inter-VLAN, que devient la MAC destination ?",
    "options": [
      "Elle devient le VID",
      "Elle est supprimée sans nouvelle trame",
      "Elle est recalculée pour le lien de sortie",
      "Elle reste toujours celle du routeur ingress"
    ],
    "correct": 2,
    "explanation": "Le routeur crée un nouvel en-tête de liaison pour le prochain segment.",
    "detail": "Trois architectures courantes : ancien routage inter-VLAN avec un port physique par VLAN ; router-on-a-stick (ROAS), lien trunk vers routeur et sous-interface par VLAN ; switch multicouche, une SVI par VLAN avec ip routing. Lors du transfert vers PC-B .20.10, le PC envoie une trame à la MAC du routeur ; le switch transporte VLAN 10 taggé, R1 route, puis renvoie une nouvelle trame avec VLAN 20.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna2-036",
    "chapter": "Routage inter-VLAN : sous-interfaces et SVI",
    "question": "PC ping sa passerelle VLAN 10 mais pas le VLAN 20. Que vérifier ?",
    "options": [
      "Le nom DNS du routeur exclusivement",
      "La seule MAC du PC-A",
      "La bande Wi-Fi 6 GHz",
      "Sous-interface/SVI 20, trunk, passerelle PC-B et routes"
    ],
    "correct": 3,
    "explanation": "Une communication inter-VLAN implique les deux contextes L2 et le routage aller-retour.",
    "detail": "Trois architectures courantes : ancien routage inter-VLAN avec un port physique par VLAN ; router-on-a-stick (ROAS), lien trunk vers routeur et sous-interface par VLAN ; switch multicouche, une SVI par VLAN avec ip routing. Lors du transfert vers PC-B .20.10, le PC envoie une trame à la MAC du routeur ; le switch transporte VLAN 10 taggé, R1 route, puis renvoie une nouvelle trame avec VLAN 20.",
    "courseSection": "ch4"
  },
  {
    "id": "ccna2-037",
    "chapter": "STP, PVST+ et Rapid STP",
    "question": "Quel est le but de STP ?",
    "options": [
      "Construire une topologie L2 sans boucle",
      "Distribuer des IP",
      "Chiffrer les trunks",
      "Créer des routes IPv6"
    ],
    "correct": 0,
    "explanation": "STP sélectionne des liens de transfert et met d'autres liens en attente.",
    "detail": "STP échange des BPDU pour construire une topologie logique sans boucle tout en conservant des chemins de secours. Des liens redondants améliorent la disponibilité mais créent des boucles L2.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna2-038",
    "chapter": "STP, PVST+ et Rapid STP",
    "question": "Quel switch est root dans une instance STP ?",
    "options": [
      "Celui dont le nom est S1",
      "Celui ayant le BID le plus faible",
      "Celui ayant la MAC la plus haute",
      "Celui ayant le plus de ports"
    ],
    "correct": 1,
    "explanation": "Le Bridge ID combine priorité et identifiant, et le plus petit gagne.",
    "detail": "Le Bridge ID combine priorité (pas de 4096 dans l'IOS avec extension système), identifiant système étendu correspondant au VLAN dans PVST+, et MAC. Le plus petit BID devient root bridge.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna2-039",
    "chapter": "STP, PVST+ et Rapid STP",
    "question": "Priorité S1=32768, S2=24576, même VLAN. Qui est root ?",
    "options": [
      "Le plus récent démarré",
      "Celui qui a le plus grand coût",
      "S2",
      "S1"
    ],
    "correct": 2,
    "explanation": "La priorité la plus basse l'emporte avant MAC dans la comparaison BID.",
    "detail": "Ethernet ne limite pas la vie d'une trame par TTL ; un broadcast peut donc être répliqué en boucle, des MAC peuvent osciller entre ports et les hôtes recevoir plusieurs copies. PVST+ et Rapid PVST+ maintiennent une instance par VLAN, ce qui permet des racines différentes selon les VLAN.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna2-040",
    "chapter": "STP, PVST+ et Rapid STP",
    "question": "Quel port d'un switch non root mène à la racine au meilleur coût ?",
    "options": [
      "Port console",
      "Alternate port",
      "Port-disabled",
      "Root port"
    ],
    "correct": 3,
    "explanation": "Il est choisi selon le coût cumulé et les critères de départage STP.",
    "detail": "Chaque switch non racine choisit un root port : chemin de coût cumulatif le plus faible vers la racine. Sur le lien S2-S3, les deux annoncent le même coût vers la racine, donc S2 gagne comme designated port grâce au BID plus faible ; le port côté S3 devient alternate/discarding (ou blocking classique).",
    "courseSection": "ch5"
  },
  {
    "id": "ccna2-041",
    "chapter": "STP, PVST+ et Rapid STP",
    "question": "Deux chemins vers root : coûts 4+4 et 19. Quel coût choisi ?",
    "options": [
      "8",
      "19",
      "4",
      "23"
    ],
    "correct": 0,
    "explanation": "Le coût est cumulé sur le chemin, 8 est plus faible que 19.",
    "detail": "Chaque switch non racine choisit un root port : chemin de coût cumulatif le plus faible vers la racine. Sur le lien S2-S3, les deux annoncent le même coût vers la racine, donc S2 gagne comme designated port grâce au BID plus faible ; le port côté S3 devient alternate/discarding (ou blocking classique).",
    "courseSection": "ch5"
  },
  {
    "id": "ccna2-042",
    "chapter": "STP, PVST+ et Rapid STP",
    "question": "Sur le lien S2-S3, les deux annoncent coût 4, BID S2 inférieur. Qui est designated ?",
    "options": [
      "Aucun",
      "S2",
      "S3",
      "Les deux ports"
    ],
    "correct": 1,
    "explanation": "En cas d'égalité de coût, le BID inférieur gagne l'élection du port désigné.",
    "detail": "Sur le lien S2-S3, les deux annoncent le même coût vers la racine, donc S2 gagne comme designated port grâce au BID plus faible ; le port côté S3 devient alternate/discarding (ou blocking classique). En cas d'égalité, comparer notamment BID du voisin annonceur, son port ID puis le port local si nécessaire.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna2-043",
    "chapter": "STP, PVST+ et Rapid STP",
    "question": "Quels états sont propres au modèle RSTP simplifié ?",
    "options": [
      "Active, standby, listen",
      "Access, trunk, dynamic",
      "Discarding, learning, forwarding",
      "Discover, offer, request"
    ],
    "correct": 2,
    "explanation": "RSTP regroupe les états classiques non transférants en discarding.",
    "detail": "RSTP simplifie à discarding, learning, forwarding et converge plus rapidement dans des conditions adaptées. STP classique 802.1D distingue notamment blocking, listening, learning, forwarding et disabled.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna2-044",
    "chapter": "STP, PVST+ et Rapid STP",
    "question": "Quel port est approprié pour PortFast ?",
    "options": [
      "Trunk redondant inter-switch ordinaire",
      "Tout port en boucle",
      "Lien vers racine obligatoire",
      "Port vers un terminal de confiance"
    ],
    "correct": 3,
    "explanation": "Un port edge peut passer rapidement en forwarding ; les liens entre switches nécessitent STP normal.",
    "detail": "Un port edge (PortFast) passe rapidement en forwarding lorsqu'il relie un terminal, mais PortFast n'est pas à utiliser machinalement vers un autre switch. BPDU Guard peut désactiver un port edge qui reçoit une BPDU inattendue.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna2-045",
    "chapter": "STP, PVST+ et Rapid STP",
    "question": "Quel mécanisme réagit à une BPDU inattendue sur un port edge protégé ?",
    "options": [
      "BPDU Guard",
      "DHCP snooping",
      "Port-channel",
      "HSRP preempt"
    ],
    "correct": 0,
    "explanation": "BPDU Guard peut placer le port en err-disabled pour éviter une modification de topologie.",
    "detail": "BPDU Guard peut désactiver un port edge qui reçoit une BPDU inattendue. Root Guard prévient une racine non souhaitée sur certains liens désignés ; Loop Guard traite certains problèmes de BPDU perdues.",
    "courseSection": "ch5"
  },
  {
    "id": "ccna2-046",
    "chapter": "EtherChannel : LACP et PAgP",
    "question": "Quel est le résultat logique de deux liens EtherChannel ?",
    "options": [
      "Une SVI obligatoire",
      "Un port-channel",
      "Deux domaines VLAN supplémentaires",
      "Deux routes BGP"
    ],
    "correct": 1,
    "explanation": "Les membres sont vus comme une seule interface logique.",
    "detail": "EtherChannel regroupe plusieurs liens physiques compatibles en un port-channel logique. Il augmente la capacité agrégée, apporte une tolérance à la perte d'un membre et simplifie STP, qui traite l'interface logique comme un seul lien.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna2-047",
    "chapter": "EtherChannel : LACP et PAgP",
    "question": "Quel couple LACP forme un canal si la configuration est compatible ?",
    "options": [
      "Auto/auto",
      "Desirable/passive",
      "Active/passive",
      "Passive/passive"
    ],
    "correct": 2,
    "explanation": "Active initie la négociation, passive y répond.",
    "detail": "LACP est normalisé IEEE 802.1AX (historiquement 802.3ad) : active initie, passive répond ; active/active et active/passive peuvent former un canal, passive/passive non. PAgP est propriétaire Cisco : desirable initie, auto répond ; auto/auto ne forme pas. mode on force un canal sans négociation et doit être cohérent aux deux extrémités.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna2-048",
    "chapter": "EtherChannel : LACP et PAgP",
    "question": "PAgP auto/auto peut-il former un EtherChannel ?",
    "options": [
      "Oui, toujours",
      "Oui, via STP",
      "Oui, via OSPF",
      "Non, aucune extrémité n'initie"
    ],
    "correct": 3,
    "explanation": "PAgP nécessite desirable sur au moins un côté négocié.",
    "detail": "PAgP est propriétaire Cisco : desirable initie, auto répond ; auto/auto ne forme pas. mode on force un canal sans négociation et doit être cohérent aux deux extrémités. LACP est normalisé IEEE 802.1AX (historiquement 802.3ad) : active initie, passive répond ; active/active et active/passive peuvent former un canal, passive/passive non.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna2-049",
    "chapter": "EtherChannel : LACP et PAgP",
    "question": "Quelle différence entre mode on et LACP ?",
    "options": [
      "On force le canal sans négociation",
      "On utilise des RA IPv6",
      "On est DHCPv6",
      "On nécessite PAgP auto"
    ],
    "correct": 0,
    "explanation": "La cohérence doit être assurée manuellement avec mode on.",
    "detail": "PAgP est propriétaire Cisco : desirable initie, auto répond ; auto/auto ne forme pas. mode on force un canal sans négociation et doit être cohérent aux deux extrémités. LACP est normalisé IEEE 802.1AX (historiquement 802.3ad) : active initie, passive répond ; active/active et active/passive peuvent former un canal, passive/passive non.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna2-050",
    "chapter": "EtherChannel : LACP et PAgP",
    "question": "Deux membres 1 Gbit/s : débit garanti pour un unique flux ?",
    "options": [
      "0,5 Gbit/s toujours",
      "Pas 2 Gbit/s ; le hash le place généralement sur un membre",
      "2 Gbit/s toujours",
      "4 Gbit/s"
    ],
    "correct": 1,
    "explanation": "La capacité agrégée est répartie entre flux, pas nécessairement entre paquets d'un même flux.",
    "detail": "Les paquets d'un même flux utilisent généralement le même membre pour éviter réordonnancement. Un agrégat de deux liens 1 Gbit/s offre un potentiel total de 2 Gbit/s, pas une garantie de 2 Gbit/s sur une seule communication.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna2-051",
    "chapter": "EtherChannel : LACP et PAgP",
    "question": "STP voit un EtherChannel L2 opérationnel comment ?",
    "options": [
      "Comme un routeur",
      "Comme plusieurs VLAN obligatoires",
      "Comme un lien logique",
      "Comme deux ports edge indépendants"
    ],
    "correct": 2,
    "explanation": "Le port-channel participe à STP en tant qu'interface logique.",
    "detail": "Il augmente la capacité agrégée, apporte une tolérance à la perte d'un membre et simplifie STP, qui traite l'interface logique comme un seul lien. EtherChannel regroupe plusieurs liens physiques compatibles en un port-channel logique.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna2-052",
    "chapter": "EtherChannel : LACP et PAgP",
    "question": "Un membre trunk autorise 10,20, l'autre 10 seulement. Quel risque ?",
    "options": [
      "Double bande passante garantie",
      "Fusion des VLAN",
      "Attribution DHCP automatique",
      "Agrégation incompatible ou suspendue"
    ],
    "correct": 3,
    "explanation": "Les paramètres VLAN et trunk doivent être compatibles entre membres.",
    "detail": "Les membres doivent avoir des réglages compatibles : vitesse, duplex, mode access/trunk, VLAN access ou natif, liste autorisée et type d'interface. EtherChannel regroupe plusieurs liens physiques compatibles en un port-channel logique.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna2-053",
    "chapter": "EtherChannel : LACP et PAgP",
    "question": "Quelle sortie indique généralement Po1(SU) et G0/1(P) ?",
    "options": [
      "Port-channel L2 en service, membre agrégé",
      "Port-channel down sans membre",
      "Lien L3 shutdown",
      "PortFast désactivé"
    ],
    "correct": 0,
    "explanation": "S indique couche 2, U en utilisation, P membre agrégé.",
    "detail": "LACP n'équilibre donc pas nécessairement les octets à égalité. show etherchannel summary indique le type et les états : Po1(SU) est un port-channel L2 en service, P souvent membre agrégé ; I standalone, s suspended et D down signalent d'autres états. show lacp neighbor, show interfaces port-channel 1 et show spanning-tree complètent. La perte d'un membre peut réduire le débit global sans interrompre le port-channel si les autres membres restent actifs.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna2-054",
    "chapter": "EtherChannel : LACP et PAgP",
    "question": "Un canal de deux membres a un membre perdu. Sans min-links particulier, que peut-il faire ?",
    "options": [
      "Se transformer automatiquement en routeur",
      "Continuer avec le membre restant",
      "Doubler la capacité restante",
      "Changer toutes les IP"
    ],
    "correct": 1,
    "explanation": "La disponibilité peut être maintenue avec dégradation de capacité.",
    "detail": "La perte d'un membre peut réduire le débit global sans interrompre le port-channel si les autres membres restent actifs. PAgP est propriétaire Cisco : desirable initie, auto répond ; auto/auto ne forme pas. mode on force un canal sans négociation et doit être cohérent aux deux extrémités.",
    "courseSection": "ch6"
  },
  {
    "id": "ccna2-055",
    "chapter": "DHCPv4 : serveur, relais et dépannage",
    "question": "Quel est l'ordre classique DORA ?",
    "options": [
      "Discover, ACK, Offer, Request",
      "Solicit, Advertise, Request, Reply",
      "Discover, Offer, Request, ACK",
      "Request, Offer, Discover, ACK"
    ],
    "correct": 2,
    "explanation": "Le client découvre les serveurs, reçoit une offre, la demande et reçoit confirmation.",
    "detail": "L'échange initial classique DORA : Discover, Offer, Request, ACK. Un client sans IP peut utiliser 0.0.0.0 vers le broadcast 255.255.255.255, UDP 68→67 ; le serveur utilise UDP 67→68.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna2-056",
    "chapter": "DHCPv4 : serveur, relais et dépannage",
    "question": "Quels ports UDP utilise DHCPv4 serveur/client ?",
    "options": [
      "546 et 547",
      "53 et 54",
      "22 et 23",
      "67 et 68"
    ],
    "correct": 3,
    "explanation": "DHCPv4 utilise serveur 67 et client 68.",
    "detail": "Un client sans IP peut utiliser 0.0.0.0 vers le broadcast 255.255.255.255, UDP 68→67 ; le serveur utilise UDP 67→68. DHCP snooping sur switches limite les réponses serveur aux ports approuvés.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna2-057",
    "chapter": "DHCPv4 : serveur, relais et dépannage",
    "question": "Quelle option DHCPv4 donne la passerelle par défaut ?",
    "options": [
      "3",
      "6",
      "51",
      "1"
    ],
    "correct": 0,
    "explanation": "L'option 3 indique les routeurs par défaut, option 6 les DNS.",
    "detail": "DHCPv4 fournit une adresse IP, un masque, une durée de bail, une passerelle (option 3), un DNS (option 6) et d'autres paramètres. Sur IOS, ip dhcp excluded-address réserve des IP (passerelles, serveurs, switches), ip dhcp pool crée un pool, network indique le sous-réseau, default-router la passerelle, dns-server la résolution, lease la durée.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna2-058",
    "chapter": "DHCPv4 : serveur, relais et dépannage",
    "question": "Quelle commande IOS réserve les IP .1 à .10 ?",
    "options": [
      "default-router 192.168.10.10",
      "ip dhcp excluded-address 192.168.10.1 192.168.10.10",
      "ip dhcp pool 192.168.10.1 192.168.10.10",
      "ip helper-address 192.168.10.1"
    ],
    "correct": 1,
    "explanation": "Les exclusions empêchent l'allocation de ces IP par le serveur IOS.",
    "detail": "Sur IOS, ip dhcp excluded-address réserve des IP (passerelles, serveurs, switches), ip dhcp pool crée un pool, network indique le sous-réseau, default-router la passerelle, dns-server la résolution, lease la durée. Un serveur peut avoir plusieurs pools. show ip dhcp binding, show ip dhcp pool et show ip dhcp conflict permettent de vérifier.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna2-059",
    "chapter": "DHCPv4 : serveur, relais et dépannage",
    "question": "Dans un pool IOS, quelle commande définit le sous-réseau ?",
    "options": [
      "default-router 192.168.10.0",
      "switchport access vlan 10",
      "network 192.168.10.0 255.255.255.0",
      "ip route 192.168.10.0 255.255.255.0"
    ],
    "correct": 2,
    "explanation": "Le pool doit correspondre au préfixe du réseau client.",
    "detail": "Sur IOS, ip dhcp excluded-address réserve des IP (passerelles, serveurs, switches), ip dhcp pool crée un pool, network indique le sous-réseau, default-router la passerelle, dns-server la résolution, lease la durée. Le pool doit correspondre au sous-réseau réel, pas au VLAN ID.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna2-060",
    "chapter": "DHCPv4 : serveur, relais et dépannage",
    "question": "Où configurer ip helper-address pour un serveur DHCP distant ?",
    "options": [
      "Uniquement port console",
      "Port access L2 du PC",
      "Sur toutes les interfaces sans distinction",
      "Interface L3 côté clients"
    ],
    "correct": 3,
    "explanation": "Le relais reçoit le broadcast client et l'envoie au serveur.",
    "detail": "Le relais ip helper-address se configure sur l'interface L3 côté clients (SVI ou sous-interface), avec l'IP du serveur. Un serveur peut avoir plusieurs pools. show ip dhcp binding, show ip dhcp pool et show ip dhcp conflict permettent de vérifier.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna2-061",
    "chapter": "DHCPv4 : serveur, relais et dépannage",
    "question": "Quel champ aide le serveur DHCPv4 à choisir le pool via relais ?",
    "options": [
      "giaddr",
      "TTL",
      "MAC virtuelle HSRP",
      "PCP 802.1Q"
    ],
    "correct": 0,
    "explanation": "giaddr identifie généralement le réseau côté relais.",
    "detail": "Le relais renseigne notamment giaddr, qui aide le serveur à sélectionner le bon pool et à renvoyer les réponses au relais. S'assurer que le serveur possède un pool 192.168.10.0/24 avec passerelle .10.1 et qu'il peut joindre le relais.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna2-062",
    "chapter": "DHCPv4 : serveur, relais et dépannage",
    "question": "Quelle commande affiche les baux attribués par serveur DHCP IOS ?",
    "options": [
      "show interfaces trunk",
      "show ip dhcp binding",
      "show mac address-table",
      "show standby"
    ],
    "correct": 1,
    "explanation": "Les bindings recensent les adresses et identifiants de clients concernés.",
    "detail": "Un serveur peut avoir plusieurs pools. show ip dhcp binding, show ip dhcp pool et show ip dhcp conflict permettent de vérifier. Sur IOS, ip dhcp excluded-address réserve des IP (passerelles, serveurs, switches), ip dhcp pool crée un pool, network indique le sous-réseau, default-router la passerelle, dns-server la résolution, lease la durée.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna2-063",
    "chapter": "DHCPv4 : serveur, relais et dépannage",
    "question": "Un bail de 8 h a T1=50 %. Quand commence normalement le renouvellement ?",
    "options": [
      "Après 8 h exactement",
      "Après 1 h",
      "Après 4 h",
      "Après 7 h"
    ],
    "correct": 2,
    "explanation": "T1 est souvent au milieu du bail ; T2 se situe généralement plus tard.",
    "detail": "T1 (souvent 50 % du bail) renouvelle auprès du serveur initial, T2 (souvent 87,5 %) tente le rebinding ; à expiration, ne plus utiliser l'adresse attribuée. DHCPv4 fournit une adresse IP, un masque, une durée de bail, une passerelle (option 3), un DNS (option 6) et d'autres paramètres.",
    "courseSection": "ch7"
  },
  {
    "id": "ccna2-064",
    "chapter": "SLAAC, DHCPv6 et Router Advertisement",
    "question": "Quel protocole transporte les RA IPv6 ?",
    "options": [
      "ARP",
      "DHCPv4",
      "TCP",
      "ICMPv6"
    ],
    "correct": 3,
    "explanation": "Neighbor Discovery fait partie d'ICMPv6.",
    "detail": "IOS : ipv6 unicast-routing, ipv6 dhcp pool, dns-server, domain-name, ipv6 dhcp server NOM sur l'interface. ipv6 nd other-config-flag active O et ipv6 nd managed-config-flag active M. ICMPv6 Neighbor Discovery permet Router Solicitation/Advertisement (RS/RA).",
    "courseSection": "ch8"
  },
  {
    "id": "ccna2-065",
    "chapter": "SLAAC, DHCPv6 et Router Advertisement",
    "question": "Le bit A de l'option de préfixe RA permet quoi ?",
    "options": [
      "SLAAC à partir du préfixe",
      "Interdire la passerelle",
      "Activer HSRP",
      "Négocier LACP"
    ],
    "correct": 0,
    "explanation": "Le drapeau Autonomous autorise la création d'adresse par autoconfiguration.",
    "detail": "Un RA annonce notamment préfixe, lifetime du routeur, et drapeaux A (dans l'option de préfixe), M (Managed) et O (Other). A autorise l'autoconfiguration à partir du préfixe, M indique l'usage de DHCPv6 avec état, O l'acquisition d'autres informations auprès de DHCPv6.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna2-066",
    "chapter": "SLAAC, DHCPv6 et Router Advertisement",
    "question": "A=1, M=0, O=1 : quel mode habituel ?",
    "options": [
      "Aucun RA",
      "SLAAC et DHCPv6 sans état pour autres paramètres",
      "DHCPv4",
      "DHCPv6 stateful obligatoire"
    ],
    "correct": 1,
    "explanation": "L'adresse est autoconfigurée, O indique des informations complémentaires.",
    "detail": "DHCPv6 sans état fournit des informations complémentaires, tandis que DHCPv6 avec état attribue une adresse et conserve un état de bail. Il génère son adresse globale avec SLAAC, utilise DHCPv6 sans état pour les informations complémentaires si le service est disponible et découvre sa passerelle par RA.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna2-067",
    "chapter": "SLAAC, DHCPv6 et Router Advertisement",
    "question": "Quel bit RA indique l'utilisation de DHCPv6 avec état pour l'adresse ?",
    "options": [
      "O seul",
      "S",
      "M",
      "A"
    ],
    "correct": 2,
    "explanation": "Managed indique la disponibilité d'une attribution d'adresse administrée.",
    "detail": "DHCPv6 sans état fournit des informations complémentaires, tandis que DHCPv6 avec état attribue une adresse et conserve un état de bail. A autorise l'autoconfiguration à partir du préfixe, M indique l'usage de DHCPv6 avec état, O l'acquisition d'autres informations auprès de DHCPv6.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna2-068",
    "chapter": "SLAAC, DHCPv6 et Router Advertisement",
    "question": "DHCPv6 transmet-il normalement la passerelle par défaut ?",
    "options": [
      "Oui, via option DHCPv4 3",
      "Oui, via ARP",
      "Oui, toujours via DNS",
      "Non, elle est découverte par RA"
    ],
    "correct": 3,
    "explanation": "La route par défaut IPv6 est généralement apprise des Router Advertisements.",
    "detail": "La route par défaut IPv6 vient normalement du RA, pas du DHCPv6 seul. IOS : ipv6 unicast-routing, ipv6 dhcp pool, dns-server, domain-name, ipv6 dhcp server NOM sur l'interface. ipv6 nd other-config-flag active O et ipv6 nd managed-config-flag active M.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna2-069",
    "chapter": "SLAAC, DHCPv6 et Router Advertisement",
    "question": "Quel est le but de DAD ?",
    "options": [
      "Détecter une adresse IPv6 dupliquée",
      "Calculer le coût STP",
      "Trouver le MAC de racine",
      "Attribuer un tag VLAN"
    ],
    "correct": 0,
    "explanation": "DAD vérifie si une adresse candidate est déjà utilisée sur le lien.",
    "detail": "IOS : ipv6 unicast-routing, ipv6 dhcp pool, dns-server, domain-name, ipv6 dhcp server NOM sur l'interface. ipv6 nd other-config-flag active O et ipv6 nd managed-config-flag active M. Vérifier show ipv6 interface, show ipv6 dhcp binding et show ipv6 dhcp pool.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna2-070",
    "chapter": "SLAAC, DHCPv6 et Router Advertisement",
    "question": "Quels ports UDP DHCPv6 utilise-t-il généralement côté client et serveur ?",
    "options": [
      "5246, 5247",
      "546, 547",
      "68, 67",
      "22, 23"
    ],
    "correct": 1,
    "explanation": "Le client utilise UDP 546 et le serveur/relai UDP 547.",
    "detail": "DHCPv6 utilise UDP client 546 et serveur 547 ; Solicit, Advertise, Request, Reply est un enchaînement classique avec état, tandis qu'Information-request/Reply peut suffire sans état. DHCPv6 sans état fournit des informations complémentaires, tandis que DHCPv6 avec état attribue une adresse et conserve un état de bail.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna2-071",
    "chapter": "SLAAC, DHCPv6 et Router Advertisement",
    "question": "Quel échange DHCPv6 avec état est courant ?",
    "options": [
      "SYN, SYN-ACK, ACK",
      "RS, RA uniquement",
      "Solicit, Advertise, Request, Reply",
      "Discover, Offer, Request, ACK"
    ],
    "correct": 2,
    "explanation": "Il s'agit des messages DHCPv6, distincts des RA ICMPv6.",
    "detail": "DHCPv6 utilise UDP client 546 et serveur 547 ; Solicit, Advertise, Request, Reply est un enchaînement classique avec état, tandis qu'Information-request/Reply peut suffire sans état. DHCPv6 sans état fournit des informations complémentaires, tandis que DHCPv6 avec état attribue une adresse et conserve un état de bail.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna2-072",
    "chapter": "SLAAC, DHCPv6 et Router Advertisement",
    "question": "Pour demander les autres paramètres DHCPv6 sans état via RA sur IOS, quelle commande interface ?",
    "options": [
      "ip dhcp excluded-address",
      "ipv6 nd managed-config-flag seul",
      "switchport nonegotiate",
      "ipv6 nd other-config-flag"
    ],
    "correct": 3,
    "explanation": "La commande positionne le drapeau O dans les annonces du routeur.",
    "detail": "IOS : ipv6 unicast-routing, ipv6 dhcp pool, dns-server, domain-name, ipv6 dhcp server NOM sur l'interface. ipv6 nd other-config-flag active O et ipv6 nd managed-config-flag active M. DHCPv6 sans état fournit des informations complémentaires, tandis que DHCPv6 avec état attribue une adresse et conserve un état de bail.",
    "courseSection": "ch8"
  },
  {
    "id": "ccna2-073",
    "chapter": "FHRP : passerelle redondante HSRP",
    "question": "Quel problème un FHRP corrige-t-il ?",
    "options": [
      "Indisponibilité du premier saut",
      "Collision de MAC globales",
      "Perte du DNS seulement",
      "Débit d'un seul flux EtherChannel"
    ],
    "correct": 0,
    "explanation": "Le PC conserve une passerelle virtuelle malgré une panne du routeur réel.",
    "detail": "Le premier saut (passerelle par défaut) est un point critique. FHRP présente une IP virtuelle et une MAC virtuelle communes à un groupe.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna2-074",
    "chapter": "FHRP : passerelle redondante HSRP",
    "question": "Quelle IP le PC configure-t-il comme passerelle HSRP ?",
    "options": [
      "L'adresse broadcast",
      "L'IP virtuelle du groupe",
      "L'IP physique du switch",
      "L'IP du standby uniquement"
    ],
    "correct": 1,
    "explanation": "La passerelle virtuelle reste stable lors de la bascule.",
    "detail": "Les hôtes utilisent l'IP virtuelle comme passerelle ; les routeurs réels gardent chacun leur adresse et s'accordent sur celui qui traite le trafic. FHRP présente une IP virtuelle et une MAC virtuelle communes à un groupe.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna2-075",
    "chapter": "FHRP : passerelle redondante HSRP",
    "question": "Quels rôles sont usuels pour HSRP ?",
    "options": [
      "Active et Passive LACP",
      "Master DNS et Slave DHCP",
      "Active et Standby",
      "Root et Designated"
    ],
    "correct": 2,
    "explanation": "Le routeur Active transfère pour le groupe, Standby peut prendre le relais.",
    "detail": "HSRP (Cisco) utilise notamment rôles Active et Standby. VRRP est un standard de redondance et utilise Master/Backup (terminologie courante) ; GLBP Cisco peut répartir des hôtes entre plusieurs routeurs de transfert, contrairement au HSRP simple à un Active par groupe.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna2-076",
    "chapter": "FHRP : passerelle redondante HSRP",
    "question": "Priorités HSRP 120 et 100, élection initiale : qui gagne ?",
    "options": [
      "100",
      "La MAC la plus faible dans tous les cas",
      "Le routeur sans IP",
      "120"
    ],
    "correct": 3,
    "explanation": "La priorité HSRP la plus élevée est préférée.",
    "detail": "La priorité la plus élevée gagne ; défaut 100, égalité départagée par l'IP la plus élevée lors de l'élection. HSRP (Cisco) utilise notamment rôles Active et Standby.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna2-077",
    "chapter": "FHRP : passerelle redondante HSRP",
    "question": "Quel est le rôle de preempt ?",
    "options": [
      "Permettre au routeur plus prioritaire de reprendre le rôle Active",
      "Empêcher toute bascule",
      "Augmenter automatiquement le débit du lien",
      "Activer STP"
    ],
    "correct": 0,
    "explanation": "Sans preempt, un Active existant peut garder son rôle malgré le retour d'un voisin plus prioritaire.",
    "detail": "Sans preempt, un routeur plus prioritaire revenu en service ne reprend pas nécessairement le rôle Active existant. Le choix du root STP et du routeur Active peut être aligné pour éviter un chemin L2 inutile.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna2-078",
    "chapter": "FHRP : passerelle redondante HSRP",
    "question": "Quelle commande vérifie l'état HSRP de façon concise ?",
    "options": [
      "show ip arp inspection",
      "show standby brief",
      "show ip dhcp binding",
      "show etherchannel summary"
    ],
    "correct": 1,
    "explanation": "Elle affiche les groupes, rôles, priorités et IP virtuelle.",
    "detail": "Vérifier show standby brief, show standby, IP virtuelle, interface LAN, group ID, priorité, état et routes. HSRP (Cisco) utilise notamment rôles Active et Standby.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna2-079",
    "chapter": "FHRP : passerelle redondante HSRP",
    "question": "Quel mécanisme permet de diminuer la priorité HSRP en cas de panne d'uplink ?",
    "options": [
      "DHCP snooping",
      "SLAAC",
      "Tracking d'interface ou objet",
      "Trunk allowed vlan"
    ],
    "correct": 2,
    "explanation": "Le suivi peut provoquer une bascule si le chemin amont n'est plus fiable.",
    "detail": "Le suivi d'interface ou d'objet peut faire diminuer la priorité lorsqu'un uplink ne fonctionne plus. VRRP est un standard de redondance et utilise Master/Backup (terminologie courante) ; GLBP Cisco peut répartir des hôtes entre plusieurs routeurs de transfert, contrairement au HSRP simple à un Active par groupe.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna2-080",
    "chapter": "FHRP : passerelle redondante HSRP",
    "question": "Quel FHRP est normalisé et utilise généralement Master/Backup ?",
    "options": [
      "HSRP",
      "DTP",
      "PAgP",
      "VRRP"
    ],
    "correct": 3,
    "explanation": "VRRP est un protocole standard de redondance du premier saut.",
    "detail": "VRRP est un standard de redondance et utilise Master/Backup (terminologie courante) ; GLBP Cisco peut répartir des hôtes entre plusieurs routeurs de transfert, contrairement au HSRP simple à un Active par groupe. Le premier saut (passerelle par défaut) est un point critique.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna2-081",
    "chapter": "FHRP : passerelle redondante HSRP",
    "question": "HSRP seul assure-t-il la disponibilité de tous les liens en amont ?",
    "options": [
      "Non, le routage et les liens en amont doivent fonctionner",
      "Oui, même sans interface",
      "Oui, grâce à DHCP",
      "Oui, il remplace STP"
    ],
    "correct": 0,
    "explanation": "FHRP protège la passerelle logique mais ne répare pas tous les chemins du réseau.",
    "detail": "Le premier saut (passerelle par défaut) est un point critique. FHRP présente une IP virtuelle et une MAC virtuelle communes à un groupe.",
    "courseSection": "ch9"
  },
  {
    "id": "ccna2-082",
    "chapter": "Sécurité LAN : principes, AAA et menaces L2",
    "question": "Parmi AAA, quelle fonction vérifie l'identité ?",
    "options": [
      "Agrégation",
      "Authentification",
      "Autorisation",
      "Accounting"
    ],
    "correct": 1,
    "explanation": "L'identité doit être vérifiée avant de déterminer les droits.",
    "detail": "AAA distingue authentification (identité), autorisation (droits) et accounting (journalisation). Un équipement connecté au port d'un switch peut être non autorisé ; le modèle de confiance ne doit pas reposer uniquement sur le branchement physique ou sur la possession d'une IP.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna2-083",
    "chapter": "Sécurité LAN : principes, AAA et menaces L2",
    "question": "Quelle fonction AAA détermine ce que l'utilisateur peut faire ?",
    "options": [
      "Accounting",
      "Auto-bw",
      "Autorisation",
      "Authentification"
    ],
    "correct": 2,
    "explanation": "Les droits sont associés à l'identité authentifiée.",
    "detail": "AAA distingue authentification (identité), autorisation (droits) et accounting (journalisation). Un équipement connecté au port d'un switch peut être non autorisé ; le modèle de confiance ne doit pas reposer uniquement sur le branchement physique ou sur la possession d'une IP.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna2-084",
    "chapter": "Sécurité LAN : principes, AAA et menaces L2",
    "question": "Dans 802.1X, quel rôle joue le switch ou AP ?",
    "options": [
      "Supplicant systématiquement",
      "Serveur DNS",
      "Client DHCP uniquement",
      "Authenticator"
    ],
    "correct": 3,
    "explanation": "Il contrôle l'admission sur le port et dialogue avec le serveur d'authentification.",
    "detail": "802.1X contrôle l'admission sur un port : supplicant sur le poste, authenticator sur le switch/AP, serveur d'authentification généralement RADIUS. Un équipement connecté au port d'un switch peut être non autorisé ; le modèle de confiance ne doit pas reposer uniquement sur le branchement physique ou sur la possession d'une IP.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna2-085",
    "chapter": "Sécurité LAN : principes, AAA et menaces L2",
    "question": "Quel protocole est courant entre authenticator et serveur AAA pour 802.1X ?",
    "options": [
      "RADIUS",
      "DTP",
      "LACP",
      "ARP"
    ],
    "correct": 0,
    "explanation": "RADIUS est usuellement utilisé pour l'authentification d'accès réseau.",
    "detail": "RADIUS et TACACS+ servent à différents usages de AAA : RADIUS est courant pour l'accès réseau, TACACS+ pour l'administration des équipements ; leurs fonctions et déploiements ne se réduisent pas à un seul type de port. 802.1X contrôle l'admission sur un port : supplicant sur le poste, authenticator sur le switch/AP, serveur d'authentification généralement RADIUS.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna2-086",
    "chapter": "Sécurité LAN : principes, AAA et menaces L2",
    "question": "Quelle défense limite les MAC sources autorisées par port ?",
    "options": [
      "OSPF",
      "Port security",
      "HSRP",
      "SLAAC"
    ],
    "correct": 1,
    "explanation": "Limiter les sources empêche notamment une croissance incontrôlée des associations sur un port.",
    "detail": "Choisir les contrôles selon le mécanisme : port security, DHCP snooping, DAI, configuration explicite access/trunk, BPDU Guard. Vérifier les renouvellements ; port security seul ne valide pas les messages DHCP.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna2-087",
    "chapter": "Sécurité LAN : principes, AAA et menaces L2",
    "question": "Quel contrôle cible les messages DHCP serveur non autorisés ?",
    "options": [
      "LACP",
      "IP routing",
      "DHCP snooping",
      "Root Guard seul"
    ],
    "correct": 2,
    "explanation": "Les réponses serveur ne doivent provenir que de ports légitimes approuvés.",
    "detail": "Risques de niveau 2 : saturation de table MAC (dégradation du traitement unicast), serveur DHCP non autorisé (paramètres réseau incorrects), épuisement de baux (indisponibilité), falsification ARP (mauvaise association IP/MAC), mauvaise négociation de trunk ou configuration de VLAN (rupture d'isolation), BPDU inattendues (topologie STP perturbée). Identifier et isoler le port concerné selon la procédure autorisée, vérifier les baux et configurer DHCP snooping sur les VLAN clients avec confiance limitée aux ports serveur/uplink légitimes.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna2-088",
    "chapter": "Sécurité LAN : principes, AAA et menaces L2",
    "question": "Quel contrôle vérifie notamment les associations IP/MAC dans ARP ?",
    "options": [
      "DTP",
      "EtherChannel",
      "HSRP hello",
      "Dynamic ARP Inspection"
    ],
    "correct": 3,
    "explanation": "DAI vérifie les messages ARP selon sa politique et les bindings.",
    "detail": "Risques de niveau 2 : saturation de table MAC (dégradation du traitement unicast), serveur DHCP non autorisé (paramètres réseau incorrects), épuisement de baux (indisponibilité), falsification ARP (mauvaise association IP/MAC), mauvaise négociation de trunk ou configuration de VLAN (rupture d'isolation), BPDU inattendues (topologie STP perturbée). Choisir les contrôles selon le mécanisme : port security, DHCP snooping, DAI, configuration explicite access/trunk, BPDU Guard.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna2-089",
    "chapter": "Sécurité LAN : principes, AAA et menaces L2",
    "question": "Quel mécanisme protège un port edge contre les BPDU inattendues ?",
    "options": [
      "BPDU Guard",
      "SLAAC",
      "DHCPv6",
      "DNSSEC"
    ],
    "correct": 0,
    "explanation": "Il protège la topologie STP des équipements non attendus sur un port terminal.",
    "detail": "Risques de niveau 2 : saturation de table MAC (dégradation du traitement unicast), serveur DHCP non autorisé (paramètres réseau incorrects), épuisement de baux (indisponibilité), falsification ARP (mauvaise association IP/MAC), mauvaise négociation de trunk ou configuration de VLAN (rupture d'isolation), BPDU inattendues (topologie STP perturbée). Choisir les contrôles selon le mécanisme : port security, DHCP snooping, DAI, configuration explicite access/trunk, BPDU Guard.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna2-090",
    "chapter": "Sécurité LAN : principes, AAA et menaces L2",
    "question": "Pourquoi le cloisonnement VLAN seul ne suffit-il pas à la sécurité globale ?",
    "options": [
      "Un VLAN bloque tous les flux L3",
      "Il faut aussi contrôle d'accès, filtrage et protections des hôtes",
      "Un VLAN chiffre automatiquement toutes les trames",
      "Un VLAN remplace les mots de passe"
    ],
    "correct": 1,
    "explanation": "Le VLAN segmente L2 mais ne garantit ni chiffrement ni politique complète.",
    "detail": "La protection des terminaux (mises à jour, antimalware, comptes et configuration) est complémentaire à la protection réseau (segmentation, filtrage, contrôle d'accès, supervision). RADIUS et TACACS+ servent à différents usages de AAA : RADIUS est courant pour l'accès réseau, TACACS+ pour l'administration des équipements ; leurs fonctions et déploiements ne se réduisent pas à un seul type de port.",
    "courseSection": "ch10"
  },
  {
    "id": "ccna2-091",
    "chapter": "Configuration de sécurité des switches",
    "question": "Quelle commande active port security sur un port compatible ?",
    "options": [
      "spanning-tree portfast",
      "switchport nonegotiate",
      "switchport port-security",
      "ip dhcp snooping"
    ],
    "correct": 2,
    "explanation": "Elle active le mécanisme de contrôle des MAC sur l'interface.",
    "detail": "Port security limite les MAC sources autorisées sur un port access compatible. Elles peuvent être statiques, dynamiques ou sticky : sticky insère les associations apprises dans la running-config et elles peuvent être conservées au démarrage si sauvegardées. switchport port-security maximum fixe la limite. protect rejette le trafic des sources non admises sans notification générale ; restrict rejette et incrémente le compteur, avec notification selon plateforme ; shutdown met le port en err-disabled (mode souvent par défaut).",
    "courseSection": "ch11"
  },
  {
    "id": "ccna2-092",
    "chapter": "Configuration de sécurité des switches",
    "question": "Que fait switchport port-security mac-address sticky ?",
    "options": [
      "Chiffre les MAC",
      "Active HSRP",
      "Efface tous les baux DHCP",
      "Apprend et inscrit les MAC sticky dans la configuration active"
    ],
    "correct": 3,
    "explanation": "Les associations apprises peuvent être sauvegardées dans startup-config.",
    "detail": "Elles peuvent être statiques, dynamiques ou sticky : sticky insère les associations apprises dans la running-config et elles peuvent être conservées au démarrage si sauvegardées. switchport port-security maximum fixe la limite. protect rejette le trafic des sources non admises sans notification générale ; restrict rejette et incrémente le compteur, avec notification selon plateforme ; shutdown met le port en err-disabled (mode souvent par défaut). Éviter d'activer DAI sur un réseau non préparé : des clients légitimes peuvent être bloqués.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna2-093",
    "chapter": "Configuration de sécurité des switches",
    "question": "Quel mode violation met normalement le port en err-disabled ?",
    "options": [
      "shutdown",
      "restrict",
      "protect",
      "passive"
    ],
    "correct": 0,
    "explanation": "Shutdown coupe le port en cas de violation jusqu'à traitement/récupération.",
    "detail": "Elles peuvent être statiques, dynamiques ou sticky : sticky insère les associations apprises dans la running-config et elles peuvent être conservées au démarrage si sauvegardées. switchport port-security maximum fixe la limite. protect rejette le trafic des sources non admises sans notification générale ; restrict rejette et incrémente le compteur, avec notification selon plateforme ; shutdown met le port en err-disabled (mode souvent par défaut). Port security limite les MAC sources autorisées sur un port access compatible.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna2-094",
    "chapter": "Configuration de sécurité des switches",
    "question": "Quel mode rejette les sources non autorisées et incrémente le compteur ?",
    "options": [
      "active LACP",
      "restrict",
      "protect uniquement",
      "shutdown sans indication"
    ],
    "correct": 1,
    "explanation": "Restrict permet de maintenir les sources autorisées tout en signalant les violations.",
    "detail": "Elles peuvent être statiques, dynamiques ou sticky : sticky insère les associations apprises dans la running-config et elles peuvent être conservées au démarrage si sauvegardées. switchport port-security maximum fixe la limite. protect rejette le trafic des sources non admises sans notification générale ; restrict rejette et incrémente le compteur, avec notification selon plateforme ; shutdown met le port en err-disabled (mode souvent par défaut). Port security limite les MAC sources autorisées sur un port access compatible.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna2-095",
    "chapter": "Configuration de sécurité des switches",
    "question": "Pour DHCP snooping, quel port doit être trusted ?",
    "options": [
      "Tous les ports inutilisés",
      "Le port console uniquement",
      "Port légitime vers le serveur ou uplink approprié",
      "Tous les ports utilisateurs"
    ],
    "correct": 2,
    "explanation": "Les messages serveur sont acceptés par les ports spécifiquement approuvés.",
    "detail": "DHCP snooping filtre les messages DHCP serveur provenant de ports non approuvés, et construit une base de bindings IP/MAC/VLAN/port/bail pour les clients concernés. Elles peuvent être statiques, dynamiques ou sticky : sticky insère les associations apprises dans la running-config et elles peuvent être conservées au démarrage si sauvegardées. switchport port-security maximum fixe la limite. protect rejette le trafic des sources non admises sans notification générale ; restrict rejette et incrémente le compteur, avec notification selon plateforme ; shutdown met le port en err-disabled (mode souvent par défaut).",
    "courseSection": "ch11"
  },
  {
    "id": "ccna2-096",
    "chapter": "Configuration de sécurité des switches",
    "question": "Quelle donnée DHCP snooping fournit à DAI ?",
    "options": [
      "Bridge ID root",
      "SSID radio",
      "Distance administrative",
      "Binding IP/MAC/VLAN/port"
    ],
    "correct": 3,
    "explanation": "Les bindings permettent de vérifier l'association annoncée par ARP.",
    "detail": "DHCP snooping filtre les messages DHCP serveur provenant de ports non approuvés, et construit une base de bindings IP/MAC/VLAN/port/bail pour les clients concernés. Vérifier show port-security interface, show ip dhcp snooping binding, show ip arp inspection et show spanning-tree.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna2-097",
    "chapter": "Configuration de sécurité des switches",
    "question": "Avec des IP statiques et DAI, quel point doit être prévu ?",
    "options": [
      "Une politique ARP ACL ou mécanisme compatible pour les associations légitimes",
      "Déclarer tous les ports trusted sans analyse",
      "Désactiver tous les VLAN",
      "Ajouter OSPF"
    ],
    "correct": 0,
    "explanation": "Les clients statiques ne disposent pas nécessairement d'un binding DHCP.",
    "detail": "Pour les IP statiques, prévoir une ACL ARP appropriée ou autre mécanisme compatible au lieu de déclarer tous les ports trusted. Elles peuvent être statiques, dynamiques ou sticky : sticky insère les associations apprises dans la running-config et elles peuvent être conservées au démarrage si sauvegardées. switchport port-security maximum fixe la limite. protect rejette le trafic des sources non admises sans notification générale ; restrict rejette et incrémente le compteur, avec notification selon plateforme ; shutdown met le port en err-disabled (mode souvent par défaut).",
    "courseSection": "ch11"
  },
  {
    "id": "ccna2-098",
    "chapter": "Configuration de sécurité des switches",
    "question": "Quelle commande permet de vérifier les MAC sécurisées et violations d'un port ?",
    "options": [
      "show ip ssh",
      "show port-security interface fastEthernet 0/1",
      "show standby brief",
      "show ipv6 route"
    ],
    "correct": 1,
    "explanation": "Elle indique la limite, le mode de violation et les états de sécurité.",
    "detail": "Vérifier show port-security interface, show ip dhcp snooping binding, show ip arp inspection et show spanning-tree. Port security limite les MAC sources autorisées sur un port access compatible.",
    "courseSection": "ch11"
  },
  {
    "id": "ccna2-099",
    "chapter": "Configuration de sécurité des switches",
    "question": "Que faire des ports inutilisés selon une politique de labo sûre ?",
    "options": [
      "Les déclarer DHCP trusted",
      "Activer HSRP sur eux",
      "Les placer dans un VLAN inutilisé et les désactiver",
      "Les convertir tous en trunk dynamique"
    ],
    "correct": 2,
    "explanation": "Réduire l'accès non prévu limite la surface d'exposition.",
    "detail": "Réserver un VLAN inutilisé pour les ports abandonnés et les désactiver ; définir switchport mode access sur les ports clients, restreindre les VLAN sur les trunks, utiliser un VLAN natif dédié cohérent aux deux extrémités et désactiver DTP sur trunks explicites si supporté. Elles peuvent être statiques, dynamiques ou sticky : sticky insère les associations apprises dans la running-config et elles peuvent être conservées au démarrage si sauvegardées. switchport port-security maximum fixe la limite. protect rejette le trafic des sources non admises sans notification générale ; restrict rejette et incrémente le compteur, avec notification selon plateforme ; shutdown met le port en err-disabled (mode souvent par défaut).",
    "courseSection": "ch11"
  },
  {
    "id": "ccna2-100",
    "chapter": "WLAN : topologies, radio et sécurité",
    "question": "Que représente le SSID ?",
    "options": [
      "Adresse MAC du routeur IP",
      "Coût STP",
      "Canal EtherChannel",
      "Nom du réseau Wi-Fi"
    ],
    "correct": 3,
    "explanation": "Le SSID identifie le nom de service présenté aux stations.",
    "detail": "Le SSID nomme le réseau Wi-Fi, le BSSID identifie une instance radio/service (souvent une MAC). Le BSS associe des stations à un point d'accès ; plusieurs BSS partageant un service et un réseau de distribution forment un ESS.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna2-101",
    "chapter": "WLAN : topologies, radio et sécurité",
    "question": "Que représente généralement le BSSID ?",
    "options": [
      "Identifiant d'un BSS radio, souvent une MAC",
      "Nom de DNS",
      "IP virtuelle HSRP",
      "Drapeau DHCPv6"
    ],
    "correct": 0,
    "explanation": "Le BSSID distingue des instances de service même si elles partagent un SSID.",
    "detail": "Le BSS associe des stations à un point d'accès ; plusieurs BSS partageant un service et un réseau de distribution forment un ESS. Le SSID nomme le réseau Wi-Fi, le BSSID identifie une instance radio/service (souvent une MAC).",
    "courseSection": "ch12"
  },
  {
    "id": "ccna2-102",
    "chapter": "WLAN : topologies, radio et sécurité",
    "question": "Quel ensemble regroupe plusieurs BSS d'un même service ?",
    "options": [
      "ARP",
      "ESS",
      "VLSM",
      "FHRP"
    ],
    "correct": 1,
    "explanation": "L'ESS permet une étendue de service sur plusieurs points d'accès.",
    "detail": "Le BSS associe des stations à un point d'accès ; plusieurs BSS partageant un service et un réseau de distribution forment un ESS. IEEE 802.11 décrit les réseaux locaux sans fil.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna2-103",
    "chapter": "WLAN : topologies, radio et sécurité",
    "question": "Quel mécanisme d'accès au média est utilisé en Wi-Fi ?",
    "options": [
      "LACP",
      "DTP",
      "CSMA/CA",
      "CSMA/CD full duplex"
    ],
    "correct": 2,
    "explanation": "Les stations tentent d'éviter les collisions par écoute et temporisations.",
    "detail": "Le médium Wi-Fi est partagé : CSMA/CA réduit les collisions via écoute et temporisations, mais ne les supprime pas. Le BSS associe des stations à un point d'accès ; plusieurs BSS partageant un service et un réseau de distribution forment un ESS.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna2-104",
    "chapter": "WLAN : topologies, radio et sécurité",
    "question": "Plan typique de trois canaux 2,4 GHz 20 MHz sans recouvrement important ?",
    "options": [
      "1, 2, 3",
      "5, 6, 7",
      "11, 12, 13",
      "1, 6, 11"
    ],
    "correct": 3,
    "explanation": "Ces canaux sont espacés dans un plan couramment utilisé.",
    "detail": "À 2,4 GHz, les canaux 1, 6, 11 en largeur 20 MHz constituent un plan classique sans recouvrement important ; 5 GHz offre davantage de canaux et peut imposer DFS selon fréquence et réglementation. Les bandes 2,4 GHz, 5 GHz et 6 GHz (si matériel et réglementation le permettent) ont des propriétés différentes.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna2-105",
    "chapter": "WLAN : topologies, radio et sécurité",
    "question": "Quel facteur limite le débit Wi-Fi même avec un lien nominal rapide ?",
    "options": [
      "Airtime partagé, interférences et retransmissions",
      "Le RD MP-BGP",
      "Le nombre de routes statiques seul",
      "Le masque IPv4 uniquement"
    ],
    "correct": 0,
    "explanation": "Les stations partagent le temps radio, et les erreurs consomment des retransmissions.",
    "detail": "Distance, obstacles, bruit, retransmissions, nombre de clients et airtime influencent le débit réel. Mode infrastructure : stations via AP ; ad hoc : communications directes entre stations compatibles.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna2-106",
    "chapter": "WLAN : topologies, radio et sécurité",
    "question": "Quel protocole relie notamment AP léger et WLC ?",
    "options": [
      "DHCPv4 exclusivement",
      "CAPWAP",
      "PAgP",
      "HSRP"
    ],
    "correct": 1,
    "explanation": "CAPWAP permet le contrôle des AP et éventuellement le tunnel de données.",
    "detail": "Un AP léger peut être administré par un WLC, avec CAPWAP pour le contrôle (UDP 5246) et données tunnelisées (UDP 5247 lorsque le mode de transfert le prévoit). IEEE 802.11 décrit les réseaux locaux sans fil.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna2-107",
    "chapter": "WLAN : topologies, radio et sécurité",
    "question": "Quel port UDP est couramment utilisé par CAPWAP contrôle ?",
    "options": [
      "67",
      "443",
      "5246",
      "5247"
    ],
    "correct": 2,
    "explanation": "5246 est le canal de contrôle ; 5247 est associé aux données CAPWAP dans le mode prévu.",
    "detail": "Un AP léger peut être administré par un WLC, avec CAPWAP pour le contrôle (UDP 5246) et données tunnelisées (UDP 5247 lorsque le mode de transfert le prévoit). WEP, WPA/TKIP ancien et réseaux ouverts ne conviennent pas aux données sensibles.",
    "courseSection": "ch12"
  },
  {
    "id": "ccna2-108",
    "chapter": "WLAN : topologies, radio et sécurité",
    "question": "Quel mode choisir pour les données sensibles selon compatibilité ?",
    "options": [
      "WEP",
      "WPA/TKIP ancien",
      "SSID invisible sans authentification",
      "WPA3 ou WPA2 AES-CCMP avec authentification adaptée"
    ],
    "correct": 3,
    "explanation": "Les protections modernes et une authentification adaptée sont préférables.",
    "detail": "WPA2 avec AES-CCMP ou WPA3 selon compatibilité, authentification Personal (secret partagé ou SAE selon mode), Enterprise (802.1X/RADIUS) : préférer les modes modernes et compatibles suivant la politique. Un AP léger peut être administré par un WLC, avec CAPWAP pour le contrôle (UDP 5246) et données tunnelisées (UDP 5247 lorsque le mode de transfert le prévoit).",
    "courseSection": "ch12"
  },
  {
    "id": "ccna2-109",
    "chapter": "Configurer un réseau Wi-Fi et un WLC",
    "question": "Un AP simple attribue-t-il obligatoirement les IP ?",
    "options": [
      "Non, DHCP peut être assuré par un autre équipement",
      "Oui, chaque AP est un serveur DHCP",
      "Oui, seulement en WPA3",
      "Oui, grâce à STP"
    ],
    "correct": 0,
    "explanation": "Un AP peut simplement relier les stations au réseau local.",
    "detail": "Un équipement all-in-one peut aussi fournir NAT, passerelle et DHCP ; un AP simple relie au LAN et n'est pas forcément le serveur DHCP. Éviter deux serveurs DHCP concurrents sur le même réseau hors architecture prévue.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna2-110",
    "chapter": "Configurer un réseau Wi-Fi et un WLC",
    "question": "Quel élément relie un WLAN aux réseaux filaires du campus ?",
    "options": [
      "La valeur TTL",
      "Mapping WLAN/SSID vers VLAN ou profil de politique",
      "Le seul nom du SSID",
      "Le mot de passe seul"
    ],
    "correct": 1,
    "explanation": "Le mapping détermine le réseau de données des clients.",
    "detail": "Dans un scénario campus, créer sur le WLC un WLAN (nom de profil, WLAN ID, SSID), l'associer au VLAN/policy profile ou interface dynamique selon génération, définir authentification et chiffrement, puis activer le WLAN. Dépannage par étapes : visibilité du SSID (radio, WLAN activé, bande), association (sécurité, clé, politique), adresse IP (DHCP, VLAN, relais), accès local (passerelle), puis DNS et accès distant.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna2-111",
    "chapter": "Configurer un réseau Wi-Fi et un WLC",
    "question": "Le SSID n'est visible sur aucun client compatible. Première vérification ?",
    "options": [
      "DNS du serveur public",
      "MAC de tous les PC filaires",
      "Radio, WLAN activé, bande et AP",
      "Route statique retour seulement"
    ],
    "correct": 2,
    "explanation": "Vérifier la disponibilité du service radio avant les paramètres IP.",
    "detail": "Dépannage par étapes : visibilité du SSID (radio, WLAN activé, bande), association (sécurité, clé, politique), adresse IP (DHCP, VLAN, relais), accès local (passerelle), puis DNS et accès distant. Dans un scénario campus, créer sur le WLC un WLAN (nom de profil, WLAN ID, SSID), l'associer au VLAN/policy profile ou interface dynamique selon génération, définir authentification et chiffrement, puis activer le WLAN.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna2-112",
    "chapter": "Configurer un réseau Wi-Fi et un WLC",
    "question": "Le SSID est visible mais l'association échoue. Quelle piste ?",
    "options": [
      "Route par défaut de tous les routeurs",
      "Masque des switches de gestion seul",
      "FCS du réseau distant",
      "Mode de sécurité, identifiants et politique d'accès"
    ],
    "correct": 3,
    "explanation": "L'association précède l'obtention de l'adresse IP et les échanges applicatifs.",
    "detail": "Dépannage par étapes : visibilité du SSID (radio, WLAN activé, bande), association (sécurité, clé, politique), adresse IP (DHCP, VLAN, relais), accès local (passerelle), puis DNS et accès distant. Dans un petit scénario, un AP autonome ou routeur sans fil propose un SSID, un mode de sécurité, un secret robuste (pour Personal) et un réseau IP ou un VLAN de pontage.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna2-113",
    "chapter": "Configurer un réseau Wi-Fi et un WLC",
    "question": "Client associé reçoit 169.254.x.x. Que suspecter ?",
    "options": [
      "VLAN, DHCP ou relais",
      "BSSID forcément invalide",
      "Le PC n'est jamais associé",
      "La clé WPA est nécessairement fausse"
    ],
    "correct": 0,
    "explanation": "Une adresse link-local v4 indique souvent que DHCP a échoué.",
    "detail": "Le client choisit le SSID, respecte la sécurité, s'associe, puis acquiert sa configuration IP (souvent DHCP). Dépannage par étapes : visibilité du SSID (radio, WLAN activé, bande), association (sécurité, clé, politique), adresse IP (DHCP, VLAN, relais), accès local (passerelle), puis DNS et accès distant.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna2-114",
    "chapter": "Configurer un réseau Wi-Fi et un WLC",
    "question": "Que faut-il pour qu'un AP léger joigne son WLC ?",
    "options": [
      "Même VLAN que tous les clients obligatoirement",
      "Connectivité de gestion et mécanisme de découverte/jonction compatible",
      "Même MAC que WLC",
      "Même IP que WLC"
    ],
    "correct": 1,
    "explanation": "L'AP doit joindre le contrôleur et établir une session CAPWAP.",
    "detail": "Les AP doivent joindre le contrôleur, rejoindre CAPWAP et être affectés aux politiques/groupes adéquats. Le switch doit transporter le VLAN de gestion et les VLAN nécessaires selon le mode de commutation central/local.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna2-115",
    "chapter": "Configurer un réseau Wi-Fi et un WLC",
    "question": "Pour un WLAN invité, comment assurer la séparation ?",
    "options": [
      "Masquer le SSID uniquement",
      "Utiliser le VLAN de gestion pour tous",
      "VLAN/politique dédiée et filtrage approprié",
      "Changer simplement le SSID"
    ],
    "correct": 2,
    "explanation": "Un nom différent ne définit pas à lui seul une frontière de sécurité.",
    "detail": "Dans un scénario campus, créer sur le WLC un WLAN (nom de profil, WLAN ID, SSID), l'associer au VLAN/policy profile ou interface dynamique selon génération, définir authentification et chiffrement, puis activer le WLAN. Pour un WLAN invité, isoler le réseau des ressources internes selon besoin, sans supposer que le nom du SSID procure l'isolation.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna2-116",
    "chapter": "Configurer un réseau Wi-Fi et un WLC",
    "question": "Quelle étape suit généralement association Wi-Fi réussie ?",
    "options": [
      "Élection du root bridge par le client",
      "Création d'un EtherChannel PC",
      "Activation de HSRP client",
      "Obtention de la configuration IP"
    ],
    "correct": 3,
    "explanation": "La couche radio est établie, le client doit devenir joignable en couche réseau.",
    "detail": "Le client choisit le SSID, respecte la sécurité, s'associe, puis acquiert sa configuration IP (souvent DHCP). Dépannage par étapes : visibilité du SSID (radio, WLAN activé, bande), association (sécurité, clé, politique), adresse IP (DHCP, VLAN, relais), accès local (passerelle), puis DNS et accès distant.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna2-117",
    "chapter": "Configurer un réseau Wi-Fi et un WLC",
    "question": "AireOS et Catalyst 9800 ont-ils exactement la même interface de configuration ?",
    "options": [
      "Non, profils et écrans dépendent de la génération",
      "Oui, toujours",
      "Oui, tous les WLC n'ont que la CLI IOS classique",
      "Non, aucun ne permet de créer un WLAN"
    ],
    "correct": 0,
    "explanation": "AireOS et IOS XE utilisent des modèles différents, mais les concepts SSID/VLAN/sécurité restent.",
    "detail": "Catalyst 9800 utilise tags/policy profiles ; les anciens WLC AireOS et Packet Tracer présentent souvent des interfaces dynamiques et écrans différents. Dans un scénario campus, créer sur le WLC un WLAN (nom de profil, WLAN ID, SSID), l'associer au VLAN/policy profile ou interface dynamique selon génération, définir authentification et chiffrement, puis activer le WLAN.",
    "courseSection": "ch13"
  },
  {
    "id": "ccna2-118",
    "chapter": "Concepts de routage : RIB, FIB et décision",
    "question": "Quelle table du plan de contrôle contient les routes ?",
    "options": [
      "Table HSRP",
      "RIB",
      "Table MAC uniquement",
      "DHCP binding"
    ],
    "correct": 1,
    "explanation": "La RIB conserve les informations de routage sélectionnées.",
    "detail": "La RIB est la table de routage du plan de contrôle ; la FIB et les adjacences (CEF sur IOS) sont optimisées pour le plan de données. Le routage n'est pas la commutation MAC de bout en bout.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna2-119",
    "chapter": "Concepts de routage : RIB, FIB et décision",
    "question": "Quel élément est optimisé pour décider le transfert en plan de données ?",
    "options": [
      "Table des mots de passe",
      "Pool DHCP",
      "FIB",
      "Startup-config"
    ],
    "correct": 2,
    "explanation": "La FIB contient les informations nécessaires au transfert efficient.",
    "detail": "La RIB est la table de routage du plan de contrôle ; la FIB et les adjacences (CEF sur IOS) sont optimisées pour le plan de données. Le routeur choisit une route pour un préfixe donné selon la source (distance administrative plus faible), puis le coût au sein du protocole (métrique préférable) ; pour le transfert, la correspondance au préfixe le plus long prévaut.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna2-120",
    "chapter": "Concepts de routage : RIB, FIB et décision",
    "question": "Que signifie C dans show ip route ?",
    "options": [
      "Contrôleur Wi-Fi",
      "Cache DNS",
      "Canal LACP",
      "Connecté"
    ],
    "correct": 3,
    "explanation": "Une route C correspond à un réseau directement connecté.",
    "detail": "Dans show ip route, C signifie connecté, L désigne l'adresse locale /32, S statique, O OSPF, D EIGRP, R RIP, B BGP. Exemple : route statique 10.0.0.0/8 AD1, route OSPF 10.10.0.0/16 AD110, route RIP 10.10.5.0/24 AD120.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna2-121",
    "chapter": "Concepts de routage : RIB, FIB et décision",
    "question": "Quel code indique généralement une route statique ?",
    "options": [
      "S",
      "O",
      "D",
      "L"
    ],
    "correct": 0,
    "explanation": "S est l'indicateur statique ; O désigne OSPF et L locale.",
    "detail": "Exemple : route statique 10.0.0.0/8 AD1, route OSPF 10.10.0.0/16 AD110, route RIP 10.10.5.0/24 AD120. Dans show ip route, C signifie connecté, L désigne l'adresse locale /32, S statique, O OSPF, D EIGRP, R RIP, B BGP.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna2-122",
    "chapter": "Concepts de routage : RIB, FIB et décision",
    "question": "Deux routes même /24, AD1 et AD110. Laquelle est normalement préférée ?",
    "options": [
      "La route ayant l'adresse MAC la plus haute",
      "AD1",
      "AD110",
      "Les deux obligatoirement"
    ],
    "correct": 1,
    "explanation": "Une AD plus basse est préférable entre sources de routes d'un même préfixe.",
    "detail": "Si OSPF et statique proposent tous deux 10.10.5.0/24, la statique AD1 est normalement installée de préférence. Pour 10.10.5.12, la route RIP /24 est la plus spécifique même si AD120.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna2-123",
    "chapter": "Concepts de routage : RIB, FIB et décision",
    "question": "10.10.5.0/24 RIP AD120 et 10.0.0.0/8 statique AD1. Destination 10.10.5.12 ?",
    "options": [
      "Les deux simultanément",
      "Aucune",
      "Route /24 RIP",
      "Route /8 statique"
    ],
    "correct": 2,
    "explanation": "La plus longue correspondance prime lors du transfert, malgré l'AD plus élevée.",
    "detail": "Exemple : route statique 10.0.0.0/8 AD1, route OSPF 10.10.0.0/16 AD110, route RIP 10.10.5.0/24 AD120. Pour 10.10.5.12, la route RIP /24 est la plus spécifique même si AD120.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna2-124",
    "chapter": "Concepts de routage : RIB, FIB et décision",
    "question": "Quelle AD OSPF interne Cisco classique par défaut ?",
    "options": [
      "120",
      "1",
      "90",
      "110"
    ],
    "correct": 3,
    "explanation": "OSPF utilise normalement 110, contrairement à RIP 120 et EIGRP interne 90.",
    "detail": "Les distances classiques Cisco : connecté 0, statique 1, EIGRP interne 90, OSPF 110, RIP 120. Dans show ip route, C signifie connecté, L désigne l'adresse locale /32, S statique, O OSPF, D EIGRP, R RIP, B BGP.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna2-125",
    "chapter": "Concepts de routage : RIB, FIB et décision",
    "question": "Quel champ IPv4 est décrémenté à chaque saut routé ?",
    "options": [
      "TTL",
      "VID",
      "PCP",
      "RD"
    ],
    "correct": 0,
    "explanation": "Le TTL limite la durée de circulation du paquet.",
    "detail": "Exemple : route statique 10.0.0.0/8 AD1, route OSPF 10.10.0.0/16 AD110, route RIP 10.10.5.0/24 AD120. IPv4 réduit TTL et recalcule checksum d'en-tête ; IPv6 réduit Hop Limit.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna2-126",
    "chapter": "Concepts de routage : RIB, FIB et décision",
    "question": "Une route retour est-elle obligatoirement identique au chemin aller ?",
    "options": [
      "Non, aucune route retour utile",
      "Non, elle peut être asymétrique mais doit être utilisable",
      "Oui, mêmes liens obligatoires",
      "Oui, même MAC à chaque saut"
    ],
    "correct": 1,
    "explanation": "Les échanges bidirectionnels nécessitent une joignabilité dans les deux sens.",
    "detail": "La route retour peut être différente, mais doit exister. Une route par défaut 0.0.0.0/0 peut être marquée S*.",
    "courseSection": "ch14"
  },
  {
    "id": "ccna2-127",
    "chapter": "Routage statique IPv4/IPv6 et routes flottantes",
    "question": "Quelle commande crée une route réseau via 10.0.0.2 vers 192.168.20.0/24 ?",
    "options": [
      "ip address 192.168.20.0 255.255.255.0",
      "ip default-gateway 192.168.20.0",
      "ip route 192.168.20.0 255.255.255.0 10.0.0.2",
      "ip route 192.168.20.1 255.255.255.0 10.0.0.2"
    ],
    "correct": 2,
    "explanation": "Le préfixe réseau et masque sont suivis du prochain saut.",
    "detail": "Primaire R1 vers 192.168.20.0/24 via 10.0.0.2 (AD 1) ; secours via 10.0.0.6 AD 200. Syntaxe IPv4 : ip route RESEAU MASQUE NEXT-HOP (récursive), ou interface de sortie, ou les deux (totalement spécifiée).",
    "courseSection": "ch15"
  },
  {
    "id": "ccna2-128",
    "chapter": "Routage statique IPv4/IPv6 et routes flottantes",
    "question": "Quelle commande configure une route IPv4 par défaut via 10.0.0.2 ?",
    "options": [
      "ip route 255.255.255.255 255.255.255.255 10.0.0.2",
      "ip route 127.0.0.0 255.0.0.0 10.0.0.2",
      "default-router 10.0.0.2",
      "ip route 0.0.0.0 0.0.0.0 10.0.0.2"
    ],
    "correct": 3,
    "explanation": "Le préfixe /0 correspond à toutes les destinations non mieux spécifiées.",
    "detail": "Une route par défaut IPv4 est ip route 0.0.0.0 0.0.0.0 NEXT-HOP, IPv6 ipv6 route ::/0 NEXT-HOP. Primaire R1 vers 192.168.20.0/24 via 10.0.0.2 (AD 1) ; secours via 10.0.0.6 AD 200.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna2-129",
    "chapter": "Routage statique IPv4/IPv6 et routes flottantes",
    "question": "Quelle longueur représente une route hôte IPv4 ?",
    "options": [
      "/32",
      "/24",
      "/30",
      "/0"
    ],
    "correct": 0,
    "explanation": "Le /32 correspond à une seule adresse.",
    "detail": "Une route par défaut IPv4 est ip route 0.0.0.0 0.0.0.0 NEXT-HOP, IPv6 ipv6 route ::/0 NEXT-HOP. Une route hôte IPv4 est /32, IPv6 /128.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna2-130",
    "chapter": "Routage statique IPv4/IPv6 et routes flottantes",
    "question": "Quel résumé exact couvre 192.168.4.0/24 et 192.168.5.0/24 ?",
    "options": [
      "192.168.0.0/16",
      "192.168.4.0/23",
      "192.168.5.0/23",
      "192.168.4.0/22"
    ],
    "correct": 1,
    "explanation": "Les deux /24 sont contigus, alignés sur une frontière de /23.",
    "detail": "Une route résumée couvre plusieurs préfixes contigus et correctement alignés, par exemple 192.168.4.0/24 et 192.168.5.0/24 → 192.168.4.0/23. Syntaxe IPv4 : ip route RESEAU MASQUE NEXT-HOP (récursive), ou interface de sortie, ou les deux (totalement spécifiée).",
    "courseSection": "ch15"
  },
  {
    "id": "ccna2-131",
    "chapter": "Routage statique IPv4/IPv6 et routes flottantes",
    "question": "Quel next hop IPv6 exige une interface de sortie spécifiée ?",
    "options": [
      "Une global unicast toujours obligatoirement",
      "Un nom DNS",
      "Une link-local fe80::2",
      "Une IPv4 10.0.0.2"
    ],
    "correct": 2,
    "explanation": "La portée link-local est limitée au lien et peut être identique sur plusieurs interfaces.",
    "detail": "IPv6 requiert ipv6 unicast-routing ; si next hop link-local, indiquer l'interface de sortie pour lever l'ambiguïté de portée. Sur un lien multi-accès Ethernet, préférer le next hop ou la route totalement spécifiée plutôt que l'interface seule, qui peut entraîner des résolutions ARP pour les destinations.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna2-132",
    "chapter": "Routage statique IPv4/IPv6 et routes flottantes",
    "question": "Quelle route IPv6 représente le défaut ?",
    "options": [
      "::1/128",
      "fe80::/10",
      "ff00::/8",
      "::/0"
    ],
    "correct": 3,
    "explanation": "Le préfixe sans bit fixé correspond à toute IPv6.",
    "detail": "Une route par défaut IPv4 est ip route 0.0.0.0 0.0.0.0 NEXT-HOP, IPv6 ipv6 route ::/0 NEXT-HOP. Vérifier les routes retour réciproques, show ip route static, show ipv6 route static. ipv6 unicast-routing, puis ipv6 route 2001:db8:20::/64 gigabitEthernet 0/0 fe80::2.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna2-133",
    "chapter": "Routage statique IPv4/IPv6 et routes flottantes",
    "question": "Une route flottante remplit quel rôle ?",
    "options": [
      "Secours avec AD plus élevée sur même préfixe",
      "Route primaire avec AD plus basse obligatoirement",
      "Route DHCP",
      "VLAN natif"
    ],
    "correct": 0,
    "explanation": "Si la route primaire n'est plus disponible, la route de secours peut être installée.",
    "detail": "Une route flottante sert de secours et pointe vers un autre chemin avec une AD supérieure à la route principale pour le même préfixe. Si la route primaire n'est plus résoluble, le secours peut entrer dans la RIB.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna2-134",
    "chapter": "Routage statique IPv4/IPv6 et routes flottantes",
    "question": "Primaire via .2 AD1 ; secours via .6 AD200 même /24. La primaire disparaît, secours résolvable. Quelle route ?",
    "options": [
      "Le routeur crée un VLAN",
      "Via .6 AD200",
      "Via .2 malgré absence",
      "Aucune, AD200 est interdite"
    ],
    "correct": 1,
    "explanation": "L'AD plus élevée n'interdit pas la route quand aucune route préférable n'existe.",
    "detail": "Une route flottante sert de secours et pointe vers un autre chemin avec une AD supérieure à la route principale pour le même préfixe. Primaire R1 vers 192.168.20.0/24 via 10.0.0.2 (AD 1) ; secours via 10.0.0.6 AD 200.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna2-135",
    "chapter": "Routage statique IPv4/IPv6 et routes flottantes",
    "question": "Une panne après le prochain saut laisse l'interface et la résolution du voisin valides. Une statique primaire disparaît-elle toujours ?",
    "options": [
      "Oui via DTP",
      "Oui via DHCPv6",
      "Non, un suivi supplémentaire peut être nécessaire",
      "Oui, la statique détecte toute panne distante"
    ],
    "correct": 2,
    "explanation": "Le routeur peut conserver une statique si le next hop reste résoluble.",
    "detail": "Une panne plus loin qui laisse le next hop joignable ne retire pas forcément la primaire ; tracking peut être nécessaire dans une conception plus évoluée. Sur un lien multi-accès Ethernet, préférer le next hop ou la route totalement spécifiée plutôt que l'interface seule, qui peut entraîner des résolutions ARP pour les destinations.",
    "courseSection": "ch15"
  },
  {
    "id": "ccna2-136",
    "chapter": "Dépannage statique et TP complet",
    "question": "Quelle commande vérifie l'installation effective d'une statique IPv4 ?",
    "options": [
      "show startup-config uniquement",
      "show ip ssh",
      "show vlan brief",
      "show ip route static"
    ],
    "correct": 3,
    "explanation": "La RIB montre les routes statiques réellement sélectionnées et installées.",
    "detail": "Une panne statique se diagnostique par couches : interface/L2, IP/masque/VLAN, résolution du prochain saut, table de routage, chemin retour puis application. show ip interface brief, show interfaces, show interfaces trunk, show ip arp, show ip route PRÉFIXE/ADRESSE, show ipv6 route, show ipv6 neighbors, ping et traceroute ciblent différentes hypothèses. Une route configurée dans show running-config n'est pas forcément installée dans la RIB : next hop non résoluble, interface down, AD défavorable.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna2-137",
    "chapter": "Dépannage statique et TP complet",
    "question": "Une route figure dans la configuration mais pas dans la RIB. Cause possible ?",
    "options": [
      "Next hop non résoluble ou AD moins favorable",
      "Un DNS non configuré obligatoirement",
      "Une MAC broadcast globale",
      "Un SSID masqué"
    ],
    "correct": 0,
    "explanation": "Une commande statique ne garantit pas l'installation de la route.",
    "detail": "Une route configurée dans show running-config n'est pas forcément installée dans la RIB : next hop non résoluble, interface down, AD défavorable. Une panne statique se diagnostique par couches : interface/L2, IP/masque/VLAN, résolution du prochain saut, table de routage, chemin retour puis application. show ip interface brief, show interfaces, show interfaces trunk, show ip arp, show ip route PRÉFIXE/ADRESSE, show ipv6 route, show ipv6 neighbors, ping et traceroute ciblent différentes hypothèses.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna2-138",
    "chapter": "Dépannage statique et TP complet",
    "question": "R1 ping son voisin R2, mais PC-A ne ping pas PC-C. Quelle piste ?",
    "options": [
      "Remplacer le FCS",
      "Routes des LAN et retour, passerelles des PC",
      "Changer la clé WPA2 immédiatement",
      "Augmenter le nombre de VLAN uniquement"
    ],
    "correct": 1,
    "explanation": "Le ping voisin ne teste que la connectivité du lien de transit.",
    "detail": "Vérifier que R1 et R2 connaissent le LAN C, tester ping de PC-A à PC-C puis l'inverse, et documenter la route retour manquante. Les routes de transit sont directement connectées sur les routeurs qui y participent ; pour tester les IP de transit non directement connectées, prévoir aussi les routes de retour nécessaires.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna2-139",
    "chapter": "Dépannage statique et TP complet",
    "question": "Pourquoi utiliser un ping étendu avec source LAN ?",
    "options": [
      "Réinitialiser la table MAC",
      "Activer automatiquement OSPF",
      "Tester la route retour vers le réseau des clients",
      "Tester uniquement la bande radio"
    ],
    "correct": 2,
    "explanation": "Une autre IP source peut révéler qu'une route retour vers le LAN manque.",
    "detail": "Commencer par tester chaque voisin immédiat puis chaque passerelle ; un ping depuis le routeur peut réussir avec une IP de transit comme source alors que le PC échoue faute de route retour vers le LAN. R1 route vers 192.168.30.0/24 via 10.0.12.2 ; R2 vers .30.0 via 10.0.23.2 et vers .10.0 via 10.0.12.1 ; R3 vers .10.0 via 10.0.23.1.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna2-140",
    "chapter": "Dépannage statique et TP complet",
    "question": "R2 joint R3 via 10.0.23.2, LAN C 192.168.30.0/24. Route R2 correcte ?",
    "options": [
      "ip route 192.168.30.0 255.255.255.0 10.0.23.1",
      "ip route 192.168.10.0 255.255.255.0 10.0.23.2",
      "ip default-gateway 192.168.30.0",
      "ip route 192.168.30.0 255.255.255.0 10.0.23.2"
    ],
    "correct": 3,
    "explanation": "R2 doit pointer vers le voisin R3, pas sa propre interface.",
    "detail": "R1 route vers 192.168.30.0/24 via 10.0.12.2 ; R2 vers .30.0 via 10.0.23.2 et vers .10.0 via 10.0.12.1 ; R3 vers .10.0 via 10.0.23.1. Ajouter sur R3 ip route 192.168.10.0 255.255.255.0 10.0.23.1 (si R2 a sa route vers A).",
    "courseSection": "ch16"
  },
  {
    "id": "ccna2-141",
    "chapter": "Dépannage statique et TP complet",
    "question": "R3 doit joindre LAN A 192.168.10.0/24 via R2 10.0.23.1. Quelle route ?",
    "options": [
      "ip route 192.168.10.0 255.255.255.0 10.0.23.1",
      "ip route 192.168.10.0 255.255.255.0 10.0.23.2",
      "ip route 192.168.30.0 255.255.255.0 10.0.23.1",
      "ip route 10.0.23.0 255.255.255.252 192.168.30.1"
    ],
    "correct": 0,
    "explanation": "La route retour vise le LAN source et son prochain saut vers R2.",
    "detail": "R1 route vers 192.168.30.0/24 via 10.0.12.2 ; R2 vers .30.0 via 10.0.23.2 et vers .10.0 via 10.0.12.1 ; R3 vers .10.0 via 10.0.23.1. Ajouter sur R3 ip route 192.168.10.0 255.255.255.0 10.0.23.1 (si R2 a sa route vers A).",
    "courseSection": "ch16"
  },
  {
    "id": "ccna2-142",
    "chapter": "Dépannage statique et TP complet",
    "question": "Avant de conclure à une panne de routage, interface administratively down : que contrôler ?",
    "options": [
      "Le RD",
      "Configuration shutdown et lien prévu",
      "Uniquement le DNS",
      "La priorité DHCP"
    ],
    "correct": 1,
    "explanation": "Il faut d'abord une interface opérationnelle pour établir les routes connectées.",
    "detail": "Une panne statique se diagnostique par couches : interface/L2, IP/masque/VLAN, résolution du prochain saut, table de routage, chemin retour puis application. show ip interface brief, show interfaces, show interfaces trunk, show ip arp, show ip route PRÉFIXE/ADRESSE, show ipv6 route, show ipv6 neighbors, ping et traceroute ciblent différentes hypothèses. Une route configurée dans show running-config n'est pas forcément installée dans la RIB : next hop non résoluble, interface down, AD défavorable.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna2-143",
    "chapter": "Dépannage statique et TP complet",
    "question": "Comment vérifier une route flottante en TP ?",
    "options": [
      "Modifier toutes les IP simultanément",
      "Supprimer tous les VLAN",
      "Observer la primaire, provoquer une panne contrôlée du lien, observer secours, restaurer",
      "Couper un réseau tiers"
    ],
    "correct": 2,
    "explanation": "Tester un changement à la fois et vérifier la remise en état nominal.",
    "detail": "Pour une route flottante en TP, vérifier l'AD et la route active, désactiver volontairement le lien primaire entre voisins dans le simulateur, vérifier la nouvelle route, restaurer le lien et retester. Une panne statique se diagnostique par couches : interface/L2, IP/masque/VLAN, résolution du prochain saut, table de routage, chemin retour puis application. show ip interface brief, show interfaces, show interfaces trunk, show ip arp, show ip route PRÉFIXE/ADRESSE, show ipv6 route, show ipv6 neighbors, ping et traceroute ciblent différentes hypothèses.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna2-144",
    "chapter": "Dépannage statique et TP complet",
    "question": "Après correction et succès des tests aller-retour, que faire ?",
    "options": [
      "Effacer startup-config",
      "Supprimer les routes retour",
      "Désactiver tous les ports",
      "Documenter et sauvegarder l'état validé"
    ],
    "correct": 3,
    "explanation": "Une configuration opérationnelle doit être persistée et documentée.",
    "detail": "Documenter et sauvegarder une fois l'état nominal revenu. Vérifier que R1 et R2 connaissent le LAN C, tester ping de PC-A à PC-C puis l'inverse, et documenter la route retour manquante.",
    "courseSection": "ch16"
  },
  {
    "id": "ccna2-vis-vlan-trunk",
    "chapter": "VLAN, trunks 802.1Q et DTP",
    "question": "PC-A et PC-C sont VLAN 10. PC-B et PC-D sont VLAN 20. Si le trunk omet 20, quelle paire inter-switch échoue en L2 ?",
    "options": [
      "PC-B et PC-D",
      "PC-A et PC-C",
      "Les deux paires nécessairement",
      "Aucune"
    ],
    "correct": 0,
    "explanation": "Le trunk transporte VLAN 10 mais pas VLAN 20 : les trames de B vers D ne traversent pas ce lien.",
    "courseSection": "ch3",
    "detail": "Les ports access appartiennent à leur VLAN ; le trunk doit autoriser les VLAN voulus.",
    "image": "assets/visuals/ccna2/vlan-trunk.png",
    "imageAlt": "Deux switches et un trunk 802.1Q. PC-A et PC-C VLAN 10 ; PC-B et PC-D VLAN 20 ; le trunk entre S1 et S2 autorise uniquement VLAN 10.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "ccna2-vis-stp-triangle",
    "chapter": "STP, PVST+ et Rapid STP",
    "question": "Quel port devient alternate lorsque S3-S1 coûte 19 et les deux autres liens 4 ?",
    "options": [
      "S3 vers S1",
      "S2 vers S1",
      "S1 vers S2",
      "S3 vers S2"
    ],
    "correct": 0,
    "explanation": "S3 rejoint S1 via S2 au coût 8, inférieur à 19. Le port direct S3–S1 est alternate.",
    "courseSection": "ch5",
    "detail": "S1 a le BID le plus faible, S2 a un BID inférieur à S3. Coûts symétriques indiqués.",
    "image": "assets/visuals/ccna2/stp-triangle.png",
    "imageAlt": "Triangle STP : coûts de liens. S1 BID le plus faible, lien S1-S2 coût 4, S2-S3 coût 4, S1-S3 coût 19.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "ccna2-vis-lacp",
    "chapter": "EtherChannel : LACP et PAgP",
    "question": "Si le lien physique 2 tombe, quelle capacité physique totale reste disponible (sans min-links supplémentaire) ?",
    "options": [
      "1 Gbit/s",
      "2 Gbit/s",
      "0 Gbit/s obligatoirement",
      "4 Gbit/s"
    ],
    "correct": 0,
    "explanation": "Un seul membre 1 Gbit/s reste. L'agrégat peut fonctionner en mode dégradé et garder son interface logique.",
    "courseSection": "ch6",
    "detail": "Deux liens physiques de 1 Gbit/s, LACP active/passive. Le port-channel reste une interface logique.",
    "image": "assets/visuals/ccna2/lacp.png",
    "imageAlt": "EtherChannel entre deux switches. S1 LACP active et S2 LACP passive sont liés par deux liens à 1 Gbit/s dans Port-channel 1.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "ccna2-vis-dhcp-relay",
    "chapter": "DHCPv4 : serveur, relais et dépannage",
    "question": "Où configurer ip helper-address 192.168.30.5 dans cette topologie ?",
    "options": [
      "R1, G0/0.10",
      "Sur le PC",
      "Sur le port console du routeur",
      "Sur chaque port access du switch"
    ],
    "correct": 0,
    "explanation": "Le relais reçoit le broadcast côté client et transmet vers le serveur central en utilisant le contexte du sous-réseau.",
    "courseSection": "ch7",
    "detail": "Le relais s'applique sur l'interface L3 du réseau client.",
    "image": "assets/visuals/ccna2/dhcp-relay.png",
    "imageAlt": "DHCPv4 : serveur central et relais. PC ; VLAN 10 ; R1 ; G0/0.10 : .10.1 ; Réseau IP ; Transit ; Serveur DHCP ; 192.168.30.5",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "ccna2-vis-hsrp",
    "chapter": "FHRP : passerelle redondante HSRP",
    "question": "Quel paramètre la station doit-elle conserver après la panne de R1 ?",
    "options": [
      "Passerelle 192.168.10.254",
      "Passerelle 192.168.10.1",
      "Passerelle 192.168.10.2",
      "Changer son masque en /30"
    ],
    "correct": 0,
    "explanation": "HSRP maintient l'adresse de passerelle virtuelle ; R2 reprend la fonction Active.",
    "courseSection": "ch9",
    "detail": "R1 priorité 120, R2 priorité 100, VIP 192.168.10.254.",
    "image": "assets/visuals/ccna2/hsrp.png",
    "imageAlt": "Passerelle virtuelle HSRP. R1 priorité 120, R2 priorité 100, VIP 192.168.10.254, PC 192.168.10.10.",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  },
  {
    "id": "ccna2-vis-routing",
    "chapter": "Concepts de routage : RIB, FIB et décision",
    "question": "Quelle route est choisie pour 10.10.5.72 ?",
    "options": [
      "10.10.5.0/24 via 10.0.0.4",
      "10.0.0.0/8 via 10.0.0.2",
      "10.10.0.0/16 via 10.0.0.3",
      "Défaut via 10.0.0.1"
    ],
    "correct": 0,
    "explanation": "Le /24 est le préfixe correspondant le plus long. L'AD compare les sources de routes d'un même préfixe, pas les longueurs distinctes.",
    "courseSection": "ch14",
    "detail": "Les routes affichées sont déjà installées. La longueur du préfixe sélectionne le transfert.",
    "image": "assets/visuals/ccna2/routing.png",
    "imageAlt": "Longest prefix match. Préfixe ; AD ; Next hop ; 0.0.0.0/0 ; 1 ; 10.0.0.1 ; 10.0.0.0/8 ; 1 ; 10.0.0.2 ; 10.10.0.0/16 ; 110 ; 10.0.0.3 ; 10.10.5.0/24 ; 120 ; 10.0.0.4",
    "imageCaption": "Schéma d’entraînement — cliquer pour agrandir."
  }
];
