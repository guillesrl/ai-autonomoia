import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { PeluPage } from './ServicePages.jsx';
import './styles.css';

const root = document.getElementById('root');
const page = <PeluPage />;
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);
