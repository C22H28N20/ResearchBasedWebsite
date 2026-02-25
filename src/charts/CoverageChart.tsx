import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const CoverageChart: React.FC = () => {
  const data = {
    labels: [
      'Defense Evasion',
      'Discovery',
      'Persistence',
      'Credential Access',
      'Collection',
      'Command and Control',
      'Execution',
      'Privilege Escalation',
      'Impact',
      'Lateral Movement',
      'Exfiltration',
      'Initial Access',
      'Reconnaissance',
      'Resource Development',
    ],
    datasets: [
      {
        label: 'Techniques per Tactic',
        data: [47, 34, 23, 17, 17, 18, 17, 14, 15, 9, 9, 11, 11, 8],
        backgroundColor: [
          '#e74c3c',
          '#3498db',
          '#f39c12',
          '#9b59b6',
          '#1abc9c',
          '#e67e22',
          '#2ecc71',
          '#34495e',
          '#c0392b',
          '#16a085',
          '#8e44ad',
          '#d35400',
          '#27ae60',
          '#2980b9',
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
          '#a93226',
          '#117a65',
          '#6c3483',
          '#ba4a00',
          '#1e8449',
          '#1f618d',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Define descriptions for each tactic to be shown in the tooltip when hovering over the pie chart segments
  const tacticDescriptions: { [key: string]: string } = {
    'Defense Evasion': 'Adversaries employ a variety of tactics to evade detection and avoid security controls. These techniques include modifying system configurations, disabling security software, using obfuscation methods, and exploiting vulnerabilities in detection systems to remain undetected during their operations.',
    'Discovery': 'Techniques used to gain knowledge about the target environment, including system inventory, network topology, software configuration, and installed applications. Attackers use discovery to understand the victim\'s infrastructure, identify high-value targets, and plan subsequent attack phases.',
    'Persistence': 'Methods to maintain and establish access to compromised systems across restarts and remediation efforts. Includes techniques like installing backdoors, modifying startup items, creating user accounts, exploiting vulnerabilities, and establishing web shells to ensure continued access.',
    'Credential Access': 'Techniques focused on obtaining valid user credentials through various means such as keylogging, credential dumping, password cracking, phishing, and exploiting authentication mechanisms to gain unauthorized access to systems and accounts.',
    'Collection': 'Techniques to gather data and information from compromised systems and networks. This includes capturing screenshots, collecting browser history, stealing clipboard data, monitoring email, recording keystrokes, and accessing files containing sensitive information.',
    'Command and Control': 'Techniques to establish communication channels between compromised systems and attacker-controlled infrastructure. Includes using protocols like HTTP, DNS, HTTPS, and peer-to-peer communications to send commands, exfiltrate data, and maintain persistent access.',
    'Execution': 'Techniques to run malicious code or commands on a target system. Includes methods like executing scripts, launching applications, utilizing system shells, and leveraging legitimate tools to execute attacker-controlled payloads on the compromised system.',
    'Privilege Escalation': 'Techniques to gain higher-level permissions and access rights on a system. Includes exploiting vulnerabilities, abusing legitimate administrative features, manipulating file permissions, and using token manipulation to elevate privileges from user to administrator level.',
    'Impact': 'Techniques that damage, disrupt, or degrade the confidentiality, integrity, or availability of data and systems. Includes ransomware, data encryption, system shutdown, denial of service, and data destruction to achieve the attacker\'s objectives.',
    'Lateral Movement': 'Techniques to move laterally through a network after gaining initial access. Includes techniques like pass-the-hash, exploiting trust relationships, using legitimate credentials, and moving between systems to expand access and reach high-value targets.',
    'Exfiltration': 'Techniques to steal and extract data from the victim\'s systems and networks. Includes methods for transferring data over command and control channels, using removable media, employing covert channels, and utilizing legitimate services to exfiltrate sensitive information.',
    'Initial Access': 'Techniques used to gain an initial foothold in the target environment. Includes phishing, exploiting public-facing applications, supply chain attacks, valid accounts, and hardware additions to establish the first point of entry into the network.',
    'Reconnaissance': 'Techniques to gather information about a target prior to planning and executing an attack. Includes passive information gathering, active scanning, social engineering, and research to understand the target\'s infrastructure, people, and security posture.',
    'Resource Development': 'Techniques to establish resources and prepare infrastructure needed to conduct operations. Includes obtaining domains, registering accounts, purchasing hosting services, creating malware variants, and establishing staging areas for attack campaigns.',
  };
  // Define URLs for each tactic to allow users to click on pie chart segments and be directed to the corresponding MITRE ATT&CK page
  const tacticUrls: { [key: string]: string } = {
    'Defense Evasion': 'https://attack.mitre.org/tactics/TA0005/',
    'Discovery': 'https://attack.mitre.org/tactics/TA0007/',
    'Persistence': 'https://attack.mitre.org/tactics/TA0003/',
    'Credential Access': 'https://attack.mitre.org/tactics/TA0006/',
    'Collection': 'https://attack.mitre.org/tactics/TA0009/',
    'Command and Control': 'https://attack.mitre.org/tactics/TA0011/',
    'Execution': 'https://attack.mitre.org/tactics/TA0002/',
    'Privilege Escalation': 'https://attack.mitre.org/tactics/TA0004/',
    'Impact': 'https://attack.mitre.org/tactics/TA0040/',
    'Lateral Movement': 'https://attack.mitre.org/tactics/TA0008/',
    'Exfiltration': 'https://attack.mitre.org/tactics/TA0010/',
    'Initial Access': 'https://attack.mitre.org/tactics/TA0001/',
    'Reconnaissance': 'https://attack.mitre.org/tactics/TA0043/',
    'Resource Development': 'https://attack.mitre.org/tactics/TA0042/',
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    onClick: (event: any, elements: any) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        const tacticName = data.labels[index];
        const url = tacticUrls[tacticName];
        if (url) {
          window.open(url, '_blank');
        }
      }
    },
    onHover: (event: any, elements: any) => {
      const canvas = event.native?.target as HTMLCanvasElement;
      if (canvas) {
        canvas.style.cursor = elements.length > 0 ? 'pointer' : 'default';
      }
    },
    plugins: {
      title: {
        display: true,
        text: 'MITRE ATT&CK Techniques per Tactic',
      },
      legend: {
        position: 'right' as const,
      },
      tooltip: {
        padding: 20,
        maxWidth: 500,
        titleFont: { size: 14, weight: 'bold' as const },
        bodyFont: { size: 12, lineHeight: 1.6 },
        displayColors: false,
        callbacks: {
          title: function (context: any) {
            return context[0].label || '';
          },
          label: function (context: any) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const description = tacticDescriptions[label] || '';
            
            // Split description into chunks for better wrapping
            const descriptionLines = [];
            const words = description.split(' ');
            let currentLine = '';
            
            words.forEach(word => {
              if ((currentLine + word).length > 50) {
                if (currentLine) descriptionLines.push(currentLine.trim());
                currentLine = word;
              } else {
                currentLine += (currentLine ? ' ' : '') + word;
              }
            });
            if (currentLine) descriptionLines.push(currentLine.trim());
            
            return [`${value} techniques`, '', ...descriptionLines];
          },
        },
      },
    },
  };

  return <Pie data={data} options={options} />;
};

export default CoverageChart;
