import React, {useEffect} from 'react';
import {Link, useParams} from 'react-router-dom';
import {cn} from '../utils/cn';
import {SEO} from '../components/SEO';
import {FORM_LAB_VARIANTS} from '../components/formlab/variants';
import '../components/formlab/formlab.css';

// Review lab for the subscription form's profile fields (skills, education,
// experience). Throwaway selection surface, like /why-us: pick a direction
// and it gets wired into JobSearchForm. The live landing page is untouched.
export const FormLab: React.FC = () => {
    const {version} = useParams();
    const active = FORM_LAB_VARIANTS.find(variant => variant.key === version);
    const shown = active ? [active] : FORM_LAB_VARIANTS;

    useEffect(() => {
        document.title = active ? `Form UX · ${active.name}` : 'Form UX lab';
    }, [active]);

    return (
        <main id="main-content" className="form-lab min-h-screen">
            <SEO title="Form UX lab — Your Job Finder" noindex/>
            <header className="fl-lab-bar">
                <div className="fl-lab-bar-inner">
                    <Link to="/" className="link-quiet text-sm">
                        <span className="arrow">←</span> Landing
                    </Link>
                    <span className="fl-lab-title">Form · profile fields · three directions</span>
                    <nav aria-label="Form directions" className="fl-lab-nav">
                        <Link
                            to="/form-lab"
                            className={cn('fl-lab-tab', !active && 'is-active')}
                            aria-current={!active ? 'page' : undefined}
                        >All</Link>
                        {FORM_LAB_VARIANTS.map(variant => (
                            <Link
                                key={variant.key}
                                to={`/form-lab/${variant.key}`}
                                className={cn('fl-lab-tab', active?.key === variant.key && 'is-active')}
                                aria-current={active?.key === variant.key ? 'page' : undefined}
                                aria-label={`Direction ${variant.label}: ${variant.name}`}
                            >{variant.label}</Link>
                        ))}
                    </nav>
                </div>
            </header>

            <div className="fl-lab-main">
                <header className="fl-lab-intro">
                    <p className="eyebrow">Form UX lab</p>
                    <h1 className="heading-xl mt-4">Make the profile required.</h1>
                    <p className="subcopy mt-5">
                        Skills, education and experience currently sit behind a collapsed “Boost match quality
                        (optional)” toggle, so the people who need a match most skip the fields that make it work.
                        Three directions for collecting that profile without losing signups.
                    </p>
                    <p className="fl-lab-hint">
                        Nothing here touches the live landing page. Each form validates locally and submissions
                        stay in this page. Direction C uses a small local parser for this preview.
                    </p>
                </header>

                {shown.map(variant => {
                    const Variant = variant.Component;
                    return (
                        <section key={variant.key} id={`v${variant.key}`} className="fl-variant">
                            <div className="fl-variant-head">
                                <div>
                                    <p className="fl-variant-kicker">
                                        <span className="fl-variant-letter" aria-hidden="true">{variant.label}</span>
                                        {variant.name}
                                    </p>
                                    <p className="subcopy subcopy-sm fl-variant-blurb">{variant.blurb}</p>
                                    <p className="fl-tradeoff">
                                        <span>Trade-off</span>
                                        {variant.tradeoff}
                                    </p>
                                </div>
                                {!active && (
                                    <Link to={`/form-lab/${variant.key}`} className="link-quiet text-sm shrink-0">
                                        Open alone <span className="arrow">→</span>
                                    </Link>
                                )}
                            </div>
                            <div className="fl-context">
                                <div className="panel p-6 sm:p-10 md:p-14">
                                    <Variant/>
                                </div>
                            </div>
                        </section>
                    );
                })}
            </div>
        </main>
    );
};

export default FormLab;
