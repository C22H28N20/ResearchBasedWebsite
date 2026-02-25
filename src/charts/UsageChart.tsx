import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// Defining the component and its props and data
const UsageChart: React.FC = () => {
  const data = {
    labels: ['Execution', 'Persistence', 'Privilege Escalation', 'Defense Evasion', 'Credential Access', 'Discovery'],
    datasets: [
      {
        label: 'Detected',
        data: [4000, 3000, 2000, 2780, 1890, 2390],
        backgroundColor: '#2ecc71',
      },
      {
        label: 'Undetected',
        data: [2400, 1398, 9800, 3908, 4800, 3800],
        backgroundColor: '#9b59b6',
      },
    ],
  };
  // define options for the bar chart
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Technique Coverage by Tactic',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return <Bar data={data} options={options} />;
};

export default UsageChart;
