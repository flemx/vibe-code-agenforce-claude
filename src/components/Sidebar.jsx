import React from 'react'
import { Sun, Moon } from 'lucide-react'

const navigationItems = [
  {
    section: 'Getting Started',
    items: [
      { id: 'overview', label: 'Workshop Overview' },
      { id: 'environment-setup', label: 'Environment Setup' },
    ]
  },
  {
    section: 'Explore Agentforce',
    items: [
      { id: 'explore-agent-builder', label: 'Agent Builder UI' },
    ]
  },
  {
    section: 'Build the Agent',
    items: [
      { id: 'planning', label: 'Planning & Context' },
      { id: 'build-agent', label: 'Build with Claude Code' },
      { id: 'test-iterate', label: 'Test & Iterate' },
    ]
  }
]

function Sidebar({ activeSection, setActiveSection, isOpen, theme, onToggleTheme }) {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logos">
          <img
            src="/images/Pronto_Fast_Orange_Horizontal.png"
            alt="Pronto"
            className="logo-pronto"
          />
          <span className="logo-separator">×</span>
          <img
            src="/images/salesforce_logo.svg"
            alt="Salesforce"
            className="logo-salesforce"
          />
        </div>
        <h1>Customer Service Agent Workshop</h1>
        <p className="sidebar-subtitle">Build with Agentforce + Claude Code</p>
      </div>

      <nav className="sidebar-nav">
        {navigationItems.map((section, idx) => (
          <div key={idx} className="nav-section">
            <div className="nav-section-title">{section.section}</div>
            {section.items.map((item) => (
              <div
                key={item.id}
                className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setActiveSection(item.id)}
              >
                {item.label}
              </div>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? (
            <>
              <Sun size={16} />
              <span>Light mode</span>
            </>
          ) : (
            <>
              <Moon size={16} />
              <span>Dark mode</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default Sidebar
