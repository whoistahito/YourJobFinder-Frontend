import React from 'react';
import {cn} from '../../utils/cn';
import {BasicsFields, PrimaryButton, SuccessNotice, TermsField, TokenField} from './FormParts';
import {PROFILE_KEYS, useLabForm} from './useLabForm';

// Direction A — one screen, profile required and on the surface.
// Keeps the existing form shape, but replaces the collapsed "optional" toggle
// with a bordered profile block: required fields, always-visible quick-add
// chips, and a 3-part completeness meter in the band.
export const VariantRequired: React.FC = () => {
    const form = useLabForm();
    const prefix = 'fl-a';
    const filled = PROFILE_KEYS.map(key => form.values[key].length > 0);
    const doneCount = filled.filter(Boolean).length;
    const ready = doneCount === PROFILE_KEYS.length;

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const allOk = form.validate('all');
        const termsOk = form.validateTerms();
        if (allOk && termsOk) form.markSubmitted();
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="form-grid">
            <BasicsFields idPrefix={prefix} values={form.values} errors={form.errors} onText={form.setText}/>

            <section className="md:col-span-2 fl-profile-block" aria-labelledby={`${prefix}-profile-title`}>
                <div className="fl-profile-band">
                    <div className="fl-profile-band-copy">
                        <p className="fl-kicker">Required to match</p>
                        <h3 id={`${prefix}-profile-title`} className="section-heading section-heading--md">
                            Build your match profile
                        </h3>
                        <p className="fl-band-copy">
                            Every listing is checked against your skills, education and experience. One of each is
                            required. Without them the AI is guessing from the job title alone.
                        </p>
                    </div>
                    <div className={cn('fl-meter', ready && 'is-ready')}>
                        <div className="fl-meter-segs" aria-hidden="true">
                            {filled.map((isFilled, index) => (
                                <span key={index} className={cn('fl-meter-seg', isFilled && 'is-filled')}/>
                            ))}
                        </div>
                        <span className="fl-meter-label" aria-live="polite">
                            {ready ? 'Profile ready' : `${doneCount} of 3 added`}
                        </span>
                    </div>
                </div>
                <div className="fl-profile-body">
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
            </section>

            <TermsField accepted={form.terms} onChange={form.setTermsAccepted} error={form.termsError}/>

            <div className="md:col-span-2 flex flex-col md:flex-row md:items-center gap-4 md:gap-6 pt-2">
                <PrimaryButton type="submit">Start monitoring</PrimaryButton>
                <p className="text-xs text-[color:var(--clr-sub)]">One email per day at most, only when a match exists.</p>
            </div>
            {form.submitted && <div className="md:col-span-2"><SuccessNotice/></div>}
        </form>
    );
};
