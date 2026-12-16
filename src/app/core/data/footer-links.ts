import { NAV_LINKS, SITE_INFO } from './site-info';
import { SERVICES } from './services.data';

export { NAV_LINKS, SITE_INFO };

export const SERVICES_LINKS = SERVICES.slice(0, 8).map(s => ({
  label: s.title,
  path: `/services/${s.id}`
}));
