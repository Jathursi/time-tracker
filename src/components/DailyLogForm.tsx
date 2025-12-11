import React, { useState } from 'react';
import { useModules } from "../context/ModuleContext";

const DailyLogForm: React.FC = () => {
  const { modules, submodules, addLog } = useModules();
  const [moduleId, setModuleId] = useState('');
  const [submoduleId, setSubmoduleId] = useState('');
  const [timeSpent, setTimeSpent] = useState(0);
  const [learned, setLearned] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (moduleId && submoduleId) {
      await addLog({ moduleId, submoduleId, timeSpent, learned, notes, date: new Date().toISOString() });
      setTimeSpent(0);
      setLearned('');
      setNotes('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow space-y-2">
      <h3 className="font-semibold">Add Daily Log</h3>
      
      <select 
        value={moduleId} 
        onChange={e => setModuleId(e.target.value)} 
        className="border p-1 w-full rounded"
      >
        <option value="">Select Module</option>
        {modules.map(m => (
          <option key={m.id} value={m.id}>{m.name}</option>
        ))}
      </select>
      
      <select 
        value={submoduleId} 
        onChange={e => setSubmoduleId(e.target.value)} 
        className="border p-1 w-full rounded"
      >
        <option value="">Select Submodule</option>
        {submodules.filter(s => s.moduleId === moduleId).map(s => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>
      
      <input 
        type="number" 
        value={timeSpent} 
        onChange={e => setTimeSpent(Number(e.target.value))} 
        placeholder="Time spent (minutes)" 
        className="border p-1 w-full rounded" 
      />
      
      <input 
        type="text" 
        value={learned} 
        onChange={e => setLearned(e.target.value)} 
        placeholder="What I learned" 
        className="border p-1 w-full rounded" 
      />
      
      <textarea 
        value={notes} 
        onChange={e => setNotes(e.target.value)} 
        placeholder="Notes" 
        className="border p-1 w-full rounded"
      />
      
      <button 
        type="submit" 
        className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
      >
        Add Log
      </button>
    </form>
  );
};

export default DailyLogForm;