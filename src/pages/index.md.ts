import type { APIRoute } from 'astro'
import { APP_URL, DESCRIPTION, questions } from '@/lib/config'

export const GET: APIRoute = ({ site }) => new Response(`# [Progress Tab](${site})

${DESCRIPTION}

Start a timer or enter a duration with an optional note. The Progress page shows daily totals, a heatmap and streaks. Profile shows achievements for time logged, active days, streaks and map cells.

- [Try the territory map with sample sessions](${site}#map-demo)
- [Track study time](${site}study-time-tracker/)
- [How the territory map works](${site}territory-map/)
- [Open the app](${APP_URL})

## Frequently asked questions

${questions.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n')}
`, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
