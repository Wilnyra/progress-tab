export const APP_URL = 'https://the-tab-progress.vercel.app/'
export const TRACKER_URL = new URL('progress', APP_URL).href
export const DESCRIPTION =
  'Progress Tab is a web-based study timer. Once your map is active, each full hour in a day earns one credit to claim land.'

export const questions = [
  {
    question: 'Do I need an account?',
    answer: 'Yes. Sign in to save sessions and see your history. The web app opens under the name The Tab Progress.',
  },
  {
    question: 'Can I track several skills separately?',
    answer: 'Progress Tab combines your activities in one chart. Use a consistent note like “Guitar” for each practice session. Days groups matching notes within a day. There are no separate skill levels or totals by subject across weeks.',
  },
  {
    question: 'What achievements can I unlock?',
    answer: 'Your first land claim earns the First cell achievement. Other milestones include 10 total hours, 7 active days and a 7-day streak. Active days can be spread out. A streak requires consecutive days.',
  },
  {
    question: 'What if I forgot to start the timer?',
    answer: 'On the Progress page, choose the plus button to add between 1 minute and 12 hours. You can include a short note. The entry is dated when you save it.',
  },
  {
    question: 'Can I see how often I practice?',
    answer: 'Choose 7D, 30D or 90D for a daily chart. The 1Y view shows a heatmap of the last 360 days. Choose All to see your total time, active days and longest streak.',
  },
  {
    question: 'Do short sessions count toward the map?',
    answer: 'Yes. Once your map is active, two 30-minute sessions on the same day earn one credit. If you split them across two days, both sessions appear in your history, but neither day reaches a full hour.',
  },
  {
    question: 'Can I export my progress?',
    answer: 'In Settings, choose Export All Data to download a JSON file with your account ID, email, export date, progress entries, photo records and to-dos. The export excludes your map and Path milestones.',
  },
]
