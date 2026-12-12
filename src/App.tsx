import Logo from './components/Logo/Logo.tsx';
import Textarea from './components/Textarea/Textarea.tsx';
import { useState } from 'react';
import './App.css';
import CipherControl, { type CipherMode } from './components/CipherControl/CipherControl.tsx';
import type { CipherType } from './components/CipherSelect/CipherSelect';

export default function App() {
    const [input, setInput] = useState('');
    const [output] = useState('');
    const [mode, setMode] = useState<CipherMode>('encrypt');
    const [cipher, setCipher] = useState<CipherType>('caesar');

    return (
        <>
            <header>
                <Logo />
                <main className='app-content'>
                    <Textarea
                    label="Input"
                    value={input}
                    onChange={setInput}
                    placeholder="Enter text..."
                    rows={12}
                />

                <CipherControl
                    mode={mode}
                    onModeChange={setMode}
                    cipher={cipher}
                    onCipherChange={setCipher}
                />

                <Textarea
                    label="Output"
                    value={output}
                    placeholder="Awaiting operation..."
                    rows={12}
                    readOnly
                />
                </main>
            </header>
        </>
    );
}