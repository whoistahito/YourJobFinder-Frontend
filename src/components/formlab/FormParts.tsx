import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {Check, CheckCircle} from '@phosphor-icons/react';
import {Input} from '../ui/Input';
import {Select} from '../ui/Select';
import {Button} from '../ui/Button';
import {cn} from '../../utils/cn';
import {
    JOB_TYPE_OPTIONS,
    PROFILE_LIMITS,
    type LabErrors,
    type LabValues,
    type ProfileKey,
    type TextField,
} from './useLabForm';

interface ProfileCopy {
    label: string;
    hint: string;
    emptyPlaceholder: string;
    morePlaceholder: string;
    examples: string[];
}

const PROFILE_COPY: Record<ProfileKey, ProfileCopy> = {
    skills: {
        label: 'What are your key skills?',
        hint: 'Core technologies, tools and methods. Avoid soft skills.',
        emptyPlaceholder: 'Type a skill',
        morePlaceholder: 'Add another skill',
        examples: ['Project Management', 'Quality Assurance', 'CE Marking', 'Python', 'Risk Assessment', 'Regulatory Compliance'],
    },
    education: {
        label: 'What education do you have?',
        hint: 'Highest degree or relevant certifications. Keep it concise.',
        emptyPlaceholder: 'Type a degree or certificate',
        morePlaceholder: 'Add another',
        examples: ['BSc Computer Science', 'MSc Microbiology', 'IHK Certificate', 'SCP Certificate'],
    },
    experience: {
        label: 'What work experience do you have?',
        hint: 'Key roles or years of experience. Internships and student jobs count.',
        emptyPlaceholder: 'Type a role or years',
        morePlaceholder: 'Add another',
        examples: ['2 years as Frontend Developer', '5+ years Backend Engineer', 'Trainee as Product Manager', 'Internship Data Analyst'],
    },
};

export const BasicsFields: React.FC<{
    idPrefix: string;
    values: LabValues;
    errors: LabErrors;
    onText: (field: TextField, value: string) => void;
}> = ({idPrefix, values, errors, onText}) => (
    <>
        <div className="md:col-span-1">
            <Input
                id={`${idPrefix}-position`}
                label="Role"
                variant="minimal"
                type="text"
                value={values.position}
                onChange={event => onText('position', event.target.value)}
                placeholder="Frontend Developer"
                error={errors.position}
                aria-invalid={errors.position ? true : undefined}
                autoComplete="off"
            />
        </div>
        <div className="md:col-span-1">
            <Select
                id={`${idPrefix}-jobtype`}
                label="Job Type"
                variant="minimal"
                value={values.jobType}
                onChange={event => onText('jobType', event.target.value)}
                error={errors.jobType}
                aria-invalid={errors.jobType ? true : undefined}
                options={JOB_TYPE_OPTIONS}
            />
        </div>
        <div className="md:col-span-1">
            <Input
                id={`${idPrefix}-location`}
                label="Location"
                variant="minimal"
                type="text"
                value={values.location}
                onChange={event => onText('location', event.target.value)}
                placeholder="e.g. Berlin, Germany"
                error={errors.location}
                aria-invalid={errors.location ? true : undefined}
                autoComplete="off"
            />
        </div>
        <div className="md:col-span-1">
            <Input
                id={`${idPrefix}-email`}
                label="Email"
                variant="minimal"
                type="email"
                value={values.email}
                onChange={event => onText('email', event.target.value)}
                placeholder="you@domain.com"
                error={errors.email}
                aria-invalid={errors.email ? true : undefined}
                autoComplete="off"
            />
        </div>
    </>
);

export const TokenField: React.FC<{
    idPrefix: string;
    field: ProfileKey;
    index?: number;
    tokens: string[];
    onAdd: (token: string) => void;
    onRemove: (token: string) => void;
    error?: string;
}> = ({idPrefix, field, index, tokens, onAdd, onRemove, error}) => {
    const copy = PROFILE_COPY[field];
    const max = PROFILE_LIMITS[field];
    const [draft, setDraft] = useState('');
    const inputId = `${idPrefix}-${field}-input`;
    const hintId = `${idPrefix}-${field}-hint`;
    const errorId = `${idPrefix}-${field}-error`;
    const isFull = tokens.length >= max;

    const commit = () => {
        if (!draft.trim()) return;
        onAdd(draft);
        setDraft('');
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' || event.key === ',') {
            event.preventDefault();
            commit();
            return;
        }
        if (event.key === 'Backspace' && !draft && tokens.length > 0) {
            onRemove(tokens[tokens.length - 1]);
        }
    };

    return (
        <div className="fl-token-group">
            <div className="fl-token-head">
                {index !== undefined && (
                    <span className="fl-token-index" aria-hidden="true">{String(index).padStart(2, '0')}</span>
                )}
                <label htmlFor={inputId} className="fl-token-label">{copy.label}</label>
                <span className="fl-token-count" aria-hidden="true">{tokens.length}/{max}</span>
            </div>
            <p id={hintId} className="fl-hint">{copy.hint}</p>
            <div className={cn('fl-token-field', error && 'is-invalid')}>
                {tokens.map(token => (
                    <span key={token} className="tag-badge">
                        {token}
                        <button type="button" aria-label={`Remove ${token}`} onClick={() => onRemove(token)}>&times;</button>
                    </span>
                ))}
                {!isFull ? (
                    <>
                        <input
                            id={inputId}
                            type="text"
                            value={draft}
                            onChange={event => setDraft(event.target.value)}
                            onKeyDown={handleKeyDown}
                            onBlur={commit}
                            placeholder={tokens.length === 0 ? copy.emptyPlaceholder : copy.morePlaceholder}
                            aria-invalid={error ? true : undefined}
                            aria-describedby={`${hintId}${error ? ` ${errorId}` : ''}`}
                            className="fl-token-input"
                            autoComplete="off"
                        />
                        <button
                            type="button"
                            className="fl-add-btn"
                            onMouseDown={event => event.preventDefault()}
                            onClick={commit}
                            disabled={!draft.trim()}
                            aria-label={`Add ${copy.label.replace(/\?$/, '')}`}
                        >Add</button>
                    </>
                ) : (
                    <span className="fl-token-full">Maximum reached</span>
                )}
            </div>
            {error && <p id={errorId} className="fl-error" role="alert">{error}</p>}
            <div className="fl-examples">
                <span className="fl-examples-label" aria-hidden="true">Quick add</span>
                <div className="example-chips fl-example-chips" role="group" aria-label="Quick add examples">
                    {copy.examples.map(example => {
                        const added = tokens.some(token => token.toLowerCase() === example.toLowerCase());
                        return (
                            <button
                                key={example}
                                type="button"
                                onClick={() => onAdd(example)}
                                disabled={added || isFull}
                                className="example-chip"
                                aria-pressed={added}
                            >{example}</button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export const TermsField: React.FC<{
    accepted: boolean;
    onChange: (checked: boolean) => void;
    error: string | null;
}> = ({accepted, onChange, error}) => (
    <div className="md:col-span-2">
        <label className="flex items-start gap-3 cursor-pointer select-none">
            <span className="relative inline-flex mt-0.5 shrink-0">
                <input
                    type="checkbox"
                    checked={accepted}
                    onChange={event => onChange(event.target.checked)}
                    aria-invalid={!!error}
                    className="peer h-6 w-6 appearance-none border-2 border-[color:var(--clr-text)] bg-[color:var(--clr-base)] checked:bg-[color:var(--clr-amber)] cursor-pointer focus:outline-none focus-visible:shadow-[3px_3px_0_var(--clr-amber)]"
                />
                <Check
                    className="pointer-events-none absolute inset-0 m-auto h-4 w-4 text-[color:var(--clr-base)] opacity-0 peer-checked:opacity-100"
                    weight="bold"
                />
            </span>
            <span className="text-sm text-[color:var(--clr-sub)] leading-snug">
                I have read and agree to the{' '}
                <Link
                    to="/terms"
                    className="font-medium text-[color:var(--clr-text)] underline decoration-dotted underline-offset-2"
                >Terms of Use</Link>
                {' '}and the{' '}
                <Link
                    to="/privacy"
                    className="font-medium text-[color:var(--clr-text)] underline decoration-dotted underline-offset-2"
                >Privacy Policy</Link>.
            </span>
        </label>
        {error && <p className="text-xs text-[color:var(--clr-danger)] mt-1.5" role="alert">{error}</p>}
    </div>
);

export const PrimaryButton: React.FC<{
    children: React.ReactNode;
    type?: 'button' | 'submit';
    onClick?: () => void;
    disabled?: boolean;
    variant?: 'primary' | 'secondary';
    className?: string;
}> = ({children, type = 'button', onClick, disabled, variant = 'primary', className}) => (
    <Button
        type={type}
        variant={variant}
        onClick={onClick}
        disabled={disabled}
        className={cn('fl-inline-btn', className)}
    >{children}</Button>
);

export const SuccessNotice: React.FC = () => (
    <p role="status" className="fl-success">
        <CheckCircle size={18} weight="fill" aria-hidden="true"/>
        <span>Profile complete. In the live form, monitoring starts now.</span>
    </p>
);
