// Mock data for Ten or More (135.411(a)(2)) system

export interface Aircraft {
  id: string;
  tail: string;
  type: string;
  serialNumber: string;
  riskLevel: 'green' | 'amber' | 'red';
  nextDue: {
    date: string;
    task: string;
  };
  hoursToTarget: number;
  openFindings: number;
  moduleProgress: number;
  owners: Array<{
    id: string;
    name: string;
    avatar?: string;
  }>;
  base: string;
}

export interface Step {
  id: string;
  title: string;
  gmmReference: string;
  status: 'not-started' | 'in-progress' | 'ready-for-review' | 'rii' | 'closed';
  owner: string;
  dueDate: string;
  trigger: string;
  methodOfCompliance: string;
  ataChapter: string;
  affectedSystem: string;
  evidenceCount: number;
  signOffs: Array<{
    role: 'DOM' | 'QA' | 'MX Control' | 'RII';
    user?: string;
    timestamp?: string;
  }>;
  updatedAt: string;
  aircraftId: string;
  module: string;
}

export interface RIIInspector {
  id: string;
  name: string;
  certNumber: string;
  ratings: string[];
  authorizedAircraft: string[];
  authorizedSystems: string[];
  effective: string;
  expiry: string;
  lastRecurrent: string;
  base: string;
  evidenceFiles: number;
}

export interface RTSSigner {
  id: string;
  name: string;
  certNumber: string;
  ratings: string[];
  scope: string[];
  effective: string;
  lastRTS: string;
  evidenceFiles: number;
  base: string;
}

export interface Vendor {
  id: string;
  name: string;
  capabilities: string[];
  status: 'active' | 'suspended' | 'pending';
  nextC202: string;
  lastC203: string;
  insuranceExpiry: string;
  authorizedPersonnel: number;
  base: string;
}

export interface TrainingRecord {
  role: string;
  course: string;
  status: 'current' | 'due' | 'overdue';
  dueDate?: string;
  completedDate?: string;
  employeeId: string;
  employeeName: string;
}

export const mockAircraft: Aircraft[] = [
  {
    id: 'N868CB',
    tail: 'N868CB',
    type: 'PC-12 NG',
    serialNumber: '1688',
    riskLevel: 'green',
    nextDue: {
      date: '2024-10-15',
      task: '100hr Inspection'
    },
    hoursToTarget: 89.5,
    openFindings: 0,
    moduleProgress: 92,
    owners: [
      { id: '1', name: 'Mike Chen', avatar: 'MC' },
      { id: '2', name: 'Sarah Johnson', avatar: 'SJ' }
    ],
    base: 'DEN'
  },
  {
    id: 'N963CB',
    tail: 'N963CB',
    type: 'PC-12 NG',
    serialNumber: '1763',
    riskLevel: 'amber',
    nextDue: {
      date: '2024-09-28',
      task: 'AD 2023-15-08'
    },
    hoursToTarget: 12.3,
    openFindings: 2,
    moduleProgress: 76,
    owners: [
      { id: '3', name: 'Tom Rodriguez', avatar: 'TR' },
      { id: '4', name: 'Lisa Park', avatar: 'LP' }
    ],
    base: 'PHX'
  },
  {
    id: 'N515RP',
    tail: 'N515RP',
    type: 'G450',
    serialNumber: '4515',
    riskLevel: 'red',
    nextDue: {
      date: '2024-09-20',
      task: 'C-Check Due'
    },
    hoursToTarget: -15.2,
    openFindings: 5,
    moduleProgress: 45,
    owners: [
      { id: '5', name: 'David Kim', avatar: 'DK' },
      { id: '6', name: 'Emma Wilson', avatar: 'EW' }
    ],
    base: 'LAS'
  }
];

export const mockSteps: Step[] = [
  {
    id: 'step-1',
    title: 'RII Inspector Currency Verification',
    gmmReference: 'GMM-135.411-001',
    status: 'closed',
    owner: 'Mike Chen',
    dueDate: '2024-09-15',
    trigger: 'Monthly',
    methodOfCompliance: 'Verify all RII inspectors maintain current certifications and training per 135.411(a)(2)',
    ataChapter: '05',
    affectedSystem: 'Quality Assurance',
    evidenceCount: 3,
    signOffs: [
      { role: 'QA', user: 'Sarah Johnson', timestamp: '2024-09-14T10:30:00Z' },
      { role: 'RII', user: 'Tom Rodriguez', timestamp: '2024-09-14T11:15:00Z' }
    ],
    updatedAt: '2024-09-14T11:15:00Z',
    aircraftId: 'N868CB',
    module: 'RII'
  },
  {
    id: 'step-2',
    title: 'RTS Authorization Matrix Update',
    gmmReference: 'GMM-135.411-005',
    status: 'in-progress',
    owner: 'Lisa Park',
    dueDate: '2024-09-25',
    trigger: 'Quarterly',
    methodOfCompliance: 'Update and verify Return to Service authorization matrix for all aircraft types',
    ataChapter: '05',
    affectedSystem: 'Maintenance Control',
    evidenceCount: 1,
    signOffs: [
      { role: 'MX Control' }
    ],
    updatedAt: '2024-09-18T14:22:00Z',
    aircraftId: 'N963CB',
    module: 'RTS'
  },
  {
    id: 'step-3',
    title: 'Vendor CMP Audit Schedule',
    gmmReference: 'GMM-135.411-012',
    status: 'ready-for-review',
    owner: 'David Kim',
    dueDate: '2024-10-01',
    trigger: 'Semi-Annual',
    methodOfCompliance: 'Schedule and coordinate Continuous Maintenance Program audits for approved vendors',
    ataChapter: '05',
    affectedSystem: 'Vendor Management',
    evidenceCount: 4,
    signOffs: [
      { role: 'QA' },
      { role: 'DOM' }
    ],
    updatedAt: '2024-09-17T09:45:00Z',
    aircraftId: 'N515RP',
    module: 'Vendors'
  }
];

export const mockRIIInspectors: RIIInspector[] = [
  {
    id: 'rii-1',
    name: 'Tom Rodriguez',
    certNumber: 'A&P 2847593',
    ratings: ['Airframe', 'Powerplant', 'IA'],
    authorizedAircraft: ['PC-12 NG', 'G450'],
    authorizedSystems: ['Engines', 'Avionics', 'Structures'],
    effective: '2024-01-15',
    expiry: '2025-01-15',
    lastRecurrent: '2024-01-15',
    base: 'DEN',
    evidenceFiles: 12
  },
  {
    id: 'rii-2',
    name: 'Sarah Johnson',
    certNumber: 'A&P 1923847',
    ratings: ['Airframe', 'Powerplant'],
    authorizedAircraft: ['PC-12 NG'],
    authorizedSystems: ['Hydraulics', 'Flight Controls'],
    effective: '2023-11-01',
    expiry: '2024-11-01',
    lastRecurrent: '2023-11-01',
    base: 'PHX',
    evidenceFiles: 8
  },
  {
    id: 'rii-3',
    name: 'Mike Chen',
    certNumber: 'A&P 3948572',
    ratings: ['Airframe', 'Powerplant', 'IA'],
    authorizedAircraft: ['G450', 'PC-12 NG'],
    authorizedSystems: ['Engines', 'Electrical', 'Avionics'],
    effective: '2024-03-01',
    expiry: '2025-03-01',
    lastRecurrent: '2024-03-01',
    base: 'LAS',
    evidenceFiles: 15
  }
];

export const mockRTSSigners: RTSSigner[] = [
  {
    id: 'rts-1',
    name: 'David Kim',
    certNumber: 'A&P 5847293',
    ratings: ['Airframe', 'Powerplant'],
    scope: ['PC-12 NG Line Maintenance', 'G450 Line Maintenance'],
    effective: '2024-02-01',
    lastRTS: '2024-09-10',
    evidenceFiles: 6,
    base: 'DEN'
  },
  {
    id: 'rts-2',
    name: 'Emma Wilson',
    certNumber: 'A&P 7392048',
    ratings: ['Airframe', 'Powerplant'],
    scope: ['PC-12 NG Heavy Maintenance'],
    effective: '2023-12-15',
    lastRTS: '2024-09-15',
    evidenceFiles: 4,
    base: 'PHX'
  }
];

export const mockVendors: Vendor[] = [
  {
    id: 'vendor-1',
    name: 'Pilatus Aircraft Ltd.',
    capabilities: ['PC-12 NG Heavy Maintenance', 'Engine Overhaul', 'Avionics'],
    status: 'active',
    nextC202: '2024-10-15',
    lastC203: '2024-04-15',
    insuranceExpiry: '2025-03-31',
    authorizedPersonnel: 12,
    base: 'DEN'
  },
  {
    id: 'vendor-2',
    name: 'Gulfstream Aerospace',
    capabilities: ['G450 Maintenance', 'Engine Services', 'Interior'],
    status: 'active',
    nextC202: '2024-11-01',
    lastC203: '2024-05-01',
    insuranceExpiry: '2025-02-28',
    authorizedPersonnel: 8,
    base: 'LAS'
  },
  {
    id: 'vendor-3',
    name: 'Mountain Aviation Services',
    capabilities: ['Line Maintenance', 'AOG Support'],
    status: 'pending',
    nextC202: '2024-09-30',
    lastC203: '2024-03-30',
    insuranceExpiry: '2024-12-31',
    authorizedPersonnel: 5,
    base: 'PHX'
  }
];

export const mockTrainingRecords: TrainingRecord[] = [
  // Admin roles
  { role: 'Admin', course: 'RII Initial', status: 'current', completedDate: '2024-01-15', employeeId: 'emp-1', employeeName: 'Tom Rodriguez' },
  { role: 'Admin', course: 'RII Recurrent', status: 'current', completedDate: '2024-01-15', employeeId: 'emp-1', employeeName: 'Tom Rodriguez' },
  { role: 'Admin', course: 'CAMP Overview', status: 'current', completedDate: '2024-02-01', employeeId: 'emp-1', employeeName: 'Tom Rodriguez' },
  
  // QC roles
  { role: 'QC', course: 'RII Initial', status: 'current', completedDate: '2023-11-01', employeeId: 'emp-2', employeeName: 'Sarah Johnson' },
  { role: 'QC', course: 'RII Recurrent', status: 'due', dueDate: '2024-11-01', employeeId: 'emp-2', employeeName: 'Sarah Johnson' },
  { role: 'QC', course: 'CAMP Overview', status: 'current', completedDate: '2024-01-10', employeeId: 'emp-2', employeeName: 'Sarah Johnson' },
  
  // Tech roles
  { role: 'Tech', course: 'RII Initial', status: 'current', completedDate: '2024-03-01', employeeId: 'emp-3', employeeName: 'Mike Chen' },
  { role: 'Tech', course: 'RII Recurrent', status: 'current', completedDate: '2024-03-01', employeeId: 'emp-3', employeeName: 'Mike Chen' },
  { role: 'Tech', course: 'CAMP Overview', status: 'overdue', dueDate: '2024-08-01', employeeId: 'emp-3', employeeName: 'Mike Chen' }
];

export const modules = [
  'RII',
  'RTS', 
  'Maintenance Control',
  'Training',
  'AD/CMR/ICA',
  'Inspections & Intervals',
  'Deferred Maintenance',
  'Parts & Tooling',
  'Vendors/AMOs',
  'CASS',
  'Records',
  'W&B/Config'
];

export const kpiData = {
  dueThisWeek: 8,
  pastDue: 3,
  adRepeats: {
    thirtyDay: 12,
    sixtyDay: 8,
    ninetyDay: 4
  },
  openWorkpacks: 15
};