import { themes } from '../data/themes';
import { Theme } from '../types';

interface ThemeSelectorProps {
  selectedTheme: Theme;
  onSelect: (theme: Theme) => void;
}

const ThemeSelector = ({ selectedTheme, onSelect }: ThemeSelectorProps) => {
  return (
    <div className="theme-selector">
      <h3>选择主题风格</h3>
      <div className="theme-grid">
        {themes.map((theme) => (
          <div
            key={theme.id}
            className={`theme-card ${selectedTheme.id === theme.id ? 'selected' : ''}`}
            onClick={() => onSelect(theme)}
          >
            <div 
              className="theme-preview"
              style={{ 
                backgroundColor: theme.backgroundColor,
                borderColor: theme.primaryColor,
              }}
            >
              <div 
                className="theme-preview-header"
                style={{ backgroundColor: theme.primaryColor }}
              />
              <div className="theme-preview-content">
                <div className="theme-preview-line" />
                <div className="theme-preview-line short" />
                <div className="theme-preview-option" />
                <div className="theme-preview-option" />
              </div>
            </div>
            <div className="theme-name">{theme.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThemeSelector;
