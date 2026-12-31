import { useEffect, useState } from 'react';
import { api } from './services/api';

function App() {
    const [status, setStatus] = useState('Connecting...');

    useEffect(() => {
        api.get('/health')
            .then((response) => {
                setStatus(response.data.message);
            })
            .catch(() => {
                setStatus('Failed to connect to backend');
            });
    }, []);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950">
            <h1 className="text-5xl font-bold text-emerald-400">
                Mealytics
            </h1>

            <p className="text-slate-400">
                {status}
            </p>
        </div>
    );
}

export default App;