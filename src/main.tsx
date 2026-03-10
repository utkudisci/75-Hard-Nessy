/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Capacitor'dan platform bilgisi al
import { Capacitor } from '@capacitor/core';

const platform = Capacitor.getPlatform();
console.log('Running on platform:', platform);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
