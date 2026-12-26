// Dans `about`, le texte entre **double astérisques** s'affiche en gras.

export const SOCIAL = {
  github: 'https://github.com/DjafarouAbdou909',
  linkedin: 'https://www.linkedin.com/in/djafarou/',
};

export const about = {
  fr: [
    "Je suis étudiant en **Intelligence Artificielle à l'Institut CERCO**, passionné par le Machine Learning. Je participe à des compétitions de data science, avec une **1ère place** en détection d'intrusion réseau sur Sekcoder, et je construis des applications IA concrètes, comme **AGRI-BOT**, un assistant agricole sur WhatsApp (**2ème place** en hackathon, projet retenu pour incubation).",
    "En dehors du code, je suis **formateur Python**, **jeune blogueur UNICEF** et membre du **club robotique**.",
  ],
  en: [
    "I'm an **Artificial Intelligence student at Institut CERCO**, passionate about Machine Learning. I take part in data science competitions, with a **1st place** in network intrusion detection on Sekcoder, and I build practical AI applications such as **AGRI-BOT**, a farming assistant on WhatsApp (**2nd place** at a hackathon, selected for incubation).",
    "Outside of code, I'm a **Python trainer**, a **UNICEF young blogger** and a **robotics club** member.",
  ],
};

// La plus récente en premier.
export const experience = [
  {
    initials: 'OM',
    company: 'Orange Money CI',
    role: {
      fr: 'Développeur logiciel · Stage',
      en: 'Software Developer · Internship',
    },
    period: { fr: 'déc. 2026 – aujourd\'hui', en: 'Dec 2026 – Present' },
    tasks: {
      fr: [
        'Développement d\'API REST avec Node.js, Express et MongoDB.',
        'Gestion de l\'authentification avec JWT et des rôles utilisateurs.',
        'Garantie de l\'idempotence des transactions : une même opération envoyée deux fois n\'est exécutée qu\'une seule fois.',
        'Documentation des API avec Swagger.',
        'Tests des API avec Postman.',
        'Analyse des logs.',
      ],
      en: [
        'Building REST APIs with Node.js, Express and MongoDB.',
        'Handling authentication with JWT and user roles.',
        'Ensuring transaction idempotency: the same operation sent twice is executed only once.',
        'Documenting APIs with Swagger.',
        'Testing APIs with Postman.',
        'Analyzing logs.',
      ],
    },
  },
  {
    initials: 'AX',
    company: 'AethexAI Côte d\'Ivoire',
    role: {
      fr: 'Annotateur de données · français ivoirien · Freelance, à distance',
      en: 'Data Annotator · Ivorian French · Freelance, remote',
    },
    period: { fr: 'nov. 2026 – aujourd\'hui', en: 'Nov 2026 – Present' },
    tasks: {
      fr: [
        'Annotation et classification de données linguistiques en français ivoirien.',
        'Transcription et analyse d\'enregistrements audio.',
        'Identification des tournures, expressions et particularités du français ivoirien.',
        'Contribution à la création et à l\'amélioration de jeux de données pour des systèmes d\'IA.',
        'Contrôle de la qualité, de l\'exactitude et de la cohérence des annotations.',
      ],
      en: [
        'Annotating and classifying linguistic data in Ivorian French.',
        'Transcribing and analyzing audio recordings.',
        'Identifying linguistic patterns, expressions, and specific characteristics of Ivorian French.',
        'Contributing to the development and improvement of datasets for AI systems.',
        'Ensuring data quality, accuracy, and consistency throughout the annotation process.',
      ],
    },
  },
  {
    initials: 'AH',
    company: 'ATLAX HOLDING',
    role: {
      fr: 'Développeur Fullstack · Freelance',
      en: 'Fullstack Developer · Freelance',
    },
    period: { fr: 'juil. 2026 – aujourd\'hui', en: 'Jul 2026 – Present' },
    tasks: {
      fr: [
        'Conception et développement de Central, une application SaaS multi-tenant de gestion pour les PME et les commerçants : ventes, stocks, clients, finances, gestion d\'équipe et tâches.',
        'Déployée en production et utilisée au quotidien.',
      ],
      en: [
        'Design and development of Central, a multi-tenant SaaS management application for SMEs and retailers, covering sales, inventory, customers, finances, team management, and tasks.',
        'Deployed to production and used daily.',
      ],
    },
  },
];

// `link` est facultatif.
export const achievements = [
  {
    icon: '🥈',
    title: { fr: 'Global Nominee · NASA Space Apps Challenge 2026', en: 'Global Nominee · NASA Space Apps Challenge 2026' },
    subtitle: {
      fr: '2ème place à Abidjan, équipe CODEX AFRICA · Field Shift : adapter les exploitations agricoles grâce aux données de la NASA',
      en: '2nd place in Abidjan, team CODEX AFRICA · Field Shift: Adapting Farms with NASA Data',
    },
    tag: 'NASA',
  },
  {
    icon: '🥇',
    title: { fr: '1ère place · Détection d\'intrusion réseau', en: '1st place · Network intrusion detection' },
    subtitle: { fr: 'Compétition ML Sekcoder · Macro F1 = 0.6486', en: 'Sekcoder ML competition · Macro F1 = 0.6486' },
    tag: 'Sekcoder',
    link: 'https://github.com/DjafarouAbdou909/network-intrusion-detection',
  },
  {
    icon: '🥈',
    title: { fr: '2ème place · AGRI-BOT', en: '2nd place · AGRI-BOT' },
    subtitle: { fr: 'Hackathon · projet retenu pour incubation', en: 'Hackathon · selected for incubation' },
    tag: 'Hackathon',
    link: 'https://wa.me/22505769807?text=Bonjour%2C%20je%20teste%20AGRI-BOT%20%F0%9F%8C%B1',
  },
  {
    icon: '🥈',
    title: { fr: '2ème place · Hackathon AI Collective × MLH', en: '2nd place · AI Collective × MLH Hackathon' },
    subtitle: { fr: 'Hackathon AI Collective × Major League Hacking', en: 'AI Collective × Major League Hacking hackathon' },
    tag: 'MLH',
  },
  {
    icon: '🥈',
    title: { fr: '2ème place · Plateforme Campus', en: '2nd place · Campus Platform' },
    subtitle: { fr: 'Hackathon · application web réalisée en équipe', en: 'Hackathon · web app built as a team' },
    tag: 'Hackathon',
    link: 'https://github.com/studentcomputerscience05-web/gp3code',
  },
  {
    icon: '🥉',
    title: { fr: '3ème place · Hackathon M Studio × Aethex', en: '3rd place · M Studio × Aethex Hackathon' },
    subtitle: { fr: 'Hackathon M Studio × Aethex', en: 'M Studio × Aethex hackathon' },
    tag: 'Aethex',
  },
  {
    icon: '🎖️',
    title: { fr: '4ème place · Google Developer Club', en: '4th place · Google Developer Club' },
    subtitle: { fr: 'Compétition du Google Developer Club', en: 'Google Developer Club competition' },
    tag: 'Google',
  },
  {
    icon: '🏅',
    title: { fr: 'Finaliste · Hackathon World Data Lab', en: 'Finalist · World Data Lab Hackathon' },
    subtitle: { fr: 'Vulnérabilité des jeunes sur le marché du travail ivoirien', en: "Youth labour market vulnerability in Côte d'Ivoire" },
    tag: 'World Data Lab',
    link: 'https://github.com/DjafarouAbdou909/hackathon-wdl-cote-divoire',
  },
];

export const education = [
  {
    initials: 'IC',
    school: 'Institut CERCO',
    degree: { fr: 'Intelligence Artificielle', en: 'Artificial Intelligence' },
    period: { fr: 'En cours', en: 'Ongoing' },
  },
];

export const skills = [
  'Python', 'Scikit-learn', 'LightGBM', 'Pandas', 'GeoPandas', 'Matplotlib', 'Seaborn', 'SciPy',
  'Statsmodels', 'Streamlit', 'CRISP-DM', 'Django', 'Celery', 'PostgreSQL', 'HTMX', 'Tailwind',
  'JavaScript', 'HTML/CSS', 'Claude API', 'Groq', 'Gemini', 'WhatsApp API',
];
