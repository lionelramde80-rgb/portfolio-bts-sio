# Préparation de l’oral E5 : Bloc 1 SISR

## 1. Trame de la présentation (10 minutes, chronométrées)

| Durée | Contenu | Page du site |
| --- | --- | --- |
| 1 min | Présentation personnelle | **Accueil** |
| 4 min | Alternance : contexte SNCF, poste occupé, 1 mission | **Accueil** (Entreprises), puis une mission SNCF |
| 2 min | Stage : contexte de l’Hôpital NOVO, 1 mission | Réalisation **TAI** |
| 1 min 30 | École + E6 : contexte, 1 mission, mention de l’E6 sans technique | Une page RP, puis le filtre **E6** |
| 1 min 30 | La suite : écoles visées, métiers, démarches engagées | **Développement professionnel** |

- Bouton **Présenter** : → fait défiler les pages, Échap pour quitter.
- Vulgariser : chaque réalisation commence par une phrase « En clair ».
- Montrer les **preuves** (captures cliquables) et le **rapport PDF**.

## 2. Questions probables du jury

**RP3 – Bash / PowerShell** : pourquoi les deux systèmes n’emploient-ils pas les mêmes mots ? Chemin absolu ou relatif ? Pourquoi Windows bloque-t-il les scripts (stratégie d’exécution, RemoteSigned) ?

**RP4 – IP, DHCP, pare-feu** : bail ou réservation DHCP ? Ordre de lecture des règles pfSense (de haut en bas, la première qui correspond) ? Méthode de diagnostic d’un ping échoué ?

**RP5 – Segmentation** : principe du moindre privilège ; pourquoi `apt update` échouait (flux DNS non autorisé) ?

**RP6 – LAMP et HTTPS** : rôle d’une autorité de certification interne ; redirection HTTP → HTTPS ; sécuriser MariaDB.

**RP7 – NAT** : NAT sortant ou redirection de port ? Comment prouver que SSH et la base restent fermés ?

**RP8 – AD, DNS, GPO** : OU ou groupe ? Pourquoi le client utilise le DC comme DNS ? Vérifier une GPO (`gpupdate /force`, `gpresult /r`).

**RP9 – CARP** : fonctionnement de l’IP virtuelle ; pfsync (états) et XMLRPC (configuration).

**RP10 – Zabbix** : agent (TCP 10050) ou SNMP (UDP 161) ? Pourquoi 11 s de détection (intervalle de 30 s) ? Le CARP cache la panne, la supervision la révèle.

**RP11 – GLPI** : incident ou problème (ITIL) ? Pourquoi un ticket plutôt qu’un mail ? Profils et moindre privilège.

**RP12 – Sauvegarde** : règle 3-2-1 ; RPO / RTO choisis ; un instantané n’est pas une sauvegarde ; résister à un rançongiciel (pull, copie hors site sans --delete).

**RP13 – VPN** : double authentification ; split tunneling ; révoquer un salarié qui part (CRL).

**RP14 – Journalisation** : pourquoi NTP partout ? syslog en TCP avec file d’attente ; rôle du WEF.

**RP15 – Automatisation** : script idempotent (`changed=0` à la relance) ; temps gagné.

**RP16 – Serveur de fichiers** : AGDLP ; droits de partage et NTFS (le plus restrictif l’emporte) ; séparer DC et serveur de fichiers.

**RP17 – Mises à jour** : déploiement par anneaux ; alternatives à WSUS (Windows Update for Business, Intune / Autopatch, Azure Update Manager).

**SNCF** : déroulé d’une masterisation ; priorisation d’une alerte de supervision ; trunk et VLAN voix / vidéo. Expliquer pourquoi les schémas sont génériques (confidentialité).

**Veille** : pourquoi ce sujet, quelle méthode, quel article récent (source et date), quel lien avec le travail en entreprise.

## 3. Check-list avant le dépôt

- [ ] Site en ligne, testé depuis un autre réseau et sur mobile
- [ ] Les 2 réalisations E6 marquées (`e6: true`)
- [ ] Écoles ciblées et démarches renseignées (`apresBts.js`)
- [ ] Exemple de veille remplacé par un article réellement lu, daté
- [ ] Captures et rapports ajoutés pour les RP qui n’en ont pas encore
- [ ] URL du portfolio ajoutée dans le tableau de synthèse
- [ ] Attestations de stage signées
- [ ] Présentation chronométrée et vulgarisée
