import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { InmoPage } from './ServicePages.jsx';
import './styles.css';

const root = document.getElementById('root');
const page = <InmoPage />;
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);
