import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft, CheckCircle, Envelope, Fingerprint, MagnifyingGlass, MapPin} from '@phosphor-icons/react';
import {Button} from '../components/ui/Button';
import {Input} from '../components/ui/Input';
import {Select} from '../components/ui/Select';
import {Badge} from '../components/ui/Badge';
import {IconTile} from '../components/ui/IconTile';
import {MarkerList} from '../components/ui/MarkerList';
import {Chip} from '../components/ui/Chip';
import {Stepper} from '../components/ui/Stepper';
import {StepRecap} from '../components/ui/StepRecap';
import {TokenField} from '../components/ui/TokenField';
import {SuccessPopup} from '../components/ui/SuccessPopup';
import {ErrorPopup} from '../components/ui/ErrorPopup';
import {MatchingFlow} from '../components/AiMatching';

// Living catalog of every UI element used in the project. Path: /design-system.
// Add new shared elements here so the team has one place to copy from.

const SURFACE_VARS = ['--clr-base', '--clr-raised', '--clr-float', '--clr-border', '--clr-muted'];
const INK_VARS = ['--clr-text', '--clr-sub', '--clr-faint'];
const ACCENT_VARS = ['--clr-amber', '--clr-amber-d', '--clr-amber-l'];
const SUCCESS_VARS = ['--clr-success', '--clr-success-l'];
const DANGER_VARS = ['--clr-danger', '--clr-danger-l'];

const Section: React.FC<{ title: string; note?: string; children: React.ReactNode }> = ({title, note, children}) => (
    <section className="space-y-5">
        <div>
            <h2 className="section-heading">{title}</h2>
            {note && <p className="subcopy subcopy-sm mt-1">{note}</p>}
            <div className="mt-3 h-[3px] w-16 bg-[color:var(--clr-text)]"/>
        </div>
        {children}
    </section>
);

// Labeled specimen wrapper.
const Spec: React.FC<{ label: string; children: React.ReactNode; className?: string }> = ({
                                                                                              label,
                                                                                              children,
                                                                                              className
                                                                                          }) => (
    <div className="flex flex-col gap-2">
        <span className="eyebrow text-[color:var(--clr-faint)]">{label}</span>
        <div className={'flex flex-wrap items-center gap-3 ' + (className ?? '')}>{children}</div>
    </div>
);

const Panel: React.FC<{ children: React.ReactNode }> = ({children}) => (
    <div className="border-[length:2px] border-[color:var(--clr-text)] bg-[color:var(--clr-raised)]
                    shadow-[4px_4px_0_var(--clr-text)] p-6">{children}</div>
);

export const DesignSystem: React.FC = () => {
    const [showSuccess, setShowSuccess] = useState(false);
    const [showError, setShowError] = useState(false);
    const [demoTokens, setDemoTokens] = useState(['React', 'TypeScript']);
    const addDemoToken = (raw: string) => {
        const token = raw.trim().replace(/\s+/g, ' ');
        if (!token) return;
        setDemoTokens(prev => {
            if (prev.length >= 10 || prev.some(t => t.toLowerCase() === token.toLowerCase())) return prev;
            return [...prev, token];
        });
    };

    return (
        <main id="main-content" className="soft-ui min-h-screen">
            <SuccessPopup show={showSuccess} onClose={() => setShowSuccess(false)}/>
            <ErrorPopup show={showError} onClose={() => setShowError(false)}
                        error="This is how an error looks." onContactSupport={() => setShowError(false)}/>

            <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">
                {/* Header */}
                <header>
                    <Link to="/" className="link-quiet text-sm"><span className="arrow">←</span> Back to app</Link>
                    <h1 className="heading-xl mt-6">Design System</h1>
                    <p className="subcopy mt-4 max-w-2xl">
                        Every button, field, and UI element used across Job Finder, in one place. Copy from here so the
                        product stays consistent.
                    </p>
                </header>

                {/* Principles */}
                <Section title="Principles"
                         note="Neo-brutalism with restraint. Every element follows these rules — if it doesn't, it's a bug.">
                    <div className="grid md:grid-cols-2 gap-5">
                        <Panel>
                            <p className="eyebrow mb-3">Always</p>
                            <MarkerList marker="check" items={[
                                'Zero border-radius on every interactive element',
                                'Hard offset shadows (3px cards, 4px buttons) — never blurred',
                                '2px ink borders; press-down (translate + shadow shrink) on hover/active',
                                'One accent: precision-blue. Danger red only for errors',
                                'Geist everywhere; headings capped at bold (700)',
                            ]}/>
                        </Panel>
                        <div className="border-2 border-[color:var(--clr-danger)] bg-[color:var(--clr-base)]
                                        shadow-[4px_4px_0_var(--clr-danger)] p-6">
                            <p className="eyebrow mb-3 text-[color:var(--clr-danger)]">Never</p>
                            <MarkerList marker="arrow" items={[
                                'Rounded corners or pill shapes on controls',
                                'Soft / blurred drop shadows; glassmorphism (backdrop-blur)',
                                'Decorative gradients (the hero heading gradient is the one exception)',
                                'A second accent hue',
                                'Em dashes in copy — use commas, colons, or periods',
                            ]}/>
                        </div>
                    </div>
                </Section>

                {/* Colors */}
                <Section title="Color"
                         note="Precision-blue accent on warm-tinted neutrals. One accent family; no legacy scales.">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
                        {[['Surface', SURFACE_VARS], ['Ink', INK_VARS], ['Accent', ACCENT_VARS], ['Success', SUCCESS_VARS], ['Danger', DANGER_VARS]].map(([group, vars]) => (
                            <Spec key={group as string} label={group as string}>
                                {(vars as string[]).map(v => (
                                    <div key={v} className="flex flex-col items-center gap-1">
                                        <div className="h-12 w-12 border-[length:2px] border-[color:var(--clr-text)]"
                                             style={{background: `var(${v})`}}/>
                                        <span className="text-xs text-[color:var(--clr-faint)]">{v.replace('--clr-', '')}</span>
                                    </div>
                                ))}
                            </Spec>
                        ))}
                    </div>
                </Section>

                {/* Typography */}
                <Section title="Typography" note="Geist for everything: body, labels, and headings. Bold (700) max.">
                    <Panel>
                        <div className="space-y-4">
                            <p className="heading-xl">Heading XL</p>
                            <p className="display-heading">Display heading</p>
                            <p className="section-heading">Section heading</p>
                            <p className="subcopy">Subcopy — the standard body paragraph used across the site for
                                readable supporting text.</p>
                            <p className="eyebrow">Eyebrow label</p>
                            <p className="micro-hint">Micro hint — small helper text under form fields.</p>
                        </div>
                    </Panel>
                </Section>

                {/* Buttons */}
                <Section title="Buttons"
                         note="One button system (.btn). Exactly one primary per view; everything else is secondary or a quiet link.">
                    <div className="grid md:grid-cols-2 gap-6">
                        <Panel>
                            <p className="eyebrow mb-1">Primary</p>
                            <p className="subcopy subcopy-sm mb-4">
                                Accent fill. The single most important action on the view — Subscribe, Start monitoring.
                                Use once.
                            </p>
                            <div className="w-48"><Button variant="primary">Start monitoring</Button></div>
                        </Panel>
                        <Panel>
                            <p className="eyebrow mb-1 text-[color:var(--clr-sub)]">Secondary</p>
                            <p className="subcopy subcopy-sm mb-4">
                                Outline on surface. Supporting actions that sit beside the primary — Cancel, Back,
                                Contact.
                            </p>
                            <div className="w-48"><Button variant="secondary">Return home</Button></div>
                        </Panel>
                    </div>
                    <Spec label="All variants">
                        <div className="w-40"><Button variant="primary">Primary</Button></div>
                        <div className="w-40"><Button variant="secondary">Secondary</Button></div>
                        <div className="w-40"><Button variant="dark">Dark</Button></div>
                        <div className="w-40"><Button variant="danger">Danger</Button></div>
                    </Spec>
                    <Spec label="States">
                        <div className="w-40"><Button isLoading>Loading</Button></div>
                        <div className="w-40"><Button disabled>Disabled</Button></div>
                    </Spec>
                    <Spec label="Inline / link CTAs (CSS classes)">
                        <button className="minimal-btn"><span className="text-xs">↗</span> minimal-btn</button>
                        <button type="button" className="link-quiet"><span>link-quiet</span><span className="arrow">↗</span></button>
                        <button type="button" className="link-quiet"><span>link-quiet (button)</span></button>
                    </Spec>
                </Section>

                {/* Form fields */}
                <Section title="Form fields">
                    <div className="grid md:grid-cols-2 gap-8">
                        <Spec label="Input — default" className="!block">
                            <Input label="Email" icon={Envelope} placeholder="you@domain.com"/>
                        </Spec>
                        <Spec label="Input — minimal" className="!block">
                            <Input label="Role" variant="minimal" placeholder="Frontend Developer"/>
                        </Spec>
                        <Spec label="Input — error" className="!block">
                            <Input label="Email" icon={Envelope} placeholder="you@domain.com" error="Enter a valid email."/>
                        </Spec>
                        <Spec label="Input with icon" className="!block">
                            <Input label="Search" icon={MagnifyingGlass} placeholder="Search…"/>
                        </Spec>
                        <Spec label="Select — default" className="!block">
                            <Select label="Job Type" options={[{value: '', label: 'Select job type'}, {
                                value: 'ft',
                                label: 'Full Time'
                            }, {value: 'pt', label: 'Part Time'}]}/>
                        </Spec>
                        <Spec label="Select — minimal" className="!block">
                            <Select label="Job Type" variant="minimal"
                                    options={[{value: '', label: 'Select job type'}, {
                                        value: 'ft',
                                        label: 'Full Time'
                                    }]}/>
                        </Spec>
                        <Spec label="Location input (icon)" className="!block">
                            <Input label="Location" icon={MapPin} placeholder="e.g. Berlin, Germany"/>
                        </Spec>
                    </div>
                    {/* Two-step form primitives */}
                    <div className="grid lg:grid-cols-2 gap-8">
                        <Spec label="Stepper — form progress (two steps)" className="!block">
                            <div className="border-[length:2px] border-[color:var(--clr-text)] bg-[color:var(--clr-raised)] p-5">
                                <Stepper steps={['The job', 'Your profile']} current={2}/>
                            </div>
                        </Spec>
                        <Spec label="Step recap — restates the previous step with an edit action" className="!block">
                            <div className="max-w-xl">
                                <StepRecap
                                    label="Matching for"
                                    items={['Frontend Developer', 'Full Time', 'Berlin, Germany']}
                                    actionLabel="Edit basics"
                                    onAction={() => {
                                    }}
                                />
                            </div>
                        </Spec>
                    </div>
                    <Spec label="Token field — interactive (counter, Add button, quick add)" className="!block">
                        <div className="max-w-xl">
                            <TokenField
                                id="ds-skills"
                                index={1}
                                label="What are your key skills?"
                                hint="Core technologies, tools and methods. Avoid soft skills."
                                tokens={demoTokens}
                                max={10}
                                examples={['Project Management', 'Quality Assurance', 'Python', 'Risk Assessment']}
                                placeholder="Type a skill"
                                morePlaceholder="Add another skill"
                                onAdd={addDemoToken}
                                onRemove={token => setDemoTokens(prev => prev.filter(t => t !== token))}
                            />
                        </div>
                    </Spec>
                    <Spec label="Token field — error state" className="!block">
                        <div className="max-w-xl">
                            <TokenField
                                id="ds-education"
                                index={2}
                                label="What education do you have?"
                                hint="Highest degree or relevant certifications. Keep it concise."
                                tokens={[]}
                                max={3}
                                examples={['BSc Computer Science', 'MSc Microbiology', 'IHK Certificate']}
                                placeholder="Type a degree or certificate"
                                morePlaceholder="Add another"
                                error="Add at least one education entry"
                                onAdd={() => {
                                }}
                                onRemove={() => {
                                }}
                            />
                        </div>
                    </Spec>
                    <Spec label="Quick-add chips (example variant)">
                        <Chip variant="example">Python</Chip>
                        <Chip variant="example" pressed>Added state</Chip>
                        <Chip variant="example" disabled>Maximum reached</Chip>
                        <Chip onRemove={() => {
                        }}>React (tag)</Chip>
                    </Spec>
                </Section>

                {/* Badges */}
                <Section title="Badges"
                         note="Squared, ink-bordered. Extracted from the pill spans that were scattered across Contact / Terms.">
                    <Spec label="Badge tones">
                        <Badge tone="accent">Match</Badge>
                        <Badge tone="ink">Contact</Badge>
                        <Badge tone="outline">Outline</Badge>
                        <Badge tone="danger">Expired</Badge>
                    </Spec>
                </Section>

                {/* Icon tiles */}
                <Section title="Icon tiles"
                         note="Squared, ink-bordered, hard shadow. Accent for positive/brand, success for completion, danger for errors only.">
                    <Spec label="Tones (md)">
                        <IconTile icon={CheckCircle} tone="accent"/>
                        <IconTile icon={CheckCircle} tone="success"/>
                        <IconTile icon={Fingerprint} tone="danger"/>
                        <IconTile icon={Envelope} tone="ink"/>
                        <IconTile icon={MapPin} tone="surface"/>
                    </Spec>
                    <Spec label="Sizes">
                        <IconTile icon={Envelope} size="sm"/>
                        <IconTile icon={Envelope} size="md"/>
                        <IconTile icon={Envelope} size="lg"/>
                    </Spec>
                </Section>

                {/* Marker lists */}
                <Section title="Marker lists"
                         note="Extracted from the bullet/arrow/check list items in confirm pages and the blog.">
                    <div className="grid sm:grid-cols-3 gap-6">
                        <Spec label="bullet" className="!block">
                            <MarkerList marker="bullet"
                                        items={['Set your criteria once', 'We scan continuously', 'You get one email']}/>
                        </Spec>
                        <Spec label="arrow" className="!block">
                            <MarkerList marker="arrow"
                                        items={['Check your spam folder', 'Add us to contacts', 'Unsubscribe anytime']}/>
                        </Spec>
                        <Spec label="check" className="!block">
                            <MarkerList marker="check" items={['Privacy first', 'Zero spam', 'One-click unsubscribe']}/>
                        </Spec>
                    </div>
                </Section>

                {/* Surfaces */}
                <Section title="Surfaces & cards">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        <div className="panel p-5"><p className="text-sm font-semibold">panel</p><p
                            className="text-xs text-[color:var(--clr-faint)] mt-1">Default raised surface.</p></div>
                        <div className="surface-card p-5"><p className="text-sm font-semibold">surface-card</p><p
                            className="text-xs text-[color:var(--clr-faint)] mt-1">Soft card with border.</p></div>
                        <div className="panel-muted p-5"><p className="text-sm font-semibold">panel-muted</p><p
                            className="text-xs text-[color:var(--clr-faint)] mt-1">Muted background.</p></div>
                        <Panel><p className="text-sm font-semibold">brutalist card</p><p
                            className="text-xs text-[color:var(--clr-faint)] mt-1">2px border + hard shadow.</p></Panel>
                    </div>
                </Section>

                {/* Feedback */}
                <Section title="Feedback / overlays" note="Modal popups for success and error states.">
                    <Spec label="Trigger popups">
                        <button className="minimal-btn" onClick={() => setShowSuccess(true)}>Show success popup</button>
                        <button className="minimal-btn" onClick={() => setShowError(true)}>Show error popup</button>
                    </Spec>
                    <Spec label="Popup typography" className="!block">
                        <div className="text-center space-y-2">
                            <h2 className="popup-heading">Popup heading</h2>
                            <p className="popup-copy">Popup copy — text-sm supporting text inside modals.</p>
                        </div>
                    </Spec>
                </Section>

                {/* App & auth primitives */}
                <Section title="App & auth primitives"
                         note="Standalone-page and application-shell pieces. The dashboard (.dash-*) shell is an application surface and keeps its own section in index.css.">
                    <Spec label="notice — inline info/warn banner" className="!block">
                        <div className="max-w-sm"><p className="notice">Inline info notice used on login, confirm and
                            unsubscribe pages.</p></div>
                    </Spec>
                    <Spec label="skip-link — keyboard skip to content" className="!block">
                        <p className="micro-hint">Renders on App root; press Tab on any page to see it. Target: #main-content.</p>
                    </Spec>
                    <Spec label="signin-chip — hero sign-in button">
                        <Link to="/login" className="signin-chip" onClick={e => e.preventDefault()}>Sign in</Link>
                    </Spec>
                    <Spec label="older-chip — dashboard history toggle">
                        <button className="older-chip">Include older</button>
                        <button className="older-chip on">Include older (on)</button>
                    </Spec>
                    <Spec label="prof-chip — profile drawer skill chips">
                        <span className="prof-chip">React</span>
                        <span className="prof-chip">TypeScript</span>
                        <span className="prof-chip">PostgreSQL</span>
                    </Spec>
                </Section>

                {/* System diagram */}
                <Section title="System diagram" note="The matching flow shown on the landing page.">
                    <Panel><MatchingFlow/></Panel>
                </Section>

                <footer className="pt-10 border-t-[length:2px] border-[color:var(--clr-text)]">
                    <Link to="/"><Button variant="secondary" className="!w-auto px-7"><ArrowLeft
                        className="w-4 h-4"/><span>Return to app</span></Button></Link>
                </footer>
            </div>
        </main>
    );
};

export default DesignSystem;
