import './CipherControl.css';

export type CipherMode = 'encrypt' | 'decrypt';

interface CipherControlProps {
    mode: CipherMode;
    onModeChange: (mode: CipherMode) => void;
}

export default function CipherControl({
    mode,
    onModeChange
}: CipherControlProps) {
    return (
        <div className="cipher-control">
            <select
                className="cipher-mode-select"
                value={mode}
                onChange={(e) =>
                    onModeChange(e.target.value as CipherMode)
                }
                aria-label="Cipher mode"
            >
                <option value="encrypt">Encrypt</option>
                <option value="decrypt">Decrypt</option>
            </select>

            <svg
                className="cipher-arrow"
                viewBox="0 0 100 50"
                fill="none"
                aria-hidden="true"
            >
                <path d="M 8 25 H 86 M 64 6 L 86 25 L 64 44" />
            </svg>
        </div>
    );
}