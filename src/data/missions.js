// Réalisations : une page par réalisation.
// RP1 à RP17 : réalisations en formation (tableau de synthèse E5).
// Missions SNCF : anonymisées (aucune IP, aucun nom de site ni de machine réels).
//
// theme    : bloc d'affichage (systemes, reseau, services, pro)
// segment  : filtre de l'épreuve (ecole, pro, perso) ; e6 : réalisation retenue pour l'E6
// slides   : blocs de la page [{ titre, texte?, points?, schema?, kpi?, timeline?, stepper? }]
// preuves  : captures issues du rapport ; rapport : PDF complet
// Les compétences des RP sont reprises automatiquement des croix du tableau de synthèse.
import { synthese } from './synthese.js'

const preuves = (id, legendes) => legendes.map((legende, i) => ({ src: `/preuves/${id}-${i + 1}.jpg`, legende }))

export const missions = [
  // ------------------------------------------------------------------ Systèmes
  {
    id: 'rp1', theme: 'systemes', segment: 'ecole', e6: false,
    code: 'RP1', titre: 'Postes clients Windows 11 & Ubuntu', contexte: 'formation', periode: '08/11/26', icon: 'desktop',
    resume: 'Deux postes clients virtuels prêts pour la maquette.',
    enClair: 'Préparation de deux ordinateurs virtuels qui jouent le rôle des postes des employés.',
    technos: ['VirtualBox', 'Windows 11', 'Ubuntu 26.04'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Des postes clients pour tester chaque service de l’infrastructure.' },
      { titre: 'Réalisation', points: ['Prérequis Windows 11 vérifiés (TPM 2.0)', 'CLI-WIN-01 et CLI-UBU-01 installés', 'SSH activé, accès par pont'] },
      { titre: 'Résultat', kpi: { valeur: '2', label: 'postes opérationnels' }, texte: 'Ping et SSH validés entre les machines.' },
    ],
    productions: ['Rapport RP1', 'Schéma', 'Captures'],
  },
  {
    id: 'rp2', theme: 'systemes', segment: 'ecole', e6: false,
    code: 'RP2', titre: 'Serveurs Windows Server 2022 & Debian', contexte: 'formation', periode: '15/09/26 → 16/09/26', icon: 'server',
    resume: 'Les deux serveurs socles de l’infrastructure.',
    enClair: 'Installation des deux serveurs qui servent de base à toute l’infrastructure.',
    technos: ['VirtualBox', 'Windows Server 2022', 'Debian'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Base d’une petite infrastructure : un serveur Windows et un serveur Linux.' },
      { titre: 'Réalisation', points: ['VM dimensionnées (CPU, RAM, disque)', 'OS installés depuis les ISO', 'Compte administrateur sécurisé'] },
      { titre: 'Résultat', kpi: { valeur: '2', label: 'serveurs en service' }, texte: 'Adresses IP vérifiées, sessions ouvertes.' },
    ],
    productions: ['Rapport RP2', 'Captures d’installation'],
  },
  {
    id: 'rp3', theme: 'systemes', segment: 'ecole', e6: false,
    code: 'RP3', titre: 'Commandes Bash & PowerShell', contexte: 'formation', periode: '29/11/26', icon: 'code',
    resume: 'Commandes équivalentes Linux / Windows et premiers scripts.',
    enClair: 'Apprendre à piloter Linux et Windows en tapant des commandes, sans souris.',
    technos: ['Bash', 'PowerShell', 'Debian'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Administrer Debian et Windows Server en ligne de commande, sans interface graphique.' },
      { titre: 'Réalisation', points: ['18 actions comparées Bash / PowerShell', 'Série guidée puis série sans aide', 'Scripts hello.sh (chmod +x) et hello.ps1 (RemoteSigned)'] },
      { titre: 'Résultat', kpi: { valeur: '18', label: 'commandes équivalentes maîtrisées' }, texte: 'IP, fichiers, ping, routage, processus et aide sur les deux systèmes.' },
    ],
    preuves: preuves('rp3', ['Commandes Bash sous Debian', 'Commandes PowerShell sous Windows Server', 'Stratégie d’exécution RemoteSigned pour lancer hello.ps1']),
    rapport: '/rapports/rp3.pdf',
    productions: ['Tableau des commandes', 'hello.sh / hello.ps1'],
  },
  {
    id: 'rp8', theme: 'systemes', segment: 'ecole', e6: false,
    code: 'RP8', titre: 'Active Directory, DNS & GPO', contexte: 'formation', periode: '13/11/26 → 15/11/26', icon: 'users',
    resume: 'Domaine entreprise.lan, comptes et stratégies de groupe.',
    enClair: 'Créer un annuaire central : un compte par personne et des règles appliquées à tous les postes.',
    technos: ['AD DS', 'DNS', 'GPO'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Utilisateurs et postes centralisés dans un domaine Active Directory.' },
      {
        titre: 'Réalisation',
        points: ['Contrôleur de domaine entreprise.lan + DNS', 'OU, utilisateurs, groupes', 'GPO : fond d’écran, panneau de configuration bloqué'],
        schema: {
          legende: 'Le contrôleur de domaine gère l’AD et le DNS ; pfSense distribue les adresses.',
          zones: [{ x: 15, y: 20, w: 610, h: 285, label: 'Domaine entreprise.lan' }],
          nodes: [
            { id: 'dc', label: 'DC Windows 2022', sub: 'AD DS + DNS', x: 150, y: 90, kind: 'server' },
            { id: 'pf', label: 'pfSense', sub: 'DHCP', x: 480, y: 90, kind: 'firewall' },
            { id: 'cli', label: 'Client Windows 11', sub: 'joint au domaine', x: 150, y: 235, kind: 'client' },
            { id: 'web', label: 'www.entreprise.lan', sub: 'HTTPS', x: 480, y: 235, kind: 'server' },
          ],
          links: [
            { from: 'cli', to: 'dc', label: 'GPO + auth' },
            { from: 'cli', to: 'pf', label: 'bail DHCP' },
            { from: 'cli', to: 'web', label: 'nom DNS' },
          ],
        },
      },
      { titre: 'Résultat', texte: 'Client Windows 11 joint au domaine, GPO appliquées et vérifiées.' },
    ],
    productions: ['Rapport RP8', 'Captures'],
  },
  {
    id: 'rp15', theme: 'systemes', segment: 'ecole', e6: false,
    code: 'RP15', titre: 'Automatisation PowerShell & Ansible', contexte: 'formation', periode: '26/11/26', icon: 'zap',
    resume: 'Comptes AD et serveurs web déployés par script, sans doublon.',
    enClair: 'Faire exécuter par des scripts les tâches répétitives : créer 30 comptes en quelques secondes.',
    technos: ['PowerShell', 'Ansible', 'CSV'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Tâches répétitives faites à la main : longues et sources d’erreurs.' },
      { titre: 'Réalisation', points: ['Script PowerShell idempotent : OU, groupes, comptes', 'CSV de 30 salariés, journal horodaté', 'Ansible : playbook Apache sur une Debian neuve'] },
      {
        titre: 'Résultat',
        kpi: { valeur: '13 s', label: 'pour créer 30 comptes AD' },
        timeline: [
          { heure: '1re exécution', label: 'Playbook : changed=2', etat: 'up' },
          { heure: '2e exécution', label: 'Playbook : changed=0 (idempotent)', etat: 'ok' },
          { heure: 'Relance', label: 'Script AD : aucun doublon, 5 comptes ajoutés', etat: 'ok' },
        ],
      },
    ],
    productions: ['Rapport RP15', 'Script .ps1 et CSV', 'Playbook .yml'],
  },
  {
    id: 'rp16', theme: 'systemes', segment: 'ecole', e6: false,
    code: 'RP16', titre: 'Serveur de fichiers', contexte: 'formation', periode: '26/11/26', icon: 'box',
    resume: 'Partages par service, droits AGDLP, quotas et versions précédentes.',
    enClair: 'Un espace de fichiers partagé où chaque service ne voit que ses propres dossiers.',
    technos: ['NTFS', 'AGDLP', 'FSRM'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Des fichiers qui circulaient par clé USB, sans contrôle d’accès.' },
      {
        titre: 'Réalisation',
        points: ['Dossiers par service + Commun, droits NTFS en AGDLP', 'Lecteurs S: et T: par GPO filtrée par groupe', 'Quota de 50 Mo, filtrage audio/vidéo, clichés instantanés'],
        schema: {
          legende: 'AGDLP : comptes → groupes globaux (service) → groupes de domaine local (droit) → permissions NTFS.',
          height: 130,
          nodes: [
            { id: 'a', label: 'Comptes', sub: 'utilisateurs', x: 80, y: 65, kind: 'users' },
            { id: 'g', label: 'GG_Service', sub: 'groupe global', x: 240, y: 65, kind: 'group' },
            { id: 'dl', label: 'DL_Droit', sub: 'domaine local', x: 400, y: 65, kind: 'group' },
            { id: 'p', label: 'Dossier E:', sub: 'droits NTFS', x: 560, y: 65, kind: 'folder' },
          ],
          links: [
            { from: 'a', to: 'g' },
            { from: 'g', to: 'dl' },
            { from: 'dl', to: 'p' },
          ],
        },
      },
      {
        titre: 'Résultat',
        timeline: [
          { heure: 'Droits', label: 'Accès refusé hors du service', etat: 'ok' },
          { heure: 'Quota', label: 'Dépassement de 50 Mo bloqué', etat: 'ok' },
          { heure: 'Filtrage', label: 'Fichier vidéo bloqué', etat: 'ok' },
          { heure: 'Versions', label: 'Fichier effacé récupéré', etat: 'ok' },
        ],
        texte: 'Nouveau salarié : accès obtenu par simple ajout au groupe, sans toucher aux droits.',
      },
    ],
    preuves: preuves('rp16', ['Schéma AGDLP', 'Lecteurs S: et T: montés par GPO', 'Tests : accès refusé, quota dépassé, fichier bloqué', 'Fichier récupéré par Versions précédentes']),
    rapport: '/rapports/rp16.pdf',
    productions: ['Matrice des droits', 'Export icacls'],
  },

  // --------------------------------------------------------- Réseau & sécurité
  {
    id: 'rp4', theme: 'reseau', segment: 'ecole', e6: false,
    code: 'RP4', titre: 'IP, DHCP & pare-feu pfSense', contexte: 'formation', periode: '27/09/26 → 04/10/26', icon: 'firewall',
    resume: 'Plan d’adressage, DHCP et premières règles de pare-feu.',
    enClair: 'Donner automatiquement une adresse à chaque machine et filtrer ce qui entre et sort du réseau.',
    technos: ['pfSense', 'DHCP', 'IPv4'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Réseau de la maquette et contrôle des flux avec pfSense.' },
      {
        titre: 'Réalisation',
        points: ['Plan d’adressage 192.168.0.0/24', 'DHCP sur le LAN, IP fixes pour les serveurs', 'Règle de blocage du ping'],
        schema: {
          legende: 'Réseau LAN 192.168.0.0/24 derrière pfSense, DHCP pour les clients.',
          zones: [{ x: 200, y: 20, w: 425, h: 285, label: 'LAN 192.168.0.0/24' }],
          nodes: [
            { id: 'wan', label: 'Internet', x: 85, y: 160, kind: 'cloud' },
            { id: 'pf', label: 'pfSense', sub: 'DHCP + règles', x: 290, y: 160, kind: 'firewall' },
            { id: 'win', label: 'Windows Server', sub: 'IP fixe', x: 520, y: 70, kind: 'server' },
            { id: 'deb', label: 'Debian', sub: 'IP fixe', x: 520, y: 160, kind: 'server' },
            { id: 'cli', label: 'Client', sub: 'IP via DHCP', x: 520, y: 250, kind: 'client' },
          ],
          links: [
            { from: 'wan', to: 'pf', label: 'WAN' },
            { from: 'pf', to: 'win' },
            { from: 'pf', to: 'deb' },
            { from: 'pf', to: 'cli', label: 'ping bloqué', style: 'blocked' },
          ],
        },
      },
      { titre: 'Résultat', texte: 'Pannes de ping diagnostiquées et corrigées : le réseau répond comme prévu.' },
    ],
    preuves: preuves('rp4', ['Schéma de la maquette', 'Serveur DHCP pfSense activé sur le LAN', 'Baux DHCP attribués aux machines', 'Règles du pare-feu sur le LAN']),
    rapport: '/rapports/rp4.pdf',
    productions: ['Plan d’adressage', 'Captures des tests'],
  },
  {
    id: 'rp5', theme: 'reseau', segment: 'ecole', e6: false,
    code: 'RP5', titre: 'Segmentation & filtrage', contexte: 'formation', periode: '12/10/26', icon: 'shield',
    resume: 'Zone SERVEURS isolée, flux au moindre privilège.',
    enClair: 'Ranger les serveurs dans une zone protégée, accessible seulement pour ce qui est utile.',
    technos: ['pfSense', 'Matrice de flux', 'DNS'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Séparation des serveurs et des postes pour réduire la surface d’attaque.' },
      {
        titre: 'Réalisation',
        points: ['Zone SERVEURS 192.168.10.0/24', 'Matrice de flux et règles par interface', 'Journalisation des flux bloqués'],
        schema: {
          legende: 'Seuls les flux de la matrice sont autorisés entre le LAN et la zone SERVEURS.',
          zones: [
            { x: 15, y: 40, w: 190, h: 240, label: 'LAN 192.168.0.0/24', color: '#12A594' },
            { x: 435, y: 40, w: 190, h: 240, label: 'SERVEURS 192.168.10.0/24', color: '#1E5EFF' },
          ],
          nodes: [
            { id: 'cli', label: 'Poste client', x: 110, y: 160, kind: 'client' },
            { id: 'pf', label: 'pfSense', sub: 'matrice de flux', x: 320, y: 160, kind: 'firewall' },
            { id: 'web', label: 'Serveur web', sub: 'Debian', x: 530, y: 110, kind: 'server' },
            { id: 'db', label: 'Base de données', x: 530, y: 220, kind: 'server' },
          ],
          links: [
            { from: 'cli', to: 'pf' },
            { from: 'pf', to: 'web', label: 'HTTPS autorisé' },
            { from: 'pf', to: 'db', label: 'refusé', style: 'blocked' },
          ],
        },
      },
      { titre: 'Résultat', texte: 'Panne d’apt update résolue en autorisant uniquement le flux DNS nécessaire.' },
    ],
    productions: ['Rapport RP5', 'Schéma', 'Config pfSense'],
  },
  {
    id: 'rp7', theme: 'reseau', segment: 'ecole', e6: false,
    code: 'RP7', titre: 'Publier un service (NAT)', contexte: 'formation', periode: '13/11/26', icon: 'share',
    resume: 'Site publié côté WAN, sans exposer SSH ni la base.',
    enClair: 'Rendre le site visible depuis l’extérieur sans ouvrir le reste du réseau.',
    technos: ['pfSense', 'NAT', 'TCP 443'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Site accessible depuis l’extérieur, en n’ouvrant que le nécessaire.' },
      {
        titre: 'Réalisation',
        points: ['Redirection WAN → serveur web sur le port 443', 'Règle de pare-feu associée', 'Journalisation des visiteurs'],
        schema: {
          legende: 'Seul le port 443 est redirigé vers le serveur web : SSH et la base restent fermés.',
          zones: [{ x: 420, y: 30, w: 205, h: 260, label: 'LAN' }],
          nodes: [
            { id: 'ext', label: 'Poste côté salle', sub: 'WAN', x: 90, y: 160, kind: 'cloud' },
            { id: 'pf', label: 'pfSense', sub: 'NAT 443', x: 300, y: 160, kind: 'firewall' },
            { id: 'web', label: 'Debian', sub: '192.168.0.10:443', x: 520, y: 110, kind: 'server' },
            { id: 'db', label: 'SSH / MariaDB', x: 520, y: 230, kind: 'server' },
          ],
          links: [
            { from: 'ext', to: 'pf', label: 'HTTPS' },
            { from: 'pf', to: 'web', label: 'redirection' },
            { from: 'pf', to: 'db', label: 'fermé', style: 'blocked' },
          ],
        },
      },
      { titre: 'Résultat', texte: 'Site joignable depuis la salle ; SSH et MariaDB restent fermés.' },
    ],
    productions: ['Rapport RP7', 'Config pfSense'],
  },
  {
    id: 'rp9', theme: 'reseau', segment: 'ecole', e6: false,
    code: 'RP9', titre: 'Pare-feu redondant (CARP)', contexte: 'formation', periode: '15/11/26 → 16/11/26', icon: 'cluster',
    resume: 'Deux pfSense en haute disponibilité.',
    enClair: 'Doubler le pare-feu : si l’un tombe, l’autre prend le relais sans coupure.',
    technos: ['pfSense', 'CARP', 'pfsync'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Un seul pare-feu = un point unique de panne.' },
      {
        titre: 'Réalisation',
        points: ['pf1 MASTER / pf2 BACKUP', 'IP virtuelle 192.168.0.1', 'Synchronisation pfsync + XMLRPC'],
        schema: {
          legende: 'pf1 et pf2 partagent l’IP virtuelle 192.168.0.1 : si pf1 tombe, pf2 prend le relais.',
          nodes: [
            { id: 'wan', label: 'WAN', x: 320, y: 40, kind: 'cloud' },
            { id: 'pf1', label: 'pf1', sub: 'MASTER', x: 160, y: 140, kind: 'firewall' },
            { id: 'pf2', label: 'pf2', sub: 'BACKUP', x: 480, y: 140, kind: 'firewall' },
            { id: 'vip', label: '192.168.0.1', sub: 'passerelle', x: 320, y: 220, kind: 'vip' },
            { id: 'lan', label: 'Clients LAN', x: 320, y: 290, kind: 'client' },
          ],
          links: [
            { from: 'wan', to: 'pf1' },
            { from: 'wan', to: 'pf2' },
            { from: 'pf1', to: 'pf2', label: 'SYNC : pfsync + XMLRPC', style: 'sync' },
            { from: 'pf1', to: 'vip', label: 'CARP' },
            { from: 'pf2', to: 'vip', label: 'CARP' },
            { from: 'vip', to: 'lan' },
          ],
        },
      },
      { titre: 'Résultat', kpi: { valeur: '0', label: 'coupure pour les clients' }, texte: 'pf1 arrêté brutalement : pf2 prend le relais.' },
    ],
    productions: ['Rapport RP9', 'Schéma du cluster', 'Config pf1 et pf2'],
  },
  {
    id: 'rp13', theme: 'reseau', segment: 'ecole', e6: false,
    code: 'RP13', titre: 'Accès distant VPN', contexte: 'formation', periode: '25/11/26', icon: 'shield',
    resume: 'OpenVPN sur pfSense, double authentification et moindre privilège.',
    enClair: 'Permettre à un salarié en déplacement d’accéder de façon sécurisée aux ressources de l’entreprise.',
    technos: ['OpenVPN', 'pfSense', 'PKI'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Accès sécurisé aux ressources internes pour un poste nomade.' },
      {
        titre: 'Réalisation',
        points: ['OpenVPN UDP 1194, tunnel 10.8.0.0/24', 'CA dédiée : certificat + mot de passe', 'Règles OpenVPN au moindre privilège, split tunneling'],
        schema: {
          legende: 'Seuls HTTPS du serveur web, le Bureau à distance et le DNS du Windows Server sont autorisés dans le tunnel.',
          zones: [{ x: 400, y: 20, w: 225, h: 285, label: 'LAN 192.168.0.0/24' }],
          nodes: [
            { id: 'nom', label: 'Poste nomade', sub: 'Ubuntu · 10.8.0.x', x: 80, y: 160, kind: 'client' },
            { id: 'pf', label: 'pfSense', sub: 'OpenVPN 1194', x: 280, y: 160, kind: 'firewall' },
            { id: 'web', label: 'SRV-WEB', sub: 'HTTPS', x: 515, y: 70, kind: 'server' },
            { id: 'ad', label: 'SRV-AD01', sub: 'RDP · DNS', x: 515, y: 160, kind: 'server' },
            { id: 'rest', label: 'Autres services', x: 515, y: 255, kind: 'server' },
          ],
          links: [
            { from: 'nom', to: 'pf', label: 'tunnel chiffré', style: 'sync' },
            { from: 'pf', to: 'web' },
            { from: 'pf', to: 'ad' },
            { from: 'pf', to: 'rest', label: 'refusé', style: 'blocked' },
          ],
        },
      },
      { titre: 'Résultat', texte: 'Accès validé avant / après VPN ; certificat révoqué par CRL, refus visible dans les journaux.' },
    ],
    productions: ['Rapport RP13', 'Matrice de flux', 'config.xml pfSense'],
  },

  // -------------------------------------------------- Services & exploitation
  {
    id: 'rp6', theme: 'services', segment: 'ecole', e6: false,
    code: 'RP6', titre: 'Serveur web, base & HTTPS', contexte: 'formation', periode: '12/11/26 → 13/11/26', icon: 'globe',
    resume: 'Pile LAMP sécurisée par une autorité de certification interne.',
    enClair: 'Mettre en ligne un site interne relié à une base de données, accessible en connexion sécurisée.',
    technos: ['Apache2', 'MariaDB', 'PHP', 'HTTPS'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Mise à disposition sécurisée d’une application web interne.' },
      { titre: 'Réalisation', points: ['Debian + Apache2 + MariaDB + PHP', 'CA interne et certificat dans pfSense', 'Redirection HTTP → HTTPS'] },
      { titre: 'Résultat', kpi: { valeur: '443', label: 'HTTPS uniquement' }, texte: 'La page liste.php affiche les données de la base.' },
    ],
    productions: ['Rapport RP6', 'Config Apache et MariaDB'],
  },
  {
    id: 'rp10', theme: 'services', segment: 'ecole', e6: false,
    code: 'RP10', titre: 'Supervision avec Zabbix', contexte: 'formation', periode: '19/11/26', icon: 'monitor',
    resume: 'Voir une panne avant les utilisateurs.',
    enClair: 'Un outil qui surveille les serveurs en continu et prévient l’administrateur dès qu’une panne survient.',
    technos: ['Zabbix 7.0', 'SNMP', 'Debian 13'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Sans supervision, une panne n’est découverte que lorsqu’un utilisateur se plaint.' },
      {
        titre: 'Réalisation',
        points: ['SRV-SUPERVISION cloné depuis une VM modèle', 'Agents Zabbix sur SRV-WEB et WIN-SRV', 'pfSense supervisé en SNMP'],
        schema: {
          legende: 'Agents sur TCP 10050, pfSense interrogé en SNMP (UDP 161).',
          zones: [{ x: 15, y: 20, w: 610, h: 285, label: 'LAN 192.168.0.0/24' }],
          nodes: [
            { id: 'sup', label: 'SRV-SUPERVISION', sub: 'Zabbix .30', x: 320, y: 80, kind: 'server' },
            { id: 'web', label: 'SRV-WEB', sub: 'agent .10', x: 110, y: 240, kind: 'server' },
            { id: 'win', label: 'WIN-SRV', sub: 'agent .20', x: 320, y: 240, kind: 'server' },
            { id: 'pf', label: 'pfSense', sub: 'SNMP .2', x: 530, y: 240, kind: 'firewall' },
          ],
          links: [
            { from: 'sup', to: 'web', label: 'TCP 10050' },
            { from: 'sup', to: 'win', label: 'TCP 10050' },
            { from: 'sup', to: 'pf', label: 'UDP 161' },
          ],
        },
      },
      {
        titre: 'Résultat',
        kpi: { valeur: '11 s', label: 'pour détecter l’arrêt du site' },
        timeline: [
          { heure: '23:30:20', label: 'Arrêt d’Apache', etat: 'down' },
          { heure: '23:30:31', label: 'Alerte « Site web injoignable »', etat: 'alert' },
          { heure: '23:31:25', label: 'Redémarrage d’Apache', etat: 'up' },
          { heure: '23:31:33', label: 'Problème résolu', etat: 'ok' },
        ],
        texte: 'pf1 éteint : le CARP masque la panne aux utilisateurs, Zabbix la signale à l’admin.',
      },
    ],
    preuves: preuves('rp10', ['Schéma des flux de supervision', 'Tableau de bord Zabbix', 'Alerte puis résolution relevées à la seconde', 'pf1 éteint : passerelle toujours OK, pf1 signalé KO']),
    rapport: '/rapports/rp10.pdf',
    productions: ['config.xml pfSense', 'Export Zabbix (.yaml)'],
  },
  {
    id: 'rp11', theme: 'services', segment: 'ecole', e6: false,
    code: 'RP11', titre: 'Gestion de parc avec GLPI', contexte: 'formation', periode: '20/11/26', icon: 'ticket',
    resume: 'Inventaire automatique et suivi des demandes en tickets.',
    enClair: 'Savoir automatiquement ce que contient le parc et suivre chaque demande des utilisateurs.',
    technos: ['GLPI 11', 'Agent GLPI', 'MariaDB'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Aucun inventaire fiable du parc, aucun suivi des demandes.' },
      {
        titre: 'Réalisation',
        points: ['SRV-GLPI (GLPI 11.0.12) sécurisé', 'Agent GLPI sur tous les postes et serveurs', 'Comptes demandeur (Self-Service) et technicien'],
        kpi: { valeur: '6', label: 'machines inventoriées automatiquement' },
      },
      {
        titre: 'Résultat',
        stepper: ['Nouveau', 'En cours', 'Résolu', 'Clos'],
        texte: '3 tickets créés par la demandeuse, liés à une machine et clôturés par le technicien.',
      },
    ],
    preuves: preuves('rp11', ['Schéma : SRV-GLPI et machines inventoriées', 'Tableau de bord GLPI', 'Suivi complet du ticket « Mot de passe oublié »', 'Fiche de CLI-WIN-01 remontée par l’agent']),
    rapport: '/rapports/rp11.pdf',
    productions: ['inventaire_glpi.csv', 'config.xml pfSense'],
  },
  {
    id: 'rp12', theme: 'services', segment: 'ecole', e6: false,
    code: 'RP12', titre: 'Sauvegarde & restauration', contexte: 'formation', periode: '20/11/26 → 21/11/26', icon: 'box',
    resume: 'Sauvegarder, casser, restaurer : règle 3-2-1 prouvée au chrono.',
    enClair: 'Sauvegarder les données, simuler des pannes et prouver qu’on peut tout restaurer.',
    technos: ['rsync', 'wbadmin', 'cron'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Une sauvegarde qui n’a jamais été restaurée n’est pas une sauvegarde.' },
      {
        titre: 'Réalisation',
        points: ['SRV-SAUVEGARDE avec un disque dédié de 40 Go', 'Script nocturne : rsync + mysqldump + config pfSense', 'État du système AD (wbadmin) et copie hors site'],
        schema: {
          legende: 'Règle 3-2-1 : production + disque dédié + copie hors site. Le serveur de sauvegarde va chercher les données (pull).',
          nodes: [
            { id: 'bk', label: 'SRV-SAUVEGARDE', sub: '.50 · disque 40 Go', x: 320, y: 160, kind: 'server' },
            { id: 'web', label: 'SRV-WEB', sub: 'site + base', x: 100, y: 60, kind: 'server' },
            { id: 'glpi', label: 'SRV-GLPI', sub: 'base + fichiers', x: 100, y: 260, kind: 'server' },
            { id: 'pf', label: 'pfSense', sub: 'config.xml', x: 540, y: 60, kind: 'firewall' },
            { id: 'ad', label: 'SRV-AD01', sub: 'état du système', x: 540, y: 260, kind: 'server' },
            { id: 'off', label: 'Hors site', sub: 'copie sans --delete', x: 320, y: 290, kind: 'cloud' },
          ],
          links: [
            { from: 'bk', to: 'web', label: 'rsync SSH' },
            { from: 'bk', to: 'glpi', label: 'mysqldump' },
            { from: 'bk', to: 'pf', label: 'HTTPS' },
            { from: 'ad', to: 'bk', label: 'SMB' },
            { from: 'bk', to: 'off', style: 'sync' },
          ],
        },
      },
      {
        titre: 'Résultat',
        kpi: { valeur: '3 / 3', label: 'restaurations réussies dans le RTO' },
        timeline: [
          { heure: '0,39 s', label: 'Base du site supprimée puis réimportée', etat: 'ok' },
          { heure: '0,07 s', label: 'Utilisateur AD restauré (corbeille AD)', etat: 'ok' },
          { heure: '10 min 55 s', label: 'pfSense réinitialisé puis restauré', etat: 'ok' },
        ],
      },
    ],
    preuves: preuves('rp12', ['Schéma de la règle 3-2-1', 'SRV-SAUVEGARDE et son disque dédié', 'pf1 restauré après une remise à zéro']),
    rapport: '/rapports/rp12.pdf',
    productions: ['Plan de sauvegarde', 'Scripts', 'config.xml pf1'],
  },
  {
    id: 'rp14', theme: 'services', segment: 'ecole', e6: false,
    code: 'RP14', titre: 'Journalisation centralisée', contexte: 'formation', periode: '26/11/26', icon: 'book',
    resume: 'Tous les journaux au même endroit, à la même heure.',
    enClair: 'Rassembler les journaux de toutes les machines au même endroit pour comprendre un incident.',
    technos: ['rsyslog', 'NTP', 'WEF'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Des journaux dispersés sur chaque machine, aux horloges différentes.' },
      { titre: 'Réalisation', points: ['rsyslog sur SRV-SUPERVISION (514), un fichier par machine', 'Journaux Debian, Apache et pfSense ; NTP partout', 'Événements Windows transférés par GPO (WEF)'] },
      {
        titre: 'Résultat',
        kpi: { valeur: '180 j', label: 'de rétention (logrotate)' },
        timeline: [
          { heure: 'Windows', label: '5 échecs de connexion retrouvés', etat: 'alert' },
          { heure: 'pfSense', label: 'Blocage de flux retrouvé', etat: 'down' },
          { heure: 'Apache', label: 'Erreur du site retrouvée', etat: 'alert' },
          { heure: 'Bilan', label: 'Chronologie reconstituée', etat: 'ok' },
        ],
      },
    ],
    productions: ['Rapport RP14', 'Annexes rsyslog et WEF', 'config.xml pfSense'],
  },
  {
    id: 'rp17', theme: 'services', segment: 'ecole', e6: false,
    code: 'RP17', titre: 'Gestion des mises à jour', contexte: 'formation', periode: '26/11/26 → 29/11/26', icon: 'download',
    resume: 'WSUS par anneaux, correctifs Debian automatiques et Ansible.',
    enClair: 'Tester les mises à jour sur quelques postes avant de les installer sur tout le parc.',
    technos: ['WSUS', 'unattended-upgrades', 'Ansible'], competences: [],
    slides: [
      { titre: 'Contexte', texte: 'Chaque machine se mettait à jour quand elle voulait, ou jamais.' },
      { titre: 'Réalisation', points: ['WSUS : groupes Test / Production ciblés par GPO', 'Flux TCP 8530 dans pfSense', 'Debian : unattended-upgrades (sécurité) + playbook Ansible'] },
      {
        titre: 'Résultat',
        stepper: ['Approbation Test', 'Validation', 'Production', 'Conformité'],
        texte: 'Mise à jour refusée au poste en Production tant qu’elle n’est approuvée que pour Test, puis déployée partout.',
      },
    ],
    preuves: preuves('rp17', ['Schéma WSUS et anneaux Test / Production', 'Poste de l’anneau Test ciblé par WSUS', 'Playbook Ansible exécuté sur les serveurs Debian']),
    rapport: '/rapports/rp17.pdf',
    productions: ['Rapports de conformité', 'Playbook .yml'],
  },
  {
    id: 'portfolio', theme: 'services', segment: 'perso', e6: false,
    code: 'PORTFOLIO', titre: 'Portfolio en ligne', contexte: 'formation', periode: '11/26', icon: 'code',
    resume: 'Ce site : React, Firebase, installable sur mobile.',
    enClair: 'Ce site, conçu pour présenter les réalisations au jury.',
    technos: ['React', 'Firebase', 'PWA'], competences: ['presence', 'projet', 'service', 'devpro'],
    slides: [
      { titre: 'Contexte', texte: 'Présentation des réalisations au jury et identité professionnelle en ligne.' },
      { titre: 'Réalisation', points: ['Site React responsive, navigation en 2 clics', 'Contenu dans Firestore, hébergement Firebase', 'Versions suivies sur GitHub'] },
      { titre: 'Résultat', texte: 'Un portfolio en ligne, installable sur téléphone et facile à mettre à jour.' },
    ],
    productions: ['Site en ligne', 'Dépôt GitHub'],
  },

  // -------------------------------------------------------- Entreprise & stages
  {
    id: 'sncf-master', theme: 'pro', segment: 'pro', e6: false,
    code: 'SNCF-1', titre: 'Masterisation de postes', contexte: 'alternance', periode: 'Depuis 09/26', icon: 'download',
    resume: 'Descente d’images et livraison de postes prêts à l’emploi.',
    enClair: 'Préparer des ordinateurs neufs ou réinstallés pour qu’ils soient prêts à l’emploi.',
    technos: ['Masterisation', 'Windows', 'AD'], competences: ['patrimoine', 'service'],
    slides: [
      { titre: 'Contexte', texte: 'Chaque poste doit être livré conforme et prêt à l’emploi.' },
      { titre: 'Réalisation', points: ['Préparation du poste', 'Descente de l’image', 'Intégration au domaine et contrôles'] },
      { titre: 'Résultat', texte: 'Des postes homogènes, déployés vite, avec moins d’incidents au démarrage.' },
    ],
    productions: [],
  },
  {
    id: 'sncf-switch', theme: 'pro', segment: 'pro', e6: false,
    code: 'SNCF-2', titre: 'Switch & intervention en baie', contexte: 'alternance', periode: 'Depuis 09/26', icon: 'switch',
    resume: 'Configuration d’un switch et intervention sur site.',
    enClair: 'Configurer l’équipement qui relie les appareils d’un site au réseau.',
    technos: ['Switch', 'VLAN', 'Brassage'], competences: ['patrimoine', 'incidents', 'service'],
    slides: [
      { titre: 'Contexte', texte: 'Chaque baie dessert postes, téléphonie, sonorisation et vidéosurveillance.' },
      {
        titre: 'Réalisation',
        points: ['Configuration des ports et des VLAN', 'Brassage et étiquetage', 'Lecture de l’architecture de la baie'],
        schema: {
          legende: 'Schéma volontairement générique (aucune information réelle).',
          nodes: [
            { id: 'core', label: 'Cœur de réseau', x: 320, y: 45, kind: 'switch' },
            { id: 'a', label: 'Switch d’extrémité', sub: 'trunk VLAN', x: 170, y: 150, kind: 'switch' },
            { id: 'b', label: 'Switch d’extrémité', sub: 'trunk VLAN', x: 470, y: 150, kind: 'switch' },
            { id: 'pc', label: 'Postes', sub: 'VLAN postes', x: 80, y: 270, kind: 'client' },
            { id: 'tel', label: 'Téléphonie IP', sub: 'VLAN voix', x: 250, y: 270, kind: 'client' },
            { id: 'cam', label: 'Vidéosurveillance', sub: 'VLAN vidéo', x: 410, y: 270, kind: 'client' },
            { id: 'son', label: 'Sonorisation', sub: 'VLAN sono', x: 570, y: 270, kind: 'client' },
          ],
          links: [
            { from: 'core', to: 'a' },
            { from: 'core', to: 'b' },
            { from: 'a', to: 'pc' },
            { from: 'a', to: 'tel' },
            { from: 'b', to: 'cam' },
            { from: 'b', to: 'son' },
          ],
        },
      },
      { titre: 'Résultat', texte: 'Comprendre la baie physique rend le dépannage réseau bien plus rapide.' },
    ],
    productions: [],
  },
  {
    id: 'sncf-supervision', theme: 'pro', segment: 'pro', e6: false,
    code: 'SNCF-3', titre: 'Supervision du parc', contexte: 'alternance', periode: 'Depuis 09/26', icon: 'monitor',
    resume: 'Repérer les machines en défaut et prioriser les interventions.',
    enClair: 'Repérer à distance les machines en panne et décider où intervenir en premier.',
    technos: ['Supervision', 'Alertes'], competences: ['patrimoine', 'incidents'],
    slides: [
      { titre: 'Contexte', texte: 'Un parc réparti sur plusieurs sites : il faut savoir où intervenir d’abord.' },
      { titre: 'Réalisation', points: ['Lecture des alertes', 'Priorisation selon l’impact', 'Intervention ou escalade'] },
      { titre: 'Résultat', texte: 'Des interventions ciblées et un meilleur suivi du parc.' },
    ],
    productions: [],
  },
  {
    id: 'sncf-ad-glpi', theme: 'pro', segment: 'pro', e6: false,
    code: 'SNCF-4', titre: 'Comptes & tickets', contexte: 'alternance', periode: 'Depuis 09/26', icon: 'users',
    resume: 'Gestion des comptes AD et suivi des demandes.',
    enClair: 'Créer les comptes des utilisateurs et suivre leurs demandes jusqu’à la résolution.',
    technos: ['Active Directory', 'Ticketing'], competences: ['patrimoine', 'incidents', 'service'],
    slides: [
      { titre: 'Contexte', texte: 'Les demandes des utilisateurs doivent être suivies de bout en bout.' },
      { titre: 'Réalisation', points: ['Prise en charge du ticket', 'Création et droits des comptes', 'Mise à jour de l’inventaire'] },
      { titre: 'Résultat', texte: 'Des demandes tracées, clôturées, et un parc à jour.' },
    ],
    productions: [],
  },
  {
    id: 'tai', theme: 'pro', segment: 'pro', e6: false,
    code: 'TAI', titre: 'Titre pro TAI · stage DSI-IB, Hôpital NOVO', contexte: 'stage', periode: '14/04/25 → 14/05/25', icon: 'building',
    resume: 'Support, déploiement de postes et infrastructure en milieu hospitalier.',
    enClair: 'Dépannage des soignants, installation de postes et d’imprimantes dans un hôpital.',
    technos: ['GLPI', 'SCCM', 'Active Directory'], competences: ['patrimoine', 'incidents', 'service'],
    slides: [
      { titre: 'Contexte', texte: 'Stage du titre professionnel Technicien d’assistance en informatique (RNCP niv. 5), à la DSI de l’Hôpital NOVO (Pontoise), où la continuité du service est vitale.' },
      { titre: 'Assister et dépanner', points: ['Tickets GLPI priorisés : bloquant, important, mineur', 'Support sur site et à distance, multi-sites', 'Solution temporaire en attendant la réparation'] },
      { titre: 'Mettre en service', points: ['Déploiement de postes par SCCM (BIOS, PXE, image)', 'Antivirus Cortex XDR, intégration au domaine', 'Maintenance : dépoussiérage, HDD remplacé par SSD'] },
      { titre: 'Infrastructure', points: ['Imprimantes réseau : DHCP, interface web, partage AD', 'Comptes et unités d’organisation Active Directory', 'Déménagement urgent du SAMU : recâblage et tests'] },
    ],
    productions: ['Dossier professionnel TAI'],
  },
  {
    id: 'stage-cij', theme: 'pro', segment: 'pro', e6: false,
    code: 'STAGE', titre: 'Centre Info Jeunes Val-d’Oise', contexte: 'stage', periode: '12/24 → 06/25', icon: 'desktop',
    resume: 'Gestion du parc et accompagnement des usagers.',
    enClair: 'Aide aux usagers et entretien du parc informatique d’un centre d’information jeunesse.',
    technos: ['Parc informatique', 'Android'], competences: ['patrimoine', 'incidents'],
    slides: [
      { titre: 'Contexte', texte: 'Stage de technicien d’assistance à Cergy, au contact du public.' },
      { titre: 'Réalisation', points: ['Suivi des besoins des usagers', 'Gestion et maintenance du parc', 'Prise en main de tablettes Android'] },
      { titre: 'Résultat', texte: 'Sens du contact et adaptabilité.' },
    ],
    productions: [],
  },
  {
    id: 'snetor', theme: 'pro', segment: 'pro', e6: false,
    code: 'STAGE', titre: 'Brassage & masterisation chez Snetor', contexte: 'stage', periode: '', icon: 'cable',
    resume: 'Immersion en open space avec les administrateurs réseau.',
    enClair: 'Découverte du câblage réseau et de la préparation des postes dans une équipe informatique.',
    technos: ['Brassage', 'Switch', 'Masterisation'], competences: ['patrimoine', 'service', 'devpro'],
    slides: [
      { titre: 'Contexte', texte: 'Première immersion dans une équipe informatique, à Courbevoie.' },
      { titre: 'Réalisation', points: ['Brassage de switchs', 'Masterisation de postes', 'Observation des administrateurs réseau'] },
      { titre: 'Résultat', texte: 'Découverte concrète du métier d’administrateur réseau.' },
    ],
    productions: [],
  },
]

// Les compétences des RP suivent les croix du tableau de synthèse officiel
const ordre = ['patrimoine', 'incidents', 'presence', 'projet', 'service', 'devpro']
for (const ligne of synthese.sections.flatMap((x) => x.lignes)) {
  const m = missions.find((x) => x.id === ligne.mission)
  if (m) m.competences = ordre.filter((_, i) => ligne.coches[i])
}

export const themes = [
  { id: 'systemes', titre: 'Systèmes', icon: 'server' },
  { id: 'reseau', titre: 'Réseau & sécurité', icon: 'firewall' },
  { id: 'services', titre: 'Services & exploitation', icon: 'monitor' },
  { id: 'pro', titre: 'Entreprise & stages', icon: 'train' },
]
