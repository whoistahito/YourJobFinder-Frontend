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

// Illustrated variant used on the landing page: three step cards, each with
// its illustration, step number, heading and a one-line explanation. The
// list spans both grid columns of the stack card (.hiw-flow in index.css).
const steps = [
    {
        n: '01',
        title: 'Set your preferences',
        desc: 'Tell us your desired role, skills, location.',
        img: profileCheck,
    },
    {
        n: '02',
        title: 'AI finds your matches',
        desc: 'We analyze job postings and compare them to your profile.',
        img: robotSort,
    },
    {
        n: '03',
        title: 'Get your daily email',
        desc: 'Receive jobs daily in your email inbox.',
        img: mailOpen,
    },
];

export const MatchingFlowIllustrated: React.FC = () => (
    <ol className="hiw-flow" aria-label="How it works in three steps">
        {steps.map(s => (
            <li key={s.n} className="hiw-step">
                <div className="hiw-step-art">
                    <img src={s.img} alt="" loading="lazy" decoding="async"/>
                </div>
                <div className="hiw-step-body">
                    <span className="hiw-step-num">{s.n}</span>
                    <h3 className="hiw-step-title">{s.title}</h3>
                    <p className="hiw-step-desc">{s.desc}</p>
                </div>
            </li>
        ))}
    </ol>
);
