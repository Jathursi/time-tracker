

// 2. App.tsx
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ModuleList from './components/ModuleList';
import SubmoduleTree from './components/SubmoduleTree';
import DailyLogForm from './components/DailyLogForm';
import DailyLogList from './components/DailyLogList';
import Dashboard from './pages/Dashboard';
import { useModules } from './context/ModuleContext';


const App: React.FC = () => {
const { modules } = useModules();
const [selectedModule, setSelectedModule] = useState<string | null>(modules[0]?.id ?? null);


useEffect(() => {
if (!selectedModule && modules.length > 0) setSelectedModule(modules[0].id);
}, [modules, selectedModule]);


return (
<div className="min-h-screen bg-slate-100">
<Navbar />
<main className="max-w-5xl mx-auto p-4 grid grid-cols-3 gap-4">
<div className="col-span-1 space-y-4">
<ModuleList />
<div className="p-4 bg-white rounded shadow">
<h3 className="font-semibold mb-2">Select Module</h3>
<select className="border p-2 rounded w-full" value={selectedModule ?? ""} onChange={(e) => setSelectedModule(e.target.value || null)}>
<option value="">Select a module</option>
{modules.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
</select>
</div>
<SubmoduleTree moduleId={selectedModule} />
</div>
<div className="col-span-2 space-y-4">
<Routes>
<Route path="/" element={<Dashboard />} />
<Route path="/daily-log" element={<DailyLogForm />} />
<Route path="/logs" element={<DailyLogList />} />
</Routes>
</div>
</main>
</div>
);
};


export default App;