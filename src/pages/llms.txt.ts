import type { APIRoute } from 'astro'
import { APP_URL, DESCRIPTION } from '@/lib/config'

export const GET: APIRoute = ({ site }) => new Response(`# Progress Tab

> ${DESCRIPTION}

Progress Tab is a web app by Ilya Rogachev. The app itself uses the name The Tab Progress. Tracking requires an account.

## Product and guides

- [Home](${site}): session timer, manual entries, charts and territory map.
- [Inside the app](${site}#showcase): a scrollable dashboard preview with a timer and activity chart.
- [Try the territory map](${site}#map-demo): an interactive example using sample minutes, accessible without signing in.
- [Days](${site}#days): daily activity totals and individual sessions.
- [Streaks](${site}#streak): how the animated character changes with consecutive days.
- [Path](${site}#path): personal milestones and time between them.
- [Todo](${site}#todo): goals that take weeks of practice.
- [Photos](${site}#photos): personal motivation photos from supported image links.
- [Questions and answers](${site}#faq): signing in, time limits, chart ranges, map credits and JSON export.
- [Study time tracker](${site}study-time-tracker/): a worked example of logging and reviewing study sessions.
- [Territory map](${site}territory-map/): daily credit calculations, terrain costs and missed days.
- [Open the app](${APP_URL}): sign in to track progress.

## Background

- [Why this project exists](${site}why/): the reading habit behind Progress Tab.
- [Author](${site}author/): Ilya Rogachev.

## Text versions

- [Product overview and FAQ](${site}index.md)
- [Origin story](${site}why.md)
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
