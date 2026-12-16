import { ProjectItem } from '../models/site.models';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'school-network-rollout',
    name: 'County School Network Rollout',
    category: 'Networking & Infrastructure',
    description: 'Designed and deployed a structured cabling and wireless network across 24 classrooms, an admin block and library for a secondary school, including internet gateway configuration and staff training.',
    technologies: ['Structured cabling', 'Enterprise Wi-Fi', 'Firewalls', 'Staff training']
  },
  {
    id: 'retail-pos-system',
    name: 'Retail Chain POS Deployment',
    category: 'Software Development',
    description: 'Implemented KEL POS across 8 retail branches with centralized stock control, sales reporting and staff accounts. Reduced stock-taking time by over 60%.',
    technologies: ['KEL POS', 'Barcode scanners', 'Receipt printers', 'Central reporting']
  },
  {
    id: 'clinic-management-system',
    name: 'Clinic Management System',
    category: 'Software Development',
    description: 'Built a web-based clinic management platform covering patient registration, appointments, billing and medical records with role-based access for doctors and receptionists.',
    technologies: ['Angular', 'Node.js', 'MySQL', 'REST API']
  },
  {
    id: 'headquarters-cctv',
    name: 'Corporate Headquarters CCTV',
    category: 'CCTV & Electronic Systems',
    description: 'Installed a 32-camera IP surveillance system across a corporate headquarters — entrances, parking, server room and open offices — with remote mobile viewing and 90-day retention.',
    technologies: ['IP cameras', 'NVR', 'PoE switches', 'Remote viewing']
  },
  {
    id: 'bank-branch-network',
    name: 'Bank Branch Network Upgrade',
    category: 'Networking & Infrastructure',
    description: 'Upgraded network infrastructure for 5 bank branches — new routers, managed switches, fiber links and hardened firewall policies — with zero service disruption during rollout.',
    technologies: ['Enterprise routers', 'Managed switches', 'Fiber optic links', 'Firewalls']
  },
  {
    id: 'biometric-attendance',
    name: 'Biometric Attendance for Institution',
    category: 'CCTV & Electronic Systems',
    description: 'Deployed fingerprint attendance across a multi-campus institution with automated payroll exports, leave management and real-time attendance dashboards.',
    technologies: ['Fingerprint devices', 'KEL Attendance', 'Payroll exports', 'Dashboards']
  },
  {
    id: 'manufacturing-erp',
    name: 'Manufacturing ERP Implementation',
    category: 'Software Development',
    description: 'Implemented an enterprise resource planning system for a manufacturing firm covering production scheduling, inventory, procurement and financial reporting.',
    technologies: ['KEL ERP', 'Production modules', 'Inventory control', 'Financial reporting']
  },
  {
    id: 'campus-wifi',
    name: 'University Campus Wi-Fi',
    category: 'Networking & Infrastructure',
    description: 'Designed and installed a high-density Wi-Fi network covering lecture halls, hostels and open spaces for a university campus, with role-based guest access.',
    technologies: ['High-density APs', 'WPA3-Enterprise', 'Guest portals', 'Network management']
  },
  {
    id: 'hotel-access-control',
    name: 'Hotel Access Control System',
    category: 'CCTV & Electronic Systems',
    description: 'Integrated electronic access control with hotel PMS for guest-room and staff-area access, including audit trails and emergency override protocols.',
    technologies: ['RFID readers', 'Electric locks', 'PMS integration', 'Audit logging']
  },
  {
    id: 'ngo-website-cloud',
    name: 'NGO Website & Cloud Migration',
    category: 'Cloud & Digital',
    description: 'Designed and launched an NGO website with donation integration, then migrated their file storage and email to secure cloud services with staff training.',
    technologies: ['Website development', 'Cloud hosting', 'Email migration', 'Staff training']
  },
  {
    id: 'data-center-servers',
    name: 'Data Center Server Deployment',
    category: 'Networking & Infrastructure',
    description: 'Installed and configured a rack of enterprise servers with virtualization, redundant storage, UPS protection and monitoring for an ICT services provider.',
    technologies: ['Rack servers', 'Virtualization', 'RAID storage', 'UPS', 'Monitoring']
  },
  {
    id: 'security-awareness',
    name: 'Corporate Security Awareness Program',
    category: 'Cybersecurity',
    description: 'Delivered a security awareness program for a financial services firm — staff training, phishing simulations, policy documentation and incident response drills.',
    technologies: ['Security training', 'Phishing simulations', 'Policy development', 'Incident response']
  }
];

export function getProjectById(id: string): ProjectItem | undefined {
  return PROJECTS.find(p => p.id === id);
}

export function getProjectCategories(): string[] {
  return [...new Set(PROJECTS.map(p => p.category))];
}
