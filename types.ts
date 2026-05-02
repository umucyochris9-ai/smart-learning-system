export type Role = 'STUDENT' | 'TEACHER' | 'DOS' | 'HEADMASTER';

export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: Role;
  gradeLevel?: 'S4' | 'S5' | 'S6';
  avatar?: string;
}

export type TaskStatus = 'To-Do' | 'In-Progress' | 'Completed';

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  assignedTo?: string;
}

export interface Message {
  id: string;
  projectId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
}

export interface Feedback {
  id: string;
  authorId: string;
  authorName: string;
  comment: string;
  rating?: number;
  timestamp: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  gradeLevel: 'S4' | 'S5' | 'S6';
  groupMembers: string[]; // User IDs
  leaderId: string;
  status: 'Draft' | 'Active' | 'Review' | 'Completed';
  progress: number; // 0-100
  tasks: Task[];
  messages: Message[];
  feedbacks: Feedback[];
  grade?: string;
}

export interface Announcement {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  content: string;
  timestamp: number;
  target?: Role[];
}
