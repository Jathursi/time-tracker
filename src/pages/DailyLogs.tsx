import React from 'react';
import DailyLogForm from '../components/DailyLogForm';
import DailyLogList from '../components/DailyLogList';

const DailyLogs: React.FC = () => (

  <div className="p-4 max-w-5xl mx-auto space-y-4">
    <DailyLogForm />
    <DailyLogList />
  </div>
);
export default DailyLogs;