import type {HeroContrastKey} from './HeroScene';

export interface HeroVariant {
    key: HeroContrastKey;
    label: string;
    name: string;
    blurb: string;
    tradeoff: string;
}

export const HERO_VARIANTS: HeroVariant[] = [
    {
        key: 'a',
        label: 'A',
        name: 'Night wash',
        blurb: 'Keep the artwork bright at the edges and lay a soft night wash behind the copy zone: left-biased on desktop, a centered pool on phones. Type goes white, the link is underlined, and the button goes back to cream on blue.',
        tradeoff: 'Most atmospheric; the wash is tuned per breakpoint, so very short screens need a quick check.',
    },
    {
        key: 'b',
        label: 'B',
        name: 'HUD panel',
        blurb: 'Put the copy on a near-opaque navy panel with a 2px edge and a hard blue shadow, echoing the brutalist cards below. Contrast is guaranteed over any part of the scene.',
        tradeoff: 'Highest contrast and the most branded, but the panel covers a slice of the sky artwork.',
    },
    {
        key: 'c',
        label: 'C',
        name: 'Night veil',
        blurb: 'Lay a top-weighted navy veil over the whole scene, cards included, and raise the type to white. The clouds and console stay visible where the veil fades out at the bottom.',
        tradeoff: 'Most uniform contrast with the least tuning; it dims the bright cards and stars more than the other two.',
    },
];
