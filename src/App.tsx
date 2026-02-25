import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import ContentLayout from './components/ContentLayout'
import ThreatActorTechniqueChart from './charts/ThreatActorTechniqueChart'
import CoverageChart from './charts/CoverageChart'
import UsageChart from './charts/UsageChart'



// Home component
const Home = () => (
  <ContentLayout
    title="Home"
    textContent="MITRE ATT&CK is a knowledge base of common tactics, techniques, 
      and procedures (TTPs) that documents the ways in which threat 

      actors operate. 

      It was first founded in 2013 by the MITRE corporation, a non-profit organization founded in 1958. In its first model, it was primarily focused on the windows enterprise environment, it was further refined through some more internal research and was then publicly released in May 2015 with 96 techniques organized within 9 tactics. 

      Since its first publication, it has expanded its framework and growth massively with contributions from the cyber security community. In 2017 they expanded to include mac and Linux and has been now referred to as ATT&CK for enterprise. 

      ATT&CK for mobile was also published in 2017 to focus on mobile threats. 

      In 2019 they published ATT&CK for cloud and in 2020 also released ATT&CK for ICS. 

      ATT&CK was created out of a need to systematically categorize adversary behaviour as a part of conducting structured adversary emulation exercises within MITRE's FMX research environment. 



      It began with MITRE researching data sources by deploying tests, tools and in a living lab  provided by FMX to allow MITRE to better understand and work on methods to detect threats.  

      It was used by both the adversary emulation team (for scenario development) and the defender team (for analytic progress measurement).  "
    graphComponent={<ThreatActorTechniqueChart />}
  />
)

// Coverage component
const Coverage = () => (
  <ContentLayout
    title="MITRE ATT&CK Coverage"
    textContent="Defenders and red teaming incorporate a concept of ATT&CK coverage,  

Defenders look at how many techniques can be detected in an enterprise; red teamers test the behaviours or a manager looking to find a new tool that aligns to ATT&CK. 

It covers a multitude of different tactics and techniques within those.  

Its most covered tactic is Defence evasion with 47 techniques covered and documented.  

It covers 14 different tactics overall and has been expanding its reach since 2015.  

Other frameworks such as ATT&CK mobile cover 14, ATT&CK cloud covers 11 and ATT&CK ICS covers 12.  

Each technique also has sub-techniques and can go even further in depth and complexity.  

The amount of coverage ATT&CK provides allows enterprises to have better security overall. 

The techniques within ATT&CK have different procedures for how an adversary could implement them, since they are always changing.  Some techniques require very specific procedures, and not all adversaries are able to implement them.  

Its unrealistic to over 100% of ATT&CK techniques as its simply too much.  "
    graphComponent={<CoverageChart />}
  />
)

// Usage component
const Usage = () => (
  <ContentLayout
    title="MITRE ATT&CK Usage"
    textContent="Emulation  -  

It focuses on the ability of an organization to verify and/or mitigate the adversarial activity.  

ATT&CK can be used as a tool to create adversary emulation scenarios so that enterprises are able to test and verify their defences against common techniques.  

 

Red teaming –  

Red teaming is a structured process where ethical hackers simulate real-world attacks to identify vulnerabilities and improve an organization's security defences 

ATT&CK can be used as a tool to help red teams to plan and organize tests to find what techniques their defences don't detect already  

 

Cyber security defence optimization –  

Security teams use ATT&CK to map known threats to their defensive measures, allowing them prioritize mitigation strategies effectively.  

 

Training and awareness –  

Security teams can use the framework for training purposes.  

Helping their team understand the tactics and techniques used by attackers.  

A common misconception about ATT&CK is that it is a software or method. At its core it is a knowledge based framework designed to be used as a platform for cyber security advancements "
  />
)

// Sources component
const Sources = () => (
  <ContentLayout
    title="Sources"
    textContent={
    `\u2022 https://attack.mitre.org/
  \u2022 https://github.com/mitre/cti
  \u2022 https://car.mitre.org/
  \u2022 https://github.com/center-for-threat-informed-defense
  \u2022 https://collaborate.mitre.org/attackics/
  \u2022 https://github.com/mitre-attack/attack-stix-data
  \u2022 https://github.com/mitre-attack/attack-navigator
  \u2022 https://github.com/mitre-attack/attack-sight
  \u2022 https://github.com/mitre-attack/attack-website
  \u2022 https://github.com/mitre-attack/attack-evals`
    }
  />
)

// Main App component, uses state to manage active page and renders the appropriate content based on user navigation
function App() {
  const [activePage, setActivePage] = useState('Home')

  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return <Home />
      case 'Coverage':
        return <Coverage />
      case 'Usage':
        return <Usage />
      case 'Sources':
        return <Sources />
      default:
        return <Home />
    }
  }

  // Render the main app structure with header and content area, passing necessary props to the header for navigation
  return (
    <div className="app">
      <Header onNavClick={setActivePage} activePage={activePage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App
