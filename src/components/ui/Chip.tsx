import React from 'react';

// Wraps the neo-brutalist chip classes used in token fields.
// variant 'tag' = a selected value with a remove button; 'example' = a quick-add suggestion.
export const Chip: React.FC<{
    variant?: 'tag' | 'example';
    onRemove?: () => void;
    removeLabel?: string;
    onClick?: () => void;
    disabled?: boolean;
    pressed?: boolean;
    children: React.ReactNode;
}> = ({variant = 'tag', onRemove, removeLabel = 'Remove', onClick, disabled, pressed, children}) => {
    if (variant === 'example') {
        return (
            <button type="button" className="example-chip" onClick={onClick} disabled={disabled}
                    aria-pressed={pressed ?? disabled}>
                {children}
            </button>
        );
    }
    return (
        <span className="tag-badge">
            {children}
            {onRemove && (
                <button type="button" aria-label={removeLabel} onClick={onRemove}>&times;</button>
            )}
        </span>
    );
};
