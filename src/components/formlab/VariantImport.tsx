import React, {useState} from 'react';
import {Sparkle} from '@phosphor-icons/react';
import {BasicsFields, PrimaryButton, SuccessNotice, TermsField, TokenField} from './FormParts';
import {extractProfile} from './extractProfile';
import {
    PROFILE_KEYS,
    PROFILE_LIMITS,
    mergeTokens,
    useLabForm,
    type LabValues,
} from './useLabForm';
import type {ExtractedProfile} from './extractProfile';

// Direction C — lower the typing effort by importing existing text.
// A paste box for CV / LinkedIn text fills the three editable fields with a
// local preview parser; manual entry and quick-add chips stay right below as
// the fallback. All three fields are still required to submit.

interface ExtractNote {
    tone: 'ok' | 'empty';
    text: string;
}

const mergeIntoValues = (base: LabValues, incoming: ExtractedProfile): LabValues => ({
    ...base,
    skills: mergeTokens(base.skills, incoming.skills, PROFILE_LIMITS.skills),
    education: mergeTokens(base.education, incoming.education, PROFILE_LIMITS.education),
    experience: mergeTokens(base.experience, incoming.experience, PROFILE_LIMITS.experience),
});

const joinParts = (parts: string[]): string => {
    if (parts.length <= 1) return parts[0] ?? '';
    if (parts.length === 2) return `${parts[0]} and ${parts[1]}`;
    return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
};

const buildNote = (base: LabValues, next: LabValues, found: number): ExtractNote => {
    if (found === 0) {
        return {
            tone: 'empty',
            text: "Couldn't find clear entries in that text. Add them below, or paste a little more detail.",
        };
    }
    const addedSkills = next.skills.length - base.skills.length;
    const addedEducation = next.education.length - base.education.length;
    const addedExperience = next.experience.length - base.experience.length;
    const parts: string[] = [];
    if (addedSkills > 0) parts.push(`${addedSkills} ${addedSkills === 1 ? 'skill' : 'skills'}`);
    if (addedEducation > 0) parts.push(`${addedEducation} education ${addedEducation === 1 ? 'entry' : 'entries'}`);
    if (addedExperience > 0) parts.push(`${addedExperience} experience ${addedExperience === 1 ? 'entry' : 'entries'}`);
    if (parts.length === 0) {
        return {tone: 'empty', text: 'Everything we found is already in your profile. Add anything missing below.'};
    }
    return {tone: 'ok', text: `Added ${joinParts(parts)}. Check and edit below.`};
};

export const VariantImport: React.FC = () => {
    const form = useLabForm();
    const prefix = 'fl-c';
    const [paste, setPaste] = useState('');
    const [note, setNote] = useState<ExtractNote | null>(null);

    const handleExtract = () => {
        if (!paste.trim()) return;
        const parsed = extractProfile(paste);
        const next = mergeIntoValues(form.values, parsed);
        const found = parsed.skills.length + parsed.education.length + parsed.experience.length;
        form.applyValues(next);
        setNote(buildNote(form.values, next, found));
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        let candidate = form.values;

        // If someone pasted text and went straight to submit, extract what we
        // can before validating instead of failing on empty fields.
        if (paste.trim() && PROFILE_KEYS.some(key => candidate[key].length === 0)) {
            const parsed = extractProfile(paste);
            const next = mergeIntoValues(candidate, parsed);
            const grew = PROFILE_KEYS.some(key => next[key].length > candidate[key].length);
            if (grew) {
                candidate = next;
                form.applyValues(next);
                setNote({tone: 'ok', text: 'Filled what we found in your text. Check and edit below.'});
            }
        }

        const allOk = form.validate('all', candidate);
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
                            Paste your CV. We'll fill the profile.
                        </h3>
                        <p className="fl-band-copy">
                            Drop in a CV, LinkedIn summary or a few lines about your background. We pull out skills,
                            education and experience for you to check. All three are still required.
                        </p>
                    </div>
                </div>
                <div className="fl-profile-body">
                    <div className="fl-import-box">
                        <label htmlFor={`${prefix}-import`} className="fl-import-label">CV or LinkedIn text</label>
                        <textarea
                            id={`${prefix}-import`}
                            value={paste}
                            onChange={event => {
                                setPaste(event.target.value);
                                if (note) setNote(null);
                            }}
                            placeholder={'e.g. Frontend Developer with 4 years of experience.\nBSc Computer Science, TU Berlin.\nSkills: React, TypeScript, CSS, Testing.'}
                            rows={4}
                            className="fl-import-textarea"
                        />
                        <div className="fl-import-row">
                            <PrimaryButton variant="secondary" onClick={handleExtract} disabled={!paste.trim()}>
                                <Sparkle size={16} weight="fill" aria-hidden="true"/> Extract profile
                            </PrimaryButton>
                            <p className="fl-import-meta">
                                Only used to fill this form. Never shared. You can edit everything below.
                            </p>
                        </div>
                        {note && (
                            <p role="status" className={note.tone === 'empty' ? 'fl-extract-note is-empty' : 'fl-extract-note'}>
                                {note.text}
                            </p>
                        )}
                    </div>

                    <div className="fl-divider" role="separator"><span>Or fill in below</span></div>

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
