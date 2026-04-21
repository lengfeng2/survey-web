import { themes } from '../data/themes';
import { Theme } from '../types';

interface ThemeSelectorProps {
  selectedTheme: Theme;
  onSelect: (theme: Theme) => void;
}

const ThemeSelector = ({ selectedTheme, onSelect }: ThemeSelectorProps) => {
  const handleThemeClick = (theme: Theme) => {
    console.log('Theme selected:', theme.name);
    onSelect(theme);
  };

  return (
    <div className="theme-selector">
      <h3>选择主题风格</h3>
      <p className="description" style={{ marginBottom: '16px', color: '#666' }}>
        点击下方主题卡片即可切换问卷主题风格，切换后会自动保存。
      </p>
      <div className="theme-grid">
        {themes.map((theme) => (
          <div
            key={theme.id}
            className={`theme-card ${selectedTheme.id === theme.id ? 'selected' : ''}`}
            onClick={() => handleThemeClick(theme)}
            style={{ 
              pointerEvents: 'auto',
              cursor: 'pointer',
            }}
          >
            <div 
              className="theme-preview"
              style={{ 
                backgroundColor: theme.backgroundColor,
                borderColor: selectedTheme.id === theme.id ? theme.primaryColor : '#d9d9d9',
                borderWidth: selectedTheme.id === theme.id ? '3px' : '2px',
                boxShadow: selectedTheme.id === theme.id 
                  ? `0 0 0 3px ${theme.primaryColor}33`
                  : 'none',
              }}
            >
              <div 
                className="theme-preview-header"
                style={{ backgroundColor: theme.primaryColor }}
              />
              <div className="theme-preview-content">
                <div className="theme-preview-line" style={{ backgroundColor: 'rgba(0,0,0,0.1)' }} />
                <div className="theme-preview-line short" style={{ backgroundColor: 'rgba(0,0,0,0.1)' }} />
                <div className="theme-preview-option" style={{ border: '1px solid rgba(0,0,0,0.1)' }} />
                <div className="theme-preview-option" style={{ border: '1px solid rgba(0,0,0,0.1)' }} />
              </div>
            </div>
            <div 
              className="theme-name"
              style={{ 
                color: selectedTheme.id === theme.id ? theme.primaryColor : '#333',
                fontWeight: selectedTheme.id === theme.id ? 600 : 500,
              }}
            >
              {theme.name}
              {selectedTheme.id === theme.id && ' ✓'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThemeSelector;
