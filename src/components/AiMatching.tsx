import React from 'react';
import robotSort from '../assets/illustrations/robot-sort.png';
import profileCheck from '../assets/illustrations/profile-check.png';
import mailOpen from '../assets/illustrations/mail-open.png';

const needs = ['Skills', 'Experience', 'Qualifications'];

const Card: React.FC<{ label: string; children: React.ReactNode; accent?: boolean }> = ({label, children, accent}) => (
    <div className="flex-1 min-w-0">
        <div className={"h-28 flex flex-col justify-center gap-2 px-4 border-[length:2px] border-[color:var(--clr-text)] " +
                        "shadow-[4px_4px_0_var(--clr-text)] " + (accent
                ? 'bg-[color:var(--clr-amber)]'
                : 'bg-[color:var(--clr-base)]')}>
            {children}
        </div>
        <p className="eyebrow mt-2 text-center text-[color:var(--clr-sub)]">{label}</p>
    </div>
);

const Arrow: React.FC<{ note: string; className?: string }> = ({note, className = 'sm:pb-6'}) => (
    <div className={"flex sm:flex-col items-center justify-center gap-1 shrink-0 py-1 sm:py-0 " + className}
         aria-hidden="true">
            <span className="text-xl font-bold text-[color:var(--clr-text)]">
                <span className="hidden sm:inline">→</span><span className="sm:hidden">↓</span>
            </span>
        <span className="eyebrow whitespace-nowrap text-[color:var(--clr-sub)]">{note}</span>
    </div>
);

export const MatchingFlow: React.FC = () => (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-2 sm:gap-3"
         role="img"
         aria-label="A job posting is read by AI into a clean list of needs, checked against your profile, and turned into one email.">
        <Card label="Job posting">
            {['w-[90%]', 'w-[70%]', 'w-[80%]', 'w-[55%]'].map((w, i) => (
                <div key={i} className={"h-2 " + w + " bg-[color:var(--clr-border)]"}/>
            ))}
        </Card>

        <Arrow note="AI reads it"/>

        <Card label="What it needs">
            {needs.map(n => (
                <div key={n} className="flex items-center gap-2 text-[13px] font-semibold">
                    <span className="text-[color:var(--clr-amber)]">✓</span>{n}
                </div>
            ))}
        </Card>

        <Arrow note="vs. your profile"/>

        <Card label="One email" accent>
            <div className="text-center text-[color:var(--clr-base)]">
                <div className="text-2xl leading-none">✉</div>
                <div className="font-semibold text-sm mt-2">It&apos;s a match</div>
            </div>
        </Card>
    </div>
);

// Illustrated variant used on the landing page: each step IS an illustration —
// the AI reading postings, your profile as the bar, the one email — as a
// full-width row beneath the heading/subcopy spread (.hiw-flow in index.css
// spans it across both grid columns). MatchingFlow above stays the plain
// schematic that the DesignSystem page shows.
const Step: React.FC<{ n: string; caption: string; img: string }> = ({n, caption, img}) => (
    <div className="flex-1 min-w-0">
        <div className="flex h-44 items-center justify-center border-[length:2px] border-[color:var(--clr-text)] bg-[color:var(--clr-base)] p-3 shadow-[4px_4px_0_var(--clr-text)] sm:h-48 sm:p-4">
            <img src={img} alt="" className="max-h-full max-w-full object-contain" loading="lazy" decoding="async"/>
        </div>
        <p className="eyebrow mt-2 text-center text-[color:var(--clr-sub)]">{n} · {caption}</p>
    </div>
);

export const MatchingFlowIllustrated: React.FC = () => (
    <div className="hiw-flow md:mt-10 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3"
         role="img"
         aria-label="Every morning the AI reads the new postings, checks them against your profile, and sends one email only when a job fits.">
        <Step n="01" caption="Every posting" img={robotSort}/>
        <Arrow note="checked against you" className="sm:pb-0"/>
        <Step n="02" caption="Your profile" img={profileCheck}/>
        <Arrow note="only if it fits" className="sm:pb-0"/>
        <Step n="03" caption="One email" img={mailOpen}/>
    </div>
);
