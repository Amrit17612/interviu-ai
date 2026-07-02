export const APP_NAME = 'Interviu AI';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PREPARATION: '/prep',
  HISTORY: '/history',
};

export const LOCAL_STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user_profile',
  THEME: 'ui_theme',
};

export const MOCK_INTERVIEW_CATEGORIES = [
  {
    id: 'fe',
    name: 'Frontend Engineer',
    roles: ['React', 'Vue', 'System Design'],
  },
  {
    id: 'be',
    name: 'Backend Engineer',
    roles: ['Node.js', 'System Design', 'Databases'],
  },
  {
    id: 'fs',
    name: 'Fullstack Engineer',
    roles: ['React + Node', 'System Architecture'],
  },
  {
    id: 'pm',
    name: 'Product Manager',
    roles: ['Product Strategy', 'Execution'],
  },
];
