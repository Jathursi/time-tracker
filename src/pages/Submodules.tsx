import React, { useState } from 'react';
import SubmoduleTree from '../components/SubmoduleTree';
import { useModules } from '../context/ModuleContext';

const Submodules: React.FC = () => {
const { modules } = useModules();
const [selectedModule, setSelectedModule] = useState<string | null>(modules[0]?.id || null);

return ( <div className="p-4 max-w-5xl mx-auto space-y-4">
<select value={selectedModule || ''} onChange={e => setSelectedModule(e.target.value)} className="border p-2 rounded w-full mb-4">
{modules.map(m => <option key={m.id} value={m.id}>{m.name}</option>)} </select> <SubmoduleTree moduleId={selectedModule} /> </div>
);
};
export default Submodules;