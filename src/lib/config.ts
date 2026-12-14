export const APP_URL = 'https://the-tab-progress.vercel.app/'
export const TRACKER_URL = new URL('progress', APP_URL).href
export const DESCRIPTION =
  'Progress Tab is a study and practice timer. Grow your territory map, work toward long-term goals and look back at the milestones you’re proud of.'

export const features = {
  days: {
    title: 'Review your day',
    text: 'Open Days to see what you worked on and for how long. Use the same note for each guitar session to see your daily practice total. Expand the group to see when you played.',
  },
  streak: {
    title: 'Watch your character change',
    text: 'Log time on consecutive days to build a streak. Your animated character changes a little each day for the first 30 days. Look for a watch on day 8 and a new haircut on day 14.',
  },
  path: {
    title: 'Look back at your path',
    text: 'Record a moment you’re proud of, like playing for a friend for the first time. On a slow day, revisit your Path timeline to see the hours and active days behind each milestone.',
  },
  todo: {
    title: 'Work toward a long-term goal',
    text: 'Learning a song can take weeks. Keep it on your dashboard in Todo as you practice a few bars at a time. Check it off when you can play the whole song.',
  },
  photos: {
    title: 'Choose your own photos',
    text: 'What gets you back to practice? Paste an HTTPS image link from a supported site into Photos. Scroll through the pictures you chose whenever you open your dashboard.',
  },
}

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
