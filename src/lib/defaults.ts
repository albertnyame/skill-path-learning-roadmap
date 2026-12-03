import type { SkillPath } from '@/types';
import { mk, mks } from './builder';

export function defaultPaths(): SkillPath[] {
  return [
    {
      id: 'path_frontend_web',
      title: 'Frontend Web Developer',
      category: 'Engineering',
      description:
        'Go from zero to building responsive, interactive web apps with modern frontend tooling. Inspired by roadmap.sh/frontend.',
      accent: 'cyan',
      createdAt: Date.now(),
      milestones: mks([
        {
          title: 'Internet & Web Fundamentals',
          description: 'How the web works: browsers, DNS, HTTP, and the request/response cycle.',
          estimatedHours: 5,
          subSkills: ['How browsers render pages', 'DNS & domains', 'HTTP request/response', 'Hosting & static sites'],
          resources: [
            { title: 'MDN: How the Web works', url: 'https://developer.mozilla.org/en-US/docs/Learn/Common_questions/How_does_the_Internet_work' },
            { title: 'roadmap.sh: Frontend', url: 'https://roadmap.sh/frontend' },
          ],
          status: 'completed',
        },
        {
          title: 'HTML & Semantic Markup',
          description: 'Structure pages with semantic, accessible HTML5 elements and forms.',
          estimatedHours: 7,
          subSkills: ['Semantic HTML5 tags', 'Forms & validation', 'Accessibility (a11y) basics', 'SEO meta tags'],
          resources: [
            { title: 'MDN: HTML basics', url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML' },
            { title: 'web.dev: Accessibility', url: 'https://web.dev/learn/accessibility' },
          ],
          status: 'completed',
        },
        {
          title: 'CSS & Modern Layout',
          description: 'Style pages with Flexbox, Grid, responsive units, and a solid design foundation.',
          estimatedHours: 10,
          subSkills: ['Flexbox & CSS Grid', 'Responsive media queries', 'CSS variables & specificity', 'Animations & transitions'],
          resources: [
            { title: 'CSS Tricks: Complete Guide to Flexbox', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/' },
            { title: 'CSS Tricks: Complete Guide to Grid', url: 'https://css-tricks.com/snippets/css/complete-guide-grid/' },
            { title: 'web.dev: Learn CSS', url: 'https://web.dev/learn/css' },
          ],
          status: 'in_progress',
        },
        {
          title: 'JavaScript ES6+',
          description: 'Master modern JavaScript: syntax, the DOM, events, and async programming.',
          estimatedHours: 16,
          subSkills: ['Variables, scope & closures', 'DOM manipulation & events', 'Promises & async/await', 'Fetch & APIs', 'Array methods (map/filter/reduce)'],
          resources: [
            { title: 'MDN: JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
            { title: 'javascript.info', url: 'https://javascript.info/' },
            { title: 'You Dont Know JS (book)', url: 'https://github.com/getify/You-Dont-Know-JS' },
          ],
        },
        {
          title: 'Package Managers & Build Tools',
          description: 'Manage dependencies and bundle code with npm, Vite, and friends.',
          estimatedHours: 6,
          subSkills: ['npm & package.json', 'Vite & esbuild', 'ESLint & Prettier', 'Node basics for tooling'],
          resources: [
            { title: 'Vite guide', url: 'https://vitejs.dev/guide/' },
            { title: 'npm docs', url: 'https://docs.npmjs.com/' },
          ],
        },
        {
          title: 'React Foundations',
          description: 'Build component-based UIs with hooks, props, and state.',
          estimatedHours: 18,
          subSkills: ['Components & props', 'useState & useEffect', 'Lifting state up', 'Conditional rendering & lists', 'React Router basics'],
          resources: [
            { title: 'React: Learn', url: 'https://react.dev/learn' },
            { title: 'Epic React', url: 'https://epicreact.dev/' },
            { title: 'React Router docs', url: 'https://reactrouter.com/' },
          ],
        },
        {
          title: 'State Management',
          description: 'Manage complex state with context, reducers, and data fetching libraries.',
          estimatedHours: 8,
          subSkills: ['Context API', 'useReducer', 'TanStack Query', 'Zustand / Redux Toolkit'],
          resources: [
            { title: 'TanStack Query docs', url: 'https://tanstack.com/query/latest' },
            { title: 'Redux Toolkit docs', url: 'https://redux-toolkit.js.org/' },
          ],
        },
        {
          title: 'Tailwind CSS & UI Polish',
          description: 'Style rapidly with a utility-first workflow and build a polished design system.',
          estimatedHours: 7,
          subSkills: ['Utility classes', 'Responsive variants', 'Theme customization', 'Dark mode & components'],
          resources: [
            { title: 'Tailwind CSS docs', url: 'https://tailwindcss.com/docs' },
            { title: 'shadcn/ui', url: 'https://ui.shadcn.com/' },
          ],
        },
        {
          title: 'Web Performance',
          description: 'Make sites fast and smooth with Core Web Vitals and optimization techniques.',
          estimatedHours: 9,
          subSkills: ['Core Web Vitals (LCP, CLS, INP)', 'Code splitting & lazy loading', 'Image optimization', 'Bundle analysis'],
          resources: [
            { title: 'web.dev: Performance', url: 'https://web.dev/performance/' },
            { title: 'Lighthouse docs', url: 'https://developer.chrome.com/docs/lighthouse/overview' },
          ],
        },
        {
          title: 'Testing & Deployment',
          description: 'Ship with confidence using tests, CI, and modern hosting.',
          estimatedHours: 8,
          subSkills: ['Vitest & Jest', 'React Testing Library', 'Playwright E2E', 'CI/CD & Vercel/Netlify'],
          resources: [
            { title: 'Vitest docs', url: 'https://vitest.dev/' },
            { title: 'Playwright docs', url: 'https://playwright.dev/' },
            { title: 'Vercel docs', url: 'https://vercel.com/docs' },
          ],
        },
      ]),
    },
    {
      id: 'path_uiux_master',
      title: 'UI/UX Design Master',
      category: 'Design',
      description:
        'Learn the end-to-end product design process, from principles to shipped design systems.',
      accent: 'violet',
      createdAt: Date.now(),
      milestones: mks([
        {
          title: 'Design Principles & Theory',
          description: 'The timeless foundations of good visual and interaction design.',
          estimatedHours: 8,
          subSkills: ['Hierarchy & contrast', 'Alignment & spacing', 'Color theory & palettes', 'Typography pairing', 'Gestalt principles'],
          resources: [
            { title: 'Refactoring UI', url: 'https://www.refactoringui.com/' },
            { title: 'Laws of UX', url: 'https://lawsofux.com/' },
            { title: 'Practical Typography', url: 'https://practicaltypography.com/' },
          ],
          status: 'completed',
        },
        {
          title: 'UX Writing & Content',
          description: 'Write clear, human copy that guides users through your product.',
          estimatedHours: 4,
          subSkills: ['Voice & tone', 'Microcopy', 'Error & empty states', 'Inclusive language'],
          resources: [
            { title: 'Nielsen Norman: UX Writing', url: 'https://www.nngroup.com/articles/ux-writing/' },
            { title: 'Google Material: Writing', url: 'https://m3.material.io/foundations/content-design/writing' },
          ],
        },
        {
          title: 'Figma Basics',
          description: 'Get fluent with the industry-standard design tool.',
          estimatedHours: 10,
          subSkills: ['Frames & auto layout', 'Components & variants', 'Styles & variables', 'Plugins & shortcuts'],
          resources: [
            { title: 'Figma Learn', url: 'https://help.figma.com/hc/en-us/categories/360002051613' },
            { title: 'Figma Academy', url: 'https://www.figma.com/academy/' },
          ],
          status: 'in_progress',
        },
        {
          title: 'User Research & Discovery',
          description: 'Understand real problems through interviews, surveys, and observation.',
          estimatedHours: 9,
          subSkills: ['User interviews', 'Surveys & questionnaires', 'Personas & empathy maps', 'Journey mapping'],
          resources: [
            { title: 'Nielsen Norman: UX Research', url: 'https://www.nngroup.com/articles/user-research/' },
            { title: 'User Interviews guide', url: 'https://www.userinterviews.com/learn' },
          ],
        },
        {
          title: 'Wireframing & Information Architecture',
          description: 'Plan layout, navigation, and flow before pixels get in the way.',
          estimatedHours: 7,
          subSkills: ['Low-fidelity sketches', 'Information architecture', 'User flows', 'Sitemaps & annotation'],
          resources: [
            { title: 'Nielsen Norman: Wireframing', url: 'https://www.nngroup.com/articles/wireframing/' },
            { title: 'UX Booth: IA', url: 'https://www.uxbooth.com/categories/information-architecture/' },
          ],
        },
        {
          title: 'Prototyping & Interaction',
          description: 'Make designs interactive and testable with real users.',
          estimatedHours: 8,
          subSkills: ['Interactive prototypes', 'Micro-interactions & motion', 'Usability testing', 'Iterating on feedback'],
          resources: [
            { title: 'Figma: Prototyping', url: 'https://help.figma.com/hc/en-us/categories/360002051613' },
            { title: 'Nielsen Norman: Usability Testing', url: 'https://www.nngroup.com/articles/usability-test-intro/' },
          ],
        },
        {
          title: 'Accessibility & Inclusive Design',
          description: 'Design products that work for everyone, including assistive tech users.',
          estimatedHours: 6,
          subSkills: ['WCAG & ARIA', 'Color contrast', 'Keyboard navigation', 'Screen-reader testing'],
          resources: [
            { title: 'WCAG 2.2 overview', url: 'https://www.w3.org/WAI/standards-guidelines/wcag/' },
            { title: 'Inclusive Components', url: 'https://inclusive-components.design/' },
          ],
        },
        {
          title: 'Design Systems',
          description: 'Scale design across teams with reusable, documented components.',
          estimatedHours: 11,
          subSkills: ['Design tokens & variables', 'Component libraries', 'Documentation', 'Governance & versioning'],
          resources: [
            { title: 'Design Systems Repo', url: 'https://designsystemsrepo.com/' },
            { title: 'Atomic Design', url: 'https://atomicdesign.bradfrost.com/' },
            { title: 'Figma: Design Tokens', url: 'https://help.figma.com/hc/en-us/categories/360002051613' },
          ],
        },
      ]),
    },
  ];
}
