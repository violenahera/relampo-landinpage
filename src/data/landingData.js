export const landingData = {
  navbar: {
    id: 'navbar',
    brand: {
      name: 'Relampo',
      tagline: 'Performance testing for modern teams',
      mark: 'RL',
    },
    items: ['Docs', 'GitHub', 'Pricing', 'Demo'],
    actions: {
      secondary: 'Sign In',
      primary: 'Start Free',
    },
  },
  hero: {
    id: 'hero',
    badge: 'Performance testing for developers',
    eyebrow: 'Record -> YAML -> Run -> Metrics',
    title: 'Record real traffic. Turn it into load tests in minutes.',
    description:
      'Generate, edit, and execute performance scenarios with a UI that is ready to evolve into drag and drop building blocks, without losing the YAML source of truth.',
    actions: {
      primary: 'Start Testing for Free',
      secondary: 'Watch Demo',
    },
    trustItems: ['No credit card required', 'Runs locally', 'CI/CD ready'],
    stats: [
      { id: 'req-peak', label: 'Req/s Peak', value: '30,002' },
      { id: 'latency', label: 'Avg Latency', value: '230ms' },
      { id: 'duration', label: 'Test Duration', value: '40m' },
    ],
    plans: [
      { id: 'free', name: 'Free', value: '<32', progress: 72 },
      { id: 'pro', name: 'Pro', value: '349', progress: 57 },
      { id: 'business', name: 'Business', value: '<198', progress: 42 },
    ],
    yamlPreview: `config:
  api: api.relampo.com
test:
  scenario: pricing-page
  users: 550
  duration: 50s
  ramp: 15s`,
    liveConfig: [
      'api: dashboard.relampo.com',
      'threads: 2 CPUs',
      'concurrency: 500 users',
      'duration: 50 sec',
    ],
    chartBars: [28, 34, 42, 48, 50, 66, 72, 63, 88, 92],
  },
  futureVision: {
    id: 'future-vision',
    label: 'Built for what comes next',
    title: 'A landing page now, a visual testing workspace later.',
    description:
      'The layout is already organized around cards, panels, and scenario blocks so we can transition this same UI into draggable modules without redesigning the product surface.',
    cards: [
      {
        id: 'visual-builder',
        title: 'Visual test builder',
        description:
          'A React-ready interface that can evolve into a drag and drop editor for flows, assertions, and environments.',
      },
      {
        id: 'yaml-engine',
        title: 'Readable YAML engine',
        description:
          'Every interaction maps to structured YAML so teams can inspect, version, and review performance scenarios with confidence.',
      },
      {
        id: 'cicd',
        title: 'CI/CD execution',
        description:
          'Run locally during development or automate the same load profile in pipelines without changing the source definition.',
      },
    ],
  },
  workflow: {
    id: 'workflow',
    label: 'Workflow',
    steps: [
      'Record live traffic from your app or API',
      'Convert sessions into clean YAML scenarios',
      'Launch reproducible load tests from the same canvas',
    ],
  },
  editorReady: {
    id: 'editor-ready',
    title: 'Ready to shape the React foundation?',
    description:
      'This project is set up in React + Tailwind so we can keep moving directly into reusable blocks, editable sections, and drag and drop interactions.',
    meta: [
      { id: 'stack', label: 'Stack', value: 'React 19 + Tailwind 4 + Vite' },
      { id: 'direction', label: 'Direction', value: 'Modular, editable, scalable UI' },
    ],
    action: 'Build the visual editor next',
  },
}

export const landingSections = [
  { id: landingData.hero.id, type: 'hero' },
  { id: landingData.futureVision.id, type: 'futureVision' },
  { id: `${landingData.workflow.id}-${landingData.editorReady.id}`, type: 'workflowAndEditor' },
]
