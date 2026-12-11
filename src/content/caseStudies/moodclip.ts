import type { CaseStudy, CaseVideoAsset, ImageAsset } from '../types';

/*
 * Mood Clip (CIM 383 Physical Computing, "Something About You")
 * Sources: Ella's Checkpoint #1 and Final Revision write-ups, the public
 * GitHub repo (device code and docs/ARCHITECTURE.md), her design boards and
 * three recordings (hardware demo, companion-app screen recording, worn clip).
 *
 * Rules for this page:
 * - Exploratory personal project: no user research, testing or metrics.
 * - Only features confirmed in the code or footage are described as working.
 *   The Device tab's controls are placeholders, so only its status is shown.
 * - Reference imagery from the boards (stock hairclip photos, a copied
 *   Magic 8 Ball answer list, a watermarked record) is not published.
 * - The companion app needs the device and a control code, so it is linked
 *   as a project link, never presented as an open demo. No tokens or
 *   credentials appear anywhere.
 */

const base = '/images/projects/moodclip';
const img = (file: string, alt: string, width: number, height: number): ImageAsset => ({
  src: `${base}/${file}.webp`,
  alt,
  width,
  height,
});
const clip = (file: string, label: string, width: number, height: number): CaseVideoAsset => ({
  src: `/videos/moodclip/${file}.mp4`,
  poster: `${base}/${file}-poster.webp`,
  width,
  height,
  label,
});
const hw = (file: string, label: string) => clip(file, label, 1280, 720);

export const mc = {
  demo: hw('demo', 'The Mood Clip in its printed case, cycling through mood screens, Spotify Now Playing, the Magic 8 Ball, the aquarium and the whiteboard'),
  preview: hw('preview', 'Highlights of the Mood Clip: mood screens, Spotify Now Playing, a Magic 8 Ball answer and the aquarium'),
  moods: hw('moods', 'Pressing the clip’s button to move between mood screens, each with a pixel-art character and scrolling message'),
  spotify: hw('spotify', 'Spotify Now Playing on the clip, showing “Rescue Me” by Buffalo Traffic Jam'),
  magic8: hw('magic8', 'The Magic 8 Ball shaking, then revealing “It is decidedly so” and “Outlook good”'),
  aquarium: hw('aquarium', 'Pixel-art fish swimming over an underwater scene on the clip’s display'),
  worn: clip('worn', 'Ella wearing the Mood Clip in her hair, its display showing the cheerful mood screen', 540, 960),
  appMoods: clip('app-moods', 'Companion app on a phone: tapping a mood shows “Queued”, then “On clip” once the device updates', 540, 1170),
  appWhiteboard: clip('app-whiteboard', 'Companion app on a phone: drawing a smiley face on the whiteboard and sending it to the clip', 540, 1170),
  statusScreens: img(
    'status-screens',
    'Nine mood screen designs, each a colored bar with a message and a pixel-art character: Hope you have a great day, Hi! Nice to meet you, Not Friendly, How you doinnnnnnnn, Nap Time, Currently Playing, Locked in, I am hardcore judging you rn, and Snack Time',
    792,
    775,
  ),
  spritesheet: img('spritesheet-8x', 'Spritesheet of nine pixel-art characters with long dark hair: cheering with pom-poms, waving, alarmed, in love, sleepy, wearing headphones, on a laptop, judging and eating', 960, 960),
  aquariumBoard: img(
    'aquarium-board',
    'Aquarium design board: the underwater background, eight-frame swimming sprites for a betta, a blue tang and a clownfish, and a test of the fish on screen',
    1222,
    1330,
  ),
  magic8Screens: img('magic8-screens', 'Magic 8 Ball screen designs on a purple starry background: the idle ball with “Ask a question…”, the triangular answer window, and answers such as “It is certain”', 697, 615),
  spotifyScreens: img('spotify-screens', 'Spotify screen concepts on sage green with the headphones character: “Now Playing: Insert song here (ft song artist)” and “Spotify not connected.”', 677, 630),
  appDashboard: img('app-dashboard', 'Companion app dashboard: a live preview of the clip’s display, the current screen and mood, Online status and last sync time', 600, 1300),
  appScreens: img('app-screens', 'Companion app Screens tab: a grid of the eight mood expressions with the current one marked “On clip”', 600, 1300),
  appDevice: img('app-device', 'Companion app Device tab: connection to the phone hotspot, signal strength and last sync, plus the button mapping', 600, 1300),
};

export const moodClipCaseStudy: CaseStudy = {
  organization: 'CIM 383, University of Miami',
  duration: 'Fall 2026',
  tools: ['Figma', 'Piskel', 'CircuitPython', 'Visual Studio Code', 'Claude Code', 'GitHub'],
  projectType: 'Individual project',
  meta: [
    { label: 'Course', value: 'CIM 383, Physical Computing' },
    { label: 'Assignment', value: 'Something About You' },
    { label: 'Technology', value: 'LILYGO T-Display-S3 (ESP32-S3), Vercel, Upstash Redis, Spotify Web API' },
    { label: 'Deliverable', value: 'Working wearable prototype and companion web app' },
  ],
  intro: 'A customizable digital hair accessory that transforms everyday self-expression through pixel art, interactive experiences, and wireless connectivity.',
  links: [
    { label: 'View the code on GitHub', href: 'https://github.com/ellaHart/CIM383WearableClip' },
    { label: 'Companion web app (needs the device)', href: 'https://cim383-wearable-clip.vercel.app/' },
  ],
  heroVideo: mc.demo,
  disclaimer: 'A working course prototype. The companion app controls one physical device and requires its access code, so it isn’t an open demo.',

  problem: {
    question: 'How might I transform a traditionally decorative accessory into an interactive extension of my personality?',
    body: [
      'Accessories let us express our personalities, but their appearance and function stay fixed. For the “Something About You” assignment, I explored how technology could make an everyday accessory dynamic, personal, and interactive.',
      'It started as a digital hairclip that showed how I was feeling through pixel-art characters and messages, then grew to communicate more than mood.',
    ],
  },

  approach: [
    { title: 'Concept', body: 'Imagined a hairclip with a small display for moods, messages, and personality.' },
    { title: 'Visual design', body: 'Drew a pixel-art version of me and color-coded status screens for each mood.' },
    { title: 'Physical prototyping', body: 'Programmed the LILYGO T-Display-S3 in CircuitPython: rendering, buttons, and screen navigation, in an adapted case.' },
    { title: 'Digital integration', body: 'Built a companion web app that talks to the clip over Wi-Fi, in both directions.' },
  ],

  results: {
    statement: 'A single-purpose mood indicator became a connected, multifunctional accessory, controlled by its own buttons or a phone.',
    metrics: [
      { value: '5', label: 'Display experiences' },
      { value: '8', label: 'Mood screens on the device' },
      { value: '2', label: 'Ways to control it: buttons and web app' },
    ],
    highlights: [
      'Two-way sync: the website updates the clip, and button presses show up on the website.',
      'A companion web app deployed on Vercel.',
      'Works offline with its physical buttons when there’s no connection.',
    ],
    video: mc.worn,
    note: 'These describe what the prototype does. It’s a personal exploratory project, so there was no user research or usability testing.',
  },

  chapters: [
    {
      id: 'designing-in-pixels',
      title: 'Designing in pixels',
      blocks: [
        {
          kind: 'text',
          body: [
            'Mood Clip’s look is built around a pixel-art version of me. Each status pairs an expression, a color, and a playful message, so it reads at a glance and still feels personal.',
          ],
        },
        { kind: 'figure', images: [mc.spritesheet], caption: 'The character spritesheet, drawn in Piskel and enlarged 8× with crisp pixels.', pixelated: true },
        { kind: 'figure', images: [mc.statusScreens], caption: 'Original status concepts. “Currently Playing” later became the Spotify screen.', pixelated: true },
      ],
    },
    {
      id: 'physical',
      title: 'Building the physical experience',
      blocks: [
        {
          kind: 'text',
          body: [
            'The clip runs on a LILYGO T-Display-S3, an ESP32-S3 board with a built-in screen, powered by a 3.7V LiPo battery with hand-soldered connections. CircuitPython handles drawing the screens, reading the two buttons, animation, and talking to the website.',
            'The top button moves between screens and the bottom button changes the mood or triggers each screen’s action, so the clip stays fully usable offline. For the case, I began adapting an existing T-Display-S3 enclosure design to remove its branding while keeping the board’s fit. The clip in these videos sits in a printed case.',
          ],
        },
        { kind: 'video', video: mc.moods, caption: 'Moving between moods with the clip’s button.' },
      ],
    },
    {
      id: 'beyond-moods',
      title: 'Beyond a mood indicator',
      blocks: [
        {
          kind: 'text',
          heading: 'Mood & status',
          body: ['Eight personal moods, switchable from the clip’s button or the companion app.'],
        },
        {
          kind: 'text',
          heading: 'Magic 8 Ball',
          body: ['A button press shakes a pixel-art Magic 8 Ball, then reveals a random classic answer in its triangular window.'],
        },
        { kind: 'figure', images: [mc.magic8Screens], caption: 'Magic 8 Ball designs: the idle ball, the answer window, and answers.', pixelated: true },
        { kind: 'video', video: mc.magic8, caption: 'Shake, then answer.' },
        {
          kind: 'text',
          heading: 'Virtual aquarium',
          body: [
            'A tiny ambient underwater world with three species of pixel-art fish. In the code, the bottom button drops in a pellet, the nearest fish swims over to eat it, and a new fish appears.',
          ],
        },
        { kind: 'figure', images: [mc.aquariumBoard], caption: 'Aquarium board: background, eight-frame swimming sprites for a betta, blue tang and clownfish, and an on-screen test.', pixelated: true, expandable: true },
        { kind: 'video', video: mc.aquarium, caption: 'The aquarium on the clip.' },
        {
          kind: 'text',
          heading: 'Interactive whiteboard',
          body: [
            'Drawings go beyond anything two buttons could make: sketch on a phone or computer, then send it wirelessly to the clip’s display.',
          ],
        },
        { kind: 'video', video: mc.appWhiteboard, caption: 'Drawing on the phone and sending it to the clip. The dashboard preview mirrors what the clip shows.' },
        {
          kind: 'text',
          heading: 'Spotify Now Playing',
          body: ['Connected to the Spotify Web API, the clip shows the song and artist I’m listening to and updates as the music changes.'],
        },
        { kind: 'figure', images: [mc.spotifyScreens], caption: 'Spotify concepts: Now Playing and Not Connected.', pixelated: true },
        { kind: 'video', video: mc.spotify, caption: 'Now Playing on the clip.' },
      ],
    },
    {
      id: 'physical-and-digital',
      title: 'Connecting the physical and digital',
      blocks: [
        {
          kind: 'text',
          body: [
            'The mobile-first companion app adds what two buttons can’t: choosing screens and moods remotely, drawing, connecting Spotify, and checking the clip’s connection.',
          ],
        },
        {
          kind: 'screens',
          items: [
            { title: 'Dashboard', caption: 'A live preview of the clip, its screen, mood and sync status.', image: mc.appDashboard },
            { title: 'Screens', caption: 'Every mood and experience, one tap to send.', image: mc.appScreens },
            { title: 'Device', caption: 'Hotspot connection, signal and last sync.', image: mc.appDevice },
          ],
        },
        { kind: 'video', video: mc.appMoods, caption: 'Choosing a mood: “Queued” until the clip picks it up, then “On clip”.' },
        {
          kind: 'architecture',
          label: 'Mood Clip system architecture',
          links: [
            { from: 'Companion web app', via: 'HTTPS', to: 'Vercel API' },
            { from: 'Vercel API', via: 'Shared device state', to: 'Upstash Redis' },
            { from: 'Mood Clip (ESP32-S3)', via: 'Wi-Fi + HTTPS, every 5 s', to: 'Vercel API' },
          ],
          note: 'The phone and the clip never talk directly: both go through the same API, so it works over a phone hotspot from anywhere.',
        },
        {
          kind: 'callout',
          text: 'The clip couldn’t reach the hosted API at first: CircuitPython rejected its HTTPS certificate. Configuring trusted root certificates on the device fixed it and kept the connection secure.',
        },
      ],
    },
    {
      id: 'iteration',
      title: 'Iterating beyond the original concept',
      blocks: [
        {
          kind: 'text',
          body: [
            'By the first checkpoint, mood screens, button controls, Wi-Fi and two-way sync with the website already worked. The final revision built on that foundation.',
          ],
        },
        {
          kind: 'comparison',
          items: [
            {
              label: 'Checkpoint',
              image: { src: mc.moods.poster, alt: 'A mood screen on the clip', width: 1280, height: 720 },
              points: ['Predefined mood messages', 'Physical buttons and remote mood changes', 'A personal status indicator'],
            },
            {
              label: 'Final revision',
              image: { src: mc.aquarium.poster, alt: 'The aquarium on the clip', width: 1280, height: 720 },
              points: ['Five display experiences', 'Drawings and live music', 'A multifunctional accessory'],
            },
          ],
        },
      ],
    },
  ],

  reflection: {
    body: [
      'Mood Clip pushed me beyond screen-based experiences, into making digital interactions part of an everyday object.',
      'Combining visual design, embedded programming, hardware, and web development meant thinking about how each system communicates, not just how it looks.',
      'What began as a simple mood indicator became a connected wearable that reflects different sides of my personality, and it strengthened my interest in work at the intersection of creativity, technology, and people.',
    ],
  },
};
