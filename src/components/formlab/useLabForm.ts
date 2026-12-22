import {useState} from 'react';

export type TextField = 'position' | 'jobType' | 'location' | 'email';
export type ProfileKey = 'skills' | 'education' | 'experience';
export type LabField = TextField | ProfileKey;

export interface LabValues {
    position: string;
    jobType: string;
    location: string;
    email: string;
    skills: string[];
    education: string[];
    experience: string[];
}

export type LabErrors = Partial<Record<LabField, string>>;

export const EMPTY_LAB_VALUES: LabValues = {
    position: '',
    jobType: '',
    location: '',
    email: '',
    skills: [],
    education: [],
    experience: [],
};

export const TEXT_FIELDS: TextField[] = ['position', 'jobType', 'location', 'email'];
export const PROFILE_KEYS: ProfileKey[] = ['skills', 'education', 'experience'];
export const ALL_FIELDS: LabField[] = [...TEXT_FIELDS, ...PROFILE_KEYS];

export const JOB_TYPE_OPTIONS = [
    {value: '', label: 'Select job type'},
    {value: 'full-time', label: 'Full Time'},
    {value: 'part-time', label: 'Part Time'},
    {value: 'working-student', label: 'Working Student'},
    {value: 'internship', label: 'Internship'},
];

export const JOB_TYPE_LABELS: Record<string, string> = Object.fromEntries(
    JOB_TYPE_OPTIONS.map(option => [option.value, option.label]),
);

export const PROFILE_LIMITS: Record<ProfileKey, number> = {
    skills: 10,
    education: 3,
    experience: 3,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateTextField = (field: TextField, value: string): string | undefined => {
    const trimmed = value.trim();
    switch (field) {
        case 'position':
            if (!trimmed) return 'Role is required';
            if (trimmed.length < 2) return 'Use at least 2 characters';
            return undefined;
        case 'jobType':
            if (!value) return 'Select a job type';
            return undefined;
        case 'location':
            if (!trimmed) return 'Location is required';
            if (trimmed.length < 2) return 'Use at least 2 characters';
            return undefined;
        case 'email':
            if (!trimmed) return 'Email is required';
            if (!EMAIL_RE.test(trimmed)) return 'Enter a valid email address';
            return undefined;
    }
};

export const validateBasics = (values: LabValues): LabErrors => {
    const errors: LabErrors = {};
    TEXT_FIELDS.forEach(field => {
        const error = validateTextField(field, values[field]);
        if (error) errors[field] = error;
    });
    return errors;
};

export const validateProfile = (values: LabValues): LabErrors => {
    const errors: LabErrors = {};
    PROFILE_KEYS.forEach(key => {
        if (values[key].length > 0) return;
        errors[key] = key === 'skills'
            ? 'Add at least one skill'
            : key === 'education'
                ? 'Add at least one education entry'
                : 'Add at least one experience entry';
    });
    return errors;
};

export const validateAll = (values: LabValues): LabErrors => ({
    ...validateBasics(values),
    ...validateProfile(values),
});

export const normalizeToken = (raw: string): string => raw.trim().replace(/\s+/g, ' ');

export const mergeTokens = (existing: string[], incoming: string[], limit: number): string[] => {
    const next = [...existing];
    for (const raw of incoming) {
        const token = normalizeToken(raw);
        if (!token) continue;
        if (next.length >= limit) break;
        if (next.some(existingToken => existingToken.toLowerCase() === token.toLowerCase())) continue;
        next.push(token);
    }
    return next;
};

export const useLabForm = () => {
    const [values, setValues] = useState<LabValues>(EMPTY_LAB_VALUES);
    const [errors, setErrors] = useState<LabErrors>({});
    const [terms, setTerms] = useState(false);
    const [termsError, setTermsError] = useState<string | null>(null);
    const [submitted, setSubmitted] = useState(false);

    const clearError = (field: LabField) => {
        setErrors(prev => {
            if (!prev[field]) return prev;
            const next = {...prev};
            delete next[field];
            return next;
        });
    };

    const setText = (field: TextField, value: string) => {
        setValues(prev => ({...prev, [field]: value}));
        setSubmitted(false);
        setErrors(prev => {
            if (!prev[field]) return prev;
            const next = {...prev};
            const error = validateTextField(field, value);
            if (error) next[field] = error;
            else delete next[field];
            return next;
        });
    };

    const addToken = (key: ProfileKey, raw: string) => {
        const token = normalizeToken(raw);
        if (!token) return;
        setValues(prev => {
            const current = prev[key];
            if (current.length >= PROFILE_LIMITS[key]) return prev;
            if (current.some(existing => existing.toLowerCase() === token.toLowerCase())) return prev;
            return {...prev, [key]: [...current, token]};
        });
        setSubmitted(false);
        clearError(key);
    };

    const removeToken = (key: ProfileKey, token: string) => {
        setValues(prev => ({...prev, [key]: prev[key].filter(existing => existing !== token)}));
        setSubmitted(false);
    };

    // Apply a fully built value set (used by the import direction after parsing).
    const applyValues = (next: LabValues) => {
        setValues(next);
        setSubmitted(false);
        setErrors(prev => {
            const nextErrors = {...prev};
            PROFILE_KEYS.forEach(key => {
                if (next[key].length > 0) delete nextErrors[key];
            });
            return nextErrors;
        });
    };

    // Validate one section against the current or supplied values.
    const validate = (scope: 'basics' | 'profile' | 'all', candidate?: LabValues): boolean => {
        const source = candidate ?? values;
        const fresh = scope === 'basics'
            ? validateBasics(source)
            : scope === 'profile'
                ? validateProfile(source)
                : validateAll(source);
        const fields: LabField[] = scope === 'basics'
            ? TEXT_FIELDS
            : scope === 'profile'
                ? PROFILE_KEYS
                : ALL_FIELDS;
        setErrors(prev => {
            const next = {...prev};
            fields.forEach(field => {
                const error = fresh[field];
                if (error) next[field] = error;
                else delete next[field];
            });
            return next;
        });
        return fields.every(field => !fresh[field]);
    };

    const setTermsAccepted = (checked: boolean) => {
        setTerms(checked);
        if (checked) setTermsError(null);
        setSubmitted(false);
    };

    const validateTerms = (): boolean => {
        if (!terms) {
            setTermsError('Please accept the Terms of Use to continue');
            return false;
        }
        setTermsError(null);
        return true;
    };

    const markSubmitted = () => setSubmitted(true);

    return {
        values,
        errors,
        terms,
        termsError,
        submitted,
        setText,
        addToken,
        removeToken,
        applyValues,
        validate,
        setTermsAccepted,
        validateTerms,
        markSubmitted,
    };
};
