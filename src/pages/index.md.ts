import type { APIRoute } from 'astro'
import { APP_URL, DESCRIPTION, dashboardFeatures, progressFeatures, questions } from '@/lib/config'

const describe = (features: typeof dashboardFeatures) =>
  features.map(({ title, text }) => `### ${title}\n\n${text}`).join('\n\n')

export const GET: APIRoute = ({ site }) => new Response(`# [Progress Tab](${site})

${DESCRIPTION}

## Your dashboard

${describe(dashboardFeatures)}

## Progress

${describe(progressFeatures)}

### Territory map

Once your map is active, each full hour you log in a day earns one credit. Spend one credit on a regular land cell or three on a hard cell.

- [Try the territory map with sample sessions](${site}#map-demo)
- [Track study time](${site}study-time-tracker/)
- [How the territory map works](${site}territory-map/)
- [Open the app](${APP_URL})

## Frequently asked questions

${questions.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n')}
`, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
