// Lab personnel, badges et certifications
const cert = (id, fichier, titre, court, organisme, date, certId) => ({
  id,
  titre,
  court,
  organisme,
  date,
  certId,
  pdf: `/certificats/${fichier}.pdf`,
  apercu: `/certificats/apercu/${fichier}.png`,
  image: `/certificats/${fichier}.png`,
})

export const certifications = [
  cert('hardware', 'cisco-hardware-basics', 'Computer Hardware Basics', 'Matériel', 'Cisco NetAcad · ENSITECH', '02/12/2026', 'e90cc4ef-a151-4057-9433-b99e655d9ab9'),
  cert('modern-ai', 'cisco-modern-ai', 'Introduction to Modern AI', 'IA', 'Cisco NetAcad · ENSITECH', '02/12/2026', '73d3db0d-e9e4-43f6-a837-5d095e4a9949'),
  cert('iot-transformation', 'cisco-iot-transformation', 'Introduction to IoT and Digital Transformation', 'IoT & transformation', 'Cisco NetAcad · ENSITECH', '02/12/2026', '736de6e1-0a2c-4240-83f1-229790fb09ec'),
  cert('hardware-completion', 'completion-hardware-basics', 'Computer Hardware Basics · Course Completion', 'Matériel (NetAcad)', 'Cisco Networking Academy', '02/12/2026'),
  cert('modern-ai-completion', 'completion-modern-ai', 'Introduction to Modern AI · Course Completion', 'IA (NetAcad)', 'Cisco Networking Academy', '02/12/2026'),
  cert('iot-completion', 'completion-intro-iot', 'Introduction to IoT · Course Completion', 'IoT (NetAcad)', 'Cisco Networking Academy', '02/12/2026'),
  cert('getting-started-pt', 'cisco-getting-started-packet-tracer', 'Getting Started with Cisco Packet Tracer', 'Packet Tracer', 'Cisco NetAcad · ENSITECH', '02/12/2026', '26f3e085-48e2-4ab7-b9a0-ba6182a92265'),
  cert('os-basics', 'cisco-operating-systems-basics', 'Operating Systems Basics', 'Systèmes', 'Cisco NetAcad · ENSITECH', '26/11/2026', 'd906d480-da74-4d6d-8628-fae4ebdbd2c5'),
  cert('os-basics-completion', 'badge-operating-systems-basics', 'Operating Systems Basics · Course Completion', 'Systèmes (NetAcad)', 'Cisco Networking Academy', '26/11/2026'),
  cert('networking', 'cisco-exploring-networking', 'Exploring Networking with Cisco Packet Tracer', 'Réseau', 'Cisco NetAcad · ENSITECH', '25/11/2026', '2fc0cc2e-7df8-47e6-ab4f-34a0f11647e8'),
  cert('iot', 'cisco-exploring-iot', 'Exploring Internet of Things with Cisco Packet Tracer', 'IoT', 'Cisco NetAcad · ENSITECH', '25/11/2026', '82fc3a53-1864-4e64-a487-ceb816d52908'),
  cert('packet-tracer', 'cisco-premiers-pas-packet-tracer', 'Premiers pas avec Cisco Packet Tracer', 'Premiers pas PT', 'Cisco Networking Academy', '25/11/2026', '9a4a9153-c2ba-4c9c-861a-d18f5b7c4f52'),
]

// Badges « Verified » Cisco Networking Academy (chacun ouvre son attestation)
export const badges = [
  { id: 'hardware', titre: 'Computer Hardware Basics', image: '/badges/computer-hardware-basics.png', doc: 'cert-hardware-completion' },
  { id: 'iot', titre: 'Introduction to Internet of Things', image: '/badges/intro-iot.png', doc: 'cert-iot-completion' },
  { id: 'modern-ai', titre: 'Introduction to Modern AI', image: '/badges/intro-modern-ai.png', doc: 'cert-modern-ai-completion' },
]

export const projets = [
  { id: 'homelab', titre: 'Homelab', statut: 'En cours', icon: 'server', resume: 'Mini datacenter pour tester sans risque.', technos: ['Proxmox', 'pfSense', 'Pi-hole'] },
  { id: 'labs', titre: 'Labs Packet Tracer', statut: 'Régulier', icon: 'network', resume: 'VLAN, routage, services réseau et IoT.', technos: ['Packet Tracer', 'Cisco IOS'] },
  { id: 'portfolio', titre: 'Ce portfolio', statut: 'En ligne', icon: 'code', resume: 'React + Firebase, installable sur mobile.', technos: ['React', 'Firebase', 'PWA'] },
]
