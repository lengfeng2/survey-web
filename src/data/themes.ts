import { Theme } from '../types';

export const themes: Theme[] = [
  {
    id: 'default',
    name: '默认主题',
    className: 'theme-default',
    primaryColor: '#1890ff',
    backgroundColor: '#f5f5f5',
  },
  {
    id: 'blue',
    name: '蓝色主题',
    className: 'theme-blue',
    primaryColor: '#1890ff',
    backgroundColor: '#f0f8ff',
  },
  {
    id: 'green',
    name: '绿色主题',
    className: 'theme-green',
    primaryColor: '#52c41a',
    backgroundColor: '#f0fff0',
  },
  {
    id: 'purple',
    name: '紫色主题',
    className: 'theme-purple',
    primaryColor: '#722ed1',
    backgroundColor: '#faf0ff',
  },
  {
    id: 'orange',
    name: '橙色主题',
    className: 'theme-orange',
    primaryColor: '#fa8c16',
    backgroundColor: '#fffaf0',
  },
];

export const getThemeById = (id: string): Theme => {
  return themes.find(theme => theme.id === id) || themes[0];
};
