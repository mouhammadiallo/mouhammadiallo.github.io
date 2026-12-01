// Contenu du portfolio — source : CV LaTeX (version novembre 2026).

export const profile = {
  name: "Mouhammad DIALLO",
  role: "Administrateur réseaux & systèmes",
  tagline: "Ingénieur informatique — réseaux, systèmes, sécurité et développement web",
  location: "Guédiawaye, Dakar — Sénégal",
  email: "scyx.09@gmail.com",
  linkedin: "https://linkedin.com/in/diallomouhammad",
  github: "https://github.com/mouhammadiallo",
  cv: "/assets/docu/cv_Mouhammad_DIALLO.pdf",
  photo: "/assets/images/profile.jpg",
  summary:
    "Diplômé en Ingénierie Informatique de l'Université Assane Seck de Ziguinchor, je conçois des solutions numériques complètes : de l'application web au déploiement de l'infrastructure réseau qui l'héberge.",
  summary2:
    "Cette double compétence, développement logiciel et administration systèmes et réseaux, me permet de comprendre un projet dans sa globalité et d'apporter des réponses fiables, sécurisées et adaptées aux besoins réels. Je m'oriente vers l'intelligence artificielle appliquée à la cybersécurité.",
}

export const stats = [
  { value: "7", label: "projets académiques et personnels" },
  { value: "4e", label: "Orange Summer Challenge 2025 (national)" },
  { value: "30+", label: "technologies pratiquées" },
  { value: "3", label: "langues parlées" },
]

export type Category = "reseaux" | "dev" | "data"

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Tous" },
  { id: "reseaux", label: "Réseaux & sécurité" },
  { id: "dev", label: "Développement" },
  { id: "data", label: "Données & algorithmique" },
]

export type Project = {
  title: string
  category: Category
  kicker: string
  description: string
  tags: string[]
  link?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: "CampusConnect",
    category: "dev",
    kicker: "Réseau social universitaire",
    description:
      "Plateforme communautaire pour les étudiants de l'UASZ : fil d'actualité, ressources et événements, messagerie directe et de groupe en temps réel, petites annonces, profils et modération. Monolithe modulaire avec authentification JWT et rôles.",
    tags: ["Spring Boot", "React", "TypeScript", "MongoDB", "JWT", "WebSocket"],
    link: "https://github.com/mouhammadiallo/CampusConnect",
    featured: true,
  },
  {
    title: "Portail captif Wi-Fi",
    category: "reseaux",
    kicker: "Authentification centralisée",
    description:
      "pfSense pour le contrôle d'accès et FreeRADIUS pour l'authentification centralisée des utilisateurs. Interface d'administration : comptes, statistiques de connexion, journalisation et règles de pare-feu.",
    tags: ["pfSense", "FreeRADIUS", "Flask", "MySQL", "VMware"],
    featured: true,
  },
  {
    title: "Infrastructure réseau sécurisée",
    category: "reseaux",
    kicker: "Administration Linux",
    description:
      "Services d'infrastructure sous Linux : Apache, DNS, DHCP, FTP, Samba et NFS. Gestion des utilisateurs, automatisation par scripts Bash et sécurisation des accès.",
    tags: ["Linux", "Apache", "BIND", "DHCP", "Samba", "NFS", "Bash"],
  },
  {
    title: "Communication unifiée",
    category: "reseaux",
    kicker: "VoIP, messagerie, courriel",
    description:
      "Téléphonie IP avec Asterisk (SIP), messagerie instantanée Prosody (XMPP) et courriel Postfix/Dovecot, validés par des tests d'appels, de messages et d'envoi de courriels.",
    tags: ["Asterisk", "SIP", "XMPP", "Postfix", "Dovecot"],
  },
  {
    title: "Location de véhicules",
    category: "dev",
    kicker: "Application web full-stack",
    description:
      "Réservations, clients, véhicules, contrats et disponibilités. Architecture MVC en PHP, base MySQL normalisée (Merise), authentification et interface responsive.",
    tags: ["PHP", "MySQL", "MVC", "JavaScript"],
  },
  {
    title: "Moteur de routage réseau",
    category: "data",
    kicker: "Algorithmique en C",
    description:
      "Recherche de routes fondée sur des tables de hachage avec gestion des collisions : insertion, suppression et recherche en temps quasi constant, allocation mémoire maîtrisée.",
    tags: ["C", "Tables de hachage", "Pointeurs"],
  },
  {
    title: "Analyse décisionnelle",
    category: "data",
    kicker: "Données d'entreprise",
    description:
      "Nettoyage, transformation et exploration de jeux de données volumineux, indicateurs et visualisations pour éclairer la prise de décision.",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter"],
  },
]

export type SkillGroup = {
  title: string
  description: string
  items: { name: string; logo?: string }[]
  wide?: boolean
}

const l = (name: string, file?: string) => ({ name, logo: file ? `/assets/logos/${file}.svg` : undefined })

export const skills: SkillGroup[] = [
  {
    title: "Réseaux, systèmes & sécurité",
    description:
      "Serveurs Linux, architectures d'entreprise (VLAN, OSPF, BGP, EIGRP, NAT, VPN), pare-feu, contrôle d'accès et annuaires.",
    items: [
      l("Linux", "linux"), l("Apache", "apache"), l("pfSense", "pfsense"), l("FreeRADIUS"),
      l("Active Directory"), l("LDAP"), l("Asterisk", "asterisk"), l("XMPP", "xmpp"),
      l("Dovecot", "dovecot"), l("Packet Tracer"), l("GNS3"),
    ],
    wide: true,
  },
  {
    title: "Développement web",
    description: "Interfaces modernes et responsives, applications dynamiques.",
    items: [l("React", "react"), l("JavaScript", "javascript"), l("Vite", "vite"), l("Tailwind", "tailwindcss"), l("HTML5", "html5"), l("CSS3", "css3"), l("Bootstrap", "bootstrap"), l("PHP", "php"), l("Flask", "flask")],
  },
  {
    title: "Programmation",
    description: "C (mémoire, structures de données), Java orienté objet, scripts Python et Bash.",
    items: [l("C", "c"), l("Java", "java"), l("Python", "python"), l("Bash", "bash")],
  },
  {
    title: "Bases de données",
    description: "Modélisation Merise, SQL avancé, administration des droits.",
    items: [l("MySQL", "mysql"), l("PostgreSQL", "postgresql")],
  },
  {
    title: "DevOps & virtualisation",
    description: "Git Flow, intégration continue, environnements virtualisés.",
    items: [l("Git", "git"), l("GitHub", "github"), l("GitHub Actions", "githubactions"), l("GitLab", "gitlab"), l("VirtualBox", "virtualbox"), l("VMware", "vmware")],
  },
  {
    title: "Mobile & données",
    description: "Android natif et Flutter ; analyse et visualisation de données.",
    items: [l("Android Studio", "androidstudio"), l("Flutter"), l("Pandas", "pandas"), l("NumPy", "numpy"), l("Jupyter", "jupyter")],
  },
  {
    title: "Gestion de projet & outils",
    description: "Scrum, Kanban, Gantt, PERT ; maquettage et documents professionnels.",
    items: [l("Figma", "figma"), l("Canva", "canva"), l("LaTeX", "latex"), l("VS Code", "vscode"), l("IntelliJ IDEA", "intellijidea")],
    wide: true,
  },
]

export const timeline = [
  {
    date: "Avr. 2024 — Nov. 2026",
    title: "Licence Ingénierie Informatique",
    place: "Université Assane Seck de Ziguinchor",
    detail: "Licence Sciences et Technologies, mention Informatique. Diplômé.",
    type: "Formation",
  },
  {
    date: "Avril 2026",
    title: "Tuteur en algorithmique et programmation",
    place: "Licence 1 Ingénierie Informatique, UASZ",
    detail: "Séances de tutorat pour les étudiants de première année.",
    type: "Expérience",
  },
  {
    date: "2025",
    title: "Orange Summer Challenge — 4e place nationale",
    place: "Hackathon",
    detail: "Classé 4e au niveau national.",
    type: "Distinction",
  },
  {
    date: "Juillet 2023",
    title: "Baccalauréat série T2",
    place: "Lycée Technique Seydina Limamou Laye, Guédiawaye",
    detail: "Électronique et électrotechnique.",
    type: "Formation",
  },
]

export const certifications = [
  { title: "Introduction to HTML5", issuer: "Coursera — University of Michigan", file: "/assets/docu/Coursera 6OFQJ05W5NHC.pdf" },
  { title: "Marketing digital", issuer: "Force-N", file: "/assets/docu/Certificat.pdf" },
]

export const languages = [
  { name: "Wolof", level: "Langue maternelle" },
  { name: "Français", level: "Courant" },
  { name: "Anglais", level: "B1 — documentation technique" },
]
