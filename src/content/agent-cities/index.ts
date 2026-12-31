import type { AgentCity } from './types';
import { alhambra } from './alhambra';

/** Add each new city here. The page, links, sitemap and tests pick it up. */
export const agentCities: AgentCity[] = [alhambra];
export const agentCityBySlug = Object.fromEntries(agentCities.map((c) => [c.slug, c])) as Record<string, AgentCity | undefined>;
