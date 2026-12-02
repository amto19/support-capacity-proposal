import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
// Plus Jakarta Sans, served with the app (no outside request), in the weights the design uses:
// 400 body, 500 title, 600 labels and headline, 700 headings. Text set at 650 shows in 700.
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import './styles/tokens.css';
import './styles/base.css';

// StrictMode runs extra checks during development to catch mistakes early.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
