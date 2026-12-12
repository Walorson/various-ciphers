import Logo from './components/Logo/Logo.tsx';
import Textarea from './components/Textarea/Textarea.tsx';
import { useState } from 'react';
import './App.css';

export default function App() {
    const [input, setInput] = useState('');
    const [output] = useState('');

    return (
        <>
            <header>
                <Logo />
                <main className='app-content'>
                    <Textarea
                      label="Input_text"
                      value={input}
                      onChange={setInput}
                      placeholder="Enter text to encrypt or decrypt..."
                    />

                    <Textarea
                      label="Output_text"
                      value={output}
                      placeholder="Awaiting operation..."
                      readOnly
                    />
                </main>
            </header>
        </>
    );
}