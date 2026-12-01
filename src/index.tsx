import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import { createRoot } from 'react-dom/client';
import { Resume } from './resume';
import './styles.css';

const root = createRoot(document.getElementById('root')!);
root.render(<Resume />);
