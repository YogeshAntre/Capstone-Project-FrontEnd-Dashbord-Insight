import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const WinLossChart = () => {
  // Mock data - replace with actual data from your API
  const data = [
    { month: 'Jan', wins: 8, losses: 2 },
    { month: 'Feb', wins: 6, losses: 4 },
    { month: 'Mar', wins: 7, losses: 3 },
    { month: 'Apr', wins: 9, losses: 1 },
  ];

  return (
    <div className="win-loss-chart">
      <h3>Win/Loss Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="wins" fill="#4caf50" name="Wins" />
          <Bar dataKey="losses" fill="#f44336" name="Losses" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WinLossChart;