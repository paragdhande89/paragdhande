import imgNasStorage from '../assets/images/it_nas_storage_array_1796209065432.jpg';
import imgNetworkSwitch from '../assets/images/it_network_switch_1796209060720.jpg';
import imgSecurityCctv from '../assets/images/it_security_cctv_access_1796209064771.jpg';
import imgServerVirt from '../assets/images/it_server_virtualization_1796209062437.jpg';
import imgVfxRenderFarm from '../assets/images/it_vfx_render_farm_1796209064252.jpg';
import imgWorkstationPc from '../assets/images/it_workstation_pc_1796209062418.jpg';

export const ASSETS = {
  resumePdf: `${import.meta.env.BASE_URL}assets/aistudio/Parag_Pramod_Dhande_Senior_System_Administrator_Resume_ec368ff9.pdf`,
  profilePhoto: `${import.meta.env.BASE_URL}assets/aistudio/file_0000000072e48211bb20b7ac77003da9_2dafddb3.png`,
} as const;

export type SkillGroupId =
  | 'all'
  | 'systems'
  | 'cloud-virt'
  | 'storage-net'
  | 'vfx-remote'
  | 'security-ops';

export interface InfrastructureVisual {
  id: string;
  title: string;
  subtitle: string;
  group: Exclude<SkillGroupId, 'all'>;
  searchHint: string;
  image: string;
  alt: string;
}

export const INFRASTRUCTURE_SHOWCASE: InfrastructureVisual[] = [
  {
    id: 'workstations-pc',
    title: 'Production Workstations & OS',
    subtitle: '100+ Windows 10/11 & Rocky / CentOS / Ubuntu systems',
    group: 'systems',
    searchHint: '',
    image: imgWorkstationPc,
    alt: 'Dual-monitor VFX and Linux engineering workstation PC tower on a dark studio desk',
  },
  {
    id: 'network-switching',
    title: 'Managed Switches & Firewalls',
    subtitle: 'VLANs · VPN · Sophos Firewall · Routing & ACLs',
    group: 'storage-net',
    searchHint: '',
    image: imgNetworkSwitch,
    alt: 'Enterprise rackmount managed network switch with structured Ethernet and fiber optic patch cables',
  },
  {
    id: 'server-virtualization',
    title: 'Virtualization & Server Racks',
    subtitle: 'VMware ESXi · Proxmox VE · Windows Server & Samba AD',
    group: 'cloud-virt',
    searchHint: '',
    image: imgServerVirt,
    alt: 'Enterprise virtualization blade server rack inside a dark server room',
  },
  {
    id: 'nas-storage',
    title: '100TB+ Enterprise NAS Storage',
    subtitle: 'TrueNAS · Netgear ReadyNAS · RAID & Rsync DR',
    group: 'storage-net',
    searchHint: '',
    image: imgNasStorage,
    alt: 'High-capacity enterprise NAS RAID storage array with hot-swap drive bays',
  },
  {
    id: 'vfx-render-farm',
    title: 'VFX Render Farm Cluster',
    subtitle: 'Thinkbox Deadline · FlexLM / RLM · Maya, Nuke & Houdini',
    group: 'vfx-remote',
    searchHint: '',
    image: imgVfxRenderFarm,
    alt: 'High-density VFX render farm server cabinet with structured cabling',
  },
  {
    id: 'security-cctv-access',
    title: 'CCTV, Biometric & TPN Security',
    subtitle: 'IP Cameras · NVR/DVR · RFID Access & TPN Compliance',
    group: 'security-ops',
    searchHint: '',
    image: imgSecurityCctv,
    alt: 'Enterprise IP dome CCTV security camera mounted next to a biometric RFID access control terminal',
  },
];

export interface SkillDomain {
  id: string;
  index: string;
  title: string;
  group: Exclude<SkillGroupId, 'all'>;
  summary: string;
  items: string[];
}

export interface RoleProgressionStep {
  title: string;
  employmentType: string;
  period: string;
  duration: string;
  location: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  durationNote: string;
  scopeSummary: string;
  progression?: RoleProgressionStep[];
  highlights: string[];
  responsibilities: {
    category: string;
    points: string[];
  }[];
  allPoints: string[];
}

export interface EducationItem {
  degree: string;
  shortCode: string;
  institution: string;
  affiliation: string;
  year: string;
}

export const PROFILE = {
  fullName: 'Parag Pramod Dhande',
  shortName: 'Parag Dhande',
  rolePrimary: 'Senior System Administrator',
  roleSecondary: 'IT Infrastructure Engineer',
  location: 'Pune, Maharashtra – 411028',
  locationShort: 'Pune, India',
  phones: ['+91 8087390984', '+91 9407154542'],
  email: 'paragdhande1989@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/dhandeparag',
  linkedinHandle: 'linkedin.com/in/dhandeparag',
  objective:
    'Senior System Administrator with 6+ years of progressive experience in enterprise IT infrastructure across Windows and Linux environments. Skilled in Active Directory, Samba AD, Microsoft 365, virtualization, enterprise storage, networking, backup, and VFX production infrastructure. Experienced in maintaining reliable IT environments, optimizing infrastructure performance, and supporting mission-critical production workflows.',
  keyMetrics: [
    {
      value: '10+ Years',
      label: 'Enterprise IT Operations',
      context: '7+ yrs at Bubble Creations · 3+ yrs at GNR Solutions (since 2016)',
    },
    {
      value: '100+',
      label: 'Production Workstations',
      context: 'Windows & Linux studio and corporate endpoints managed',
    },
    {
      value: '100TB+',
      label: 'Storage Architecture',
      context: 'TrueNAS & Netgear ReadyNAS with RAID & Rsync replication',
    },
    {
      value: 'TPN',
      label: 'Security Compliance',
      context: 'Trusted Partner Network controls, Sophos Firewall & ACLs',
    },
  ],
  additionalInfo: {
    languages: ['Hindi', 'Marathi', 'English'],
    currentAddress: 'Flat No. A802, Simplicity Society, Handewadi Road, Maharashtra',
    permanentAddress: '17 Nanewadi Premchandra Marg, Dhar, Madhya Pradesh',
    dob: '16 April 1989',
    maritalStatus: 'Married',
    gender: 'Male',
  },
  strengths: [
    {
      index: '01',
      title: 'Analytical & Problem-Solving',
      description:
        'Root-cause diagnostics across multi-tier server, network, virtualization, and production workstation incidents.',
    },
    {
      index: '02',
      title: 'Customer-Focused Support',
      description:
        'Responsive L2/L3 assistance tailored to high-pressure VFX artists, corporate staff, and remote teams.',
    },
    {
      index: '03',
      title: 'Time Management & Prioritization',
      description:
        'Balancing preventive infrastructure maintenance, urgent production tickets, and vendor schedules without downtime.',
    },
    {
      index: '04',
      title: 'Independent & Team Collaboration',
      description:
        'Owning end-to-end infrastructure operations independently while partnering cleanly with studio leadership and ISPs.',
    },
    {
      index: '05',
      title: 'Adaptability & Quick Learning',
      description:
        'Rapidly adopting emerging Linux distributions, virtualization tools, compliance standards, and VFX pipeline stacks.',
    },
  ],
};

export const SKILL_GROUPS: { id: SkillGroupId; label: string }[] = [
  { id: 'all', label: 'All Domains (11)' },
  { id: 'systems', label: 'OS & Directory' },
  { id: 'cloud-virt', label: 'Cloud & Virtualization' },
  { id: 'storage-net', label: 'Storage & Networking' },
  { id: 'vfx-remote', label: 'VFX & Remote Access' },
  { id: 'security-ops', label: 'Monitoring, Compliance & Physical' },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'operating-systems',
    index: '01',
    title: 'Operating Systems',
    group: 'systems',
    summary: 'Installation, configuration, administration, performance tuning, and troubleshooting.',
    items: [
      'Windows Server 2012 / 2016 / 2022',
      'Windows 10 / 11',
      'Rocky Linux',
      'CentOS',
      'Ubuntu',
      'Performance Tuning',
      'System Troubleshooting',
    ],
  },
  {
    id: 'directory-services',
    index: '02',
    title: 'Directory Services',
    group: 'systems',
    summary: 'Centralized identity, authentication, policy enforcement, and network naming services.',
    items: [
      'Samba Active Directory (Samba AD)',
      'Active Directory Administration',
      'Group Policy (GPO)',
      'DNS & DHCP',
      'LDAP',
      'User & Group Management',
      'Authentication & Access Control',
    ],
  },
  {
    id: 'cloud-collaboration',
    index: '03',
    title: 'Cloud & Collaboration',
    group: 'cloud-virt',
    summary: 'Enterprise messaging, tenant administration, licensing, and mail flow governance.',
    items: [
      'Microsoft 365 Administration',
      'Exchange Online',
      'Outlook',
      'Microsoft Teams',
      'User Provisioning',
      'License Management',
      'Mail Flow & Collaboration Services',
    ],
  },
  {
    id: 'virtualization',
    index: '04',
    title: 'Virtualization',
    group: 'cloud-virt',
    summary: 'Hypervisor lifecycle management, resource orchestration, and high-availability maintenance.',
    items: [
      'VMware ESXi',
      'Proxmox VE',
      'Virtual Machine Deployment',
      'Cluster Management',
      'Resource Allocation',
      'Snapshots & Migration',
      'Infrastructure Maintenance',
    ],
  },
  {
    id: 'storage-backup',
    index: '05',
    title: 'Storage & Backup',
    group: 'storage-net',
    summary: 'High-capacity NAS management, redundancy engineering, replication, and DR readiness.',
    items: [
      'TrueNAS',
      'Netgear ReadyNAS',
      'RAID & NAS Architecture',
      'Backup & Recovery',
      'Rsync Data Replication',
      'Storage Management',
      'Disaster Recovery Planning',
    ],
  },
  {
    id: 'networking-security',
    index: '06',
    title: 'Networking & Security',
    group: 'storage-net',
    summary: 'Segmented enterprise LAN/WAN engineering, perimeter firewalls, and endpoint defense.',
    items: [
      'TCP/IP',
      'VLAN & VPN',
      'Sophos Firewall',
      'Routing & Switching',
      'ACLs',
      'LAN / WAN Administration',
      'Endpoint Protection & Security Best Practices',
    ],
  },
  {
    id: 'remote-access',
    index: '07',
    title: 'Remote Access & Endpoint Management',
    group: 'vfx-remote',
    summary: 'Low-latency workstation streaming, secure remote sessions, and endpoint support.',
    items: [
      'HP Anyware (Teradici)',
      'NoMachine',
      'RDP & VNC',
      'Secure Remote Access',
      'Endpoint Support',
      'Remote Troubleshooting',
    ],
  },
  {
    id: 'vfx-infrastructure',
    index: '08',
    title: 'VFX Production Infrastructure',
    group: 'vfx-remote',
    summary: 'Render farm orchestration, floating license servers, and studio application pipelines.',
    items: [
      'Thinkbox Deadline Render Farm',
      'FlexLM / RLM License Servers',
      'Autodesk Maya',
      'Nuke & Silhouette',
      'Houdini',
      'Adobe Creative Suite',
      'Render Node Management & Software Deployment',
    ],
  },
  {
    id: 'monitoring-logs',
    index: '09',
    title: 'Monitoring & Log Management',
    group: 'security-ops',
    summary: 'Centralized log aggregation, proactive alerting, and performance diagnostics.',
    items: [
      'Graylog',
      'Logalyze',
      'Server & Network Device Monitoring',
      'Application & System Logs',
      'Log Analysis & Alerting',
      'Performance Monitoring & Troubleshooting',
    ],
  },
  {
    id: 'compliance-deployment',
    index: '10',
    title: 'Compliance & Automated Deployment',
    group: 'security-ops',
    summary: 'Studio content-security compliance, automated imaging, and vulnerability mitigation.',
    items: [
      'Trusted Partner Network (TPN) Compliance',
      'FOG Project Server',
      'PXE Network Boot',
      'OS Image Creation',
      'Multicast Deployment',
      'Automated Provisioning',
      'Vulnerability Mitigation & System Recovery',
    ],
  },
  {
    id: 'cctv-physical',
    index: '11',
    title: 'CCTV & Physical Security Systems',
    group: 'security-ops',
    summary: 'IP surveillance infrastructure, biometric access control, and attendance integration.',
    items: [
      'CCTV IP Cameras',
      'NVR / DVR Installation & Configuration',
      'Surveillance Monitoring & Troubleshooting',
      'Biometric & RFID / Card-Based Access Control',
      'Attendance Management Software',
      'Employee Enrollment & Network Integration',
      'User Access Management & System Maintenance',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bubble-creations',
    company: 'Bubble Creations Digital Studios Pvt. Ltd.',
    role: 'Senior System Administrator',
    period: 'September 2019 – Present',
    location: 'Pune District, Maharashtra · On-site',
    durationNote: '7 yrs 4 mos · 3 Progressive Roles',
    scopeSummary:
      'Progressed from Information Technology Executive to System Administrator and Senior System Administrator—owning studio IT infrastructure supporting 100+ Windows/Linux production workstations, 100TB+ storage arrays, render farm operations, and TPN security compliance.',
    progression: [
      {
        title: 'Senior System Administrator',
        employmentType: 'Full-time',
        period: 'May 2026 – Present',
        duration: '8 mos',
        location: 'Pune District, Maharashtra · On-site',
      },
      {
        title: 'System Administrator',
        employmentType: 'Full-time',
        period: 'Jan 2022 – Apr 2026',
        duration: '4 yrs 4 mos',
        location: 'Pune Division, Maharashtra · On-site',
      },
      {
        title: 'Information Technology Executive',
        employmentType: 'Full-time',
        period: 'Sep 2019 – Dec 2021',
        duration: '2 yrs 4 mos',
        location: 'Pune, Maharashtra · On-site',
      },
    ],
    highlights: [
      '100+ production workstations (Windows & Linux)',
      '100TB+ TrueNAS & ReadyNAS storage with Rsync DR',
      'Thinkbox Deadline Render Farm & FlexLM/RLM licensing',
      'TPN compliance, Sophos Firewall, VLANs & FOG PXE imaging',
    ],
    responsibilities: [
      {
        category: 'Core Systems, Directory & Cloud',
        points: [
          'Manage and maintain enterprise IT infrastructure supporting 100+ production workstations across Windows and Linux environments, ensuring availability, reliability, and optimal performance.',
          'Administer Windows Server 2012/2016/2022 and Linux servers (Rocky Linux, CentOS, Ubuntu), including Samba Active Directory, Group Policy (GPO), DNS, DHCP, LDAP, user accounts, authentication, and access controls.',
          'Administer Microsoft 365 services, including Exchange Online, Microsoft Teams, Outlook, user provisioning, license management, mailbox administration, and end-user support.',
        ],
      },
      {
        category: 'Storage, Virtualization & VFX Render Pipeline',
        points: [
          'Manage 100TB+ storage infrastructure using TrueNAS and Netgear ReadyNAS, including RAID, data integrity, backup scheduling, Rsync replication, storage optimization, and disaster recovery readiness.',
          'Administer VMware ESXi and Proxmox virtualization platforms, including virtual machine deployment, resource allocation, performance optimization, snapshot management, and maintenance.',
          'Manage Thinkbox Deadline Render Farm, FlexLM/RLM license servers, and VFX production applications to support uninterrupted rendering workflows and software license availability.',
        ],
      },
      {
        category: 'Networking, TPN Security & Automation',
        points: [
          'Configure and maintain secure enterprise networking, including VLANs, VPN connectivity, Sophos Firewall, routing, switching, ACLs, and network performance monitoring.',
          'Support Trusted Partner Network (TPN) security compliance through endpoint protection, access control policies, and infrastructure security best practices.',
          'Configure and maintain FOG Project Server for PXE network boot, OS imaging, automated deployment, multicast imaging, and centralized workstation provisioning.',
        ],
      },
      {
        category: 'Monitoring, Support & Vendor Governance',
        points: [
          'Monitor servers, storage, network devices, and applications using Graylog and Logalyze for proactive issue detection, log analysis, performance monitoring, and incident resolution.',
          'Deliver L2/L3 support to production artists and corporate users, including work-from-home support, system troubleshooting, incident management, and root cause analysis.',
          'Coordinate with hardware, software, ISP, and technology vendors for procurement, maintenance, warranty support, and issue resolution; maintain IT documentation, SOPs, and asset records.',
        ],
      },
    ],
    allPoints: [
      'Manage and maintain enterprise IT infrastructure supporting 100+ production workstations across Windows and Linux environments, ensuring availability, reliability, and optimal performance.',
      'Administer Windows Server 2012/2016/2022 and Linux servers (Rocky Linux, CentOS, Ubuntu), including Samba Active Directory, Group Policy (GPO), DNS, DHCP, LDAP, user accounts, authentication, and access controls.',
      'Administer Microsoft 365 services, including Exchange Online, Microsoft Teams, Outlook, user provisioning, license management, mailbox administration, and end-user support.',
      'Manage 100TB+ storage infrastructure using TrueNAS and Netgear ReadyNAS, including RAID, data integrity, backup scheduling, Rsync replication, storage optimization, and disaster recovery readiness.',
      'Administer VMware ESXi and Proxmox virtualization platforms, including virtual machine deployment, resource allocation, performance optimization, snapshot management, and maintenance.',
      'Manage Thinkbox Deadline Render Farm, FlexLM/RLM license servers, and VFX production applications to support uninterrupted rendering workflows and software license availability.',
      'Configure and maintain secure enterprise networking, including VLANs, VPN connectivity, Sophos Firewall, routing, switching, ACLs, and network performance monitoring.',
      'Support Trusted Partner Network (TPN) security compliance through endpoint protection, access control policies, and infrastructure security best practices.',
      'Configure and maintain FOG Project Server for PXE network boot, OS imaging, automated deployment, multicast imaging, and centralized workstation provisioning.',
      'Monitor servers, storage, network devices, and applications using Graylog and Logalyze for proactive issue detection, log analysis, performance monitoring, and incident resolution.',
      'Deliver L2/L3 support to production artists and corporate users, including work-from-home support, system troubleshooting, incident management, and root cause analysis.',
      'Coordinate with hardware, software, ISP, and technology vendors for procurement, maintenance, warranty support, and issue resolution; maintain IT documentation, SOPs, and asset records.',
    ],
  },
  {
    id: 'gnr-solutions',
    company: 'GNR Solutions Pvt. Ltd.',
    role: 'Desktop Support Engineer / Technical Support',
    period: 'July 2016 – September 2019',
    location: 'Pune, Maharashtra · Full-time',
    durationNote: '3 yrs 3 mos',
    scopeSummary:
      'Deployed and supported Windows Server, Linux servers, virtualization, Zimbra Mail Server, networking, and L2 end-user computing environments across enterprise clients.',
    highlights: [
      'Samba Active Directory & VMware virtualization',
      'Zimbra Mail Server & shared file storage administration',
      'LAN/WAN/Wi-Fi troubleshooting & endpoint patching',
      'L2 support across Windows XP–11, Windows Server & Linux',
    ],
    responsibilities: [
      {
        category: 'Server, Directory & Mail Administration',
        points: [
          'Supported Windows Server, Linux servers, and end-user computing environments, maintaining system availability, performance, security, and business continuity.',
          'Administered Samba Active Directory, including user account management, authentication, domain joining, access permissions, and centralized user administration.',
          'Maintained VMware virtualization environments, including virtual machine provisioning, configuration, monitoring, maintenance, and troubleshooting.',
          'Administered Zimbra Mail Server, including email account and mailbox management, user access, and email troubleshooting.',
          'Installed, configured, upgraded, and maintained Windows Server and Linux operating systems; performed OS deployment, patch management, updates, and preventive maintenance.',
        ],
      },
      {
        category: 'Storage, Networking & Security Operations',
        points: [
          'Managed file servers and shared storage, including shared folder creation, user permissions, file-level security, and project data access.',
          'Configured and troubleshot LAN, WAN, and Wi-Fi connectivity, including TCP/IP, DNS, network adapters, internet access, and domain connectivity.',
          'Managed endpoint security tools, antivirus installations, security updates, and Windows patching to maintain endpoint protection.',
          'Performed server health checks, infrastructure monitoring, backup verification, and preventive maintenance.',
        ],
      },
      {
        category: 'L2 Support, Hardware Rollout & Applications',
        points: [
          'Provided L2 technical support for hardware, software, operating system, application, and network issues, resolving incidents to minimize operational disruption.',
          'Deployed and maintained HP, Dell, Lenovo, Acer, and Compaq desktops and laptops, including OS imaging, reinstallation, software installation, and configuration.',
          'Installed and troubleshot local/network printers, scanners, webcams, modems, NICs, and other peripherals, including hardware, driver, and configuration issues.',
          'Installed and supported Microsoft Office, Microsoft Project, AutoCAD, CorelDRAW, and Adobe Photoshop.',
          'Supported Windows desktop operating systems from Windows XP through Windows 11, alongside Windows Server and Linux environments.',
          'Worked with end users and internal teams to resolve technical issues, manage service requests, and maintain day-to-day IT operations.',
        ],
      },
    ],
    allPoints: [
      'Supported Windows Server, Linux servers, and end-user computing environments, maintaining system availability, performance, security, and business continuity.',
      'Administered Samba Active Directory, including user account management, authentication, domain joining, access permissions, and centralized user administration.',
      'Maintained VMware virtualization environments, including virtual machine provisioning, configuration, monitoring, maintenance, and troubleshooting.',
      'Administered Zimbra Mail Server, including email account and mailbox management, user access, and email troubleshooting.',
      'Installed, configured, upgraded, and maintained Windows Server and Linux operating systems; performed OS deployment, patch management, updates, and preventive maintenance.',
      'Provided L2 technical support for hardware, software, operating system, application, and network issues, resolving incidents to minimize operational disruption.',
      'Managed file servers and shared storage, including shared folder creation, user permissions, file-level security, and project data access.',
      'Configured and troubleshot LAN, WAN, and Wi-Fi connectivity, including TCP/IP, DNS, network adapters, internet access, and domain connectivity.',
      'Managed endpoint security tools, antivirus installations, security updates, and Windows patching to maintain endpoint protection.',
      'Performed server health checks, infrastructure monitoring, backup verification, and preventive maintenance.',
      'Deployed and maintained HP, Dell, Lenovo, Acer, and Compaq desktops and laptops, including OS imaging, reinstallation, software installation, and configuration.',
      'Installed and troubleshot local/network printers, scanners, webcams, modems, NICs, and other peripherals, including hardware, driver, and configuration issues.',
      'Installed and supported Microsoft Office, Microsoft Project, AutoCAD, CorelDRAW, and Adobe Photoshop.',
      'Supported Windows desktop operating systems from Windows XP through Windows 11, alongside Windows Server and Linux environments.',
      'Worked with end users and internal teams to resolve technical issues, manage service requests, and maintain day-to-day IT operations.',
    ],
  },
];

export interface EarlierExperienceItem {
  title: string;
  organization: string;
  period: string;
  location: string;
  detail: string;
}

export const EARLIER_EXPERIENCE: EarlierExperienceItem[] = [
  {
    title: 'Computer Hardware Maintenance',
    organization: 'Daksh Academy · Full-time',
    period: 'Jul 2010 – Mar 2016 · 5 yrs 9 mos',
    location: 'Dhar, Madhya Pradesh · On-site',
    detail:
      'Maintained computer lab workstations, hardware diagnostics, OS setup, peripheral troubleshooting, and preventive system maintenance across academic computing facilities.',
  },
  {
    title: 'Hardware & Networking Support',
    organization: 'Logic Zone Computech Pvt. Ltd.',
    period: 'Jun 2014 – Jun 2015 · 1 yr 1 mo',
    location: 'Dhar, Madhya Pradesh',
    detail:
      'Delivered desktop hardware assembly, diagnostics, structured LAN cabling, and client networking support alongside field assignments with Tarmal Computer, Dhar.',
  },
];

export const ADDITIONAL_EXPERIENCE: {
  title: string;
  detail: string;
  context: string;
}[] = [
  {
    title: 'Client LAN Deployments',
    detail:
      'Configured LAN networks for client environments, including Bajaj Allianz and Dhar Polytechnic College.',
    context: 'Enterprise & Campus Networking',
  },
  {
    title: 'Field Hardware & Networking',
    detail:
      'Provided hardware and networking support at Tarmal Computer, Dhar, alongside structured workstation troubleshooting.',
    context: 'Field Technical Operations',
  },
  {
    title: 'Campus Event & AV/IT Coordination',
    detail:
      'Coordinated technical requirements for school and college annual functions and campus events, including event setup, AV/IT coordination, and on-site troubleshooting.',
    context: 'Live Event Infrastructure',
  },
  {
    title: 'Community Technical Volunteering',
    detail:
      'Volunteered at community and social technical events, assisting with planning, setup, and live technical support.',
    context: 'Community Engagement',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Science',
    shortCode: 'M.Sc.',
    institution: 'Master Mind Computer, Indore',
    affiliation: 'Affiliated to M.C.U. Bhopal',
    year: '2015',
  },
  {
    degree: 'Post Graduate Diploma in Computer Application',
    shortCode: 'PGDCA',
    institution: 'Hard Zone Institute, Dhar',
    affiliation: 'Affiliated to M.M.Y.V.V.',
    year: '2013',
  },
  {
    degree: 'Bachelor of Computer Application',
    shortCode: 'BCA',
    institution: 'Vinayaka Mission University (V.M.U.)',
    affiliation: 'Undergraduate Degree',
    year: '2012',
  },
  {
    degree: 'Diploma in Computer Science',
    shortCode: 'Diploma',
    institution: 'Dhar Polytechnic College, Dhar',
    affiliation: 'Affiliated to R.G.P.V.',
    year: '2009',
  },
  {
    degree: 'Secondary School (10th Standard)',
    shortCode: 'SSC',
    institution: 'Govt. Anand Higher Secondary School',
    affiliation: 'Dhar, Madhya Pradesh',
    year: '2005',
  },
];
