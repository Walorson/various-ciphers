import { useId } from 'react';
import './Textarea.css';

interface TextareaProps {
    label: string;
    value: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    readOnly?: boolean;
    rows?: number;
}

export default function Textarea({
    label,
    value,
    onChange,
    placeholder = '',
    readOnly = false,
    rows = 6
}: TextareaProps) {
    const id = useId();

    return (
        <div className="textarea-container">
            <label htmlFor={id} className="textarea-label">
                {label}
            </label>

            <textarea
                id={id}
                className="textarea-field"
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                placeholder={placeholder}
                readOnly={readOnly}
                rows={rows}
                spellCheck={false}
            />
        </div>
    );
}