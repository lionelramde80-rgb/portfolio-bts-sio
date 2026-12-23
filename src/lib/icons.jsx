import {
  FiAward, FiBell, FiBookOpen, FiBox, FiCamera, FiCode, FiCompass, FiCpu, FiDownload, FiGlobe,
  FiLinkedin, FiMonitor, FiPhone, FiRss, FiServer, FiShare2, FiShield, FiTruck, FiUsers,
  FiWifi, FiTag, FiLayers, FiHome, FiZap,
} from 'react-icons/fi'
import { MdOutlineTrain, MdCable } from 'react-icons/md'
import { BsHddNetwork, BsDiagram3, BsRobot } from 'react-icons/bs'
import { PiCertificate } from 'react-icons/pi'

export const icons = {
  certificate: PiCertificate,
  compass: FiCompass,
  building: FiHome,
  train: MdOutlineTrain,
  network: BsDiagram3,
  truck: FiTruck,
  desktop: FiMonitor,
  monitor: FiCpu,
  phone: FiPhone,
  camera: FiCamera,
  server: FiServer,
  firewall: FiShield,
  shield: FiShield,
  globe: FiGlobe,
  share: FiShare2,
  users: FiUsers,
  cluster: FiLayers,
  download: FiDownload,
  switch: BsHddNetwork,
  cable: MdCable,
  ticket: FiTag,
  rss: FiRss,
  bell: FiBell,
  linkedin: FiLinkedin,
  robot: BsRobot,
  wifi: FiWifi,
  code: FiCode,
  award: FiAward,
  book: FiBookOpen,
  box: FiBox,
  zap: FiZap,
}

export function Icon({ name, ...props }) {
  const C = icons[name] || FiBox
  return <C aria-hidden="true" {...props} />
}
