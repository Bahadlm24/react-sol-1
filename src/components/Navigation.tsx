import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

const Navigation = ({ currentView, onViewChange }: NavigationProps) => {
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'users', label: '👥 Kullanıcılar', icon: '👥' },
    { id: 'sql', label: '�️ SQL Editor', icon: '�️' },
    { id: 'analytics', label: '📈 Analizler', icon: '📈' },
    { id: 'sales', label: '💰 Satışlar', icon: '💰' },
  ];

  return (
    <nav style={{
      backgroundColor: theme.colors.secondary,
      color: 'white',
      padding: '0 20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '60px',
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        {/* Logo */}
        <div style={{
          fontSize: 'clamp(18px, 3vw, 24px)',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          cursor: 'pointer',
        }}
        onClick={() => onViewChange('dashboard')}
        >
          <span>🚀</span>
          <span className="logo-text">Analytics Pro</span>
        </div>

        {/* Desktop Menu */}
        <div style={{
          display: 'flex',
          gap: 'clamp(10px, 2vw, 20px)',
          alignItems: 'center',
        }} className="desktop-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              style={{
                backgroundColor: currentView === item.id ? theme.colors.primary : 'transparent',
                color: 'white',
                border: 'none',
                padding: 'clamp(6px, 1.5vw, 8px) clamp(12px, 2.5vw, 16px)',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: 'clamp(12px, 1.5vw, 14px)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.3s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                if (currentView !== item.id) {
                  e.currentTarget.style.backgroundColor = theme.colors.primary;
                  e.currentTarget.style.opacity = '0.8';
                }
              }}
              onMouseLeave={(e) => {
                if (currentView !== item.id) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.opacity = '1';
                }
              }}
            >
              <span>{item.icon}</span>
              <span className="menu-text">{item.label.replace(/^.+\s/, '')}</span>
            </button>
          ))}
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            style={{
              backgroundColor: 'transparent',
              color: 'white',
              border: `2px solid ${theme.colors.primary}`,
              padding: 'clamp(6px, 1.5vw, 8px) clamp(10px, 2vw, 12px)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: 'clamp(16px, 2vw, 18px)',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme.colors.primary;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            backgroundColor: 'transparent',
            color: 'white',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            display: 'none',
          }}
          className="mobile-menu-button"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div style={{
          backgroundColor: '#34495e',
          position: 'absolute',
          top: '60px',
          left: 0,
          right: 0,
          zIndex: 1000,
          display: 'none',
        }} className="mobile-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onViewChange(item.id);
                setIsMenuOpen(false);
              }}
              style={{
                backgroundColor: currentView === item.id ? '#2c3e50' : 'transparent',
                color: 'white',
                border: 'none',
                padding: '15px 20px',
                width: '100%',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                borderBottom: '1px solid #2c3e50',
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}

      <style>
        {`
          @media (max-width: 1024px) {
            .menu-text { display: none !important; }
          }
          
          @media (max-width: 768px) {
            .desktop-menu { display: none !important; }
            .mobile-menu-button { display: block !important; }
            .mobile-menu { display: block !important; }
            .logo-text { display: none !important; }
          }
          
          @media (max-width: 480px) {
            nav { padding: 0 15px !important; }
          }
        `}
      </style>
    </nav>
  );
};

export default Navigation;
