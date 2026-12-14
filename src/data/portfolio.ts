export const portfolio = {
  name: "Jack Ferrence",
  role: "Technical sales · Solutions consulting · AI operations",
  location: "Newport Beach, California",
  email: "jackferrence1@gmail.com",
  github: "https://github.com/jack-ferrence",
  linkedin: "https://www.linkedin.com/in/jack-ferrence-765610210/",
  athletics: "https://athletics.biola.edu/news/2025/4/26/womens-track-field-biola-pushes-through-final-day-of-conference-championships.aspx",
};

type Project = {
  id: string;
  name: string;
  field: string;
  headline: string;
  summary: string;
  image: string;
  alt: string;
  caption: string;
  context: string;
  contribution: string;
  result: string;
  tools: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "ferrence-supply",
    name: "Ferrence Supply",
    field: "AI operations",
    headline: "From item photos to a ready-to-review listing",
    summary: "I designed a photo-to-listing workflow for my resale business that cut my listing time from about 15 minutes to under two minutes per item.",
    image: "ferrence-supply",
    alt: "Listing prototype showing the draft title, description, condition, and price ranges for a sample jacket",
    caption: "Original listing prototype populated with a fictional product. The sample export illustrates the batch workflow.",
    context: "Each item needed a description, a price, and consistent product details across marketplaces. Repeating the work manually made it hard to list in batches.",
    contribution: "I designed the input and review flow, built AI-assisted listing drafts from photos, applied separate pricing rules from a workbook, and shaped the output for bulk CSV upload. Sellers could review the draft before publishing.",
    result: "In my own workflow, listing time went from about 15 minutes to under two minutes per item. I used the process for resale batches and packaged a version for other sellers.",
    tools: "Python, Streamlit, spreadsheets, CSV",
    links: [{ label: "Download a sample export", href: "/projects/listing-sample.csv" }],
  },
  {
    id: "atlas-chat",
    name: "Atlas Chat",
    field: "AI application design",
    headline: "An AI workspace with private conversation history",
    summary: "I took a technical brief through requirements, integration, and deployment for a multi-user chat workspace backed by Claude.",
    image: "atlas-chat",
    alt: "Atlas Chat workspace with a conversation about evaluating a sample software rollout",
    caption: "Running application with a seeded sample conversation.",
    context: "The brief called for a multi-user assistant with account sign-in, persistent conversations, and user-specific history.",
    contribution: "I defined the requirements, directed AI-assisted implementation, debugged the integrations, and verified the deployment. I used Auth.js for sign-in, PostgreSQL and Prisma for conversation storage, and a server route for the Claude integration.",
    result: "A deployed take-home project that demonstrates how sign-in, chat history, and server-side model calls fit together. The source includes setup instructions, data models, and access-control decisions.",
    tools: "Next.js, TypeScript, Auth.js, PostgreSQL, Prisma, Anthropic API",
    links: [
      { label: "View the source", href: "https://github.com/jack-ferrence/jackferrence-aichatbot" },
      { label: "Open the live app (sign-in required)", href: "https://atlas-chat-rose.vercel.app/" },
    ],
  },
  {
    id: "global-warrior",
    name: "Global Warrior",
    field: "Client implementation",
    headline: "A nonprofit website, store setup, and email migration",
    summary: "I helped nonprofit leadership coordinate a website redesign, Shopify setup, and a move to Google Workspace.",
    image: "global-warrior",
    alt: "Global Warrior’s public homepage with nonprofit mission and program navigation",
    caption: "Public Global Warrior website. Store and email work took place in separate systems.",
    context: "The organization needed to coordinate changes across its website, online store, and email with a nontechnical leadership team.",
    contribution: "I led the redesign work and Shopify setup, coordinated DNS changes in Cloudflare, and migrated 10 mailboxes to Google Workspace. I walked the client through decisions and provided ongoing support.",
    result: "The client could move forward with a public web presence and maintain its communication tools after the migration.",
    tools: "Webflow, Shopify, Google Workspace, Cloudflare",
    links: [{ label: "Visit Global Warrior", href: "https://www.global-warrior.org/" }],
  },
  {
    id: "thermasight",
    name: "ThermaSight",
    field: "Technical sales demo",
    headline: "A prototype a client could use in a live pitch",
    summary: "I took technical requirements for an industrial thermography product and turned them into a clickable walkthrough.",
    image: "thermasight",
    alt: "Illustrated sequence from technical requirements through a clickable prototype to a live customer walkthrough",
    caption: "Illustrated project workflow. The original pitch prototype was client-facing.",
    context: "The client needed something a prospective customer could see and walk through during a live sales conversation.",
    contribution: "I translated the technical brief into an interactive product prototype that someone could demonstrate step by step.",
    result: "The client used the prototype in a live prospective-customer pitch.",
    tools: "Requirements translation, rapid prototyping, product demonstrations",
    links: [],
  },
  {
    id: "get-results-med",
    name: "Get Results Med",
    field: "Workflow design",
    headline: "A shorter path from provider onboarding to ordering",
    summary: "I turned an open-ended client request into a working provider training and ordering portal in two weeks.",
    image: "get-results-med",
    alt: "Illustrated workflow showing provider onboarding, guided training, and an order form",
    caption: "Illustrated workflow. The original portal is a client system.",
    context: "The client wanted providers to complete training and then place an order without jumping between disconnected materials.",
    contribution: "I built the training modules and order form, then used client feedback to simplify the path from signup to first order.",
    result: "The client had a working portal in two weeks and could review the workflow with real screens.",
    tools: "Requirements discovery, web development, client iteration",
    links: [{ label: "Visit the public client site", href: "https://getresultsmed.com/" }],
  },
  {
    id: "ufc-predictor",
    name: "UFC Fight Predictor",
    field: "Data products",
    headline: "A fight model people can actually explore",
    summary: "I built the data pipeline for a two-person capstone covering 6,000+ fights, then extended the project independently into an interactive explorer.",
    image: "ufc-predictor",
    alt: "Fight Predictor showing a matchup explorer and published model information",
    caption: "Interactive public UFC Fight Predictor.",
    context: "The capstone explored whether fighter styles and prior performance could inform matchup predictions.",
    contribution: "I built a Python pipeline to turn historical fight records into model features, combining Elo ratings with style and performance signals. I extended the project and presented its outputs in a browser interface.",
    result: "The public explorer lets people inspect fighters and compare matchups without running the underlying pipeline.",
    tools: "Python, pandas, machine learning, JavaScript",
    links: [
      { label: "Try the explorer", href: "https://jack-ferrence.github.io/UFC-Fight-Predictor/" },
      { label: "View the public site source", href: "https://github.com/jack-ferrence/UFC-Fight-Predictor" },
    ],
  },
  {
    id: "surf-exe",
    name: "SURF.EXE",
    field: "Product prototyping",
    headline: "Testing how an arcade surfing game should feel",
    summary: "I turned surfing mechanics into a playable prototype with repeatable waves, board differences, and input replays.",
    image: "surf-exe",
    alt: "Browser prototype showing a surfer riding a breaking wave in the SURF.EXE test stage",
    caption: "Public browser prototype captured in a live simulation run.",
    context: "I wanted to test whether different boards and wave shapes could change play in ways that felt recognizable to surfers.",
    contribution: "I defined the controls and behavior to test and drove iterations on wave timing, camera feel, and maneuvers. The browser lab uses repeatable wave seeds and recorded input to compare changes.",
    result: "A runnable engineering prototype with replay and regression checks, alongside ongoing native iOS development.",
    tools: "JavaScript, Canvas, deterministic replay, product testing",
    links: [{ label: "View the browser prototype and run instructions", href: "https://github.com/Pelogical/surf-game" }],
  },
  {
    id: "harbor-point",
    name: "Harbor Point Marine Works",
    field: "Sales demonstration",
    headline: "A clickable sales demo for a marine services business",
    summary: "I built a service-business demo that shows how a prospective customer can find the right service and take the next step.",
    image: "harbor-point",
    alt: "Harbor Point marine service demo with service navigation and inquiry actions",
    caption: "Public concept website for a fictional marine services business.",
    context: "A business owner needs to see how a proposed site would represent their services before committing to a build.",
    contribution: "I mapped a sample customer journey from a first visit to service selection and inquiry, then built the homepage and dedicated service pages so the flow could be demonstrated.",
    result: "A browsable sample that makes the pitch concrete. Viewers can compare the general landing page with individual marine service pages.",
    tools: "Web prototyping, service architecture, sales enablement",
    links: [
      { label: "Open the demo website", href: "/demos/harbor-point/" },
      { label: "See the other industry demos", href: "/web-design/#demos" },
    ],
  },
];

export const additionalWork = [
  { name: "Sprint Rep Time Calculator", detail: "A browser tool that estimates training rep times from known sprint times and target intensity.", href: "https://jack-ferrence.github.io/sprint-calculator/", label: "Try the calculator" },
  { name: "NFL Punt Return Analysis", detail: "Exploratory Python and JASP analysis of field position and the risks of returning a punt.", href: "https://github.com/jack-ferrence/punt-returns-dont-make-sense", label: "View analysis and code" },
  { name: "Pelogic", detail: "A private surf-planning prototype with automated advisory ingestion, a board quiver, and AI explanations for board selection." },
  { name: "BatchTag", detail: "A prototype for linking source lab reports to product batches, reviewing the evidence, and publishing a QR-linked product page." },
  { name: "Dobber", detail: "A multiplayer sports bingo prototype with synchronized cards and server-side game updates." },
];
