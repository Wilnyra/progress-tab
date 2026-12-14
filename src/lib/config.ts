export const APP_URL = 'https://the-tab-progress.vercel.app/'
export const TRACKER_URL = new URL('progress', APP_URL).href
export const DESCRIPTION =
  'Progress Tab is a study and practice timer. Grow your territory map, work toward long-term goals and look back at the milestones you’re proud of.'

export const dashboardFeatures = [
  {
    title: 'Photos you choose',
    text: 'Picture a stage you’d love to play on. Paste an HTTPS image link from a supported site into Photos, then scroll through the pictures that make you want to practice.',
  },
  {
    title: 'Todo for long-term goals',
    text: 'Add a goal like “Learn my first song on guitar.” Keep it on your dashboard as you work on it chord by chord, then check it off when you can play the whole song.',
  },
  {
    title: 'Your milestones in Path',
    text: 'Record a moment you’re proud of, like playing for a friend for the first time. On a slow day, revisit your timeline and see the hours and active days behind each milestone.',
  },
]

export const progressFeatures = [
  {
    title: 'Time a session',
    text: 'Sign in and choose See all on the dashboard’s Progress card. Start the timer or use the plus button to log time by hand. Add a note like “Guitar” to label a session.',
  },
  {
    title: 'Review your day',
    text: 'Open Days to see what you worked on and for how long. Sessions with the same note share a daily total. Expand a group to review individual sessions and decide what to practice next.',
  },
  {
    title: 'Watch your character change',
    text: 'Log time on consecutive days to build a streak. Your animated character changes a little each day for the first 30 days. Look for a watch on day 8 and a new haircut on day 14.',
  },
]

export const questions = [
  {
    question: 'Do I need an account?',
    answer: 'Yes. Sign in to save sessions and see your history. The web app opens under the name The Tab Progress.',
  },
  {
    question: 'How much time did I spend on one activity?',
    answer: 'Use the same note for each session. In Days, two “Guitar” sessions of 25 and 35 minutes show up as one hour of guitar that day. If you also read for 20 minutes, the chart shows 1 hour 20 minutes. Totals for longer periods combine all activities.',
  },
  {
    question: 'What achievements can I unlock?',
    answer: 'Your profile shows achievements you unlock automatically, like claiming your first map cell, logging 10 hours or reaching a 7-day streak. In Path, you choose which personal milestones to record.',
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
