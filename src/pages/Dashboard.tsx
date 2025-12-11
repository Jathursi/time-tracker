// src/pages/Dashboard.tsx
import React, { useMemo } from "react";
import { useModules } from "../context/ModuleContext";

const Dashboard: React.FC = () => {
  const { logs, submodules } = useModules();

  // Today filter
  const today = new Date();

  const todayHours = useMemo(() => {
    const now = new Date();
    return logs
      .filter((l) => {
        const d = new Date(l.date);
        return (
          d.getFullYear() === now.getFullYear() &&
          d.getMonth() === now.getMonth() &&
          d.getDate() === now.getDate()
        );
      })
      .reduce((sum, x) => sum + x.timeSpent, 0);
  }, [logs]);

  // This month filter
  const monthHours = useMemo(() => {
    const now = new Date();
    return logs
      .filter((l) => {
        const d = new Date(l.date);
        return (
          d.getFullYear() === now.getFullYear() &&
          d.getMonth() === now.getMonth()
        );
      })
      .reduce((sum, x) => sum + x.timeSpent, 0);
  }, [logs]);

  // Recent 7 logs
  const recentLogs = useMemo(() => {
    return [...logs]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 7)
      .map((log) => {
        const sm = submodules.find((s) => s.id === log.submoduleId);
        return {
          ...log,
          submoduleTitle: sm ? sm.name : "Unknown",
        };
      });
  }, [logs, submodules]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-6">Dashboard</h1>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-white rounded shadow">
          <div className="text-gray-600 text-sm">Today Hours</div>
          <div className="text-3xl font-bold">{todayHours}</div>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <div className="text-gray-600 text-sm">This Month</div>
          <div className="text-3xl font-bold">{monthHours}</div>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <div className="text-gray-600 text-sm">Total Logs</div>
          <div className="text-3xl font-bold">{logs.length}</div>
        </div>
      </div>

      {/* Recent Logs */}
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-lg font-semibold mb-3">Recent Study Logs</h2>

        {recentLogs.length === 0 ? (
          <div className="text-sm text-gray-500">No logs yet</div>
        ) : (
          <ul className="space-y-3">
            {recentLogs.map((log) => (
              <li
                key={log.id}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <div className="font-medium">{log.submoduleTitle}</div>
                  <div className="text-xs text-gray-500">
                    {new Date(log.date).toLocaleDateString()}
                  </div>
                </div>

                <div className="font-semibold">{log.timeSpent} min</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
