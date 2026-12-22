import React from 'react';
import {User} from '@phosphor-icons/react';
import cockpitBase from '../../assets/illustrations/cockpit-dots/hero-dots.jpg';
import cockpitMobile from '../../assets/illustrations/cockpit-dots/hero-dots-mobile.jpg';
import cardIndeed from '../../assets/illustrations/cockpit-dots/card-indeed.png';
import cardXing from '../../assets/illustrations/cockpit-dots/card-xing.png';
import cardLinkedin from '../../assets/illustrations/cockpit-dots/card-linkedin.png';
import cardSTop from '../../assets/illustrations/cockpit-dots/card-s-top.png';
import cardSMid from '../../assets/illustrations/cockpit-dots/card-s-mid.png';
import cardSLow from '../../assets/illustrations/cockpit-dots/card-s-low.png';
import cardSTr from '../../assets/illustrations/cockpit-dots/card-s-tr.png';
import cardSRight from '../../assets/illustrations/cockpit-dots/card-s-right.png';
import {cn} from '../../utils/cn';

export type HeroContrastKey = 'a' | 'b' | 'c';

// Preview copy of the live hero for the /hero-lab contrast directions.
// The artwork, floating sprites, copy and controls mirror JobSearchForm; only
// the class on the section changes per direction, which is where the contrast
// treatment is scoped in herolab.css.
export const HeroScene: React.FC<{variant: HeroContrastKey}> = ({variant}) => {
    const isPanel = variant === 'b';

    const copy = (
        <div className="max-w-4xl">
            <h1 className="heading-xl heading-gradient">Job Search on Autopilot</h1>
            <p className="mt-6 md:mt-8 subcopy max-w-2xl mx-auto md:mx-0">
                Tell us what you want: skills, role, location. We only send one email when a job actually fits.
                No spam.
            </p>
            <div className="mt-8 md:mt-10 flex flex-wrap justify-center md:justify-start items-center gap-4">
                <button type="button" className="minimal-btn">
                    <span className="text-xs">↗</span> Try it out
                </button>
                <a href="#how" onClick={event => event.preventDefault()} className="link-quiet">
                    <span>How it works</span>
                    <span className="arrow" aria-hidden="true">↗</span>
                </a>
            </div>
            {/* Same copy-position footprint as the live hero, except inside the
                HUD panel where the panel itself owns the spacing. */}
            {!isPanel && <div aria-hidden="true" className="h-[78px] md:h-[86px]"/>}
        </div>
    );

    return (
        <section className={cn('hero-night hv relative border-b border-[color:var(--clr-border)] overflow-hidden min-h-[100svh] flex flex-col justify-center', `hv--${variant}`)}>
            <picture className="contents">
                <source media="(max-width: 767.98px)" srcSet={cockpitMobile}/>
                <img src={cockpitBase} alt="" className="hero-art-full" decoding="async"/>
            </picture>
            <img src={cardIndeed} alt="" className="hero-float hf-indeed" decoding="async"/>
            <img src={cardSTop} alt="" className="hero-float hf-s-top" decoding="async"/>
            <img src={cardXing} alt="" className="hero-float hf-xing" decoding="async"/>
            <img src={cardLinkedin} alt="" className="hero-float hf-linkedin" decoding="async"/>
            <img src={cardSMid} alt="" className="hero-float hf-s-mid" decoding="async"/>
            <img src={cardSTr} alt="" className="hero-float hf-s-tr" decoding="async"/>
            <img src={cardSLow} alt="" className="hero-float hf-s-low" decoding="async"/>
            <img src={cardSRight} alt="" className="hero-float hf-s-right" decoding="async"/>

            {variant === 'a' && <div className="hv-wash" aria-hidden="true"/>}
            {variant === 'c' && <div className="hv-veil" aria-hidden="true"/>}

            <a href="#signin" onClick={event => event.preventDefault()} className="signin-chip z-10">
                <User size={14} weight="bold"/> Sign in
            </a>
            <div className="wrap relative z-10 flex flex-col items-center md:items-start text-center md:text-left py-16 md:py-20 -mt-[9vh] md:-mt-[7vh]">
                {isPanel ? <div className="hv-panel">{copy}</div> : copy}
            </div>
        </section>
    );
};
