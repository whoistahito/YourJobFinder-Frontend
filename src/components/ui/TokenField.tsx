import React, {useState} from 'react';
import {Chip} from './Chip';
import {cn} from '../../utils/cn';

// Token entry field with a numbered label, counter, inline remove chips,
// Add button (Enter / comma / blur also commit), inline error and visible
// quick-add suggestions. Styling lives in index.css (.token-*).
export const TokenField: React.FC<{
    id: string;
    label: string;
    hint?: string;
    index?: number;
    tokens: string[];
    max: number;
    examples?: string[];
    placeholder: string;
    morePlaceholder?: string;
    addLabel?: string;
    error?: string;
    onAdd: (token: string) => void;
    onRemove: (token: string) => void;
    className?: string;
}> = ({
          id,
          label,
          hint,
          index,
          tokens,
          max,
          examples = [],
          placeholder,
          morePlaceholder,
          addLabel,
          error,
          onAdd,
          onRemove,
          className,
      }) => {
    const [draft, setDraft] = useState('');
    const inputId = `${id}-input`;
    const hintId = `${id}-hint`;
    const errorId = `${id}-error`;
    const isFull = tokens.length >= max;
    const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;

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
        <div className={cn('token-group', className)}>
            <div className="token-head">
                {index !== undefined && (
                    <span className="token-index" aria-hidden="true">{String(index).padStart(2, '0')}</span>
                )}
                <label htmlFor={inputId} className="token-label">{label}</label>
                <span className="token-count" aria-hidden="true">{tokens.length}/{max}</span>
            </div>
            {hint && <p id={hintId} className="micro-hint">{hint}</p>}
            <div className={cn('token-field', error && 'is-invalid')}>
                {tokens.map(token => (
                    <Chip key={token} removeLabel={`Remove ${token}`} onRemove={() => onRemove(token)}>
                        {token}
                    </Chip>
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
                            placeholder={tokens.length === 0 ? placeholder : (morePlaceholder ?? placeholder)}
                            aria-invalid={error ? true : undefined}
                            aria-describedby={describedBy}
                            className="tag-input"
                            autoComplete="off"
                        />
                        <button
                            type="button"
                            className="token-add"
                            onMouseDown={event => event.preventDefault()}
                            onClick={commit}
                            disabled={!draft.trim()}
                            aria-label={addLabel ?? `Add ${label.replace(/\?$/, '')}`}
                        >Add</button>
                    </>
                ) : (
                    <span className="token-full">Maximum reached</span>
                )}
            </div>
            {error && <p id={errorId} className="token-error" role="alert">{error}</p>}
            {examples.length > 0 && (
                <div className="token-examples">
                    <span className="token-examples-label" aria-hidden="true">Quick add</span>
                    <div className="example-chips token-example-chips" role="group" aria-label={`Quick add: ${label}`}>
                        {examples.map(example => {
                            const added = tokens.some(token => token.toLowerCase() === example.toLowerCase());
                            return (
                                <Chip
                                    key={example}
                                    variant="example"
                                    onClick={() => onAdd(example)}
                                    disabled={added || isFull}
                                    pressed={added}
                                >{example}</Chip>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};
