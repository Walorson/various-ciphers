import { useId } from 'react';
import './CipherSelect.css';

const ciphers = [
    { value: 'caesar', label: 'Caesar Cipher' },
    { value: 'vigenere', label: 'Vigenère Cipher' },
    { value: 'atbash', label: 'Atbash Cipher' },
    { value: 'rot13', label: 'ROT13' },
    { value: 'rail-fence', label: 'Rail Fence' }
] as const;

export type CipherType = typeof ciphers[number]['value'];

interface CipherSelectProps {
    value: CipherType;
    onChange: (value: CipherType) => void;
}

export default function CipherSelect({
    value,
    onChange
}: CipherSelectProps) {
    const id = useId();

    return (
        <div className="cipher-select-container">
            <label htmlFor={id} className="cipher-select-label">
                Cipher type
            </label>

            <select
                id={id}
                className="cipher-select"
                value={value}
                onChange={(e) =>
                    onChange(e.target.value as CipherType)
                }
            >
                {ciphers.map((cipher) => (
                    <option
                        key={cipher.value}
                        value={cipher.value}
                    >
                        {cipher.label}
                    </option>
                ))}
            </select>
        </div>
    );
}