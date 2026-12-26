import { Dictionary } from './dictionary.model';

export const EN: Dictionary = {
  ogLocale: 'en_GB',
  a11y: {
    skipToContent: 'Skip to main content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchLanguage: 'Switch language',
    toggleTheme: 'Switch between light and dark theme',
  },
  nav: {
    home: 'Home',
    about: 'About',
    research: 'Research',
    projects: 'Projects',
    experience: 'Experience',
    blog: 'Blog',
    contact: 'Contact',
  },
  seo: {
    home: {
      title: 'Brice Arléon ZEMTSOP NDADJI | Research Engineer in Distributed Systems',
      description:
        'Research engineer and PhD student at Inria and the University of Lille. Distributed systems, microservices, dynamic reconfiguration and cloud optimisation. Author of the AdaptiFlow framework.',
    },
    about: {
      title: 'About | Brice Arléon ZEMTSOP NDADJI',
      description:
        'The path of Brice Arléon ZEMTSOP NDADJI, research engineer in distributed systems: PhD at Inria and the University of Lille, 6+ years of software engineering, values and education.',
    },
    research: {
      title: 'Research: reconfiguration of distributed systems | Brice Arléon ZEMTSOP NDADJI',
      description:
        'My work on dynamic reconfiguration and self-adaptation of microservices in the cloud: AdaptiFlow, Adaptable TeaStore and scientific publications.',
    },
    projects: {
      title: 'Projects | Brice Arléon ZEMTSOP NDADJI',
      description:
        'Research frameworks for self-adaptive microservices and platforms shipped in industry: AdaptiFlow, Adaptable TeaStore and more than 20 projects.',
    },
    experience: {
      title: 'Professional Experience | Brice Arléon ZEMTSOP NDADJI',
      description:
        'The career of Brice Arléon ZEMTSOP NDADJI: research engineer then PhD student at Inria, after 6+ years as Software Engineer and Team Lead on microservice architectures.',
    },
    blog: {
      title: 'Blog | Brice Arléon ZEMTSOP NDADJI',
      description:
        'Articles on distributed systems, self-adaptive microservices, reconfiguration in the cloud and behind the scenes of a PhD.',
    },
    contact: {
      title: 'Contact & Book a Meeting | Brice Arléon ZEMTSOP NDADJI',
      description:
        'Contact Brice Arléon ZEMTSOP NDADJI about a distributed systems or microservices project, a research collaboration or a technical conversation.',
    },
    notFound: {
      title: 'Page not found | Brice Arléon ZEMTSOP NDADJI',
      description: 'The requested page does not exist or has been moved.',
    },
  },
  common: {
    backHome: 'Back to home',
    breadcrumbHome: 'Home',
  },
  blog: {
    title: 'Thoughts & insights',
    lead: 'Distributed systems, self-adaptive microservices and behind the scenes of my PhD, explained simply.',
    filters: {
      all: 'All',
      research: 'Research',
      popular: 'Popular science',
      phd: 'PhD Journey',
      tech: 'Tech & Dev',
      life: 'Life & Integration',
    },
    latest: 'Latest articles',
    all: 'All articles',
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has been moved.',
  },
  footer: { rights: 'All rights reserved.', madeIn: 'Made with ♥ in Lille, France' },
};
