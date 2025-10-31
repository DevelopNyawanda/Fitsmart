import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { UserDetails } from '../types';

const data = [
  { name: 'Week 1', weight: 80 },
  { name: 'Week 2', weight: 79.5 },
  { name: 'Week 3', weight: 79 },
  { name: 'Week 4', weight: 78 },
  { name: 'Week 5', weight: 78.5 },
  { name: 'Week 6', weight: 77 },
];

const CustomTooltip = ({ active, payload, label, unit }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 p-2 border border-gray-600 rounded-lg shadow-lg">
          <p className="label text-white">{`${label} : ${payload[0].value.toFixed(1)} ${unit}`}</p>
        </div>
      );
    }
  
    return null;
  };

interface ProgressChartProps {
    userDetails: UserDetails;
}

const ProgressChart: React.FC<ProgressChartProps> = ({ userDetails }) => {
  const { units, goalWeight } = userDetails;
  const isImperial = units === 'imperial';
  const conversionFactor = 2.20462;
  const unitLabel = isImperial ? 'lbs' : 'kg';

  const chartData = data.map(d => ({
    ...d,
    weight: isImperial ? d.weight * conversionFactor : d.weight
  }));

  const goalLine = isImperial ? goalWeight * conversionFactor : goalWeight;
  
  return (
    <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
            <LineChart
                data={chartData}
                margin={{ top: 5, right: 30, left: -10, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" domain={['dataMin - 2', 'dataMax + 2']} tickFormatter={(tick) => tick.toFixed(0)} />
                <Tooltip content={<CustomTooltip unit={unitLabel} />} />
                <Line type="monotone" dataKey="weight" stroke="#10B981" strokeWidth={3} dot={{ r: 5, fill: '#10B981' }} activeDot={{ r: 8, fill: '#10B981' }} />
                <ReferenceLine 
                    y={goalLine} 
                    label={{ value: `Goal`, position: 'right', fill: '#6EE7B7' }} 
                    stroke="#6EE7B7" 
                    strokeDasharray="5 5" 
                />
            </LineChart>
        </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;