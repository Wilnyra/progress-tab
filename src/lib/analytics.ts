type LandingEvent = 'map_demo_start' | 'map_demo_claim' | 'open_app'

declare global {
  interface Window {
    gtag?: (command: 'event', event: LandingEvent, parameters?: Record<string, string>) => void
  }
}

export function track(event: LandingEvent, parameters: Record<string, string> = {}) {
  window.gtag?.('event', event, parameters)
}
