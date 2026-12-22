import React, {useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Check} from '@phosphor-icons/react';
import {cn} from '../../utils/cn';
import {BasicsFields, PrimaryButton, SuccessNotice, TermsField, TokenField} from './FormParts';
import {JOB_TYPE_LABELS, PROFILE_KEYS, useLabForm} from './useLabForm';

// Direction B — split the form into two steps.
// Step 1 asks only the four required basics; step 2 is a dedicated profile
// step where all three fields are required, with a recap of what was chosen
// and a Back control that preserves everything.
export const VariantTwoStep: React.FC = () => {
    const form = useLabForm();
    const prefix = 'fl-b';
    const [step, setStep] = useState<1 | 2>(1);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const hasMounted = useRef(false);

    useEffect(() => {
        if (!hasMounted.current) {
            hasMounted.current = true;
            return;
        }
        headingRef.current?.focus();
    }, [step]);

    const goTo = (next: 1 | 2) => setStep(next);

    const handleContinue = (event: React.FormEvent) => {
        event.preventDefault();
        if (form.validate('basics')) goTo(2);
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const profileOk = form.validate('profile');
        const termsOk = form.validateTerms();
        if (profileOk && termsOk) form.markSubmitted();
    };

    const jobTypeLabel = JOB_TYPE_LABELS[form.values.jobType] ?? form.values.jobType;

    return (
        <div>
            <div className={cn('fl-steps-wrap', step === 2 && 'is-step-2')}>
                <ol className="fl-steps" aria-label="Form progress">
                    <li
                        className={cn('fl-step', step === 1 && 'is-current', step === 2 && 'is-done')}
                        aria-current={step === 1 ? 'step' : undefined}
                    >
                        <span className="fl-step-num" aria-hidden="true">
                            {step === 2 ? <Check size={13} weight="bold"/> : '01'}
                        </span>
                        The job
                    </li>
                    <li
                        className={cn('fl-step', step === 2 && 'is-current')}
                        aria-current={step === 2 ? 'step' : undefined}
                    >
                        <span className="fl-step-num" aria-hidden="true">02</span>
                        Your profile
                    </li>
                </ol>
                <div className="fl-progress" aria-hidden="true"><span/></div>
            </div>

            {step === 1 ? (
                <form onSubmit={handleContinue} noValidate className="form-grid fl-step-body">
                    <div className="md:col-span-2">
                        <h3 ref={headingRef} tabIndex={-1} className="section-heading section-heading--md fl-step-heading">
                            The job you want.
                        </h3>
                        <p className="subcopy subcopy-sm fl-step-sub">
                            Four quick basics. Next you'll tell the AI what to match against.
                        </p>
                    </div>
                    <BasicsFields idPrefix={prefix} values={form.values} errors={form.errors} onText={form.setText}/>
                    <div className="md:col-span-2 flex flex-col md:flex-row md:items-center gap-4 md:gap-6 pt-2">
                        <PrimaryButton type="submit">
                            Continue to your profile <ArrowRight size={16} weight="bold" aria-hidden="true"/>
                        </PrimaryButton>
                        <p className="text-xs text-[color:var(--clr-sub)]">Takes about a minute. No password needed.</p>
                    </div>
                </form>
            ) : (
                <form onSubmit={handleSubmit} noValidate className="form-grid fl-step-body">
                    <div className="md:col-span-2">
                        <h3 ref={headingRef} tabIndex={-1} className="section-heading section-heading--md fl-step-heading">
                            Now, what should we match?
                        </h3>
                        <p className="subcopy subcopy-sm fl-step-sub">
                            Add at least one skill, one education entry and one experience entry. The more you add,
                            the tighter the match.
                        </p>
                    </div>

                    <div className="md:col-span-2 fl-recap">
                        <div className="min-w-0">
                            <span className="fl-kicker">Matching for</span>
                            <p className="fl-recap-value">
                                {form.values.position}
                                <span className="fl-recap-sep" aria-hidden="true">·</span>
                                {jobTypeLabel}
                                <span className="fl-recap-sep" aria-hidden="true">·</span>
                                {form.values.location}
                            </p>
                        </div>
                        <button type="button" className="fl-recap-edit" onClick={() => goTo(1)}>Edit basics</button>
                    </div>

                    <div className="md:col-span-2 fl-profile-body fl-profile-body--plain">
                        {PROFILE_KEYS.map((key, index) => (
                            <TokenField
                                key={key}
                                idPrefix={prefix}
                                field={key}
                                index={index + 1}
                                tokens={form.values[key]}
                                onAdd={token => form.addToken(key, token)}
                                onRemove={token => form.removeToken(key, token)}
                                error={form.errors[key]}
                            />
                        ))}
                    </div>

                    <TermsField accepted={form.terms} onChange={form.setTermsAccepted} error={form.termsError}/>

                    <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-2">
                        <PrimaryButton type="submit">Start monitoring</PrimaryButton>
                        <button type="button" className="fl-back" onClick={() => goTo(1)}>
                            <ArrowLeft size={14} weight="bold" aria-hidden="true"/> Back to the basics
                        </button>
                    </div>
                    {form.submitted && <div className="md:col-span-2"><SuccessNotice/></div>}
                </form>
            )}
        </div>
    );
};
