// src/components/ModuleList.tsx
import React, { useState } from "react";
import { useModules } from "../context/ModuleContext";

const ModuleList: React.FC = () => {
  const { modules, addModule } = useModules();
  const [newTitle, setNewTitle] = useState("");

  const onAdd = async () => {
    const t = newTitle.trim();
    if (!t) return;
    await addModule(t);
    setNewTitle("");
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-semibold mb-3">Modules</h3>

      <ul className="space-y-2 mb-3">
        {modules.map((m) => (
          <li key={m.id} className="flex justify-between items-center">
            <div>
              <div className="font-medium">{m.name}</div>
            </div>

            <div className="flex gap-2">
              <button
                className="text-sm text-blue-600 hover:underline"
                onClick={async () => {
                  const v = prompt("Edit module title", m.name);
                  if (v && v.trim() && v.trim() !== m.name) {
                    // Update functionality not implemented yet
                    alert("Update functionality coming soon");
                  }
                }}
              >
                Edit
              </button>

              <button
                className="text-sm text-red-600 hover:underline"
                onClick={() => {
                  if (window.confirm("Delete module and its submodules/logs?")) {
                    // Delete functionality not implemented yet
                    alert("Delete functionality coming soon");
                  }
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {modules.length === 0 && <li className="text-sm text-gray-500">No modules yet</li>}
      </ul>

      <div className="flex gap-2">
        <input
          className="border p-2 rounded flex-1"
          placeholder="New module title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button className="bg-green-600 text-white px-3 rounded hover:bg-green-700" onClick={onAdd}>
          Add
        </button>
      </div>
    </div>
  );
};

export default ModuleList;
