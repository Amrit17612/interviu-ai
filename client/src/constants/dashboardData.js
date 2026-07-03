import { Video, FileText, Clock, Flame, Play, ArrowRight } from 'lucide-react';

export const MOCK_STATS = [
  {
    label: 'Mock Interviews',
    value: '12',
    trend: '+2 this week',
    icon: Video,
    trendType: 'positive',
  },
  {
    label: 'Reports Generated',
    value: '8',
    trend: '100% completed',
    icon: FileText,
    trendType: 'neutral',
  },
  {
    label: 'Practice Hours',
    value: '18.5 hrs',
    trend: '+3.2 hrs this week',
    icon: Clock,
    trendType: 'positive',
  },
  {
    label: 'Current Streak',
    value: '5 days',
    trend: 'Personal best!',
    icon: Flame,
    trendType: 'positive',
  },
];

export const MOCK_ACTIONS = [
  {
    title: 'Start Mock Interview',
    description: 'Begin a voice & screen interview simulation',
    actionText: 'Start Now',
    path: '/dashboard/interviews',
    icon: Play,
    primary: true,
  },
  {
    title: 'Resume Practice',
    description: 'Continue your pending placement roadmap',
    actionText: 'Resume',
    path: '/dashboard/interviews',
    icon: Play,
    primary: false,
  },
  {
    title: 'View Reports',
    description: 'Analyze grammar details and review history',
    actionText: 'View All',
    path: '/dashboard/reports',
    icon: ArrowRight,
    primary: false,
  },
];

export const MOCK_ACTIVITIES = [
  {
    id: '1',
    role: 'Frontend Engineer (React)',
    category: 'Technical',
    date: 'Yesterday, 4:30 PM',
    score: '82%',
    status: 'Completed',
  },
  {
    id: '2',
    role: 'Behavioral Prep',
    category: 'HR Round',
    date: '2 days ago',
    score: '78%',
    status: 'Completed',
  },
  {
    id: '3',
    role: 'Backend Engineer (Node.js)',
    category: 'System Design',
    date: '5 days ago',
    score: '85%',
    status: 'Completed',
  },
];

export const MOCK_PROGRESS = [
  { name: 'Technical Coding', percentage: 75, theme: 'secondary' },
  { name: 'System Design', percentage: 40, theme: 'primary' },
  { name: 'Speech Confidence', percentage: 90, theme: 'success' },
  { name: 'Behavioral Answers', percentage: 60, theme: 'warning' },
];
