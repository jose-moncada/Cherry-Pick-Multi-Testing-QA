import React from 'react';
import { syncData } from './src/utils/cloudEngine';

export default function App() {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <button style={{ padding: '20px 40px', fontSize: '24px' }} onClick={syncData}>
                SINCRONIZAR UI
            </button>
        </div>
    );
}