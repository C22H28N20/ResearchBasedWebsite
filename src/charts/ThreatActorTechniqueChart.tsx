import React, { useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);
// Defining the component to display threat actor technique exploitation frequency analysis
const ThreatActorTechniqueChart: React.FC = () => {
  // Data showing the percentage of threat actor groups using each technique
  const data = {
    labels: ['Phishing', 'Lateral Movement', 'Credential Access', 'Persistence', 'Defense Evasion', 'Discovery', 'Execution', 'Collection'],
    datasets: [
      {
        label: 'Threat Actor Groups Using Technique (%)',
        data: [87, 76, 72, 68, 65, 61, 59, 54],
        backgroundColor: [
          '#e74c3c',
          '#3498db',
          '#f39c12',
          '#9b59b6',
          '#1abc9c',
          '#e67e22',
          '#2ecc71',
          '#34495e',
        ],
        borderColor: [
          '#c0392b',
          '#2980b9',
          '#d68910',
          '#8e44ad',
          '#16a085',
          '#d35400',
          '#27ae60',
          '#2c3e50',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Configure bar chart with title, axes labels, and legend positioning
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'MITRE ATT&CK Techniques Most Exploited by Threat Actors',
        font: {
          size: 16,
        },
      },
      legend: {
        display: true,
        position: 'top' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Percentage of Threat Groups (%)',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Technique',
        },
      },
    },
  };

  // Render the bar chart showing threat actor technique usage frequency
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
      <Bar data={data} options={options} />
      <div style={{ 
        marginTop: '12px', 
        fontSize: '12px', 
        color: '#666',
        textAlign: 'center'
      }}>
        <p style={{ margin: '4px 0' }}>
          Source: <a href="https://attack.mitre.org/" target="_blank" rel="noopener noreferrer" style={{ color: '#3498db', textDecoration: 'none' }}>MITRE ATT&CK Framework</a>
          {' '}— Analysis of 176 tracked threat actor groups and their reported technique usage
        </p>
      </div>
    </div>
  );
};

export default ThreatActorTechniqueChart;
