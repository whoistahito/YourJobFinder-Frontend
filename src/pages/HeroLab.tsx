import React, {useEffect} from 'react';
import {Link, useParams} from 'react-router-dom';
import {cn} from '../utils/cn';
import {SEO} from '../components/SEO';
import {HeroScene} from '../components/herolab/HeroScene';
import {HERO_VARIANTS} from '../components/herolab/variants';
import '../components/herolab/herolab.css';

// Review lab for hero contrast directions. Throwaway selection surface:
// /hero-lab shows all three, /hero-lab/a|b|c opens one alone. The live
// landing page hero is untouched until a direction is picked.
export const HeroLab: React.FC = () => {
    const {version} = useParams();
    const active = HERO_VARIANTS.find(variant => variant.key === version);
    const shown = active ? [active] : HERO_VARIANTS;

    useEffect(() => {
        document.title = active ? `Hero contrast · ${active.name}` : 'Hero contrast lab';
    }, [active]);

    return (
        <main id="main-content" className="hero-lab">
            <SEO title="Hero contrast lab — Your Job Finder" noindex/>
            <header className="hl-bar">
                <div className="hl-bar-inner">
                    <Link to="/" className="link-quiet text-sm">
                        <span className="arrow">←</span> Landing
                    </Link>
                    <span className="hl-title">Hero · contrast directions</span>
                    <nav aria-label="Hero contrast directions" className="hl-nav">
                        <Link
                            to="/hero-lab"
                            className={cn('hl-tab', !active && 'is-active')}
                            aria-current={!active ? 'page' : undefined}
                        >All</Link>
                        {HERO_VARIANTS.map(variant => (
                            <Link
                                key={variant.key}
                                to={`/hero-lab/${variant.key}`}
                                className={cn('hl-tab', active?.key === variant.key && 'is-active')}
                                aria-current={active?.key === variant.key ? 'page' : undefined}
                                aria-label={`Direction ${variant.label}: ${variant.name}`}
                            >{variant.label}</Link>
                        ))}
                    </nav>
                </div>
            </header>

            {!active && (
                <div className="hl-intro-shell">
                    <header className="hl-intro">
                        <p className="eyebrow">Hero contrast lab</p>
                        <h1 className="heading-xl mt-4">Make the hero read.</h1>
                        <p className="subcopy mt-5">
                            The copy sits directly on the cockpit scene: the subhead is soft grey over stars, the
                            secondary link crosses bright clouds on desktop, and the button is dark navy on blue at
                            about 3.4:1. Three ways to fix contrast without touching the supplied artwork.
                        </p>
                        <p className="hl-hint">
                            Nothing here changes the live landing page. Open a direction alone with the tabs above.
                            Once you pick one, it gets wired into the hero and this lab comes out.
                        </p>
                    </header>
                </div>
            )}

            {shown.map(variant => (
                <section key={variant.key} id={`v${variant.key}`} className="hl-variant">
                    <div className="hl-note-shell">
                        <div className="hl-note">
                            <div>
                                <p className="hl-variant-kicker">
                                    <span className="hl-letter" aria-hidden="true">{variant.label}</span>
                                    {variant.name}
                                </p>
                                <p className="hl-variant-blurb">{variant.blurb}</p>
                                <p className="hl-tradeoff">
                                    <span>Trade-off</span>
                                    {variant.tradeoff}
                                </p>
                            </div>
                            {!active && (
                                <Link to={`/hero-lab/${variant.key}`} className="link-quiet text-sm shrink-0">
                                    Open alone <span className="arrow">→</span>
                                </Link>
                            )}
                        </div>
                    </div>
                    <HeroScene variant={variant.key}/>
                </section>
            ))}
        </main>
    );
};

export default HeroLab;
