import type { CaseStudy, CaseVideoAsset, ImageAsset } from '../types';

/*
 * SIFT (CIM 202 User Experience Design, Team Godspeed)
 * Sources: the team's case-study deck (SIFT.pdf), style guide, component
 * sheets, hi-fi prototype board, prototype recordings, Ella's competitive
 * analysis and early problem-framing board.
 *
 * Rules for this page:
 * - Ella's contributions (per the deck's credits): audience, personas,
 *   sitemap, journey map, brand identity, hand-drawn mascot, initial hi-fi
 *   screens, UI components, visual design direction. Everything else is
 *   credited to the team.
 * - Research involved minors: no participant names, recordings or raw
 *   notes. The affinity map is not shown because it names participants.
 * - The hero uses Ella's full prototype recording (her choice; it simulates
 *   scrolling with TikTok content). Individual screens come from frames with
 *   no feed content.
 * - Results describe a small prototype usability study only.
 */

const base = '/images/projects/sift';
const img = (file: string, alt: string, width: number, height: number, large = false): ImageAsset => ({
  src: `${base}/${file}.webp`,
  alt,
  width,
  height,
  ...(large ? { large: `${base}/${file}-lg.webp` } : {}),
});

export const sift = {
  hero: img(
    'hero-mockup',
    'SIFT screens on phones: the home dashboard with 2h 15m of screen time remaining, the “What brings you here today?” intention check, and a “Limit reached” screen with the blue mascot',
    1600,
    1500,
  ),
  hmw: img('hmw-board', 'Early FigJam board of “How might we…” questions about digital overload, notifications, attention and rewarding better habits', 1522, 2000, true),
  personaMaya: img(
    'persona-maya',
    'Persona 1, The Passive Scroller: Maya Collins, 14, who picks up her phone when bored, scrolls at night and ignores parent-set limits',
    1390,
    800,
    true,
  ),
  personaJake: img(
    'persona-jake',
    'Persona 2, The Self-Regulator: Jake Rivera, 15, who sets his own limits and puts his phone down when he has something better to do',
    1390,
    800,
    true,
  ),
  journey: img(
    'journey-map',
    'Journey map of Maya on a school night, from bored in bed to noticing the time, with actions, thoughts, feelings, pain points, touchpoints and opportunities for each phase',
    1800,
    949,
    true,
  ),
  sitemap: img('sitemap', 'SIFT sitemap: onboarding, home, activities, progress and settings sections, plus the interventions SIFT triggers on its own', 1800, 1329, true),
  taskFlow: img('task-flow', 'Task flow from opening SIFT through sign-up, setting a limit, the intention check, reminder, limit reached and activity suggestion', 1800, 1055, true),
  crazy8s: img('crazy-8s', 'Crazy 8s sketches exploring sign-up, app selection, interruptions and activity ideas', 1800, 680, true),
  sketchesOnboarding: img('sketches-onboarding', 'Annotated onboarding sketches for selecting apps to block and default interruption settings', 1800, 920, true),
  sketchesInterventions: img('sketches-interventions', 'Intervention sketches: the intention check, an activity suggestion and mid-scroll nudges, where the mascot first appeared', 1528, 1728, true),
  lofiOnboarding: img('lofi-onboarding', 'Greyscale onboarding wireframes: welcome, sign up, permission, choose interests, select apps and all done', 1800, 489, true),
  lofiLimits: img('lofi-limits', 'Greyscale wireframes for the intention check, activity suggestion, reminder, limit reached, set your limit and break screens', 1780, 1268, true),
  logo: img('logo', 'SIFT wordmark in bright blue with a navy outline', 980, 400),
  paletteType: img('palette-type', 'SIFT style guide: color palette swatches with names and hex values, and the Inter type scale', 1057, 1006),
  componentsMain: img('components-main', 'Main app components: search bar, tab bar, limit row, stat cards, time-remaining ring, toast, tag, coach mark and activity chips with their variants', 1800, 1486, true),
  componentsOnboarding: img('components-onboarding', 'Onboarding components: buttons, interest chips, application cards, checkboxes, inputs, navigation, icons and the SIFT logo', 1636, 1758, true),
  mascotSheet: img('mascot-sheet', 'Character sheet of SIFT’s hand-drawn mascot: a blue, one-eyed creature with a tail in fifteen poses, waving, cheering, resting, holding an hourglass and holding up a sign', 1386, 847, true),
  ba: {
    newLimit: img('ba-new-limit', 'Before: Limits screen with a small plus icon and an unlabeled tab bar. After: a labeled “+ New Limit” button and a floating, labeled nav bar', 920, 980),
    offline: img('ba-offline-activities', 'Before: “Choose your activities” with no explanation. After: a line explaining these are offline hobbies, and a step progress bar', 960, 980),
    permission: img('ba-permission-row', 'Before: permission checkbox where only the box responds. After: the same screen with a progress bar and the whole row tappable', 940, 980),
    previous: img('ba-previous-suggestion', 'Before: an activity suggestion with only “Another suggestion”. After: a “Back to previous suggestion” link added', 1300, 1200),
  },
  prototype: {
    src: '/videos/sift/sift-prototype.mp4',
    poster: `${base}/sift-prototype-poster.webp`,
    width: 1600,
    height: 900,
    label:
      'SIFT prototype walkthrough: the intention check before opening TikTok, mid-scroll reminders, the limit-reached screen, an activity suggestion, a timed break and the home dashboard',
    hasAudio: true,
  } satisfies CaseVideoAsset,
  video: {
    src: '/videos/sift/sift-onboarding.mp4',
    poster: `${base}/sift-onboarding-poster.webp`,
    width: 496,
    height: 1080,
    label: 'SIFT prototype walkthrough: signing up, granting permission, choosing activities and apps, arriving on the home dashboard, then setting a 60-minute TikTok limit with a reason',
  } satisfies CaseVideoAsset,
};

const screen = (file: string, alt: string, width: number, height: number) => img(file, alt, width, height);
const login = (file: string, alt: string) => screen(file, alt, 496, 1080);
const tall = (file: string, alt: string) => screen(file, alt, 600, 1300);

const screens = {
  selectApps: login('select-apps', 'Choose the apps you want to limit, with TikTok selected from a suggested list'),
  setLimit: login('set-limit', 'Set Your Limit: a 60-minute daily allowance for TikTok with minus and plus buttons'),
  limitReason: login('limit-reason', 'Set Your Limit, second step: “Why are you setting this limit?” with the answer “I want to sleep before midnight.”'),
  limits: login('limits', 'Limits screen with a 3-hour daily goal, per-app limits and a labeled “+ New Limit” button'),
  intention: tall('intention-check', '“Before you scroll… What brings you here today?” with options from “Just checking something” to “Not sure”'),
  reminder: screen('reminder', 'Mid-scroll reminder: the mascot peeks over a card reading “You’ve been scrolling a while” with Take a break, Keep scrolling and 44 of 60 minutes used', 424, 904),
  limitReached: screen('limit-reached', '“Limit reached. You’ve reached your 60 minute limit. Ready for a break?” with a single Find an activity button', 425, 904),
  activities: login('activities', 'Activities screen listing the offline activities the user picked: exercise, reading, cooking and baking'),
  suggestion: tall('activity-suggestion', '“Let’s find something else to do.” suggesting a 10-minute walk, with Try this and Another suggestion'),
  timer: tall('break-timer', 'On a break: “Read for 10 minutes” with a 7:30 countdown and an I’m done button'),
  breakTaken: tall('break-taken', '“Break taken.” with a 4-day streak of staying under the limit and a celebrating mascot'),
  home: tall('home', 'Home dashboard: “Hey there”, 2h 15m of screen time remaining, 12 pick-ups today and a 5-day streak'),
  permission: login('permission', 'Welcome to SIFT: the permission step, with the mascot explaining why SIFT needs screen-time access'),
};

export const siftCaseStudy: CaseStudy = {
  organization: 'CIM 202, University of Miami',
  duration: 'August – December 2026',
  tools: ['Figma', 'FigJam', 'Procreate', 'Adobe Photoshop'],
  projectType: 'Collaborative course project',
  meta: [
    { label: 'Course', value: 'CIM 202, User Experience Design' },
    { label: 'Team', value: 'Team Godspeed: Ella Hartsell, Maria Jose Jimenez, Kate Brykalova' },
    { label: 'Deliverable', value: 'High-fidelity interactive mobile prototype' },
  ],
  intro:
    'SIFT is a digital wellness companion designed to help teens recognize mindless scrolling, take ownership of their screen time, and reconnect with activities they enjoy.',
  responsibilities: [
    'Target audience',
    'User personas',
    'Journey mapping',
    'Information architecture & sitemap',
    'Brand identity',
    'Hand-drawn mascot illustrations',
    'Initial hi-fi interface designs',
    'Reusable UI components',
    'Visual design direction',
  ],
  heroVideo: sift.prototype,
  heroImage: sift.hero,
  disclaimer: 'A design prototype made in Figma for a course project, not a released app. Personas are fictional.',

  problem: {
    heading: 'Knowing when to stop isn’t the same as being able to',
    question: 'How might we help teens take ownership of their digital habits without making stepping away feel like a punishment?',
    body: [
      'Teens often recognize that they spend too much time scrolling, yet boredom and habitual phone use make it hard to disengage. Screen-time restrictions can feel punitive, especially when parents impose them.',
      'Our primary audience was teens ages 13 to 15.',
    ],
    listHeading: 'Design goals',
    list: [
      'Help teens recognize mindless scrolling.',
      'Make meaningful offline activities more accessible.',
      'Make stepping away feel rewarding rather than punitive.',
    ],
  },

  approachIntro: {
    body: [
      'We assumed notifications were the main trigger for excessive phone use. Four interviews (three teens and one parent) and affinity mapping pointed elsewhere: boredom, habit, and avoiding responsibilities. That shifted SIFT toward personal accountability, intentional interruptions, and meaningful alternatives.',
    ],
  },
  approach: [
    { title: 'Research', body: 'Team: interviews with three teens and a parent, synthesized through affinity mapping.' },
    { title: 'Synthesis', body: 'Me: user personas, the journey map, and the information architecture and sitemap.' },
    { title: 'Ideation', body: 'Team: scenario-based ideation, Crazy 8s, sketches, task flows and greyscale wireframes.' },
    { title: 'Visual design', body: 'Me: brand identity, the hand-drawn mascot, initial hi-fi screens and reusable components.' },
    { title: 'Testing', body: 'Team: heuristic evaluation and moderated usability testing, then iteration.' },
  ],

  results: {
    statement:
      'An interactive mobile prototype that helps teens set personal screen-time limits, notice habitual scrolling, and redirect their attention toward offline activities.',
    metrics: [
      { value: '100%', label: 'Task completion across both tasks' },
      { value: '90.6', label: 'System Usability Scale (SUS) score' },
      { value: '1:12', label: 'Average onboarding time' },
      { value: '2:06', label: 'Average time to set and encounter a limit' },
    ],
    highlights: [
      'Moderated usability testing with four teens ages 13 to 15, across onboarding and setting then encountering a limit.',
      'Heuristic evaluation surfaced 25 unique usability issues: five major and none catastrophic.',
    ],
    note: 'These results come from a small prototype usability study. They don’t show long-term changes in screen time.',
  },

  chapters: [
    {
      id: 'understanding-the-user',
      title: 'Understanding the user',
      blocks: [
        {
          kind: 'aside',
          body: [
            'We began with assumptions about notifications and information overload. Interviews moved the focus to boredom and habit.',
          ],
          image: sift.hmw,
          reference: 'Early framing · FigJam',
          caption: 'Our first “How might we…” questions, before the interviews.',
        },
        { kind: 'text', heading: 'What we heard', body: ['Five themes came out of our affinity mapping:'] },
        {
          kind: 'cards',
          items: [
            { title: 'Awareness isn’t enough', body: 'Teens know they overuse, but knowing doesn’t make them stop.' },
            { title: 'Boredom is the trigger', body: 'Pickups come from boredom and avoiding homework more than notifications.' },
            { title: 'Imposed rules backfire', body: 'Limits set by parents get ignored. Limits teens set themselves stick.' },
            { title: 'Better activities win', body: 'Sessions end when there’s something better to do.' },
            { title: 'Friends over feeds', body: 'Teens value social connection, not endless feeds.' },
          ],
        },
        {
          kind: 'text',
          heading: 'Personas and journey',
          body: [
            'I turned these findings into personas and a journey map. Our primary persona, Maya, is a passive scroller who struggles to stop, especially at night.',
          ],
        },
        { kind: 'figure', images: [sift.personaMaya, sift.personaJake], caption: 'The Passive Scroller and the Self-Regulator. Select to expand.', expandable: true },
        { kind: 'figure', images: [sift.journey], caption: 'Maya’s school night. Her low point, losing track of time, is where SIFT steps in.', expandable: true },
        { kind: 'text', heading: 'Competitive analysis', body: ['Two products near our problem space, from my competitive audit:'] },
        {
          kind: 'cards',
          items: [
            { title: 'Opal', body: 'Blocking with wellness tracking and rewards. Its reward system matched our aim of not punishing users.' },
            { title: 'Brick', body: 'A physical device that adds real-world friction. SIFT manages overuse without fully blocking access.' },
          ],
        },
      ],
    },
    {
      id: 'structure',
      title: 'From research to structure',
      blocks: [
        {
          kind: 'text',
          body: [
            'I organized the app around onboarding, screen-time limits, offline activities, progress, and interventions that SIFT triggers on its own.',
          ],
        },
        { kind: 'figure', images: [sift.sitemap], caption: 'Sitemap: six sections, one home base. Select to expand.', expandable: true },
        {
          kind: 'text',
          body: ['As a team, we explored solutions through scenarios, Crazy 8s, sketches, and task flows before moving to greyscale wireframes.'],
        },
        { kind: 'figure', images: [sift.taskFlow], caption: 'Task flow for Maya, from setting a limit to taking a break.', expandable: true },
        { kind: 'figure', images: [sift.crazy8s, sift.sketchesOnboarding], caption: 'Crazy 8s and annotated onboarding sketches.', expandable: true },
        { kind: 'figure', images: [sift.lofiOnboarding], caption: 'Greyscale onboarding wireframes.', expandable: true },
        { kind: 'figure', images: [sift.lofiLimits], caption: 'Greyscale wireframes for limits and interventions.', expandable: true },
      ],
    },
    {
      id: 'visual-identity',
      title: 'Establishing a visual identity',
      blocks: [
        {
          kind: 'text',
          body: [
            'SIFT needed to feel approachable without seeming childish or punitive. I built the identity around playful illustration, friendly type, and a calm navy-and-blue palette with a gold accent.',
          ],
        },
        { kind: 'figure', images: [sift.logo], caption: 'The SIFT wordmark.' },
        {
          kind: 'palette',
          items: [
            { name: 'Primary Navy', hex: '#16306B', use: 'Buttons and key actions' },
            { name: 'Sift Blue', hex: '#3D8BFF', use: 'Logo, mascot, sign-up button' },
            { name: 'Accent Gold', hex: '#F3B941', use: 'Mascot eye, highlights' },
            { name: 'Cloud Mint Mist', hex: '#F3F7F5', use: 'Screen background' },
            { name: 'Sage Dew', hex: '#D8EFE3', use: 'Selected items, tags' },
            { name: 'Pure White', hex: '#FFFFFF', use: 'Cards and modal sheets' },
          ],
          note: 'From the SIFT style guide. Type is Inter throughout: Bold for headings and buttons, Regular for body text.',
        },
        {
          kind: 'figure',
          images: [sift.componentsOnboarding, sift.componentsMain],
          caption: 'Reusable onboarding and main-app components, built to keep every screen consistent. Select to expand.',
          expandable: true,
        },
      ],
    },
    {
      id: 'mascot',
      title: 'A friendly face for digital wellness',
      blocks: [
        {
          kind: 'text',
          body: [
            'Changing ingrained habits can be frustrating. I designed and hand-illustrated SIFT’s mascot to make those moments feel encouraging and free of judgment, a familiar companion through onboarding, interruptions, and wins.',
          ],
        },
        { kind: 'figure', images: [sift.mascotSheet], caption: 'Character sheet, illustrated in Procreate. Select to expand.', expandable: true },
        {
          kind: 'screens',
          items: [
            { title: 'Onboarding', caption: 'Explaining why SIFT needs permission.', image: screens.permission },
            { title: 'Interruption', caption: 'Peeking in when the scroll runs long.', image: screens.reminder },
            { title: 'Accomplishment', caption: 'Celebrating a completed break.', image: screens.breakTaken },
          ],
        },
      ],
    },
    {
      id: 'intentional-scrolling',
      title: 'Designing for intentional scrolling',
      blocks: [
        {
          kind: 'text',
          heading: 'Personalized limits',
          body: ['Teens choose the apps to manage, set their own limit, and name a reason for stepping away.'],
        },
        {
          kind: 'screens',
          items: [
            { title: 'Choose apps', caption: 'Pick up to five apps to manage.', image: screens.selectApps },
            { title: 'Set a limit', caption: 'A daily allowance they decide.', image: screens.setLimit },
            { title: 'Name a reason', caption: 'Their own words come back later.', image: screens.limitReason },
            { title: 'Manage limits', caption: 'Every limit in one place.', image: screens.limits },
          ],
        },
        {
          kind: 'text',
          heading: 'Intention checks and progressive interruptions',
          body: [
            'Before opening a chosen app, SIFT asks why. Mid-scroll, a gentle reminder offers a break. At the self-chosen limit, the final screen is a firm stop.',
          ],
        },
        {
          kind: 'screens',
          items: [
            { title: 'Intention check', caption: 'A moment to choose, before the feed.', image: screens.intention },
            { title: 'Gentle reminder', caption: 'Take a break, or keep scrolling.', image: screens.reminder },
            { title: 'Firm stop', caption: 'The limit they set, with one way forward.', image: screens.limitReached },
          ],
        },
        {
          kind: 'text',
          heading: 'Meaningful alternatives and positive reinforcement',
          body: ['Instead of only blocking, SIFT suggests offline activities chosen during onboarding, then celebrates the break.'],
        },
        {
          kind: 'screens',
          items: [
            { title: 'Their activities', caption: 'Hobbies picked during onboarding.', image: screens.activities },
            { title: 'A suggestion', caption: 'Something else to do, right now.', image: screens.suggestion },
            { title: 'On a break', caption: 'A short, timed activity.', image: screens.timer },
            { title: 'Progress', caption: 'Time remaining, pick-ups and streaks.', image: screens.home },
          ],
        },
        { kind: 'video', video: sift.video, caption: 'Onboarding walkthrough: sign-up, choosing activities and apps, the home dashboard, and setting a limit.' },
      ],
    },
    {
      id: 'testing',
      title: 'Testing and iteration',
      blocks: [
        {
          kind: 'text',
          body: ['Usability testing and heuristic evaluation pointed to where SIFT could be clearer and easier to use.'],
        },
        { kind: 'figure', images: [sift.ba.newLimit], caption: 'A tester missed the “+” icon. Now: a labeled “+ New Limit” button and a floating, labeled nav bar.', expandable: true },
        { kind: 'figure', images: [sift.ba.offline], caption: 'A tester thought “activities” meant phone apps. Now: a line saying they’re offline hobbies, plus onboarding progress.', expandable: true },
        { kind: 'figure', images: [sift.ba.permission], caption: 'A tester tapped the label, but only the box responded. Now: the whole permission row is tappable.', expandable: true },
        { kind: 'figure', images: [sift.ba.previous], caption: 'A tester liked an earlier suggestion but couldn’t return. Now: “Back to previous suggestion.”', expandable: true },
        {
          kind: 'bullets',
          heading: 'Still open for the next iteration',
          items: [
            'Show current daily usage while creating a limit.',
            'Add undo when editing limits and interruptions.',
            'Expand help and support.',
          ],
        },
      ],
    },
  ],

  reflection: {
    heading: 'Research changed the product',
    body: [
      'SIFT reinforced the importance of challenging assumptions through research. What began as an exploration of notification-driven distraction became a product centered on boredom, autonomy, and intentional decisions.',
      'Developing the visual identity and mascot let me explore how illustration, emotional design, and interface design can work together to support behavior change.',
      'Next, I’d like to explore more personalized interventions, improve limit-setting with real usage data, and study how the experience influences digital habits over time.',
    ],
  },
};
