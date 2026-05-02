import { Project, User, Announcement } from './types';

export const INITIAL_USERS: User[] = [
  { id: '1', email: 'student1@school.rw', password: 'password', name: 'Jean Luc', role: 'STUDENT', gradeLevel: 'S4' },
  { id: '2', email: 'student2@school.rw', password: 'password', name: 'Marie Ange', role: 'STUDENT', gradeLevel: 'S4' },
  { id: '3', email: 'teacher1@school.rw', password: 'password', name: 'Dr. Gatera', role: 'TEACHER' },
  { id: '4', email: 'dos@school.rw', password: 'password', name: 'Mme. Uwase', role: 'DOS' },
  { id: '5', email: 'headmaster@school.rw', password: 'password', name: 'Mr. Chris Amadou', role: 'HEADMASTER' },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Renewable Energy Solutions',
    description: 'Investigating solar panel efficiency in rural Rwanda districts.',
    gradeLevel: 'S4',
    groupMembers: ['1', '2'],
    leaderId: '1',
    status: 'Active',
    progress: 45,
    tasks: [
      { id: 't1', projectId: 'p1', title: 'Data collection in Bugesera', status: 'Completed', assignedTo: '1' },
      { id: 't2', projectId: 'p1', title: 'Analysis of solar output', status: 'In-Progress', assignedTo: '2' },
      { id: 't3', projectId: 'p1', title: 'Final Report drafting', status: 'To-Do' },
    ],
    messages: [
      { id: 'm1', projectId: 'p1', senderId: '1', senderName: 'Jean Luc', text: 'Started the data collection today.', timestamp: Date.now() - 86400000 },
      { id: 'm2', projectId: 'p1', senderId: '2', senderName: 'Marie Ange', text: 'Great! I will start the analysis tomorrow.', timestamp: Date.now() - 43200000 },
    ],
    feedbacks: [],
  },
  {
    id: 'p2',
    title: 'Smart Agriculture IoT',
    description: 'Using sensors to monitor soil moisture and automate irrigation.',
    gradeLevel: 'S5',
    groupMembers: [],
    leaderId: '',
    status: 'Review',
    progress: 90,
    tasks: [],
    messages: [],
    feedbacks: [
      { id: 'f1', authorId: '3', authorName: 'Dr. Gatera', comment: 'Excellent sensor integration. Finalize the documentation.', rating: 4.5, timestamp: Date.now() },
    ],
    grade: 'A',
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    authorId: '5',
    authorName: 'Mr. Chris Amadou',
    title: 'Term 2 Project Submissions',
    content: 'All S4 and S5 projects must be submitted by the end of next week. Please ensure all documentation is complete.',
    timestamp: Date.now() - 172800000,
    target: ['STUDENT', 'TEACHER'],
  }
];
