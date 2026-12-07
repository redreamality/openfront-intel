type EngagementEvents = {
  map_opening_compare: { map_id: string; opening_a: string; opening_b: string };
  guide_scenario_answer: { scenario_id: string; choice_id: string };
  build_cost_compare: { building_a: string; building_b: string };
  context_link_open: { link_id: string };
};

export function trackEngagement<Event extends keyof EngagementEvents>(
  event: Event,
  fields: EngagementEvents[Event],
) {
  try {
    if (localStorage.getItem('openfront-intel-consent-v1') !== 'analytics') return;
  } catch {
    return;
  }

  const { gtag } = window as Window & {
    gtag?: (command: 'event', name: Event, params: EngagementEvents[Event]) => void;
  };
  gtag?.('event', event, fields);
}
