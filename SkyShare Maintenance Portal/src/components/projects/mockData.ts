import { StatusType } from './StatusChip';
import { PriorityType } from './PriorityChip';

export interface User {
  id: string;
  name: string;
  initials: string;
  avatar?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  project: string;
  status: StatusType;
  priority: PriorityType;
  owner: User;
  assignees: User[];
  dueDate: string;
  aircraft: {
    tailNumber: string;
    type: string;
  };
  location: string;
  tags: string[];
  attachments: number;
  updatedAt: string;
  description?: string;
  followers?: User[];
}

export const mockUsers: User[] = [
  { id: '1', name: 'John Smith', initials: 'JS' },
  { id: '2', name: 'Sarah Johnson', initials: 'SJ' },
  { id: '3', name: 'Mike Wilson', initials: 'MW' },
  { id: '4', name: 'Lisa Chen', initials: 'LC' },
  { id: '5', name: 'David Brown', initials: 'DB' },
  { id: '6', name: 'Emily Davis', initials: 'ED' },
  { id: '7', name: 'Tom Anderson', initials: 'TA' },
  { id: '8', name: 'Ana Rodriguez', initials: 'AR' }
];

export const mockProjects: ProjectItem[] = [
  // N868CB Avionics Upgrade
  {
    id: '1',
    title: 'Replace primary flight display',
    project: 'N868CB Avionics Upgrade',
    status: 'in-progress',
    priority: 'high',
    owner: mockUsers[0],
    assignees: [mockUsers[0], mockUsers[1]],
    dueDate: '2024-02-15',
    aircraft: { tailNumber: 'N868CB', type: 'G450' },
    location: 'Hangar 2',
    tags: ['avionics', 'upgrade'],
    attachments: 3,
    updatedAt: '2024-01-12T10:30:00Z',
    description: 'Install new Garmin G5000 primary flight display system'
  },
  {
    id: '2',
    title: 'Update navigation database',
    project: 'N868CB Avionics Upgrade',
    status: 'done',
    priority: 'medium',
    owner: mockUsers[1],
    assignees: [mockUsers[1]],
    dueDate: '2024-01-20',
    aircraft: { tailNumber: 'N868CB', type: 'G450' },
    location: 'Hangar 2',
    tags: ['avionics', 'software'],
    attachments: 1,
    updatedAt: '2024-01-11T14:20:00Z'
  },
  {
    id: '3',
    title: 'Install weather radar display',
    project: 'N868CB Avionics Upgrade',
    status: 'blocked',
    priority: 'high',
    owner: mockUsers[2],
    assignees: [mockUsers[2], mockUsers[3]],
    dueDate: '2024-02-20',
    aircraft: { tailNumber: 'N868CB', type: 'G450' },
    location: 'Hangar 2',
    tags: ['avionics', 'radar'],
    attachments: 2,
    updatedAt: '2024-01-10T09:15:00Z'
  },
  
  // Fleet 14-Day Checks
  {
    id: '4',
    title: 'Complete A-check inspection',
    project: 'Fleet 14-Day Checks',
    status: 'in-progress',
    priority: 'critical',
    owner: mockUsers[3],
    assignees: [mockUsers[3], mockUsers[4]],
    dueDate: '2024-01-25',
    aircraft: { tailNumber: 'N123AB', type: 'A320' },
    location: 'Hangar 1',
    tags: ['inspection', 'routine'],
    attachments: 5,
    updatedAt: '2024-01-12T16:45:00Z'
  },
  {
    id: '5',
    title: 'Engine oil analysis',
    project: 'Fleet 14-Day Checks',
    status: 'in-review',
    priority: 'medium',
    owner: mockUsers[4],
    assignees: [mockUsers[4]],
    dueDate: '2024-01-28',
    aircraft: { tailNumber: 'N456CD', type: 'B737' },
    location: 'Line Maintenance',
    tags: ['engine', 'analysis'],
    attachments: 2,
    updatedAt: '2024-01-11T11:30:00Z'
  },
  {
    id: '6',
    title: 'Landing gear inspection',
    project: 'Fleet 14-Day Checks',
    status: 'backlog',
    priority: 'medium',
    owner: mockUsers[5],
    assignees: [mockUsers[5]],
    dueDate: '2024-02-05',
    aircraft: { tailNumber: 'N789EF', type: 'E175' },
    location: 'Hangar 3',
    tags: ['landing-gear', 'inspection'],
    attachments: 1,
    updatedAt: '2024-01-09T13:20:00Z'
  },
  
  // G450 Cabin Refresh
  {
    id: '7',
    title: 'Replace cabin seating',
    project: 'G450 Cabin Refresh',
    status: 'in-progress',
    priority: 'medium',
    owner: mockUsers[6],
    assignees: [mockUsers[6], mockUsers[7]],
    dueDate: '2024-03-15',
    aircraft: { tailNumber: 'N555GH', type: 'G450' },
    location: 'Hangar 4',
    tags: ['cabin', 'interior'],
    attachments: 8,
    updatedAt: '2024-01-12T08:15:00Z'
  },
  {
    id: '8',
    title: 'Update cabin entertainment system',
    project: 'G450 Cabin Refresh',
    status: 'backlog',
    priority: 'low',
    owner: mockUsers[7],
    assignees: [mockUsers[7]],
    dueDate: '2024-03-20',
    aircraft: { tailNumber: 'N555GH', type: 'G450' },
    location: 'Hangar 4',
    tags: ['cabin', 'entertainment'],
    attachments: 3,
    updatedAt: '2024-01-08T15:45:00Z'
  },
  {
    id: '9',
    title: 'Install new carpeting',
    project: 'G450 Cabin Refresh',
    status: 'done',
    priority: 'low',
    owner: mockUsers[0],
    assignees: [mockUsers[0]],
    dueDate: '2024-01-30',
    aircraft: { tailNumber: 'N555GH', type: 'G450' },
    location: 'Hangar 4',
    tags: ['cabin', 'interior'],
    attachments: 2,
    updatedAt: '2024-01-10T12:00:00Z'
  },
  
  // Emergency AD Compliance
  {
    id: '10',
    title: 'Inspect wing bolts per AD 2024-01-15',
    project: 'Emergency AD Compliance',
    status: 'in-progress',
    priority: 'critical',
    owner: mockUsers[1],
    assignees: [mockUsers[1], mockUsers[2], mockUsers[3]],
    dueDate: '2024-01-18',
    aircraft: { tailNumber: 'N999IJ', type: 'B777' },
    location: 'Hangar 1',
    tags: ['AD', 'emergency', 'wing'],
    attachments: 4,
    updatedAt: '2024-01-12T18:30:00Z'
  },
  {
    id: '11',
    title: 'Document compliance findings',
    project: 'Emergency AD Compliance',
    status: 'in-review',
    priority: 'high',
    owner: mockUsers[2],
    assignees: [mockUsers[2]],
    dueDate: '2024-01-20',
    aircraft: { tailNumber: 'N999IJ', type: 'B777' },
    location: 'Office',
    tags: ['AD', 'documentation'],
    attachments: 6,
    updatedAt: '2024-01-11T16:20:00Z'
  }
];

export const projectGroups = [
  'N868CB Avionics Upgrade',
  'Fleet 14-Day Checks', 
  'G450 Cabin Refresh',
  'Emergency AD Compliance'
];