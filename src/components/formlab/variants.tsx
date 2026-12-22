import {VariantRequired} from './VariantRequired';
import {VariantTwoStep} from './VariantTwoStep';
import {VariantImport} from './VariantImport';

// Three directions for collecting the profile fields (skills, education,
// experience) that the matcher needs. Previewed side by side at /form-lab.
export const FORM_LAB_VARIANTS = [
    {
        key: 'a',
        label: 'A',
        name: 'Required profile',
        blurb: 'One screen. Make Skills, Education and Experience required, put them in a bounded profile block, show the quick-add chips up front instead of hiding them behind focus, and add a 3-part completeness meter.',
        tradeoff: 'Strongest completeness signal, but the form gets noticeably longer on one screen.',
        Component: VariantRequired,
    },
    {
        key: 'b',
        label: 'B',
        name: 'Two-step',
        blurb: 'Split the ask. Step 1 is the four basics; step 2 is a dedicated profile step with all three fields required, a recap of the job you are matching for, and a Back control that keeps everything.',
        tradeoff: 'Short first screen and a focused profile ask, at the cost of one extra click and screen.',
        Component: VariantTwoStep,
    },
    {
        key: 'c',
        label: 'C',
        name: 'Paste & extract',
        blurb: 'Offer a paste box for CV or LinkedIn text that fills the three fields for review, with the manual token fields and quick-add chips below as the fallback. All three are still required.',
        tradeoff: 'Lowest effort for people with a CV online; extraction is best-effort, so reviewing the filled fields matters.',
        Component: VariantImport,
    },
] as const;
