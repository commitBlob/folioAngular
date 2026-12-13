/**
 * How a social icon link behaves:
 *  - `in`: in-app route, rendered with routerLink in the same tab
 *  - `ex`: external site, opened in a new tab
 *  - `dl`: file download (the CV); the URL is relative to <base href>, so no leading `../`
 */
export type SocialIconType = 'in' | 'ex' | 'dl';

// TODO(typescript >= 3.4): derive SocialIconType from this list with `as const` instead of repeating it.
export const SOCIAL_ICON_TYPES: SocialIconType[] = ['in', 'ex', 'dl'];

export interface SocialIcon {
  icon: string;
  url: string;
  name: string;
  type: SocialIconType;
}
