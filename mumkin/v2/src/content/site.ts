// Mirrors the planned Payload `site` global. Edited in /app. CONFIRM the phone number with Mumkin before launch.
import data from './data/site.json' with { type: 'json' };

// A nav item may open a dropdown; typed here so the header keeps working whether or not the JSON has one.
type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };
export const site = data as Omit<typeof data, 'nav'> & { nav: NavItem[] };
