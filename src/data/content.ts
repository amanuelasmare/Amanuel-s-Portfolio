import type {
  Certificate,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from './types';

export const profile: Profile = {
  name: 'Amanuel Asmare Tegegne',
  locationKey: 'profile.location',
  roleKeys: ['profile.role.fullStack', 'profile.role.networkAdmin', 'profile.role.computerScientist'],
  introKey: 'about.intro',
  links: [
    {
      id: 'github',
      url: 'https://github.com/amanuelasmare',
      labelKey: 'link.github',
      ariaLabelKey: 'aria.openGitHub',
      external: true,
    },
    {
      id: 'linkedin',
      url: 'https://www.linkedin.com/in/amanuel-asmare/',
      labelKey: 'link.linkedin',
      ariaLabelKey: 'aria.openLinkedIn',
      external: true,
    },
  ],
  email: null,
  cvAvailable: false,
  portraitUrl: null,
  availabilityKey: null,
};

export const experiences: Experience[] = [
  {
    id: 'network-administrator',
    kind: 'job',
    organisation: 'Addis Mesob One Center Digital Governmental Service',
    roleKey: 'experience.role.networkAdmin',
    dates: {
      startKey: 'experience.date.networkAdmin.start',
      endKey: 'experience.date.present',
    },
    technologies: ['Windows Server', 'Routers', 'Switches', 'Wireless access points'],
    responsibilities: [
      'experience.responsibility.networkConfiguration',
      'experience.responsibility.networkTroubleshooting',
      'experience.responsibility.computerMaintenance',
      'experience.responsibility.internetConnectivity',
      'experience.responsibility.userSupport',
      'experience.responsibility.serverAdministration',
      'experience.responsibility.networkDevices',
      'experience.responsibility.windowsServer',
    ],
  },
  {
    id: 'it-teacher',
    kind: 'job',
    organisation: 'Bethel Primary and Medium School',
    roleKey: 'experience.role.itTeacher',
    dates: {
      startKey: 'experience.date.itTeacher.start',
      endKey: 'experience.date.itTeacher.end',
    },
    responsibilities: [
      'experience.responsibility.teachingFundamentals',
      'experience.responsibility.computerTroubleshooting',
      'experience.responsibility.lessonPreparation',
      'experience.responsibility.studentProjects',
      'experience.responsibility.schoolItNeeds',
    ],
  },
  {
    id: 'data-encoder',
    kind: 'job',
    organisation: 'Zentiyad PLC',
    roleKey: 'experience.role.dataEncoder',
    responsibilities: ['experience.responsibility.dataEncoding'],
  },
  {
    id: 'volunteer-mekdela',
    kind: 'volunteer',
    organisation: 'Mekdela Woreda Youth Office',
    roleKey: 'experience.role.volunteer',
    responsibilities: ['experience.responsibility.conservation'],
  },
];

export const education: Education[] = [
  {
    id: 'bsc-computer-science',
    degreeKey: 'education.degree.bscComputerScience',
    institution: 'Kotebe University of Education',
    graduationKey: 'education.date.july2024',
  },
];

export const certificates: Certificate[] = [
  { id: 'ai-fundamentals', nameKey: 'certificate.aiFundamentals', issuer: 'Ethiocoders' },
  { id: 'data-science-fundamental', nameKey: 'certificate.dataScienceFundamental', issuer: 'Ethiocoders' },
  { id: 'programming-fundamental', nameKey: 'certificate.programmingFundamental', issuer: 'Ethiocoders' },
  { id: 'android-development', nameKey: 'certificate.androidDevelopment', issuer: 'Ethiocoders' },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'software-development',
    titleKey: 'skills.category.softwareDevelopment',
    skills: [
      { id: 'html', name: 'HTML', status: 'current' },
      { id: 'css', name: 'CSS', status: 'current' },
      { id: 'javascript', name: 'JavaScript', status: 'current' },
      { id: 'react', name: 'React', status: 'current' },
      { id: 'nodejs', name: 'Node.js', status: 'current' },
      { id: 'expressjs', name: 'Express.js', status: 'current' },
      { id: 'sql', name: 'SQL', status: 'current' },
      { id: 'git', name: 'Git', status: 'current' },
    ],
  },
  {
    id: 'networking-it',
    titleKey: 'skills.category.networkingAndIt',
    skills: [
      { id: 'network-administration', name: 'network administration', status: 'current' },
      { id: 'network-troubleshooting', name: 'network troubleshooting', status: 'current' },
      { id: 'computer-maintenance', name: 'computer maintenance', status: 'current' },
      { id: 'technical-support', name: 'technical support', status: 'current' },
      { id: 'network-configuration', name: 'network configuration', status: 'current' },
      { id: 'server-administration', name: 'server administration', status: 'current' },
      { id: 'windows-server', name: 'Windows server environments', status: 'current' },
    ],
  },
  {
    id: 'currently-learning',
    titleKey: 'skills.category.currentlyLearning',
    skills: [{ id: 'python', name: 'Python', status: 'learning' }],
  },
];

export const projects: Project[] = [
  {
    id: 'daily-report-management-system',
    nameKey: 'project.dailyReport.name',
    status: 'under-development',
    statusKey: 'project.status.underDevelopment',
    technologies: ['React', 'Node.js', 'Express.js', 'SQL'],
    roleKey: null,
    organisation: null,
    summaryKey: 'project.dailyReport.summary',
    problemKey: 'project.dailyReport.problem',
    solutionKey: 'project.dailyReport.solution',
    screenshot: null,
  },
];
