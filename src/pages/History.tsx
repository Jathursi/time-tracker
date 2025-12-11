import React from 'react';
import DailyLogList from '../components/DailyLogList';

const History: React.FC = () => (

  <div className="p-4 max-w-5xl mx-auto">
    <h2 className="text-xl font-semibold mb-2">Study History</h2>
    <DailyLogList />
  </div>
);
export default History;
