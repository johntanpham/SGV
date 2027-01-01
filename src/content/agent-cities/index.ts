import type { AgentCity } from './types';
import { alhambra } from './alhambra';
import { sanGabriel } from './san-gabriel';

/** Add each new city here. The page, links, sitemap and tests pick it up. */
export const agentCities: AgentCity[] = [alhambra, sanGabriel];
export const agentCityBySlug = Object.fromEntries(agentCities.map((c) => [c.slug, c])) as Record<string, AgentCity | undefined>;
