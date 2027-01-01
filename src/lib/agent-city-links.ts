import { agentCities } from '../content/agent-cities';
import type { Lang } from '../i18n/strings';

/** One link per published realtor city page. Used by the home page, realtor page and footer, so new cities appear by themselves. */
export const agentCityLinks = (lang: Lang) =>
  agentCities.map((c) => ({
    slug: c.slug,
    name: c.name,
    href: `${lang === 'vi' ? '/vi' : ''}/real-estate/${c.slug}/`,
    label: lang === 'vi' ? `Realtor ở ${c.name}` : `Realtor in ${c.name}`,
  }));
