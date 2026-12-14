import type { APIRoute } from 'astro'
import { APP_URL, DESCRIPTION, features, questions } from '@/lib/config'

export const GET: APIRoute = ({ site }) => new Response(`# [Progress Tab](${site})

${DESCRIPTION}

## Track your time

Sign in and choose See all on the dashboard’s Progress card. Start the timer or use the plus button to log time by hand. Add a note like “Guitar” to label a session.

### Territory map

Once your map is active, each full hour you log in a day earns one credit. Spend one credit on a regular land cell or three on a hard cell.

${Object.values(features).map(({ title, text }) => `### ${title}\n\n${text}`).join('\n\n')}

- [Try the territory map with sample sessions](${site}#map-demo)
- [Track study time](${site}study-time-tracker/)
- [How the territory map works](${site}territory-map/)
- [Open the app](${APP_URL})

## Frequently asked questions

${questions.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n')}
`, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
