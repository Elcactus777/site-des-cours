window.QUESTIONS = [
  {
    "id": "r303-001",
    "chapter": "Architecture client-serveur et Windows Server",
    "question": "Dans une architecture client-serveur, que fait le serveur ?",
    "options": [
      "Il fournit un service aux clients",
      "Il ne traite que des fichiers locaux",
      "Il remplace toutes les cartes réseau",
      "Il interdit les connexions"
    ],
    "correct": 0,
    "explanation": "Il écoute et répond aux demandes autorisées."
  },
  {
    "id": "r303-002",
    "chapter": "Architecture client-serveur et Windows Server",
    "question": "Quel rôle centralise les identités Windows ?",
    "options": [
      "AD DS",
      "IIS",
      "DHCP",
      "SMB"
    ],
    "correct": 0,
    "explanation": "AD DS fournit le service d'annuaire du domaine."
  },
  {
    "id": "r303-003",
    "chapter": "Architecture client-serveur et Windows Server",
    "question": "Quel service attribue automatiquement des paramètres IP ?",
    "options": [
      "DHCP",
      "DNS",
      "NTFS",
      "LDAP"
    ],
    "correct": 0,
    "explanation": "DHCP fournit notamment adresse, masque et options."
  },
  {
    "id": "r303-004",
    "chapter": "Architecture client-serveur et Windows Server",
    "question": "Quel rôle est conçu pour héberger un site web ?",
    "options": [
      "IIS",
      "AD DS",
      "DFSR",
      "DNS uniquement"
    ],
    "correct": 0,
    "explanation": "IIS est le serveur web Microsoft."
  },
  {
    "id": "r303-005",
    "chapter": "Architecture client-serveur et Windows Server",
    "question": "Quelle conséquence a le regroupement de tous les rôles sur un seul serveur physique ?",
    "options": [
      "Une panne physique peut couper tous les services",
      "Chaque rôle est automatiquement répliqué",
      "Aucun risque de surcharge",
      "Le DNS devient inutile"
    ],
    "correct": 0,
    "explanation": "Le matériel est un point de défaillance commun."
  },
  {
    "id": "r303-006",
    "chapter": "Architecture client-serveur et Windows Server",
    "question": "Quel compromis vise un cluster d'hyperviseurs avec VM de rôles séparées ?",
    "options": [
      "Isolation logique et possibilité de reprise sur un autre hôte",
      "Suppression de toute nécessité de sauvegarde",
      "Une seule VM pour toute l'entreprise",
      "Interdiction de déplacer une VM"
    ],
    "correct": 0,
    "explanation": "La disponibilité dépend de la configuration du cluster."
  },
  {
    "id": "r303-007",
    "chapter": "Architecture client-serveur et Windows Server",
    "question": "Quelle caractéristique distingue Server Core ?",
    "options": [
      "Pas de bureau graphique classique",
      "Absence de PowerShell",
      "Impossible de fournir SMB",
      "Obligation d'utiliser Windows 10"
    ],
    "correct": 0,
    "explanation": "Core réduit les composants graphiques et facilite l'administration à distance."
  },
  {
    "id": "r303-008",
    "chapter": "Architecture client-serveur et Windows Server",
    "question": "Deux VM sur un seul hôte suffisent-elles à résister à une panne de cet hôte ?",
    "options": [
      "Non",
      "Oui, si elles ont des noms différents",
      "Oui, grâce à NTFS",
      "Oui, si elles sont dans deux OU"
    ],
    "correct": 0,
    "explanation": "Les deux VM dépendent encore de la même machine physique."
  },
  {
    "id": "r303-009",
    "chapter": "Architecture client-serveur et Windows Server",
    "question": "Quelle notion désigne une capacité complémentaire installable ?",
    "options": [
      "Fonctionnalité",
      "Adresse MAC",
      "SID",
      "Compte local"
    ],
    "correct": 0,
    "explanation": "Une fonctionnalité complète les capacités du serveur."
  },
  {
    "id": "r303-010",
    "chapter": "Architecture client-serveur et Windows Server",
    "question": "Un salarié à distance doit utiliser une application du siège. Quelle approche est adaptée ?",
    "options": [
      "Un accès distant sécurisé et autorisé à l'application",
      "Exposer le serveur librement sur Internet",
      "Créer un compte administrateur pour tous",
      "Désactiver le DNS"
    ],
    "correct": 0,
    "explanation": "Le besoin est l'accès distant, avec authentification et contrôle."
  },
  {
    "id": "r303-011",
    "chapter": "AD DS, forêt et objets LDAP",
    "question": "Que signifie LDAP ?",
    "options": [
      "Lightweight Directory Access Protocol",
      "Local Data Access Partition",
      "Logical Domain Administration Policy",
      "Light Directory Authentication Password"
    ],
    "correct": 0,
    "explanation": "LDAP est un protocole d'accès à un annuaire."
  },
  {
    "id": "r303-012",
    "chapter": "AD DS, forêt et objets LDAP",
    "question": "Quelle différence existe entre authentification et autorisation ?",
    "options": [
      "Identité vérifiée puis droits déterminés",
      "Ce sont deux mots pour le partitionnement",
      "L'autorisation remplace toujours le mot de passe",
      "L'authentification choisit le dossier"
    ],
    "correct": 0,
    "explanation": "On vérifie qui agit avant de vérifier ce qu'il peut faire."
  },
  {
    "id": "r303-013",
    "chapter": "AD DS, forêt et objets LDAP",
    "question": "Quel élément définit les classes d'objets et leurs attributs ?",
    "options": [
      "Schéma",
      "SYSVOL",
      "Partage NTFS",
      "Profil local"
    ],
    "correct": 0,
    "explanation": "Le schéma définit le modèle de données."
  },
  {
    "id": "r303-014",
    "chapter": "AD DS, forêt et objets LDAP",
    "question": "Que contient principalement la partition configuration ?",
    "options": [
      "Topologie et configuration de la forêt",
      "Tous les fichiers personnels",
      "La mémoire des postes",
      "Les images d'installation"
    ],
    "correct": 0,
    "explanation": "Elle décrit notamment sites et services."
  },
  {
    "id": "r303-015",
    "chapter": "AD DS, forêt et objets LDAP",
    "question": "Quel est le DN de l'OU Equipe dans exemple.test ?",
    "options": [
      "OU=Equipe,DC=exemple,DC=test",
      "DC=test,DC=exemple,OU=Equipe",
      "CN=Equipe,OU=test",
      "OU=exemple,DC=Equipe"
    ],
    "correct": 0,
    "explanation": "Le DN part de la feuille vers la racine."
  },
  {
    "id": "r303-016",
    "chapter": "AD DS, forêt et objets LDAP",
    "question": "Quel est le DN de Alice dans OU=Compta sous OU=Personnel ?",
    "options": [
      "CN=Alice,OU=Compta,OU=Personnel,DC=exemple,DC=test",
      "CN=Alice,DC=test,OU=Personnel",
      "OU=Alice,CN=Compta,DC=exemple",
      "DC=test,DC=exemple,OU=Compta,CN=Alice"
    ],
    "correct": 0,
    "explanation": "Chaque composant représente le conteneur parent dans l'ordre correct."
  },
  {
    "id": "r303-017",
    "chapter": "AD DS, forêt et objets LDAP",
    "question": "Quel champ est le nom de connexion historique ?",
    "options": [
      "sAMAccountName",
      "Surname",
      "objectSID",
      "profilePath"
    ],
    "correct": 0,
    "explanation": "Il contient par exemple amartin."
  },
  {
    "id": "r303-018",
    "chapter": "AD DS, forêt et objets LDAP",
    "question": "Qu'identifie objectSID ?",
    "options": [
      "Une identité de sécurité",
      "Le mot de passe en clair",
      "Le nom du serveur DNS",
      "Une adresse IP"
    ],
    "correct": 0,
    "explanation": "Les ACL font référence au SID."
  },
  {
    "id": "r303-019",
    "chapter": "AD DS, forêt et objets LDAP",
    "question": "Un compte supprimé puis recréé avec le même login conserve-t-il son SID ?",
    "options": [
      "Non, un nouveau SID est attribué",
      "Oui, le login est le SID",
      "Oui, si l'adresse IP ne change pas",
      "Oui, si le profil est local"
    ],
    "correct": 0,
    "explanation": "Le SID distingue les identités même de même nom."
  },
  {
    "id": "r303-020",
    "chapter": "AD DS, forêt et objets LDAP",
    "question": "Une forêt peut-elle contenir plusieurs arbres de domaines ?",
    "options": [
      "Oui",
      "Non, elle est une OU",
      "Uniquement si tous sont des fichiers",
      "Non, elle est un poste client"
    ],
    "correct": 0,
    "explanation": "La forêt regroupe des arbres partageant le schéma."
  },
  {
    "id": "r303-021",
    "chapter": "Contrôleurs de domaine, DNS, sites et adhésion",
    "question": "Quelle action complète l'installation AD DS pour rendre le serveur contrôleur ?",
    "options": [
      "La promotion en contrôleur de domaine",
      "Monter un lecteur réseau",
      "Installer un MSI sur le client",
      "Créer seulement un groupe local"
    ],
    "correct": 0,
    "explanation": "Installer le rôle ne suffit pas à créer un domaine."
  },
  {
    "id": "r303-022",
    "chapter": "Contrôleurs de domaine, DNS, sites et adhésion",
    "question": "Pour rejoindre un domaine, quel DNS doit utiliser le client ?",
    "options": [
      "Un DNS capable de résoudre les enregistrements du domaine",
      "N'importe quel DNS public exclusivement",
      "L'adresse de son propre bureau",
      "Un serveur DHCP sans DNS"
    ],
    "correct": 0,
    "explanation": "Les enregistrements SRV localisent les services AD."
  },
  {
    "id": "r303-023",
    "chapter": "Contrôleurs de domaine, DNS, sites et adhésion",
    "question": "Quel type d'enregistrement aide à découvrir un DC ?",
    "options": [
      "SRV",
      "MX uniquement",
      "TXT exclusivement",
      "PTR uniquement"
    ],
    "correct": 0,
    "explanation": "Les services LDAP/Kerberos sont annoncés avec des SRV."
  },
  {
    "id": "r303-024",
    "chapter": "Contrôleurs de domaine, DNS, sites et adhésion",
    "question": "Quel outil permet de voir la configuration IP détaillée d'un client ?",
    "options": [
      "ipconfig /all",
      "gpresult /h",
      "Get-SmbShare",
      "net use"
    ],
    "correct": 0,
    "explanation": "Il affiche adresses, DNS et passerelle."
  },
  {
    "id": "r303-025",
    "chapter": "Contrôleurs de domaine, DNS, sites et adhésion",
    "question": "Pourquoi régénérer les MAC lors du clonage de VM ?",
    "options": [
      "Éviter des identifiants réseau dupliqués",
      "Créer une OU",
      "Changer le SID d'un fichier",
      "Installer le DNS"
    ],
    "correct": 0,
    "explanation": "Une MAC dupliquée peut perturber le réseau."
  },
  {
    "id": "r303-026",
    "chapter": "Contrôleurs de domaine, DNS, sites et adhésion",
    "question": "Quel composant représente les sous-réseaux et liens géographiques AD ?",
    "options": [
      "Sites et services AD",
      "GPMC uniquement",
      "Gestion des disques",
      "Explorateur"
    ],
    "correct": 0,
    "explanation": "Les sites décrivent la topologie réseau physique."
  },
  {
    "id": "r303-027",
    "chapter": "Contrôleurs de domaine, DNS, sites et adhésion",
    "question": "Deux services administrés par la même équipe ont des GPO différentes : choix logique simple ?",
    "options": [
      "Un domaine avec OU distinctes",
      "Deux forêts obligatoires",
      "Deux adresses IP identiques",
      "Un seul compte partagé"
    ],
    "correct": 0,
    "explanation": "Les OU permettent d'organiser et cibler des stratégies."
  },
  {
    "id": "r303-028",
    "chapter": "Contrôleurs de domaine, DNS, sites et adhésion",
    "question": "Une succursale a un WAN instable : quelle option peut améliorer l'authentification locale ?",
    "options": [
      "Un site AD et un DC local approprié",
      "Un deuxième SID par utilisateur",
      "Une GPO de fond d'écran",
      "Désactiver le DNS"
    ],
    "correct": 0,
    "explanation": "La proximité d'un DC réduit la dépendance au WAN."
  },
  {
    "id": "r303-029",
    "chapter": "Contrôleurs de domaine, DNS, sites et adhésion",
    "question": "Quel outil vérifie la liste des contrôleurs de domaine en PowerShell ?",
    "options": [
      "Get-ADDomainController -Filter *",
      "Get-SmbShare",
      "Get-Volume",
      "gpupdate"
    ],
    "correct": 0,
    "explanation": "La cmdlet interroge AD."
  },
  {
    "id": "r303-030",
    "chapter": "Contrôleurs de domaine, DNS, sites et adhésion",
    "question": "Le client a Internet mais la jonction échoue : premier diagnostic pertinent ?",
    "options": [
      "Vérifier DNS du domaine et connectivité au DC",
      "Effacer le profil serveur",
      "Désinstaller SMB",
      "Changer la couleur du bureau"
    ],
    "correct": 0,
    "explanation": "Internet ne garantit pas la résolution des services AD."
  },
  {
    "id": "r303-031",
    "chapter": "OU, utilisateurs, groupes et permissions",
    "question": "Quel objet permet principalement de ranger utilisateurs et machines et lier des GPO ?",
    "options": [
      "OU",
      "SID",
      "Partage SMB",
      "Fichier MSI"
    ],
    "correct": 0,
    "explanation": "Une OU organise les objets hiérarchiquement."
  },
  {
    "id": "r303-032",
    "chapter": "OU, utilisateurs, groupes et permissions",
    "question": "Pour autoriser tous les salariés d'un service à lire un dossier, quel objet créer ?",
    "options": [
      "Groupe de sécurité",
      "Un profil local commun",
      "Un enregistrement DNS",
      "Un namespace uniquement"
    ],
    "correct": 0,
    "explanation": "Les ACL attribuent des droits à des identités et groupes."
  },
  {
    "id": "r303-033",
    "chapter": "OU, utilisateurs, groupes et permissions",
    "question": "Quel groupe ne sert pas à attribuer des ACL ?",
    "options": [
      "Groupe de distribution",
      "Groupe de sécurité global",
      "Groupe de sécurité domaine local",
      "Groupe de sécurité universel"
    ],
    "correct": 0,
    "explanation": "Les groupes de distribution servent à la messagerie."
  },
  {
    "id": "r303-034",
    "chapter": "OU, utilisateurs, groupes et permissions",
    "question": "Quel groupe convient pour réunir des comptes d'un même domaine ?",
    "options": [
      "Global",
      "OU",
      "Domaine DNS",
      "SRV"
    ],
    "correct": 0,
    "explanation": "Un groupe global regroupe notamment des comptes du même domaine."
  },
  {
    "id": "r303-035",
    "chapter": "OU, utilisateurs, groupes et permissions",
    "question": "Dans AGDLP, à quoi sert le groupe domaine local ?",
    "options": [
      "Recevoir les permissions de la ressource",
      "Remplacer le compte utilisateur",
      "Stocker tous les profils",
      "Héberger un serveur DNS"
    ],
    "correct": 0,
    "explanation": "On imbrique les groupes globaux dans le groupe qui reçoit les droits."
  },
  {
    "id": "r303-036",
    "chapter": "OU, utilisateurs, groupes et permissions",
    "question": "Quel groupe reçoit normalement un nouvel utilisateur du domaine ?",
    "options": [
      "Utilisateurs du domaine",
      "Administrateurs du domaine",
      "Administrateurs de l'entreprise",
      "Contrôleurs de domaine"
    ],
    "correct": 0,
    "explanation": "Le groupe principal courant est Domain Users."
  },
  {
    "id": "r303-037",
    "chapter": "OU, utilisateurs, groupes et permissions",
    "question": "Un utilisateur peut-il appartenir à plusieurs groupes ?",
    "options": [
      "Oui",
      "Non, seulement à son OU",
      "Seulement s'il a deux SID",
      "Seulement avec deux profils"
    ],
    "correct": 0,
    "explanation": "Les groupes représentent les appartenances."
  },
  {
    "id": "r303-038",
    "chapter": "OU, utilisateurs, groupes et permissions",
    "question": "Déplacer un utilisateur dans l'OU Logistique lui donne-t-il automatiquement les ACL du service ?",
    "options": [
      "Non, vérifier ses groupes et les ACL",
      "Oui toujours",
      "Oui, grâce au DN",
      "Oui si le poste est Core"
    ],
    "correct": 0,
    "explanation": "Une OU n'est pas un groupe de sécurité."
  },
  {
    "id": "r303-039",
    "chapter": "OU, utilisateurs, groupes et permissions",
    "question": "Quelle cmdlet affiche les membres du groupe Compta ?",
    "options": [
      "Get-ADGroupMember Compta",
      "Get-ADComputer Compta",
      "Get-SmbShare Compta",
      "Get-DfsnFolder Compta"
    ],
    "correct": 0,
    "explanation": "Elle énumère les membres du groupe AD."
  },
  {
    "id": "r303-040",
    "chapter": "OU, utilisateurs, groupes et permissions",
    "question": "Un groupe vient d'être ajouté au compte mais l'accès échoue toujours : que vérifier ?",
    "options": [
      "Le renouvellement de session et le jeton d'accès",
      "La taille du disque uniquement",
      "Le numéro de version de boot.wim",
      "L'existence de WDS"
    ],
    "correct": 0,
    "explanation": "Le jeton de la session peut ne pas inclure la nouvelle appartenance."
  },
  {
    "id": "r303-041",
    "chapter": "Partages SMB, ACL NTFS et droits effectifs",
    "question": "Que désigne SMB ?",
    "options": [
      "Un protocole de partage réseau",
      "Un système de fichiers local",
      "Un identifiant de compte",
      "Un type de GPO"
    ],
    "correct": 0,
    "explanation": "SMB permet l'accès aux ressources partagées."
  },
  {
    "id": "r303-042",
    "chapter": "Partages SMB, ACL NTFS et droits effectifs",
    "question": "Que désigne NTFS ?",
    "options": [
      "Un système de fichiers",
      "Un protocole DNS",
      "Un annuaire",
      "Un serveur virtuel"
    ],
    "correct": 0,
    "explanation": "NTFS gère fichiers, métadonnées et ACL."
  },
  {
    "id": "r303-043",
    "chapter": "Partages SMB, ACL NTFS et droits effectifs",
    "question": "Quel onglet des propriétés d'un dossier règle les ACL NTFS ?",
    "options": [
      "Sécurité",
      "Partage uniquement",
      "Général",
      "Versions précédentes uniquement"
    ],
    "correct": 0,
    "explanation": "La couche de système de fichiers a ses propres ACL."
  },
  {
    "id": "r303-044",
    "chapter": "Partages SMB, ACL NTFS et droits effectifs",
    "question": "SMB Contrôle total et NTFS Lecture : quel accès réseau ?",
    "options": [
      "Lecture",
      "Contrôle total",
      "Modification",
      "Aucun accès dans tous les cas"
    ],
    "correct": 0,
    "explanation": "Les deux couches doivent permettre l'opération."
  },
  {
    "id": "r303-045",
    "chapter": "Partages SMB, ACL NTFS et droits effectifs",
    "question": "SMB Lecture et NTFS Modification : quel accès sur le serveur en local ?",
    "options": [
      "Modification",
      "Lecture",
      "Aucun accès",
      "Contrôle total automatique"
    ],
    "correct": 0,
    "explanation": "SMB n'intervient que pour un accès via le partage."
  },
  {
    "id": "r303-046",
    "chapter": "Partages SMB, ACL NTFS et droits effectifs",
    "question": "Deux groupes accordent lecture et écriture NTFS sans refus. Quel droit est obtenu ?",
    "options": [
      "Lecture et écriture cumulées",
      "Lecture seulement systématiquement",
      "Aucun accès",
      "Contrôle total automatique"
    ],
    "correct": 0,
    "explanation": "Les autorisations Allow se cumulent dans les ACL applicables."
  },
  {
    "id": "r303-047",
    "chapter": "Partages SMB, ACL NTFS et droits effectifs",
    "question": "Une autorisation SMB permet écrire mais un refus NTFS explicite applicable bloque l'écriture : résultat ?",
    "options": [
      "Écriture interdite",
      "Écriture autorisée",
      "Contrôle total",
      "Le refus devient un groupe"
    ],
    "correct": 0,
    "explanation": "La couche NTFS bloque cette opération."
  },
  {
    "id": "r303-048",
    "chapter": "Partages SMB, ACL NTFS et droits effectifs",
    "question": "Quelle opération permet de conserver les ACE héritées après désactivation de l'héritage ?",
    "options": [
      "Convertir en permissions explicites",
      "Tout supprimer",
      "Renommer le partage",
      "Modifier le DNS"
    ],
    "correct": 0,
    "explanation": "La conversion conserve les entrées comme ACL explicites."
  },
  {
    "id": "r303-049",
    "chapter": "Partages SMB, ACL NTFS et droits effectifs",
    "question": "Quel chemin respecte la syntaxe UNC ?",
    "options": [
      "\\\\serveur\\Partage\\fichier.txt",
      "C:\\\\serveur\\Partage",
      "https://serveur/Partage",
      "OU=Partage,DC=serveur"
    ],
    "correct": 0,
    "explanation": "UNC commence par deux antislashs et un nom de partage."
  },
  {
    "id": "r303-050",
    "chapter": "Partages SMB, ACL NTFS et droits effectifs",
    "question": "Quelle commande monte le partage Compta sur V: ?",
    "options": [
      "net use V: \\\\fichiers\\Compta",
      "gpupdate V: Compta",
      "nslookup V:",
      "Get-ADUser V:"
    ],
    "correct": 0,
    "explanation": "net use associe une lettre à un chemin UNC."
  },
  {
    "id": "r303-051",
    "chapter": "Homes, profils locaux, itinérants et redirection",
    "question": "Qu'est-ce qu'un Home utilisateur ?",
    "options": [
      "Un espace de données personnel",
      "Le schéma AD",
      "Une méthode de réplication SYSVOL",
      "Le serveur DNS du domaine"
    ],
    "correct": 0,
    "explanation": "Le Home est souvent un dossier réseau monté par lettre."
  },
  {
    "id": "r303-052",
    "chapter": "Homes, profils locaux, itinérants et redirection",
    "question": "Quel attribut AD définit le chemin d'un profil itinérant ?",
    "options": [
      "profilePath",
      "sAMAccountName",
      "objectSID",
      "givenName"
    ],
    "correct": 0,
    "explanation": "Il indique où stocker le profil sur le réseau."
  },
  {
    "id": "r303-053",
    "chapter": "Homes, profils locaux, itinérants et redirection",
    "question": "Quel attribut désigne le chemin du dossier personnel ?",
    "options": [
      "homeDirectory",
      "userPrincipalName",
      "objectClass",
      "distinguishedName"
    ],
    "correct": 0,
    "explanation": "homeDirectory configure le dossier Home."
  },
  {
    "id": "r303-054",
    "chapter": "Homes, profils locaux, itinérants et redirection",
    "question": "À quoi sert %username% dans un chemin ?",
    "options": [
      "Personnaliser le chemin selon le nom de connexion",
      "Désactiver NTFS",
      "Compresser les fichiers",
      "Changer le domaine DNS"
    ],
    "correct": 0,
    "explanation": "La variable permet un chemin propre à l'utilisateur."
  },
  {
    "id": "r303-055",
    "chapter": "Homes, profils locaux, itinérants et redirection",
    "question": "Un utilisateur sans profil itinérant ni redirection crée un raccourci Bureau sur A. Le retrouve-t-il sur B ?",
    "options": [
      "Non en principe",
      "Oui systématiquement",
      "Oui car AD réplique tout le bureau",
      "Oui si SMB est installé sur un autre serveur"
    ],
    "correct": 0,
    "explanation": "Le profil local est propre à chaque machine."
  },
  {
    "id": "r303-056",
    "chapter": "Homes, profils locaux, itinérants et redirection",
    "question": "Quel inconvénient d'un gros profil itinérant ?",
    "options": [
      "Ouverture et fermeture de session plus lentes",
      "SID permanent impossible",
      "Impossibilité d'utiliser un domaine",
      "Suppression du DNS"
    ],
    "correct": 0,
    "explanation": "La synchronisation des données prend du temps."
  },
  {
    "id": "r303-057",
    "chapter": "Homes, profils locaux, itinérants et redirection",
    "question": "Quel est l'intérêt de rediriger Documents vers un partage ?",
    "options": [
      "Centraliser les données et faciliter leur sauvegarde",
      "Créer une nouvelle forêt",
      "Remplacer l'authentification",
      "Supprimer le profil local"
    ],
    "correct": 0,
    "explanation": "La redirection stocke ces dossiers au réseau."
  },
  {
    "id": "r303-058",
    "chapter": "Homes, profils locaux, itinérants et redirection",
    "question": "La redirection du Bureau est-elle à elle seule un profil itinérant complet ?",
    "options": [
      "Non",
      "Oui, toujours",
      "Oui, si le client est en Wi-Fi",
      "Oui, si l'OU est nommée Users"
    ],
    "correct": 0,
    "explanation": "Seul le dossier ciblé est redirigé."
  },
  {
    "id": "r303-059",
    "chapter": "Homes, profils locaux, itinérants et redirection",
    "question": "Pour réinitialiser un profil itinérant de test, que faut-il traiter après sauvegarde ?",
    "options": [
      "Le cache local et la copie serveur",
      "Le seul DNS",
      "Uniquement le compte AD",
      "Le cluster d'hyperviseurs entier"
    ],
    "correct": 0,
    "explanation": "La copie serveur pourrait recréer le cache local."
  },
  {
    "id": "r303-060",
    "chapter": "Homes, profils locaux, itinérants et redirection",
    "question": "Deux utilisateurs voient les dossiers personnels l'un de l'autre : quel contrôle revoir ?",
    "options": [
      "Les ACL SMB/NTFS et l'héritage",
      "La fréquence CPU",
      "Le mode EFI",
      "Le schéma de couleur"
    ],
    "correct": 0,
    "explanation": "Les droits doivent isoler leurs données."
  },
  {
    "id": "r303-061",
    "chapter": "LDAP/LDAPS, certificats et outils d'administration",
    "question": "Quel port TCP LDAP classique utilise-t-il généralement ?",
    "options": [
      "389",
      "636",
      "445",
      "3389"
    ],
    "correct": 0,
    "explanation": "389 est le port LDAP standard."
  },
  {
    "id": "r303-062",
    "chapter": "LDAP/LDAPS, certificats et outils d'administration",
    "question": "Quel port TCP utilise LDAPS ?",
    "options": [
      "636",
      "389 sans TLS",
      "53",
      "67"
    ],
    "correct": 0,
    "explanation": "636 établit une connexion TLS."
  },
  {
    "id": "r303-063",
    "chapter": "LDAP/LDAPS, certificats et outils d'administration",
    "question": "Pourquoi vérifier le certificat LDAPS ?",
    "options": [
      "Pour valider l'identité du serveur et la confiance TLS",
      "Pour changer le SID",
      "Pour créer un Home",
      "Pour désactiver la réplication"
    ],
    "correct": 0,
    "explanation": "TLS doit authentifier le serveur."
  },
  {
    "id": "r303-064",
    "chapter": "LDAP/LDAPS, certificats et outils d'administration",
    "question": "Le port 636 répond mais la connexion LDAPS échoue : quelle cause possible ?",
    "options": [
      "Certificat expiré ou non approuvé",
      "Une OU en majuscules",
      "Un fichier MSI absent",
      "Une lettre de lecteur inutilisée"
    ],
    "correct": 0,
    "explanation": "Une connexion TCP ne valide pas TLS."
  },
  {
    "id": "r303-065",
    "chapter": "LDAP/LDAPS, certificats et outils d'administration",
    "question": "Quel format peut contenir la clé privée du serveur ?",
    "options": [
      "PFX",
      "CER public",
      "TXT de rapport",
      "MSI"
    ],
    "correct": 0,
    "explanation": "Le PFX doit être protégé."
  },
  {
    "id": "r303-066",
    "chapter": "LDAP/LDAPS, certificats et outils d'administration",
    "question": "Que doit généralement recevoir le client pour faire confiance à une CA ?",
    "options": [
      "Le certificat public de confiance",
      "La clé privée serveur",
      "Le mot de passe de l'administrateur",
      "Un fichier NTFS complet"
    ],
    "correct": 0,
    "explanation": "Le client valide la chaîne publique."
  },
  {
    "id": "r303-067",
    "chapter": "LDAP/LDAPS, certificats et outils d'administration",
    "question": "Quel outil permet de tester une connexion LDAP/LDAPS ?",
    "options": [
      "LDP.exe",
      "gpupdate",
      "net use",
      "oscdimg"
    ],
    "correct": 0,
    "explanation": "LDP teste la connexion, la liaison et des recherches."
  },
  {
    "id": "r303-068",
    "chapter": "LDAP/LDAPS, certificats et outils d'administration",
    "question": "Quel outil affiche les attributs LDAP et partitions de bas niveau ?",
    "options": [
      "ADSI Edit",
      "Windows Server Backup",
      "DISM uniquement",
      "IIS Manager"
    ],
    "correct": 0,
    "explanation": "Il permet d'inspecter l'annuaire."
  },
  {
    "id": "r303-069",
    "chapter": "LDAP/LDAPS, certificats et outils d'administration",
    "question": "À quoi sert MMC ?",
    "options": [
      "Regrouper des composants d'administration",
      "Remplacer le certificat TLS",
      "Créer une image WinPE uniquement",
      "Synchroniser les profils"
    ],
    "correct": 0,
    "explanation": "MMC héberge différents snap-ins."
  },
  {
    "id": "r303-070",
    "chapter": "LDAP/LDAPS, certificats et outils d'administration",
    "question": "Quel outil teste si TCP 636 est accessible ?",
    "options": [
      "Test-NetConnection dc.exemple.test -Port 636",
      "Get-Acl 636",
      "gpresult /r",
      "net use 636"
    ],
    "correct": 0,
    "explanation": "Il vérifie la connectivité au port, pas la validité du certificat."
  },
  {
    "id": "r303-071",
    "chapter": "GPO : structure, liaison, filtrage et boucle de rappel",
    "question": "Que signifie GPO ?",
    "options": [
      "Group Policy Object",
      "Global Partition Object",
      "Group Profile Output",
      "General Protocol Option"
    ],
    "correct": 0,
    "explanation": "Une stratégie de groupe contient des paramètres centralisés."
  },
  {
    "id": "r303-072",
    "chapter": "GPO : structure, liaison, filtrage et boucle de rappel",
    "question": "Où est stocké le Group Policy Template ?",
    "options": [
      "SYSVOL",
      "C:\\Users uniquement",
      "DNS",
      "Le disque du client uniquement"
    ],
    "correct": 0,
    "explanation": "GPT contient des fichiers de stratégie."
  },
  {
    "id": "r303-073",
    "chapter": "GPO : structure, liaison, filtrage et boucle de rappel",
    "question": "Où est stocké le Group Policy Container ?",
    "options": [
      "Active Directory",
      "La corbeille du client",
      "Une partition EFI",
      "Le serveur DHCP uniquement"
    ],
    "correct": 0,
    "explanation": "Le GPC est l'objet d'annuaire."
  },
  {
    "id": "r303-074",
    "chapter": "GPO : structure, liaison, filtrage et boucle de rappel",
    "question": "Quel identifiant distingue les GPO ?",
    "options": [
      "GUID",
      "Adresse MAC",
      "Port TCP",
      "Lettre du Home"
    ],
    "correct": 0,
    "explanation": "Un GUID identifie la stratégie."
  },
  {
    "id": "r303-075",
    "chapter": "GPO : structure, liaison, filtrage et boucle de rappel",
    "question": "Quel type de fichier fournit les modèles administratifs ?",
    "options": [
      "ADMX",
      "PFX",
      "WIM",
      "JPG"
    ],
    "correct": 0,
    "explanation": "ADMX définit les paramètres administratifs."
  },
  {
    "id": "r303-076",
    "chapter": "GPO : structure, liaison, filtrage et boucle de rappel",
    "question": "Une GPO exclusivement utilisateur liée à l'OU Computer fonctionne-t-elle normalement pour les utilisateurs hors portée sans loopback ?",
    "options": [
      "Non",
      "Oui toujours",
      "Oui uniquement si SMB est ouvert",
      "Oui si le compte est local"
    ],
    "correct": 0,
    "explanation": "Les paramètres utilisateur suivent la portée de l'objet utilisateur."
  },
  {
    "id": "r303-077",
    "chapter": "GPO : structure, liaison, filtrage et boucle de rappel",
    "question": "Quel usage justifie loopback ?",
    "options": [
      "Appliquer des paramètres utilisateur selon le poste utilisé",
      "Créer une sauvegarde",
      "Répliquer un fichier",
      "Changer les enregistrements MX"
    ],
    "correct": 0,
    "explanation": "La boucle de rappel cible une population de machines."
  },
  {
    "id": "r303-078",
    "chapter": "GPO : structure, liaison, filtrage et boucle de rappel",
    "question": "Quel mode loopback combine les stratégies habituelles et celles du poste ?",
    "options": [
      "Merge",
      "Replace",
      "Delete",
      "Backup"
    ],
    "correct": 0,
    "explanation": "Merge fusionne les deux ensembles."
  },
  {
    "id": "r303-079",
    "chapter": "GPO : structure, liaison, filtrage et boucle de rappel",
    "question": "Quel mode loopback remplace les stratégies utilisateur habituelles ?",
    "options": [
      "Replace",
      "Merge",
      "Read",
      "Allow"
    ],
    "correct": 0,
    "explanation": "Replace utilise les GPO utilisateur déterminées par le poste."
  },
  {
    "id": "r303-080",
    "chapter": "GPO : structure, liaison, filtrage et boucle de rappel",
    "question": "Quel ordre usuel de traitement GPO est correct ?",
    "options": [
      "Local, Site, Domaine, OU",
      "OU, Domaine, Site, Local",
      "DNS, SMB, NTFS, LDAP",
      "Utilisateur, SID, OU, domaine"
    ],
    "correct": 0,
    "explanation": "LSDOU est la règle générale avec exceptions."
  },
  {
    "id": "r303-081",
    "chapter": "GPO en pratique : scripts, logiciels, RDP et diagnostic",
    "question": "Quel contexte correspond typiquement à un script startup ?",
    "options": [
      "Machine au démarrage",
      "Utilisateur à la fermeture de session seulement",
      "Serveur DNS exclusivement",
      "Profil itinérant uniquement"
    ],
    "correct": 0,
    "explanation": "Startup appartient à la configuration ordinateur."
  },
  {
    "id": "r303-082",
    "chapter": "GPO en pratique : scripts, logiciels, RDP et diagnostic",
    "question": "Quel contexte correspond typiquement à un script logon ?",
    "options": [
      "Utilisateur à la connexion",
      "Machine avant le démarrage",
      "Serveur DHCP seulement",
      "EFI"
    ],
    "correct": 0,
    "explanation": "Le script s'exécute quand l'utilisateur ouvre la session."
  },
  {
    "id": "r303-083",
    "chapter": "GPO en pratique : scripts, logiciels, RDP et diagnostic",
    "question": "Quel partage est utilisé pour les scripts d'ouverture de session AD ?",
    "options": [
      "NETLOGON",
      "Homes exclusivement",
      "EFI",
      "WindowsImage"
    ],
    "correct": 0,
    "explanation": "NETLOGON expose le dossier de scripts du domaine."
  },
  {
    "id": "r303-084",
    "chapter": "GPO en pratique : scripts, logiciels, RDP et diagnostic",
    "question": "Quel fichier est adapté au déploiement Software Installation via GPO ?",
    "options": [
      "MSI",
      "JPG",
      "PFX",
      "TXT"
    ],
    "correct": 0,
    "explanation": "MSI est un package Windows Installer."
  },
  {
    "id": "r303-085",
    "chapter": "GPO en pratique : scripts, logiciels, RDP et diagnostic",
    "question": "Pourquoi indiquer un chemin UNC pour un package ?",
    "options": [
      "Le poste cible peut accéder au fichier réseau",
      "Le chemin local du serveur existe partout",
      "Il change les droits NTFS",
      "Il supprime la GPO"
    ],
    "correct": 0,
    "explanation": "Le client doit trouver le package à installer."
  },
  {
    "id": "r303-086",
    "chapter": "GPO en pratique : scripts, logiciels, RDP et diagnostic",
    "question": "Quel test PowerShell évite une réinstallation répétée lorsqu'un dossier de logiciel existe ?",
    "options": [
      "Test-Path",
      "Get-DnsClient uniquement",
      "Get-Acl uniquement",
      "gpresult /h"
    ],
    "correct": 0,
    "explanation": "Test-Path renvoie si le chemin existe."
  },
  {
    "id": "r303-087",
    "chapter": "GPO en pratique : scripts, logiciels, RDP et diagnostic",
    "question": "Quelle commande force l'actualisation des GPO ?",
    "options": [
      "gpupdate /force",
      "gpresult /r",
      "net use /force",
      "ipconfig /all"
    ],
    "correct": 0,
    "explanation": "gpupdate actualise les stratégies."
  },
  {
    "id": "r303-088",
    "chapter": "GPO en pratique : scripts, logiciels, RDP et diagnostic",
    "question": "Quelle commande exporte un rapport HTML de GPO ?",
    "options": [
      "gpresult /h C:\\Temp\\gpo.html",
      "gpupdate /h",
      "Get-SmbShare /h",
      "nslookup /h"
    ],
    "correct": 0,
    "explanation": "gpresult permet de diagnostiquer l'application."
  },
  {
    "id": "r303-089",
    "chapter": "GPO en pratique : scripts, logiciels, RDP et diagnostic",
    "question": "RDP est activé mais user1 n'a pas le droit de connexion. Que faut-il vérifier ?",
    "options": [
      "Appartenance au groupe autorisé et droits de logon RDP",
      "Le fichier boot.wim",
      "La taille de SYSVOL uniquement",
      "Le nom de l'OU Users uniquement"
    ],
    "correct": 0,
    "explanation": "Service, pare-feu et droit utilisateur sont des conditions distinctes."
  },
  {
    "id": "r303-090",
    "chapter": "GPO en pratique : scripts, logiciels, RDP et diagnostic",
    "question": "Une GPO startup échoue car le réseau n'est pas prêt. Quelle piste de diagnostic ?",
    "options": [
      "Vérifier le journal et l'attente du réseau au démarrage",
      "Désactiver le pare-feu globalement",
      "Supprimer les OU",
      "Réinstaller la forêt"
    ],
    "correct": 0,
    "explanation": "Les ressources UNC peuvent être indisponibles trop tôt."
  },
  {
    "id": "r303-091",
    "chapter": "DFS : espace de noms, réplication et haute disponibilité",
    "question": "Que propose DFS Namespaces ?",
    "options": [
      "Une arborescence logique unifiée",
      "Une sauvegarde immutable",
      "Un protocole d'authentification",
      "Un système de fichiers local"
    ],
    "correct": 0,
    "explanation": "Les chemins logiques orientent vers les cibles."
  },
  {
    "id": "r303-092",
    "chapter": "DFS : espace de noms, réplication et haute disponibilité",
    "question": "Que propose DFS Replication ?",
    "options": [
      "Synchronisation de répertoires entre serveurs",
      "Création de comptes LDAP",
      "Gestion du menu démarrer",
      "Attribution d'adresses IP"
    ],
    "correct": 0,
    "explanation": "DFSR réplique des données."
  },
  {
    "id": "r303-093",
    "chapter": "DFS : espace de noms, réplication et haute disponibilité",
    "question": "Quel chemin correspond à un namespace de domaine ?",
    "options": [
      "\\\\exemple.test\\shares\\Compta",
      "C:\\Windows\\System32",
      "CN=Compta,DC=test",
      "https://exemple.test/EFI"
    ],
    "correct": 0,
    "explanation": "Le domaine et la racine DFS forment le chemin."
  },
  {
    "id": "r303-094",
    "chapter": "DFS : espace de noms, réplication et haute disponibilité",
    "question": "Le serveur namespace et le serveur de données doivent-ils être identiques ?",
    "options": [
      "Non",
      "Oui toujours",
      "Oui si le partage est SMB",
      "Non car il faut zéro serveur namespace"
    ],
    "correct": 0,
    "explanation": "La cible peut être sur un autre serveur."
  },
  {
    "id": "r303-095",
    "chapter": "DFS : espace de noms, réplication et haute disponibilité",
    "question": "Deux serveurs namespace et une seule cible de fichier : panne de la cible. Que se passe-t-il ?",
    "options": [
      "Le dossier peut rester visible mais les données inaccessibles",
      "Toutes les données deviennent automatiquement disponibles",
      "Le client perd son SID",
      "Les GPO disparaissent forcément"
    ],
    "correct": 0,
    "explanation": "La redondance des références ne réplique pas les données."
  },
  {
    "id": "r303-096",
    "chapter": "DFS : espace de noms, réplication et haute disponibilité",
    "question": "Quel mécanisme réplique les fichiers SYSVOL entre DC modernes ?",
    "options": [
      "DFSR",
      "DHCP",
      "NTFS seul",
      "IIS"
    ],
    "correct": 0,
    "explanation": "DFSR synchronise SYSVOL."
  },
  {
    "id": "r303-097",
    "chapter": "DFS : espace de noms, réplication et haute disponibilité",
    "question": "La réplication DFSR garantit-elle l'apparition instantanée de chaque fichier sur toutes les cibles ?",
    "options": [
      "Non, elle est asynchrone",
      "Oui toujours",
      "Oui car DFSN est un backup",
      "Oui si l'OU est correcte"
    ],
    "correct": 0,
    "explanation": "La propagation peut prendre du temps."
  },
  {
    "id": "r303-098",
    "chapter": "DFS : espace de noms, réplication et haute disponibilité",
    "question": "Une suppression accidentelle est répliquée. Quel moyen permet de récupérer un état antérieur ?",
    "options": [
      "Une sauvegarde indépendante",
      "Un second serveur namespace seul",
      "Changer de SID",
      "Un enregistrement DNS"
    ],
    "correct": 0,
    "explanation": "La réplication n'est pas une sauvegarde."
  },
  {
    "id": "r303-099",
    "chapter": "DFS : espace de noms, réplication et haute disponibilité",
    "question": "Que reçoit le client lorsqu'il demande un chemin DFS ?",
    "options": [
      "Une référence vers une cible",
      "Un SID de domaine neuf",
      "Une nouvelle partition",
      "Un package MSI"
    ],
    "correct": 0,
    "explanation": "Le referral indique le serveur de données."
  },
  {
    "id": "r303-100",
    "chapter": "DFS : espace de noms, réplication et haute disponibilité",
    "question": "Lors de l'ajout d'une deuxième cible à un dossier DFS, que faut-il encore vérifier ?",
    "options": [
      "Réplication et permissions des deux cibles",
      "Seulement la couleur de l'icône",
      "Seulement la taille du client",
      "Supprimer l'ancienne cible systématiquement"
    ],
    "correct": 0,
    "explanation": "Des cibles multiples ne garantissent pas la cohérence ni les droits."
  },
  {
    "id": "r303-101",
    "chapter": "Administration PowerShell et sauvegardes",
    "question": "Quelle particularité caractérise le pipeline PowerShell ?",
    "options": [
      "Transmission d'objets et propriétés",
      "Uniquement des pixels",
      "Uniquement des adresses IP",
      "Des images WIM obligatoires"
    ],
    "correct": 0,
    "explanation": "Les cmdlets peuvent traiter les propriétés des objets."
  },
  {
    "id": "r303-102",
    "chapter": "Administration PowerShell et sauvegardes",
    "question": "Quelle commande liste les partages SMB ?",
    "options": [
      "Get-SmbShare",
      "Get-ADUser",
      "Get-DfsrBacklog uniquement",
      "gpresult"
    ],
    "correct": 0,
    "explanation": "Get-SmbShare retourne les partages configurés."
  },
  {
    "id": "r303-103",
    "chapter": "Administration PowerShell et sauvegardes",
    "question": "Quelle commande ouvre une session PowerShell distante autorisée ?",
    "options": [
      "Enter-PSSession -ComputerName serveur-fichiers",
      "net use V:",
      "Get-Volume",
      "oscdimg"
    ],
    "correct": 0,
    "explanation": "Enter-PSSession ouvre une session de remoting."
  },
  {
    "id": "r303-104",
    "chapter": "Administration PowerShell et sauvegardes",
    "question": "Quel outil configure initialement un serveur Core en console ?",
    "options": [
      "sconfig",
      "WSIM",
      "LDP",
      "WDS"
    ],
    "correct": 0,
    "explanation": "sconfig fournit les réglages système courants."
  },
  {
    "id": "r303-105",
    "chapter": "Administration PowerShell et sauvegardes",
    "question": "Quel opérateur permet de transmettre les objets entre cmdlets ?",
    "options": [
      "Le pipe (barre verticale)",
      "Le point-virgule uniquement",
      "Le tiret du nom de cmdlet",
      "Le numéro de port"
    ],
    "correct": 0,
    "explanation": "Le pipeline enchaîne les objets."
  },
  {
    "id": "r303-106",
    "chapter": "Administration PowerShell et sauvegardes",
    "question": "Quelle cmdlet ne doit généralement servir qu'à l'affichage final formaté ?",
    "options": [
      "Format-Table",
      "Select-Object",
      "Where-Object",
      "Get-ADUser"
    ],
    "correct": 0,
    "explanation": "Format-Table produit une représentation destinée à l'affichage."
  },
  {
    "id": "r303-107",
    "chapter": "Administration PowerShell et sauvegardes",
    "question": "Quel intérêt a la sauvegarde incrémentielle ?",
    "options": [
      "Sauvegarder les modifications depuis le point précédent",
      "Répliquer les suppressions uniquement",
      "Tout sauvegarder intégralement à chaque fois",
      "Ne jamais tester la restauration"
    ],
    "correct": 0,
    "explanation": "Elle réduit le volume à transférer selon le mécanisme utilisé."
  },
  {
    "id": "r303-108",
    "chapter": "Administration PowerShell et sauvegardes",
    "question": "Que signifie RPO ?",
    "options": [
      "Perte de données maximale acceptable exprimée en temps",
      "Temps nécessaire à ouvrir une GPO",
      "Quantité de RAM du serveur",
      "Taille de la partition EFI"
    ],
    "correct": 0,
    "explanation": "Le RPO fixe l'objectif de point de récupération."
  },
  {
    "id": "r303-109",
    "chapter": "Administration PowerShell et sauvegardes",
    "question": "Que signifie RTO ?",
    "options": [
      "Durée d'interruption maximale visée",
      "Fréquence de mise à jour DNS",
      "Temps de lecture du SID",
      "Vitesse de copie d'un fichier"
    ],
    "correct": 0,
    "explanation": "Le RTO concerne le délai de reprise."
  },
  {
    "id": "r303-110",
    "chapter": "Administration PowerShell et sauvegardes",
    "question": "Après restauration d'un dossier Home, que faut-il contrôler en plus des données ?",
    "options": [
      "ACL, propriétaire et droits effectifs",
      "Uniquement la couleur du dossier",
      "Seulement le nom du domaine",
      "Uniquement la lettre du lecteur"
    ],
    "correct": 0,
    "explanation": "La restauration doit préserver ou rétablir les permissions."
  },
  {
    "id": "r303-111",
    "chapter": "Déploiement Windows automatisé et synthèse d'examen",
    "question": "Quel service Microsoft est associé au déploiement réseau Windows dans le TP ?",
    "options": [
      "WDS",
      "DFSR",
      "LDAPS",
      "GPMC"
    ],
    "correct": 0,
    "explanation": "Windows Deployment Services fournit le déploiement réseau."
  },
  {
    "id": "r303-112",
    "chapter": "Déploiement Windows automatisé et synthèse d'examen",
    "question": "Que signifie PXE dans ce contexte ?",
    "options": [
      "Démarrage à travers le réseau",
      "Profil itinérant",
      "Réplication de GPO",
      "Système de fichiers"
    ],
    "correct": 0,
    "explanation": "PXE permet l'amorçage réseau."
  },
  {
    "id": "r303-113",
    "chapter": "Déploiement Windows automatisé et synthèse d'examen",
    "question": "Quel fichier contient généralement WinPE ?",
    "options": [
      "boot.wim",
      "install.wim",
      "netuse.bat",
      "gpo.html"
    ],
    "correct": 0,
    "explanation": "boot.wim contient l'environnement de démarrage et d'installation."
  },
  {
    "id": "r303-114",
    "chapter": "Déploiement Windows automatisé et synthèse d'examen",
    "question": "Quel fichier contient l'image Windows à appliquer ?",
    "options": [
      "install.wim",
      "boot.wim uniquement",
      "autounattend.xml",
      "cert.cer"
    ],
    "correct": 0,
    "explanation": "install.wim contient les données du système."
  },
  {
    "id": "r303-115",
    "chapter": "Déploiement Windows automatisé et synthèse d'examen",
    "question": "Quel outil prépare et valide un fichier de réponses ?",
    "options": [
      "Windows System Image Manager",
      "GPMC",
      "ADSI Edit",
      "DHCP Manager"
    ],
    "correct": 0,
    "explanation": "WSIM travaille à partir des composants de l'image."
  },
  {
    "id": "r303-116",
    "chapter": "Déploiement Windows automatisé et synthèse d'examen",
    "question": "Quel nom de fichier de réponses est utilisé à la racine de l'ISO du TP ?",
    "options": [
      "autounattend.xml",
      "gpo.html",
      "profilePath.txt",
      "sysvol.msi"
    ],
    "correct": 0,
    "explanation": "Le fichier fournit des réponses au programme d'installation."
  },
  {
    "id": "r303-117",
    "chapter": "Déploiement Windows automatisé et synthèse d'examen",
    "question": "Que signifie OOBE ?",
    "options": [
      "Out Of Box Experience",
      "Object Oriented Backup Engine",
      "Open Object Boot Extension",
      "Offline OU Boot Entry"
    ],
    "correct": 0,
    "explanation": "C'est la première configuration après installation."
  },
  {
    "id": "r303-118",
    "chapter": "Déploiement Windows automatisé et synthèse d'examen",
    "question": "Pourquoi une partition EFI FAT32 est-elle nécessaire à un démarrage UEFI typique ?",
    "options": [
      "Elle contient les fichiers d'amorçage",
      "Elle contient tous les profils itinérants",
      "Elle héberge AD DS",
      "Elle contient les ACL de SMB"
    ],
    "correct": 0,
    "explanation": "L'UEFI lit la partition système EFI."
  },
  {
    "id": "r303-119",
    "chapter": "Déploiement Windows automatisé et synthèse d'examen",
    "question": "Quelle partition/environnement sert à la récupération Windows ?",
    "options": [
      "WinRE",
      "SYSVOL",
      "NETLOGON",
      "DFSN"
    ],
    "correct": 0,
    "explanation": "WinRE prend en charge les opérations de récupération."
  },
  {
    "id": "r303-120",
    "chapter": "Déploiement Windows automatisé et synthèse d'examen",
    "question": "L'installation s'arrête pour demander les réglages de première connexion. Quelle phase faut-il automatiser ?",
    "options": [
      "OOBE",
      "Uniquement boot.wim",
      "DFSR",
      "Phase DHCP"
    ],
    "correct": 0,
    "explanation": "Le fichier de réponses doit renseigner les composants de première configuration."
  }
];
