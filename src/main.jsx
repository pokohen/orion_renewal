import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './styles/reset.css';
import './styles/event.css';
import './styles/pc.css';
import './styles/note.css';
import './styles/tab.css';
import './styles/phoneL.css';
import './styles/phone.css';

import App from './App';

const root = createRoot(document.getElementById('root'));

root.render(
    <StrictMode>
        <App />
    </StrictMode>
);
