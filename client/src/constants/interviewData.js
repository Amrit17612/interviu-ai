import { Code, Server, HeartHandshake, BookOpen, Layers } from 'lucide-react';

export const INTERVIEW_CATEGORIES = [
  { id: 'all', name: 'All Categories' },
  { id: 'software-engineering', name: 'Software Engineering' },
  { id: 'system-design', name: 'System Design' },
  { id: 'hr-behavioral', name: 'HR & Behavioral' },
  { id: 'core-cs', name: 'Core CS Fundamentals' },
];

export const INTERVIEW_DIFFICULTIES = [
  { id: 'all', name: 'All Levels' },
  { id: 'beginner', name: 'Beginner' },
  { id: 'intermediate', name: 'Intermediate' },
  { id: 'advanced', name: 'Advanced' },
];

export const INTERVIEW_TYPES = [
  { id: 'all', name: 'All Types' },
  { id: 'technical', name: 'Technical' },
  { id: 'behavioral', name: 'Behavioral' },
  { id: 'design', name: 'System Design' },
];

export const INTERVIEW_TEMPLATES = [
  {
    id: 'react-frontend',
    title: 'React & Frontend Core',
    description:
      'Assess virtual DOM basics, React hooks lifecycle details, component state designs, and performance optimizations.',
    duration: '25 mins',
    questionCount: 5,
    difficulty: 'intermediate',
    category: 'software-engineering',
    type: 'technical',
    icon: Code,
  },
  {
    id: 'system-design-basics',
    title: 'Scale & System Architecture',
    description:
      'Design highly available scalable backends, microservice boundaries, database indexing strategies, and cache routing layers.',
    duration: '40 mins',
    questionCount: 4,
    difficulty: 'advanced',
    category: 'system-design',
    type: 'design',
    icon: Server,
  },
  {
    id: 'hr-fitment',
    title: 'HR Fitment & STAR Method',
    description:
      'Practice behavioral situational challenges, conflict resolves, placement fitment roadmaps, and career projection answers.',
    duration: '15 mins',
    questionCount: 6,
    difficulty: 'beginner',
    category: 'hr-behavioral',
    type: 'behavioral',
    icon: HeartHandshake,
  },
  {
    id: 'cs-networks-os',
    title: 'OS & Computer Networks',
    description:
      'Revise process schedules, thread allocations, virtual memory paging rules, TCP handshake flows, and DNS resolve metrics.',
    duration: '20 mins',
    questionCount: 5,
    difficulty: 'intermediate',
    category: 'core-cs',
    type: 'technical',
    icon: BookOpen,
  },
  {
    id: 'node-backend',
    title: 'Node.js Backend Core',
    description:
      'Assess event loops, stream buffering, asynchronous middleware setups, error handling behaviors, and API speed tunings.',
    duration: '30 mins',
    questionCount: 5,
    difficulty: 'intermediate',
    category: 'software-engineering',
    type: 'technical',
    icon: Layers,
  },
];

export const getInterviewTemplateById = (id) => {
  return INTERVIEW_TEMPLATES.find((t) => t.id === id);
};
