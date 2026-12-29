// All site copy lives here. Edit this file to update the site.
import switchImage from './assets/switch.jpg'
import pokemonImage from './assets/pokemon.jpg'

const DEV_PROJECTS = 'https://maxsaunders.github.io/dev-projects/#'

export const links = {
  email: 'saunders.max.k@gmail.com',
  linkedin: 'https://www.linkedin.com/in/max-saunders-09804b153/',
  github: 'https://github.com/MaxSaunders',
  resume: '/Max-Saunders-Resume.pdf',
  devProjects: `${DEV_PROJECTS}/`,
}

export const work = [
  {
    title: 'A portal for insurance agents',
    company: 'Asurion',
    body: 'I led the design and development of a new portal where agents register and manage their clients. Alongside it, I led the company-wide move to Cypress testing, shared UI libraries and blue/green deployments.',
  },
  {
    title: 'One service for every email',
    company: 'Auto Data Direct',
    body: 'I designed the service that sent and tracked all email from the company’s projects, and led work on lien management, state integrations and reporting. The products reached millions of users.',
  },
]

export const experience = [
  {
    company: 'Caylent',
    about: 'AWS and software consulting',
    roles: [
      {
        title: 'Cloud Architect',
        dates: 'May 2026 to present',
        points: [
          'Architect AWS solutions and lead a three-person development team from design through launch.',
          'Act as the main technical contact for clients, turning their requirements into plans the team can build from.',
          'Delivered work that led customers to re-sign, with new contracts worth millions of dollars.',
        ],
      },
      {
        title: 'Senior Software Engineer, Cloud Native Applications',
        dates: 'Mar 2024 to May 2026',
        points: [
          'Built full-stack apps for multiple clients with React, TypeScript, Node.js, Python and .NET on AWS.',
          'Automated data processing with Bedrock, Bedrock Data Automation, Transcribe and Rekognition.',
        ],
      },
    ],
  },
  {
    company: 'Mission Cloud Services',
    about: 'AWS and software consulting',
    roles: [
      {
        title: 'Software Engineer, AppDev',
        dates: 'Dec 2022 to Mar 2024',
        points: [
          'Led a three-person team building full-stack apps for retail, AI, data storage and transport clients.',
          'Designed cloud architectures and CI/CD pipelines on AWS and Azure.',
        ],
      },
    ],
  },
  {
    company: 'Asurion',
    about: 'Electronic device insurance',
    roles: [
      {
        title: 'Software Engineer 2, Platform',
        dates: 'Apr 2022 to Dec 2022',
        points: ['Led the new agent portal and company-wide adoption of Cypress and shared UI libraries.'],
      },
    ],
  },
  {
    company: 'Auto Data Direct',
    about: 'DMV and state portal provider',
    roles: [
      {
        title: 'Software Developer, Full Stack',
        dates: 'Jul 2020 to Apr 2022',
        points: ['Led projects in lien management, state integrations and reporting. Named Rookie of the Year.'],
      },
    ],
  },
]

export const projects = [
  {
    title: 'Nintendo Switch home screen',
    body: 'A working recreation of the console’s menu, joysticks and buttons included.',
    href: `${DEV_PROJECTS}/nintendo`,
    image: switchImage,
    alt: 'A handheld Nintendo Switch drawn in the browser, showing a row of game covers',
  },
  {
    title: 'Name That Pokémon',
    body: 'Guess the Pokémon, pick your generations, and keep a streak going for the high-score table.',
    href: `${DEV_PROJECTS}/pokemon/v1`,
    image: pokemonImage,
    alt: 'The game’s start screen, with generation pickers and easy and hard buttons',
  },
]

export const moreProjects = [
  { title: 'Daily Waffle', href: `${DEV_PROJECTS}/waffle` },
  { title: 'Weather', href: `${DEV_PROJECTS}/weather` },
  { title: 'Random team generator', href: `${DEV_PROJECTS}/randomTeam` },
  { title: 'Data table', href: `${DEV_PROJECTS}/table` },
]

export const background = [
  { label: 'Languages and frameworks', text: 'TypeScript, JavaScript, Python, Java, SQL, React, Next.js, Angular, Node.js, .NET' },
  { label: 'Cloud', text: 'AWS (Lambda, Step Functions, RDS, EC2, Cognito), Azure, Terraform, AWS CDK, Docker, CI/CD' },
  { label: 'AI services', text: 'Amazon Bedrock, Bedrock Data Automation, Transcribe, Rekognition' },
  { label: 'Data and testing', text: 'PostgreSQL, DynamoDB, OpenSearch, Cypress, Playwright, Jest' },
  { label: 'Certifications', text: 'AWS Solutions Architect – Associate, AWS Developer – Associate, AWS Cloud Practitioner, Claude Certified Associate – Foundations' },
  { label: 'Education', text: 'BS in Computer Science, Florida Polytechnic University, 2020. Minor in Information Assurance and Cyber Security.' },
]
