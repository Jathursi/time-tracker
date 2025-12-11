import React from 'react';
import { useModules } from '../context/ModuleContext';

const DailyLogList: React.FC = () => {
const { logs, modules, submodules } = useModules();
return ( <div className="p-4 bg-white rounded shadow space-y-2"> <h3 className="font-semibold">Daily Logs</h3>
{logs.map(log => ( <div key={log.id} className="border p-2 rounded hover:shadow transition"> <div><strong>Module:</strong> {modules.find(m=>m.id===log.moduleId)?.name}</div> <div><strong>Submodule:</strong> {submodules.find(s=>s.id===log.submoduleId)?.name}</div> <div><strong>Time:</strong> {log.timeSpent} min</div> <div><strong>Learned:</strong> {log.learned}</div> <div><strong>Notes:</strong> {log.notes}</div> <div><small>{new Date(log.date).toLocaleDateString()}</small></div> </div>
))} </div>
);
};
export default DailyLogList;
