// Veille technologique : un exemple daté + 4 axes suivis
export const veille = {
  sujet: 'Sécuriser et moderniser une infrastructure',
  // Exemple concret et daté (obligatoire à l'oral) — remplaçable par un article lu
  exemple: {
    date: '22/11/2023',
    titre: 'Broadcom finalise le rachat de VMware',
    source: 'Communiqué de Broadcom, repris par la presse IT',
    resume: 'Fin des licences perpétuelles et passage à l’abonnement : beaucoup d’entreprises étudient des alternatives comme Proxmox VE ou Hyper-V.',
    lien: 'Lien avec la formation : maquettes sous VirtualBox et homelab sous Proxmox VE.',
    axe: 'virtu',
  },
  methode: [
    { outil: 'Feedly', usage: 'Flux RSS des sites spécialisés', icon: 'rss' },
    { outil: 'Google Alerts', usage: 'Alertes sur mots-clés', icon: 'bell' },
    { outil: 'CERT-FR / ANSSI', usage: 'Avis de sécurité officiels', icon: 'shield' },
    { outil: 'LinkedIn', usage: 'Retours de professionnels', icon: 'linkedin' },
  ],
  sources: ['CERT-FR', 'ANSSI', 'Cybermalveillance.gouv.fr', 'IT-Connect', 'Le Monde Informatique'],
  axes: [
    { id: 'cyber', titre: 'Cybersécurité', icon: 'shield', resume: 'Les rançongiciels restent la menace n°1 ; la directive NIS2 renforce les obligations.', points: ['Sauvegardes hors ligne (RP12)', 'Segmentation du réseau (RP5)', 'NIS2 : plus d’entités concernées'] },
    { id: 'ia', titre: 'IA & administration', icon: 'robot', resume: 'L’IA aide à analyser les journaux… et rend l’hameçonnage plus crédible.', points: ['Assistants IA dans les outils de sécurité', 'Détection d’anomalies', 'Sensibiliser les utilisateurs'] },
    { id: 'virtu', titre: 'Virtualisation', icon: 'server', resume: 'Le rachat de VMware par Broadcom pousse vers Proxmox ou Hyper-V.', points: ['Fin des licences perpétuelles VMware', 'Essor de Proxmox VE', 'Migrer sans coupure'] },
    { id: 'reseau', titre: 'Réseau', icon: 'wifi', resume: 'Wi-Fi 7 certifié depuis 2024, IPv6 qui progresse en entreprise.', points: ['Wi-Fi 7 : 320 MHz, MLO', 'Bande 6 GHz', 'IPv6 : nouveaux plans d’adressage'] },
  ],
  conclusion: 'Une infrastructure segmentée, redondante, supervisée et sauvegardée : les principes appliqués dans les réalisations RP5, RP9, RP10 et RP12.',
}
