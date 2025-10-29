// Common types for the library
export interface BaseProps {
  className?: string;
  style?: React.CSSProperties;
}

export type Theme = 'light' | 'dark' | 'auto';

export interface ThemeConfig {
  theme: Theme;
  customColors?: Record<string, string>;
}
