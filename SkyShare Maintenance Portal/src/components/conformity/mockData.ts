export interface User {
  id: string;
  name: string;
  initials: string;
  avatar?: string;
}

export interface ConformityModule {
  id: string;
  name: string;
  description: string;
  completed: number;
  total: number;
  status: 'not-started' | 'in-progress' | 'awaiting-faa' | 'ready-for-signoff' | 'approved';
  owner?: User;
  dueDate?: string;
}

export interface ConformityStep {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  acceptanceCriteria: string;
  status: 'not-started' | 'in-progress' | 'awaiting-faa' | 'ready-for-signoff' | 'approved';
  priority: 'low' | 'medium' | 'high' | 'critical';
  owner?: User;
  dueDate?: string;
  evidenceCount: number;
  signoffs: {
    dom?: { user: User; timestamp: string };
    qa?: { user: User; timestamp: string };
    mc?: { user: User; timestamp: string };
  };
  requiredForms: string[];
}

export interface Aircraft {
  id: string;
  tailNumber: string;
  type: string;
  serialNumber: string;
  thumbnail?: string;
  status: 'not-started' | 'in-progress' | 'awaiting-faa' | 'ready-for-signoff' | 'approved';
  progressPercent: number;
  targetDate: string;
  owners: User[];
  modules: ConformityModule[];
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

export const conformityModules: ConformityModule[] = [
  {
    id: 'intake',
    name: 'Intake',
    description: 'Initial aircraft assessment and documentation',
    completed: 5,
    total: 5,
    status: 'approved',
    owner: mockUsers[0],
    dueDate: '2024-01-15'
  },
  {
    id: 'records-review',
    name: 'Records Review',
    description: 'Complete review of aircraft maintenance records',
    completed: 8,
    total: 10,
    status: 'in-progress',
    owner: mockUsers[1],
    dueDate: '2024-02-01'
  },
  {
    id: 'config-equipment',
    name: 'Config & Equipment',
    description: 'Configuration management and equipment verification',
    completed: 3,
    total: 12,
    status: 'in-progress',
    owner: mockUsers[2],
    dueDate: '2024-02-15'
  },
  {
    id: 'ad-sb-status',
    name: 'AD/SB Status',
    description: 'Airworthiness Directives and Service Bulletins compliance',
    completed: 0,
    total: 8,
    status: 'not-started',
    owner: mockUsers[3],
    dueDate: '2024-02-20'
  },
  {
    id: 'weight-balance',
    name: 'W&B',
    description: 'Weight and Balance documentation and verification',
    completed: 2,
    total: 6,
    status: 'in-progress',
    owner: mockUsers[4],
    dueDate: '2024-02-10'
  },
  {
    id: 'maintenance-program',
    name: 'Maintenance Program',
    description: 'Maintenance program compliance and documentation',
    completed: 0,
    total: 15,
    status: 'not-started',
    owner: mockUsers[5],
    dueDate: '2024-03-01'
  },
  {
    id: 'mel-cdl',
    name: 'MEL/CDL',
    description: 'Minimum Equipment List and Configuration Deviation List',
    completed: 0,
    total: 4,
    status: 'not-started',
    owner: mockUsers[6],
    dueDate: '2024-02-25'
  },
  {
    id: 'ops-specs',
    name: 'Ops Specs/LOAs',
    description: 'Operations Specifications and Letters of Authorization',
    completed: 0,
    total: 7,
    status: 'not-started',
    owner: mockUsers[7],
    dueDate: '2024-03-05'
  },
  {
    id: 'conformity-inspection',
    name: 'Conformity Inspection',
    description: 'Physical conformity inspection of aircraft',
    completed: 0,
    total: 20,
    status: 'not-started',
    owner: mockUsers[0],
    dueDate: '2024-03-15'
  },
  {
    id: 'proving-validation',
    name: 'Proving/Validation',
    description: 'Proving flights and validation activities',
    completed: 0,
    total: 8,
    status: 'not-started',
    owner: mockUsers[1],
    dueDate: '2024-03-20'
  },
  {
    id: 'final-faa-package',
    name: 'Final FAA Package',
    description: 'Final documentation package for FAA submission',
    completed: 0,
    total: 12,
    status: 'not-started',
    owner: mockUsers[2],
    dueDate: '2024-03-25'
  }
];

export const mockAircraft: Aircraft[] = [
  {
    id: '1',
    tailNumber: 'N868CB',
    type: 'PC-12 NG',
    serialNumber: '1688',
    status: 'in-progress',
    progressPercent: 34,
    targetDate: '2024-03-30',
    owners: [mockUsers[0], mockUsers[1]],
    modules: conformityModules
  },
  {
    id: '2',
    tailNumber: 'N515RP',
    type: 'G450',
    serialNumber: '515',
    status: 'not-started',
    progressPercent: 0,
    targetDate: '2024-04-15',
    owners: [mockUsers[2]],
    modules: conformityModules.map(m => ({ ...m, completed: 0, status: 'not-started' as const }))
  },
  {
    id: '3',
    tailNumber: 'N789XY',
    type: 'Citation CJ4',
    serialNumber: '789',
    status: 'awaiting-faa',
    progressPercent: 78,
    targetDate: '2024-02-28',
    owners: [mockUsers[3], mockUsers[4]],
    modules: conformityModules.map(m => ({ 
      ...m, 
      completed: Math.floor(m.total * 0.8), 
      status: Math.random() > 0.3 ? 'approved' as const : 'awaiting-faa' as const 
    }))
  },
  {
    id: '4',
    tailNumber: 'N123GH',
    type: 'King Air 350',
    serialNumber: '123',
    status: 'ready-for-signoff',
    progressPercent: 95,
    targetDate: '2024-02-15',
    owners: [mockUsers[5]],
    modules: conformityModules.map(m => ({ 
      ...m, 
      completed: Math.floor(m.total * 0.95), 
      status: 'ready-for-signoff' as const 
    }))
  }
];

export const mockSteps: ConformityStep[] = [
  {
    id: '1',
    moduleId: 'intake',
    title: 'Aircraft Documentation Review',
    description: 'Review all incoming aircraft documentation for completeness',
    acceptanceCriteria: 'All required documents present and properly organized',
    status: 'approved',
    priority: 'high',
    owner: mockUsers[0],
    dueDate: '2024-01-10',
    evidenceCount: 3,
    signoffs: {
      dom: { user: mockUsers[0], timestamp: '2024-01-10T10:30:00Z' },
      qa: { user: mockUsers[1], timestamp: '2024-01-10T14:20:00Z' }
    },
    requiredForms: ['FAA 337', 'Aircraft Registration']
  },
  {
    id: '2',
    moduleId: 'intake',
    title: 'Initial Aircraft Inspection',
    description: 'Perform initial visual inspection of aircraft exterior and interior',
    acceptanceCriteria: 'Aircraft condition documented with photos and discrepancy list',
    status: 'approved',
    priority: 'high',
    owner: mockUsers[1],
    dueDate: '2024-01-12',
    evidenceCount: 15,
    signoffs: {
      dom: { user: mockUsers[0], timestamp: '2024-01-12T16:45:00Z' }
    },
    requiredForms: ['Inspection Report', 'Photo Documentation']
  },
  {
    id: '3',
    moduleId: 'records-review',
    title: 'Maintenance Log Review',
    description: 'Complete review of aircraft maintenance logs and entries',
    acceptanceCriteria: 'All maintenance entries verified and properly documented',
    status: 'in-progress',
    priority: 'high',
    owner: mockUsers[1],
    dueDate: '2024-01-25',
    evidenceCount: 2,
    signoffs: {},
    requiredForms: ['Log Book Analysis', 'Compliance Matrix']
  }
];