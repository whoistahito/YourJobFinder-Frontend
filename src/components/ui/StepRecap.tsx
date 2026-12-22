import React from 'react';
import {cn} from '../../utils/cn';

// Summary strip for the top of a later form step: restates the choice made on
// the previous step and gives a way back to edit it.
export const StepRecap: React.FC<{
    label: string;
    items: React.ReactNode[];
    actionLabel: string;
    onAction: () => void;
    className?: string;
}> = ({label, items, actionLabel, onAction, className}) => {
    const parts = items.filter(Boolean);
    return (
        <div className={cn('step-recap', className)}>
            <div className="min-w-0">
                <span className="step-recap-label">{label}</span>
                <p className="step-recap-value">
                    {parts.map((item, index) => (
                        <React.Fragment key={index}>
                            {index > 0 && <span className="step-recap-sep" aria-hidden="true">·</span>}
                            {item}
                        </React.Fragment>
                    ))}
                </p>
            </div>
            <button type="button" className="step-recap-action" onClick={onAction}>{actionLabel}</button>
        </div>
    );
};
