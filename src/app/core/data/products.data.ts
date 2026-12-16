import { ProductItem } from '../models/site.models';

export const PRODUCTS: ProductItem[] = [
  {
    id: 'kel-erp',
    name: 'KEL ERP — Business Management Suite',
    category: 'Software Solutions',
    icon: 'fa-solid fa-chart-line',
    description: 'An integrated business management system covering inventory, sales, accounting, HR and reporting for small and medium enterprises.',
    features: ['Inventory and stock control', 'Sales and invoicing', 'Accounts and reporting', 'HR and payroll modules', 'Multi-branch support']
  },
  {
    id: 'kel-pos',
    name: 'KEL POS — Point of Sale System',
    category: 'Software Solutions',
    icon: 'fa-solid fa-cash-register',
    description: 'A fast, reliable point-of-sale system for retail shops, restaurants and service businesses with receipt printing and sales reports.',
    features: ['Touch-friendly interface', 'Barcode scanning', 'Receipt and invoice printing', 'Sales analytics', 'Multi-user and multi-store']
  },
  {
    id: 'kel-attendance',
    name: 'KEL Attendance — Biometric Time System',
    category: 'Software Solutions',
    icon: 'fa-solid fa-fingerprint',
    description: 'Complete attendance management with biometric devices, leave tracking, overtime calculation and payroll-ready exports.',
    features: ['Fingerprint and face devices', 'Leave management', 'Overtime calculation', 'Payroll exports', 'Mobile clock-in']
  },
  {
    id: 'kel-school',
    name: 'KEL School Management System',
    category: 'Software Solutions',
    icon: 'fa-solid fa-school',
    description: 'A school administration platform covering students, staff, fees, timetables, exams and parent communication.',
    features: ['Student records management', 'Fee collection and tracking', 'Timetables and attendance', 'Exam grading', 'Parent portal']
  },
  {
    id: 'workstations',
    name: 'Business Workstations',
    category: 'Computer Equipment',
    icon: 'fa-solid fa-desktop',
    description: 'Ready-to-work desktop and laptop bundles configured for office productivity, design, engineering and server rooms.',
    features: ['Configured to order', 'Genuine components', 'Warranty included', 'Bulk pricing', 'On-site setup available']
  },
  {
    id: 'monitors-displays',
    name: 'Monitors & Display Solutions',
    category: 'Computer Equipment',
    icon: 'fa-solid fa-tv',
    description: 'Professional monitors, LED video walls and digital signage displays for offices, control rooms and retail spaces.',
    features: ['Single and multi-monitor setups', 'Video wall installation', 'Digital signage', 'Mounting and cabling', 'Calibration']
  },
  {
    id: 'ups-power',
    name: 'UPS & Power Protection',
    category: 'Computer Equipment',
    icon: 'fa-solid fa-battery-full',
    description: 'Uninterruptible power supplies and voltage protectors sized for servers, networks and critical office equipment.',
    features: ['Online and line-interactive UPS', 'Automatic voltage regulation', 'Runtime sizing', 'Battery replacement', 'Generator integration']
  },
  {
    id: 'networking-kits',
    name: 'Networking Equipment',
    category: 'Networking Equipment',
    icon: 'fa-solid fa-network-wired',
    description: 'Routers, switches, access points, patch panels and cabling — enterprise-grade networking hardware supplied and installed by KEL HUB.',
    features: ['Enterprise routers and switches', 'Wi-Fi access points', 'Structured cabling', 'Patch panels and racks', 'Installation and configuration']
  },
  {
    id: 'fiber-optic',
    name: 'Fiber Optic & Cabling',
    category: 'Networking Equipment',
    icon: 'fa-solid fa-tower-broadcast',
    description: 'High-speed fiber and copper cabling systems for offices, campuses and data centers with certified installation.',
    features: ['Fiber optic installation', 'Cat6/Cat6a cabling', 'Cable certification', 'Splice and termination', 'Maintenance contracts']
  },
  {
    id: 'cctv-kits',
    name: 'CCTV & Surveillance Kits',
    category: 'Security Systems',
    icon: 'fa-solid fa-video',
    description: 'Complete surveillance packages — cameras, recorders, monitors and storage — sized for homes, shops, schools and facilities.',
    features: ['IP and analog camera kits', 'NVR/DVR recorders', 'Remote viewing apps', 'Storage sizing', 'Installation included']
  },
  {
    id: 'access-control-kits',
    name: 'Access Control & Biometric Kits',
    category: 'Security Systems',
    icon: 'fa-solid fa-door-open',
    description: 'Ready-made access control bundles with biometric readers, electric locks, controllers and management software.',
    features: ['Fingerprint and RFID readers', 'Electric strikes and locks', 'Door controllers', 'Attendance reports', 'Remote management']
  },
  {
    id: 'alarm-systems',
    name: 'Alarm & Intrusion Systems',
    category: 'Security Systems',
    icon: 'fa-solid fa-bell',
    description: 'Wireless and wired intruder alarm systems with sensors, sirens and optional monitoring integration.',
    features: ['Wireless sensor kits', 'Siren and strobe alerts', 'Mobile app notifications', 'Monitoring integration', 'Zone management']
  },
  {
    id: 'ict-accessories',
    name: 'ICT Accessories & Consumables',
    category: 'ICT Accessories',
    icon: 'fa-solid fa-keyboard',
    description: 'Keyboards, mice, headsets, cables, toner, flash drives and everyday ICT consumables — genuine products at fair prices.',
    features: ['Genuine branded accessories', 'Cables and adapters', 'Printer consumables', 'Storage devices', 'Bulk supply']
  },
  {
    id: 'backup-storage',
    name: 'Backup & Storage Media',
    category: 'ICT Accessories',
    icon: 'fa-solid fa-box-archive',
    description: 'External hard drives, NAS devices and encrypted backup media for safe data protection.',
    features: ['External and NAS storage', 'Encrypted drives', 'Capacity options', 'Backup software setup', 'Data recovery support']
  }
];

export function getProductById(id: string): ProductItem | undefined {
  return PRODUCTS.find(p => p.id === id);
}

export function getProductCategories(): string[] {
  return [...new Set(PRODUCTS.map(p => p.category))];
}
