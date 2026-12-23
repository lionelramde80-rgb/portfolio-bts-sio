// Fichier généré depuis le tableau Excel officiel : python3 scripts/import-synthese.py
// Ne pas modifier à la main : modifier le .xlsx puis relancer le script.
export const synthese = {
  "entete": {
    "formation": "BTS SERVICES INFORMATIQUES AUX ORGANISATIONS",
    "session": "SESSION 2028",
    "titre": "Tableau de synthèse des réalisations professionnelles",
    "nom": "RAMDE Lionel",
    "numeroCandidat": "",
    "centre": "Ensitech IT Innovation School, Cergy",
    "option": "SISR",
    "url": "https://portfolio-lionel-ramde.web.app"
  },
  "colonnes": [
    {
      "titre": "Gérer le patrimoine informatique",
      "items": [
        "Recenser et identifier les ressources numériques",
        "Exploiter des référentiels, normes et standards adoptés par le prestataire informatique",
        "Mettre en place et vérifier les niveaux d’habilitation associés à un service",
        "Vérifier les conditions de la continuité d’un service informatique",
        "Gérer des sauvegardes",
        "Vérifier le respect des règles d’utilisation des ressources numériques"
      ]
    },
    {
      "titre": "Répondre aux incidents et aux demandes d’assistance et d’évolution",
      "items": [
        "Collecter, suivre et orienter des demandes",
        "Traiter des demandes concernant les services réseau et système, applicatifs",
        "Traiter des demandes concernant les applications"
      ]
    },
    {
      "titre": "Développer la présence en ligne de l’organisation",
      "items": [
        "Participer à la valorisation de l’image de l’organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques",
        "Référencer les services en ligne de l’organisation et mesurer leur visibilité.",
        "Participer à l’évolution d’un site Web exploitant les données de l’organisation."
      ]
    },
    {
      "titre": "Travailler en mode projet",
      "items": [
        "Analyser les objectifs et les modalités d’organisation d’un projet",
        "Planifier les activités",
        "Évaluer les indicateurs de suivi d’un projet et analyser les écarts"
      ]
    },
    {
      "titre": "Mettre à disposition des utilisateurs un service informatique",
      "items": [
        "Réaliser les tests d’intégration et d’acceptation d’un service",
        "Déployer un service",
        "Accompagner les utilisateurs dans la mise en place d’un service"
      ]
    },
    {
      "titre": "Organiser son développement professionnel",
      "items": [
        "Mettre en place son environnement d’apprentissage personnel",
        "Mettre en œuvre des outils et stratégies de veille informationnelle",
        "Gérer son identité professionnelle",
        "Développer son projet professionnel"
      ]
    }
  ],
  "sections": [
    {
      "titre": "Réalisation en cours de formation",
      "lignes": [
        {
          "code": "RP1",
          "mission": "rp1",
          "intitule": "Postes clients : VM Windows 11 (CLI-WIN-01) + VM Ubuntu Desktop 26.04 LTS (CLI-UBU-01) sous VirtualBox : choix des versions et prérequis (TPM 2.0, support), accès par pont, Guest Additions, nom de machine, comptes locaux, SSH, tests ping.",
          "productions": "rapport Ramde_Lionel_RP1, schéma, captures d'installation et de configuration.",
          "periode": "08/11/26",
          "coches": [
            true,
            false,
            false,
            false,
            true,
            true
          ]
        },
        {
          "code": "RP2",
          "mission": "rp2",
          "intitule": "Création de deux machines virtuelles (Windows Server 2022 + Debian) sous VirtualBox : création des VM, installation des OS depuis les ISO, mot de passe administrateur, vérification de l'adresse IP.",
          "productions": "rapport Ramde_Lionel_RP2.pdf, explications de montage des VM Debian et SRV 2022, captures d'installation.",
          "periode": "15/09/26 au 16/09/26",
          "coches": [
            true,
            false,
            false,
            false,
            true,
            true
          ]
        },
        {
          "code": "RP3",
          "mission": "rp3",
          "intitule": "Commandes Bash et PowerShell : sur les VM Debian (192.168.0.10) et Windows Server SRV-AD01 (192.168.0.20) du RP2, recherche et test des commandes équivalentes (configuration IP, fichiers et dossiers, ping, table de routage, processus, aide), série guidée puis série sans aide, scripts Hello World (.sh avec chmod +x, .ps1 avec stratégie d'exécution RemoteSigned).",
          "productions": "rapport Ramde_Lionel_RP3, tableau des commandes, captures, scripts hello.sh et hello.ps1.",
          "periode": "29/11/26",
          "coches": [
            true,
            true,
            false,
            false,
            false,
            true
          ]
        },
        {
          "code": "RP4",
          "mission": "rp4",
          "intitule": "IP, DHCP et firewall : maquette pfSense + Windows Server + Debian, plan d'adressage 192.168.0.0/24, DHCP sur le LAN, lecture des règles LAN/WAN, règle de blocage du ping, diagnostic de pannes (ping échoués).",
          "productions": "rapport Lionel_RAMDE_RP4_IP_DHCP_Firewall, document de captures d'installation, plan d'adressage, schéma, captures des tests.",
          "periode": "27/09/26 au 04/10/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP5",
          "mission": "rp5",
          "intitule": "Segmentation et filtrage : zone SERVEURS (192.168.10.0/24) derrière pfSense, matrice de flux (moindre privilège), règles de pare-feu, résolution d'un problème DNS (apt update), inversion de règles, journalisation.",
          "productions": "rapport Lionel_Ramde_RP5, schéma, captures, fichiers de configuration pfSense.",
          "periode": "12/10/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP6",
          "mission": "rp6",
          "intitule": "Serveur web, base de données et HTTPS : Debian + Apache2 + MariaDB + PHP, base « entreprise » et page liste.php, autorité de certification interne créée dans pfSense, certificat serveur, redirection HTTP vers HTTPS.",
          "productions": "rapport RAMDE_Lionel_RP6 (captures, schéma, annexes de configuration Apache et MariaDB), config.xml pfSense.",
          "periode": "12/11/26 au 13/11/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP7",
          "mission": "rp7",
          "intitule": "Publier un service : NAT et redirection de port sur pfSense vers le site HTTPS du RP6 (WAN vers serveur Debian 192.168.0.10, TCP 443), test depuis un poste côté salle, options de l'interface WAN (réseaux privés), vérification que SSH et la base restent fermés, règle de pare-feu associée, journalisation des visiteurs.",
          "productions": "rapport RAMDE_Lionel_RP7 (captures, schéma), config.xml pfSense.",
          "periode": "13/11/26",
          "coches": [
            true,
            false,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP8",
          "mission": "rp8",
          "intitule": "AD, DNS et GPO : contrôleur de domaine entreprise.lan (Windows Server 2022, DNS, IP fixe 192.168.0.20), DHCP pfSense, jonction du client Windows 11, nom DNS et certificat HTTPS www.entreprise.lan, redirecteur DNS, OU, utilisateurs, groupes, GPO fond d'écran et blocage du panneau de configuration.",
          "productions": "rapport RAMDE_Lionel_RP8 (captures), config.xml pfSense.",
          "periode": "13/11/26 au 15/11/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP9",
          "mission": "rp9",
          "intitule": "Redondance du pare-feu : cluster de deux pfSense en CARP (pf1 MASTER, pf2 BACKUP), réseau SYNC dédié, pfsync et synchronisation XMLRPC, IP virtuelle 192.168.0.1 comme passerelle des clients, DHCP et DNS vérifiés, test de bascule par arrêt brutal de pf1.",
          "productions": "rapport RAMDE_Lionel_RP9 (captures, schéma du cluster), config.xml de pf1 et pf2.",
          "periode": "15/11/26 au 16/11/26",
          "coches": [
            true,
            false,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP10",
          "mission": "rp10",
          "intitule": "Supervision : VM modèle Debian (sans interface graphique, mise à jour, identité réinitialisée), clone SRV-SUPERVISION (IP fixe 192.168.0.30), Zabbix 7.0 LTS depuis le dépôt officiel (MariaDB + interface web), agents Zabbix sur le serveur web Debian et Windows Server, supervision SNMP de pfSense avec règle de pare-feu dédiée, scénario web et déclencheur « site web injoignable » (alerte en 11 s, résolution en 8 s), test d'arrêt de pf1 avec le cluster CARP.",
          "productions": "rapport RAMDE_Lionel_RP10 (captures, schéma, chronologie de l'alerte, annexes agents et export Zabbix .yaml), config.xml pfSense.",
          "periode": "19/11/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP11",
          "mission": "rp11",
          "intitule": "Gestion de parc : clone SRV-GLPI (IP fixe 192.168.0.40), GLPI 11.0.12 avec base MariaDB dédiée, sécurisation (mots de passe par défaut changés, comptes de démonstration désactivés, install.php supprimé), agent GLPI 1.21 sur les 2 postes clients et tous les serveurs (6 ordinateurs inventoriés), comparaison avec l'inventaire manuel, comptes demandeur (Self-Service) et technicien, 3 tickets créés par le demandeur, liés aux machines et traités jusqu'à la clôture.",
          "productions": "rapport RAMDE_Lionel_RP11 (captures, schéma, suivi des tickets, annexes agent.cfg et export CSV de l'inventaire), config.xml pfSense.",
          "periode": "20/11/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP12",
          "mission": "rp12",
          "intitule": "Sauvegarde et restauration : clone SRV-SAUVEGARDE (1 Go RAM, IP fixe 192.168.0.50, disque de sauvegarde dédié de 40 Go), plan de sauvegarde avec RPO 24 h et RTO justifiés, script rsync + mysqldump planifié par cron (site web, base, GLPI) avec export automatique du config.xml pfSense, Sauvegarde Windows Server de l'état du système vers un partage Samba (tâche planifiée), corbeille AD, copie hors site simulée (règle 3-2-1), restaurations chronométrées : base du site (0,39 s), utilisateur AD (0,07 s), pfSense réinitialisé (10 min 55 s).",
          "productions": "rapport RAMDE_Lionel_RP12 (captures, schéma, plan, tableau des restaurations, annexes scripts .sh et crontab), config.xml pfSense.",
          "periode": "20/11/26 au 21/11/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP13",
          "mission": "rp13",
          "intitule": "Accès distant VPN : OpenVPN sur pfSense (UDP 1194 sur le WAN, réseau de tunnel 10.8.0.0/24), autorité de certification dédiée CA-VPN-Entreprise, certificat serveur et certificat utilisateur, double authentification certificat + mot de passe (utilisateur j.martin), poste Ubuntu nomade côté WAN, tests avant / après VPN, matrice de flux et règles de l'interface OpenVPN au moindre privilège (HTTPS serveur web, Bureau à distance et DNS du Windows Server, reste et Internet refusés), split tunneling, révocation du certificat par CRL prouvée dans les journaux.",
          "productions": "rapport RAMDE_Lionel_RP13 (captures, schéma, matrice de flux, preuve de révocation, annexe .ovpn sans clé privée), config.xml pfSense.",
          "periode": "25/11/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP14",
          "mission": "rp14",
          "intitule": "Journalisation centralisée : serveur rsyslog sur SRV-SUPERVISION (UDP/TCP 514, un fichier par machine, filtrage par gravité, rétention 180 jours avec logrotate), envoi des journaux système et Apache du serveur web Debian (imfile, TCP avec file d'attente) et de pfSense (RFC 5424), synchronisation NTP de toutes les machines (pfSense, systemd-timesyncd, w32tm, hiérarchie du domaine), règles pfSense limitées aux flux nécessaires, transfert d'événements Windows (WEF) du poste Windows 11 vers le Windows Server par GPO et abonnement, 5 échecs de connexion, blocage pfSense et erreur Apache retrouvés dans les journaux centralisés, chronologie reconstituée.",
          "productions": "rapport RAMDE_Lionel_RP14 (captures par source, schéma des flux, chronologie, annexes rsyslog et abonnement WEF), config.xml pfSense.",
          "periode": "26/11/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP15",
          "mission": "rp15",
          "intitule": "Automatisation : mesure des temps à la main (3 comptes AD, installation d'Apache) et comparaison aux temps automatisés, CSV de 30 salariés, script PowerShell idempotent qui crée les OU par service, les groupes globaux et les comptes avec journal horodaté (30 comptes en 13 s, aucun doublon à la relance, 5 nouveaux comptes ajoutés), Ansible installé sur le poste d'administration Ubuntu, inventaire, clonage d'une Debian neuve (1 Go) jointe en SSH par clé, playbook Apache + page d'accueil exécuté deux fois (changed=2 puis changed=0), modification de la page appliquée sans intervention manuelle.",
          "productions": "rapport RAMDE_Lionel_RP15 (temps comparés, captures de chaque exécution, idempotence expliquée, annexes script .ps1, CSV, inventaire et playbook .yml).",
          "periode": "26/11/26",
          "coches": [
            true,
            false,
            false,
            true,
            true,
            false
          ]
        },
        {
          "code": "RP16",
          "mission": "rp16",
          "intitule": "Serveur de fichiers : disque dédié (volume E: PARTAGES) sur Windows Server, rôles Serveur de fichiers et FSRM, matrice des droits et groupes AGDLP (groupes globaux par service, groupes de domaine local par droit), dossiers par service et Commun avec héritage coupé et droits NTFS, partage avec énumération basée sur l'accès, GPO de lecteurs réseau S: (service) et T: (Commun) filtrés par groupe, quota de 50 Mo et filtrage audio/vidéo, clichés instantanés deux fois par jour, ajout à la sauvegarde RP12 et supervision de l'espace libre dans Zabbix, tests prouvés (accès refusé, quota dépassé, fichier bloqué, fichier récupéré par Versions précédentes), nouveau salarié ajouté sans toucher aux droits.",
          "productions": "rapport RAMDE_Lionel_RP16 (tableaux, captures et preuves, annexes matrice des droits et export icacls), config.xml pfSense.",
          "periode": "26/11/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        },
        {
          "code": "RP17",
          "mission": "rp17",
          "intitule": "Gestion des mises à jour : inventaire des versions et des mises à jour en attente, politique de mise à jour par anneaux (Test / Production), WSUS sur Windows Server (base interne, Windows 11 seulement, critiques et sécurité, français, sans stockage local, synchronisation chronométrée), groupes WSUS et ciblage côté client par OU et GPO, flux TCP 8530 dans pfSense, déploiement prouvé : mise à jour approuvée pour Test refusée au poste en Production puis installée en Test, approbation étendue à Production et rapports de conformité, unattended-upgrades limité à la sécurité sur les serveurs Debian, playbook Ansible de mise à jour idempotent (changed=0 à la 2e exécution), dépannage (base WSUS, DNS, GRUB des clones).",
          "productions": "rapport RAMDE_Lionel_RP17 (tableaux, captures, rapports de conformité, sorties du playbook, annexes politique, 50unattended-upgrades et playbook .yml), config.xml pfSense.",
          "periode": "26/11/26 au 29/11/26",
          "coches": [
            true,
            true,
            false,
            false,
            true,
            false
          ]
        }
      ]
    },
    {
      "titre": "Réalisations en milieu professionnel en cours de première année",
      "lignes": []
    },
    {
      "titre": "Réalisations en milieu professionnel en cours de seconde année",
      "lignes": []
    }
  ]
}
