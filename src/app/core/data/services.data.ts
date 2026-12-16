import { ServiceItem } from '../models/site.models';

export const SERVICES: ServiceItem[] = [
  // A. Software Development
  {
    id: 'web-application-development',
    title: 'Web Application Development',
    category: 'Software Development',
    icon: 'fa-solid fa-globe',
    shortDescription: 'Custom, responsive web applications built with modern frameworks for businesses of every size.',
    description: 'KEL HUB designs and develops custom web applications tailored to your business processes. From corporate websites and e-commerce platforms to enterprise portals and SaaS products, we deliver scalable, secure and user-friendly solutions using modern technologies such as Angular, React, Node.js and cloud-native architectures.',
    features: ['Responsive and mobile-first design', 'SEO-optimized architecture', 'Secure authentication and authorization', 'Scalable cloud deployment', 'Third-party API integrations']
  },
  {
    id: 'mobile-application-development',
    title: 'Mobile Application Development',
    category: 'Software Development',
    icon: 'fa-solid fa-mobile-screen',
    shortDescription: 'Native and cross-platform mobile apps for Android and iOS.',
    description: 'We build high-performance mobile applications for Android and iOS using modern cross-platform frameworks, giving your customers a seamless experience across all devices while reducing development cost and time.',
    features: ['Android and iOS support', 'Offline capability', 'Push notifications', 'In-app analytics', 'App store deployment support']
  },
  {
    id: 'desktop-application-development',
    title: 'Desktop Application Development',
    category: 'Software Development',
    icon: 'fa-solid fa-desktop',
    shortDescription: 'Powerful desktop software for Windows and other platforms.',
    description: 'KEL HUB develops robust desktop applications for business operations, inventory, finance, HR and custom enterprise workflows, engineered for reliability and long-term maintainability.',
    features: ['Windows desktop applications', 'Enterprise workflow automation', 'Local database integration', 'License and update management', 'Legacy system modernization']
  },
  {
    id: 'enterprise-software-development',
    title: 'Enterprise Software Development',
    category: 'Software Development',
    icon: 'fa-solid fa-building',
    shortDescription: 'Large-scale enterprise systems for organizations and institutions.',
    description: 'We design and build enterprise-grade software systems that connect departments, automate processes and give leadership real-time visibility into operations.',
    features: ['ERP and business management systems', 'Multi-branch support', 'Role-based access control', 'Reporting and dashboards', 'Scalable architecture']
  },
  {
    id: 'system-integration',
    title: 'System Integration',
    category: 'Software Development',
    icon: 'fa-solid fa-diagram-project',
    shortDescription: 'Connecting your existing systems into one unified platform.',
    description: 'KEL HUB integrates your existing software, hardware and data sources into a unified platform, eliminating silos and enabling smooth data flow across your organization.',
    features: ['Legacy system integration', 'Data synchronization', 'Middleware development', 'API gateway setup', 'Migration planning']
  },
  {
    id: 'database-design-development',
    title: 'Database Design & Development',
    category: 'Software Development',
    icon: 'fa-solid fa-database',
    shortDescription: 'Reliable, efficient database design and administration.',
    description: 'We design, build and optimize relational and NoSQL databases that keep your data organized, secure and fast — whether for a small application or a national-scale system.',
    features: ['Database schema design', 'Performance tuning', 'Backup and recovery planning', 'Data migration', 'Cloud database deployment']
  },
  {
    id: 'api-development',
    title: 'API Development',
    category: 'Software Development',
    icon: 'fa-solid fa-plug',
    shortDescription: 'Robust RESTful and GraphQL APIs for seamless integrations.',
    description: 'KEL HUB develops secure, well-documented APIs that let your applications, partners and third-party services communicate reliably and efficiently.',
    features: ['REST and GraphQL APIs', 'API documentation', 'Authentication and rate limiting', 'Third-party integrations', 'API monitoring']
  },

  // B. Networking and Infrastructure
  {
    id: 'computer-network-installation',
    title: 'Computer Network Installation',
    category: 'Networking & Infrastructure',
    icon: 'fa-solid fa-network-wired',
    shortDescription: 'Professional design and installation of wired and wireless networks.',
    description: 'From a single office to a multi-building campus, KEL HUB designs and installs structured cabling and network infrastructure that is fast, reliable and built to grow.',
    features: ['Structured cabling', 'Switch and router configuration', 'Cable testing and certification', 'Network documentation', 'Scalable topology design']
  },
  {
    id: 'network-configuration',
    title: 'Network Configuration',
    category: 'Networking & Infrastructure',
    icon: 'fa-solid fa-sliders',
    shortDescription: 'Expert configuration of routers, switches and network devices.',
    description: 'We configure and optimize routers, switches, firewalls and access points so your network delivers the performance, security and reliability your business demands.',
    features: ['Router and switch setup', 'VLAN configuration', 'QoS tuning', 'VPN setup', 'Static and dynamic routing']
  },
  {
    id: 'lan-wan-solutions',
    title: 'LAN & WAN Solutions',
    category: 'Networking & Infrastructure',
    icon: 'fa-solid fa-tower-broadcast',
    shortDescription: 'Local and wide area network design for offices and campuses.',
    description: 'KEL HUB plans and deploys LAN and WAN solutions that connect your sites, departments and remote teams with high-speed, dependable connectivity.',
    features: ['LAN design and deployment', 'WAN connectivity', 'Site-to-site VPN', 'Branch interconnection', 'Bandwidth planning']
  },
  {
    id: 'wireless-network-installation',
    title: 'Wireless Network Installation',
    category: 'Networking & Infrastructure',
    icon: 'fa-solid fa-wifi',
    shortDescription: 'High-performance Wi-Fi coverage for offices and public spaces.',
    description: 'We design and install enterprise wireless networks with full coverage, strong security and seamless roaming across your entire premises.',
    features: ['Enterprise Wi-Fi deployment', 'Mesh and multi-AP setups', 'Guest network segmentation', 'Wireless security (WPA3)', 'Site surveys and heat mapping']
  },
  {
    id: 'server-installation-configuration',
    title: 'Server Installation & Configuration',
    category: 'Networking & Infrastructure',
    icon: 'fa-solid fa-server',
    shortDescription: 'On-premise and cloud server setup, configuration and hardening.',
    description: 'KEL HUB installs, configures and secures physical and virtual servers — including file servers, application servers and cloud instances — tuned for your workload.',
    features: ['Windows and Linux servers', 'Virtualization (VMware, Hyper-V)', 'Active Directory setup', 'Storage and RAID configuration', 'Server hardening']
  },
  {
    id: 'network-troubleshooting',
    title: 'Network Troubleshooting',
    category: 'Networking & Infrastructure',
    icon: 'fa-solid fa-screwdriver-wrench',
    shortDescription: 'Fast diagnosis and resolution of network faults and outages.',
    description: 'When connectivity fails, KEL HUB responds quickly. Our engineers use professional diagnostic tools to isolate faults and restore your network with minimal downtime.',
    features: ['Fault isolation and diagnostics', 'Outage response', 'Cable and device testing', 'Performance analysis', 'Root-cause reporting']
  },
  {
    id: 'network-maintenance',
    title: 'Network Maintenance',
    category: 'Networking & Infrastructure',
    icon: 'fa-solid fa-heart-pulse',
    shortDescription: 'Preventive maintenance plans to keep networks healthy.',
    description: 'Our maintenance agreements keep your network equipment updated, monitored and performing at its best — preventing failures before they disrupt your business.',
    features: ['Scheduled preventive maintenance', 'Firmware and security updates', 'Performance monitoring', 'Health reporting', 'Priority support']
  },

  // C. Computer Hardware and Maintenance
  {
    id: 'computer-sales-supply',
    title: 'Computer Sales & Supply',
    category: 'Hardware & Maintenance',
    icon: 'fa-solid fa-laptop',
    shortDescription: 'Genuine computers, laptops and components at competitive prices.',
    description: 'KEL HUB supplies new computers, laptops, servers and components from trusted brands. We help you choose the right configuration for your needs and budget, with warranty and after-sales support.',
    features: ['Desktop and laptop supply', 'Genuine branded products', 'Custom PC builds', 'Warranty support', 'Bulk and institutional supply']
  },
  {
    id: 'computer-repair-maintenance',
    title: 'Computer Repair & Maintenance',
    category: 'Hardware & Maintenance',
    icon: 'fa-solid fa-microchip',
    shortDescription: 'Expert repair and preventive maintenance for all computer types.',
    description: 'From hardware faults to slow performance, our technicians diagnose and repair desktops, laptops and servers quickly, with quality spare parts and a service warranty.',
    features: ['Hardware diagnostics and repair', 'Virus and malware removal', 'Data recovery assistance', 'Preventive maintenance plans', 'Service warranty']
  },
  {
    id: 'hardware-installation',
    title: 'Hardware Installation',
    category: 'Hardware & Maintenance',
    icon: 'fa-solid fa-screwdriver',
    shortDescription: 'Professional installation of computer hardware and components.',
    description: 'We install RAM, storage drives, graphics cards, motherboards and other components — or assemble complete systems — with correct configuration and testing.',
    features: ['Component upgrades', 'Full system assembly', 'OS installation and setup', 'Driver and software configuration', 'Post-installation testing']
  },
  {
    id: 'hardware-upgrades',
    title: 'Hardware Upgrades',
    category: 'Hardware & Maintenance',
    icon: 'fa-solid fa-arrow-up-right-dots',
    shortDescription: 'Extend the life of your equipment with smart upgrades.',
    description: 'KEL HUB evaluates your existing systems and recommends cost-effective upgrades — more memory, faster storage, better graphics — so your hardware keeps pace with your work.',
    features: ['RAM and storage upgrades', 'SSD migration', 'Performance benchmarking', 'Compatibility checks', 'Data-safe upgrade process']
  },
  {
    id: 'printer-installation-maintenance',
    title: 'Printer Installation & Maintenance',
    category: 'Hardware & Maintenance',
    icon: 'fa-solid fa-print',
    shortDescription: 'Sales, setup, repair and maintenance of printers and copiers.',
    description: 'We supply, install and maintain inkjet, laser and multifunction printers for homes and offices — including network setup, driver configuration and consumable supply.',
    features: ['Printer sales and supply', 'Network printer setup', 'Driver and software installation', 'Repair and servicing', 'Consumables and toner supply']
  },
  {
    id: 'computer-accessories-peripherals',
    title: 'Accessories & Peripherals',
    category: 'Hardware & Maintenance',
    icon: 'fa-solid fa-keyboard',
    shortDescription: 'Complete range of computers accessories and peripherals.',
    description: 'Keyboards, mice, monitors, webcams, headsets, UPS units and more — KEL HUB stocks genuine accessories and peripherals for every setup.',
    features: ['Monitors and displays', 'Input devices', 'UPS and power protection', 'Webcams and audio', 'Networking accessories']
  },

  // D. Cybersecurity and Information Security
  {
    id: 'network-security-solutions',
    title: 'Network Security Solutions',
    category: 'Cybersecurity',
    icon: 'fa-solid fa-shield-halved',
    shortDescription: 'Enterprise-grade protection for your network and data.',
    description: 'KEL HUB deploys layered network security — firewalls, intrusion prevention, segmentation and monitoring — to defend your organization against modern cyber threats.',
    features: ['Firewall deployment and management', 'Intrusion detection/prevention', 'Network segmentation', 'Security monitoring', 'Incident response planning']
  },
  {
    id: 'security-assessments',
    title: 'Security Assessments',
    category: 'Cybersecurity',
    icon: 'fa-solid fa-magnifying-glass-chart',
    shortDescription: 'Identify vulnerabilities before attackers do.',
    description: 'Our security assessments evaluate your systems, networks and processes against recognized frameworks, delivering a clear report of risks and prioritized remediation steps.',
    features: ['Vulnerability scanning', 'Penetration testing', 'Risk assessment reports', 'Compliance gap analysis', 'Remediation roadmap']
  },
  {
    id: 'data-protection-solutions',
    title: 'Data Protection Solutions',
    category: 'Cybersecurity',
    icon: 'fa-solid fa-vault',
    shortDescription: 'Encryption, DLP and controls to keep sensitive data safe.',
    description: 'We implement data protection strategies — encryption at rest and in transit, data loss prevention, access governance — so sensitive information stays confidential and compliant.',
    features: ['Data encryption', 'Data loss prevention (DLP)', 'Access governance', 'Privacy compliance support', 'Secure data handling policies']
  },
  {
    id: 'access-control-implementation',
    title: 'Access Control Implementation',
    category: 'Cybersecurity',
    icon: 'fa-solid fa-key',
    shortDescription: 'Physical and logical access control for your premises and systems.',
    description: 'KEL HUB designs and installs access control systems — from biometric and card-based entry to user permission frameworks — ensuring only authorized people reach what they should.',
    features: ['Biometric access systems', 'Card and PIN access control', 'Role-based permissions', 'Visitor management', 'Audit logging']
  },
  {
    id: 'security-awareness-training',
    title: 'Security Awareness Training',
    category: 'Cybersecurity',
    icon: 'fa-solid fa-user-shield',
    shortDescription: 'Train your team to recognize and resist cyber threats.',
    description: 'People are the first line of defense. We deliver practical security awareness training that helps your staff spot phishing, handle data responsibly and follow safe practices.',
    features: ['Phishing awareness sessions', 'Password and hygiene training', 'Social engineering awareness', 'Policy development support', 'Simulated phishing exercises']
  },
  {
    id: 'backup-recovery-solutions',
    title: 'Backup & Recovery Solutions',
    category: 'Cybersecurity',
    icon: 'fa-solid fa-cloud-arrow-up',
    shortDescription: 'Automated backups and tested disaster recovery plans.',
    description: 'Protect your business from data loss with automated backup systems, offsite replication and recovery procedures that are tested regularly — not just documented.',
    features: ['Automated backup schedules', 'Offsite and cloud replication', 'Disaster recovery planning', 'Recovery testing', 'Retention policy design']
  },

  // E. ICT Consultancy and Support
  {
    id: 'ict-consultancy',
    title: 'ICT Consultancy',
    category: 'Consultancy & Support',
    icon: 'fa-solid fa-lightbulb',
    shortDescription: 'Expert guidance for your technology decisions and strategy.',
    description: 'KEL HUB provides independent ICT consultancy to help you plan, prioritize and invest in technology that delivers measurable business value.',
    features: ['Technology strategy', 'IT budgeting and planning', 'Vendor evaluation', 'Digital readiness assessment', 'Roadmap development']
  },
  {
    id: 'ict-infrastructure-planning',
    title: 'ICT Infrastructure Planning',
    category: 'Consultancy & Support',
    icon: 'fa-solid fa-map',
    shortDescription: 'Design the right infrastructure for today and tomorrow.',
    description: 'We assess your current environment and design an ICT infrastructure plan covering networks, hardware, software, power and connectivity — aligned with your growth.',
    features: ['Infrastructure audits', 'Capacity planning', 'Technology roadmaps', 'Cost-benefit analysis', 'Implementation planning']
  },
  {
    id: 'technical-support',
    title: 'Technical Support',
    category: 'Consultancy & Support',
    icon: 'fa-solid fa-headset',
    shortDescription: 'Reliable help desk and on-site technical support.',
    description: 'KEL HUB offers remote and on-site technical support for hardware, software, networks and users — with clear SLAs and fast response times.',
    features: ['Remote help desk', 'On-site support', 'SLA-backed response', 'Ticket tracking', 'Priority support plans']
  },
  {
    id: 'ict-project-management',
    title: 'ICT Project Management',
    category: 'Consultancy & Support',
    icon: 'fa-solid fa-list-check',
    shortDescription: 'End-to-end management of your ICT projects.',
    description: 'From planning to handover, we manage ICT projects on your behalf — coordinating vendors, budgets, timelines and quality so projects finish on time and on budget.',
    features: ['Project planning and scheduling', 'Vendor coordination', 'Budget management', 'Quality assurance', 'Handover and documentation']
  },
  {
    id: 'it-training',
    title: 'IT Training',
    category: 'Consultancy & Support',
    icon: 'fa-solid fa-graduation-cap',
    shortDescription: 'Practical technology training for individuals and teams.',
    description: 'KEL HUB delivers hands-on IT training — from basic computer literacy to specialized programs in networking, programming, cybersecurity and office productivity.',
    features: ['Computer literacy programs', 'Networking and hardware courses', 'Programming and web development', 'Cybersecurity training', 'Corporate team training']
  },
  {
    id: 'ict-systems-maintenance',
    title: 'ICT Systems Maintenance',
    category: 'Consultancy & Support',
    icon: 'fa-solid fa-screwdriver-wrench',
    shortDescription: 'Ongoing maintenance contracts for all your ICT systems.',
    description: 'Keep every system running with scheduled maintenance, updates, monitoring and rapid repairs under flexible maintenance agreements.',
    features: ['Scheduled system checks', 'Software updates and patching', 'Performance monitoring', 'Breakdown response', 'Maintenance reporting']
  },

  // F. Cloud and Digital Solutions
  {
    id: 'cloud-infrastructure-solutions',
    title: 'Cloud Infrastructure Solutions',
    category: 'Cloud & Digital',
    icon: 'fa-solid fa-cloud',
    shortDescription: 'Design and migration services for cloud infrastructure.',
    description: 'KEL HUB helps you move to, build on and optimize cloud infrastructure — reducing costs, improving flexibility and increasing resilience.',
    features: ['Cloud migration', 'Hybrid and multi-cloud design', 'Cloud cost optimization', 'Infrastructure as code', 'Cloud security posture']
  },
  {
    id: 'cloud-storage',
    title: 'Cloud Storage',
    category: 'Cloud & Digital',
    icon: 'fa-solid fa-box-archive',
    shortDescription: 'Secure, scalable cloud storage for businesses and individuals.',
    description: 'We set up and manage cloud storage solutions with the right balance of security, accessibility and cost — from team file sharing to enterprise backup archives.',
    features: ['Business file storage', 'Team collaboration storage', 'Encrypted backups', 'Access control setup', 'Storage cost optimization']
  },
  {
    id: 'website-development-hosting',
    title: 'Website Development & Hosting',
    category: 'Cloud & Digital',
    icon: 'fa-solid fa-globe',
    shortDescription: 'Professional websites with fast, reliable hosting.',
    description: 'KEL HUB designs, develops and hosts websites — from business sites to e-commerce stores — with fast hosting, SSL, backups and ongoing support.',
    features: ['Custom website design and development', 'E-commerce websites', 'Fast SSD hosting', 'SSL certificates', 'Maintenance and updates']
  },
  {
    id: 'domain-registration-assistance',
    title: 'Domain Registration Assistance',
    category: 'Cloud & Digital',
    icon: 'fa-solid fa-at',
    shortDescription: 'Domain search, registration and management made simple.',
    description: 'We help you find, register and manage domain names for your business — with guidance on extensions, DNS setup and renewal management.',
    features: ['Domain search and availability', '.com, .co.ke and country TLDs', 'DNS configuration', 'Domain transfer assistance', 'Renewal reminders']
  },
  {
    id: 'email-solutions',
    title: 'Email Solutions',
    category: 'Cloud & Digital',
    icon: 'fa-solid fa-envelope',
    shortDescription: 'Professional business email on your own domain.',
    description: 'Give your business a professional identity with custom-domain email — hosted, secure and integrated with calendars, contacts and collaboration tools.',
    features: ['Custom domain email', 'Migration from existing email', 'Spam and antivirus filtering', 'Calendar and contacts sync', 'Mobile email setup']
  },
  {
    id: 'digital-transformation-consultancy',
    title: 'Digital Transformation Consultancy',
    category: 'Cloud & Digital',
    icon: 'fa-solid fa-rocket',
    shortDescription: 'Guide your organization into the digital future.',
    description: 'KEL HUB helps organizations digitize processes, adopt new technologies and build digital capabilities that create lasting competitive advantage.',
    features: ['Digital maturity assessment', 'Process digitization', 'Technology adoption roadmaps', 'Change management support', 'Innovation workshops']
  },

  // G. CCTV and Electronic Systems
  {
    id: 'cctv-installation',
    title: 'CCTV Installation',
    category: 'CCTV & Electronic Systems',
    icon: 'fa-solid fa-video',
    shortDescription: 'Professional CCTV installation for homes, shops and institutions.',
    description: 'KEL HUB designs and installs CCTV surveillance systems tailored to your site — covering homes, retail stores, offices, schools and industrial facilities with reliable coverage.',
    features: ['Site survey and camera placement', 'HD and IP camera systems', 'DVR/NVR configuration', 'Remote viewing setup', 'Cable concealment and neat installation']
  },
  {
    id: 'video-surveillance-systems',
    title: 'Video Surveillance Systems',
    category: 'CCTV & Electronic Systems',
    icon: 'fa-solid fa-eye',
    shortDescription: 'Advanced surveillance with analytics and remote monitoring.',
    description: 'Beyond basic recording, our video surveillance systems add intelligent analytics, motion detection, night vision and remote monitoring for real-time oversight.',
    features: ['IP camera networks', 'Motion detection and alerts', 'Night vision', 'Remote live viewing', 'Video analytics']
  },
  {
    id: 'access-control-systems',
    title: 'Access Control Systems',
    category: 'CCTV & Electronic Systems',
    icon: 'fa-solid fa-door-open',
    shortDescription: 'Control who enters your premises — electronically.',
    description: 'We install and configure electronic access control — magnetic locks, door controllers and credential readers — integrated with your security plan.',
    features: ['Magnetic lock systems', 'Door controllers', 'Credential readers', 'Anti-passback control', 'Integration with alarms']
  },
  {
    id: 'biometric-systems',
    title: 'Biometric Systems',
    category: 'CCTV & Electronic Systems',
    icon: 'fa-solid fa-fingerprint',
    shortDescription: 'Fingerprint, face and fingerprint attendance systems.',
    description: 'KEL HUB supplies and installs biometric attendance and access systems — fingerprint, facial recognition and card-based — with payroll-ready reporting.',
    features: ['Fingerprint and facial recognition', 'Time and attendance tracking', 'Access control integration', 'Payroll report exports', 'Multi-user management']
  },
  {
    id: 'electronic-security-solutions',
    title: 'Electronic Security Solutions',
    category: 'CCTV & Electronic Systems',
    icon: 'fa-solid fa-lock',
    shortDescription: 'Integrated alarms, sensors and electronic security.',
    description: 'We design integrated electronic security — intruder alarms, panic buttons, sensors and monitoring — that works alongside your CCTV and access control.',
    features: ['Intruder alarm systems', 'Panic buttons and duress alarms', 'Smoke and environmental sensors', '24/7 monitoring integration', 'Security system maintenance']
  }
];

export function getServiceById(id: string): ServiceItem | undefined {
  return SERVICES.find(s => s.id === id);
}

export function getServiceCategories(): string[] {
  return [...new Set(SERVICES.map(s => s.category))];
}
