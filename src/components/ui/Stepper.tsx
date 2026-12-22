import React from 'react';
import {Check} from '@phosphor-icons/react';
import {cn} from '../../utils/cn';

// Two-step (or N-step) form progress: numbered step labels plus a segmented
// bar. `current` is 1-based. Pair with a focusable step heading below it.
export const Stepper: React.FC<{
    steps: string[];
    current: number;
    ariaLabel?: string;
    className?: string;
}> = ({steps, current, ariaLabel = 'Form progress', className}) => (
    <div className={cn('stepper', className)}>
        <ol className="stepper-list" aria-label={ariaLabel}>
            {steps.map((label, index) => {
                const number = index + 1;
                const isCurrent = number === current;
                const isDone = number < current;
                return (
                    <li
                        key={`${number}-${label}`}
                        className={cn('stepper-step', isCurrent && 'is-current', isDone && 'is-done')}
                        aria-current={isCurrent ? 'step' : undefined}
                    >
                        <span className="stepper-num" aria-hidden="true">
                            {isDone ? <Check size={13} weight="bold"/> : String(number).padStart(2, '0')}
                        </span>
                        {label}
                    </li>
                );
            })}
        </ol>
        <div className="stepper-bar" aria-hidden="true">
            {steps.map((label, index) => (
                <span
                    key={`${index}-${label}`}
                    className={cn('stepper-bar-seg', index < current && 'is-filled')}
                />
            ))}
        </div>
    </div>
);
