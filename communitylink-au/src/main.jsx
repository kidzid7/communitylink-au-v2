import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.jsx';
import './styles.css';

// Registers the service worker (offline support). New versions install automatically.
registerSW({ immediate: true });

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
